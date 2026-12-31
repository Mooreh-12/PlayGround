(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const bo="188",$d=0,il=1,Yd=2,Sa=1,Cc=2,Es=3,ni=0,Vt=1,gn=2,Zi=0,Rs=1,sl=2,al=3,rl=4,Kd=5,Ki=100,Zd=101,jd=102,Jd=103,Qd=104,eu=200,tu=201,nu=202,iu=203,Pc=204,Lc=205,su=206,au=207,ru=208,ou=209,lu=210,cu=211,du=212,uu=213,hu=214,Ir=0,Dr=1,Nr=2,Ps=3,Ur=4,zr=5,Or=6,kr=7,Ic=0,fu=1,pu=2,Vn=0,Dc=1,Nc=2,Uc=3,Eo=4,zc=5,Oc=6,kc=7,Fc=300,ii=301,xi=302,Ma=303,ba=304,gi=1e3,Gn=1001,Fr=1002,mt=1003,Ka=1004,ol=1005,Xt=1006,mu=1007,ts=1008,Zt=1009,Bc=1010,Gc=1011,Ls=1012,wo=1013,Pn=1014,jt=1015,Ln=1016,To=1017,Ao=1018,ns=1020,Hc=35902,Vc=35899,Wc=1021,Xc=1022,wn=1023,qn=1026,Fn=1027,Ro=1028,Co=1029,vi=1030,Po=1031,Lo=1033,Ea=33776,wa=33777,Ta=33778,Aa=33779,Br=35840,Gr=35841,Hr=35842,Vr=35843,Wr=36196,Xr=37492,qr=37496,$r=37488,Yr=37489,Pa=37490,Kr=37491,Zr=37808,jr=37809,Jr=37810,Qr=37811,eo=37812,to=37813,no=37814,io=37815,so=37816,ao=37817,ro=37818,oo=37819,lo=37820,co=37821,uo=36492,ho=36494,fo=36495,po=36283,mo=36284,La=36285,go=36286,gu=3200,_o=0,_u=1,ti="",Wt="srgb",Ia="srgb-linear",Da="linear",nt="srgb",Za=7680,xu=519,vu=512,yu=513,Su=514,qc=515,Mu=516,bu=517,$c=518,Yc=519,Kc=35044,ll="300 es",_n=2e3,Is=2001;function Eu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wu(){const i=Na("canvas");return i.style.display="block",i}const cl={};function Ua(...i){const e="THREE."+i.shift();console.log(e,...i)}function Zc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=Zc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=Zc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Hn(...i){const e=i.join(" ");e in cl||(cl[e]=!0,Ue(...i))}function Tu(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const Au={[Ir]:Ir,[Nr]:Or,[Ur]:Ur,[Ps]:zr,[Dr]:Dr,[Or]:Nr,[kr]:kr,[zr]:Ps};class yi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ja=Math.PI/180,xo=180/Math.PI;function Si(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Ru(i,e){return(i%e+e)%e}function Ja(i,e,t){return(1-t)*i+t*e}function vo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Va(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jc(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Va(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Jc(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Va(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Ho=class Ho{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ho.prototype.isVector2=!0;let De=Ho;class Mi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3],h=a[r+0],_=a[r+1],m=a[r+2],x=a[r+3];if(u!==x||l!==h||c!==_||d!==m){let f=l*h+c*_+d*m+u*x;f<0&&(h=-h,_=-_,m=-m,x=-x,f=-f);let g=1-o;if(f<.9995){const v=Math.acos(f),w=Math.sin(v);g=Math.sin(g*v)/w,o=Math.sin(o*v)/w,l=l*g+h*o,c=c*g+_*o,d=d*g+m*o,u=u*g+x*o}else{l=l*g+h*o,c=c*g+_*o,d=d*g+m*o,u=u*g+x*o;const v=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=v,c*=v,d*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=a[r],h=a[r+1],_=a[r+2],m=a[r+3];return e[t]=o*m+d*u+l*_-c*h,e[t+1]=l*m+d*h+c*u-o*_,e[t+2]=c*m+d*_+o*h-l*u,e[t+3]=d*m-o*u-l*h-c*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),u=o(a/2),h=l(n/2),_=l(s/2),m=l(a/2);switch(r){case"XYZ":this._x=h*d*u+c*_*m,this._y=c*_*u-h*d*m,this._z=c*d*m+h*_*u,this._w=c*d*u-h*_*m;break;case"YXZ":this._x=h*d*u+c*_*m,this._y=c*_*u-h*d*m,this._z=c*d*m-h*_*u,this._w=c*d*u+h*_*m;break;case"ZXY":this._x=h*d*u-c*_*m,this._y=c*_*u+h*d*m,this._z=c*d*m+h*_*u,this._w=c*d*u-h*_*m;break;case"ZYX":this._x=h*d*u-c*_*m,this._y=c*_*u+h*d*m,this._z=c*d*m-h*_*u,this._w=c*d*u+h*_*m;break;case"YZX":this._x=h*d*u+c*_*m,this._y=c*_*u+h*d*m,this._z=c*d*m-h*_*u,this._w=c*d*u-h*_*m;break;case"XZY":this._x=h*d*u-c*_*m,this._y=c*_*u-h*d*m,this._z=c*d*m+h*_*u,this._w=c*d*u+h*_*m;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=n+o+u;if(h>0){const _=.5/Math.sqrt(h+1);this._w=.25/_,this._x=(d-l)*_,this._y=(a-c)*_,this._z=(r-s)*_}else if(n>o&&n>u){const _=2*Math.sqrt(1+n-o-u);this._w=(d-l)/_,this._x=.25*_,this._y=(s+r)/_,this._z=(a+c)/_}else if(o>u){const _=2*Math.sqrt(1+o-n-u);this._w=(a-c)/_,this._x=(s+r)/_,this._y=.25*_,this._z=(l+d)/_}else{const _=2*Math.sqrt(1+u-n-o);this._w=(r-s)/_,this._x=(a+c)/_,this._y=(l+d)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+r*o+s*c-a*l,this._y=s*d+r*l+a*o-n*c,this._z=a*d+r*c+n*l-s*o,this._w=r*d-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Vo=class Vo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),d=2*(o*t-a*s),u=2*(a*n-r*t);return this.x=t+l*c+r*u-o*d,this.y=n+l*d+o*c-a*u,this.z=s+l*u+a*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qa.copy(this).projectOnVector(e),this.sub(Qa)}reflect(e){return this.sub(Qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vo.prototype.isVector3=!0;let z=Vo;const Qa=new z,dl=new Mi,Wo=class Wo{constructor(e,t,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=a,d[5]=l,d[6]=n,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],_=n[5],m=n[8],x=s[0],f=s[3],g=s[6],v=s[1],w=s[4],b=s[7],T=s[2],S=s[5],p=s[8];return a[0]=r*x+o*v+l*T,a[3]=r*f+o*w+l*S,a[6]=r*g+o*b+l*p,a[1]=c*x+d*v+u*T,a[4]=c*f+d*w+u*S,a[7]=c*g+d*b+u*p,a[2]=h*x+_*v+m*T,a[5]=h*f+_*w+m*S,a[8]=h*g+_*b+m*p,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*r*d-t*o*c-n*a*d+n*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*r-o*c,h=o*l-d*a,_=c*a-r*l,m=t*u+n*h+s*_;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=u*x,e[1]=(s*c-d*n)*x,e[2]=(o*n-s*r)*x,e[3]=h*x,e[4]=(d*t-s*l)*x,e[5]=(s*a-o*t)*x,e[6]=_*x,e[7]=(n*l-c*t)*x,e[8]=(r*t-n*a)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return Hn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(er.makeScale(e,t)),this}rotate(e){return Hn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(er.makeRotation(-e)),this}translate(e,t){return Hn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(er.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wo.prototype.isMatrix3=!0;let Oe=Wo;const er=new Oe,ul=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hl=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cu(){const i={enabled:!0,workingColorSpace:Ia,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===nt&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===nt&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ia]:{primaries:e,whitePoint:n,transfer:Da,toXYZ:ul,fromXYZ:hl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:ul,fromXYZ:hl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}const Ke=Cu();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ai;class Pu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ai===void 0&&(Ai=Na("canvas")),Ai.width=e.width,Ai.height=e.height;const s=Ai.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ai}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Na("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Wn(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Lu=0;class Io{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(tr(s[r].image)):a.push(tr(s[r]))}else a=tr(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function tr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}let Iu=0;const nr=new z;class kt extends yi{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=Gn,s=Gn,a=Xt,r=ts,o=wn,l=Zt,c=kt.DEFAULT_ANISOTROPY,d=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Si(),this.name="",this.source=new Io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Fc;kt.DEFAULT_ANISOTROPY=1;const Xo=class Xo{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=$e(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],_=l[5],m=l[9],x=l[2],f=l[6],g=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(m-f)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(m+f)<.1&&Math.abs(c+_+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,b=(_+1)/2,T=(g+1)/2,S=(d+h)/4,p=(u+x)/4,y=(m+f)/4;return w>b&&w>T?w<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(w),s=S/n,a=p/n):b>T?b<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(b),n=S/s,a=y/s):T<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(T),n=p/a,s=y/a),this.set(n,s,a,t),this}let v=Math.sqrt((f-m)*(f-m)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(v)<.001&&(v=1),this.x=(f-m)/v,this.y=(u-x)/v,this.z=(h-d)/v,this.w=Math.acos((c+_+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xo.prototype.isVector4=!0;let lt=Xo;class Du extends yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new kt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Io(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends Du{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Qc extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nu extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ha=class Ha{constructor(e,t,n,s,a,r,o,l,c,d,u,h,_,m,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,d,u,h,_,m,x,f)}set(e,t,n,s,a,r,o,l,c,d,u,h,_,m,x,f){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=l,g[2]=c,g[6]=d,g[10]=u,g[14]=h,g[3]=_,g[7]=m,g[11]=x,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ha().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Ri.setFromMatrixColumn(e,0).length(),a=1/Ri.setFromMatrixColumn(e,1).length(),r=1/Ri.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const h=r*d,_=r*u,m=o*d,x=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=_+m*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=m+_*c,t[10]=r*l}else if(e.order==="YXZ"){const h=l*d,_=l*u,m=c*d,x=c*u;t[0]=h+x*o,t[4]=m*o-_,t[8]=r*c,t[1]=r*u,t[5]=r*d,t[9]=-o,t[2]=_*o-m,t[6]=x+h*o,t[10]=r*l}else if(e.order==="ZXY"){const h=l*d,_=l*u,m=c*d,x=c*u;t[0]=h-x*o,t[4]=-r*u,t[8]=m+_*o,t[1]=_+m*o,t[5]=r*d,t[9]=x-h*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const h=r*d,_=r*u,m=o*d,x=o*u;t[0]=l*d,t[4]=m*c-_,t[8]=h*c+x,t[1]=l*u,t[5]=x*c+h,t[9]=_*c-m,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const h=r*l,_=r*c,m=o*l,x=o*c;t[0]=l*d,t[4]=x-h*u,t[8]=m*u+_,t[1]=u,t[5]=r*d,t[9]=-o*d,t[2]=-c*d,t[6]=_*u+m,t[10]=h-x*u}else if(e.order==="XZY"){const h=r*l,_=r*c,m=o*l,x=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+x,t[5]=r*d,t[9]=_*u-m,t[2]=m*u-_,t[6]=o*d,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uu,e,zu)}lookAt(e,t,n){const s=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),Kn.crossVectors(n,Yt),Kn.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),Kn.crossVectors(n,Yt)),Kn.normalize(),Fs.crossVectors(Yt,Kn),s[0]=Kn.x,s[4]=Fs.x,s[8]=Yt.x,s[1]=Kn.y,s[5]=Fs.y,s[9]=Yt.y,s[2]=Kn.z,s[6]=Fs.z,s[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],_=n[13],m=n[2],x=n[6],f=n[10],g=n[14],v=n[3],w=n[7],b=n[11],T=n[15],S=s[0],p=s[4],y=s[8],C=s[12],R=s[1],N=s[5],I=s[9],L=s[13],H=s[2],V=s[6],J=s[10],B=s[14],Q=s[3],X=s[7],q=s[11],re=s[15];return a[0]=r*S+o*R+l*H+c*Q,a[4]=r*p+o*N+l*V+c*X,a[8]=r*y+o*I+l*J+c*q,a[12]=r*C+o*L+l*B+c*re,a[1]=d*S+u*R+h*H+_*Q,a[5]=d*p+u*N+h*V+_*X,a[9]=d*y+u*I+h*J+_*q,a[13]=d*C+u*L+h*B+_*re,a[2]=m*S+x*R+f*H+g*Q,a[6]=m*p+x*N+f*V+g*X,a[10]=m*y+x*I+f*J+g*q,a[14]=m*C+x*L+f*B+g*re,a[3]=v*S+w*R+b*H+T*Q,a[7]=v*p+w*N+b*V+T*X,a[11]=v*y+w*I+b*J+T*q,a[15]=v*C+w*L+b*B+T*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],_=e[14],m=e[3],x=e[7],f=e[11],g=e[15],v=l*_-c*h,w=o*_-c*u,b=o*h-l*u,T=r*_-c*d,S=r*h-l*d,p=r*u-o*d;return t*(x*v-f*w+g*b)-n*(m*v-f*T+g*S)+s*(m*w-x*T+g*p)-a*(m*b-x*S+f*p)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(r*d-o*c)-n*(a*d-o*l)+s*(a*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],_=e[11],m=e[12],x=e[13],f=e[14],g=e[15],v=t*o-n*r,w=t*l-s*r,b=t*c-a*r,T=n*l-s*o,S=n*c-a*o,p=s*c-a*l,y=d*x-u*m,C=d*f-h*m,R=d*g-_*m,N=u*f-h*x,I=u*g-_*x,L=h*g-_*f,H=v*L-w*I+b*N+T*R-S*C+p*y;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/H;return e[0]=(o*L-l*I+c*N)*V,e[1]=(s*I-n*L-a*N)*V,e[2]=(x*p-f*S+g*T)*V,e[3]=(h*S-u*p-_*T)*V,e[4]=(l*R-r*L-c*C)*V,e[5]=(t*L-s*R+a*C)*V,e[6]=(f*b-m*p-g*w)*V,e[7]=(d*p-h*b+_*w)*V,e[8]=(r*I-o*R+c*y)*V,e[9]=(n*R-t*I-a*y)*V,e[10]=(m*S-x*b+g*v)*V,e[11]=(u*b-d*S-_*v)*V,e[12]=(o*C-r*N-l*y)*V,e[13]=(t*N-n*C+s*y)*V,e[14]=(x*w-m*T-f*v)*V,e[15]=(d*T-u*w+h*v)*V,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,d=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*r,0,c*l-s*o,d*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,d=r+r,u=o+o,h=a*c,_=a*d,m=a*u,x=r*d,f=r*u,g=o*u,v=l*c,w=l*d,b=l*u,T=n.x,S=n.y,p=n.z;return s[0]=(1-(x+g))*T,s[1]=(_+b)*T,s[2]=(m-w)*T,s[3]=0,s[4]=(_-b)*S,s[5]=(1-(h+g))*S,s[6]=(f+v)*S,s[7]=0,s[8]=(m+w)*p,s[9]=(f-v)*p,s[10]=(1-(h+x))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=Ri.set(s[0],s[1],s[2]).length();const o=Ri.set(s[4],s[5],s[6]).length(),l=Ri.set(s[8],s[9],s[10]).length();a<0&&(r=-r),un.copy(this);const c=1/r,d=1/o,u=1/l;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=d,un.elements[5]*=d,un.elements[6]*=d,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,t.setFromRotationMatrix(un),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,a,r,o=_n,l=!1){const c=this.elements,d=2*a/(t-e),u=2*a/(n-s),h=(t+e)/(t-e),_=(n+s)/(n-s);let m,x;if(l)m=a/(r-a),x=r*a/(r-a);else if(o===_n)m=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===Is)m=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=_n,l=!1){const c=this.elements,d=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),_=-(n+s)/(n-s);let m,x;if(l)m=1/(r-a),x=r/(r-a);else if(o===_n)m=-2/(r-a),x=-(r+a)/(r-a);else if(o===Is)m=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=_,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ha.prototype.isMatrix4=!0;let et=Ha;const Ri=new z,un=new et,Uu=new z(0,0,0),zu=new z(1,1,1),Kn=new z,Fs=new z,Yt=new z,fl=new et,pl=new Mi;class $n{constructor(e=0,t=0,n=0,s=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,_),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,_),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,_),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-$e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,_),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pl.setFromEuler(this),this.setFromQuaternion(pl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class ed{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ou=0;const ml=new z,Ci=new Mi,Dn=new et,Bs=new z,ds=new z,ku=new z,Fu=new Mi,gl=new z(1,0,0),_l=new z(0,1,0),xl=new z(0,0,1),vl={type:"added"},Bu={type:"removed"},Pi={type:"childadded",child:null},ir={type:"childremoved",child:null};let sr=!0,ar=!0;class Lt extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new z,t=new $n,n=new Mi,s=new z(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new Oe}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=sr,this.matrixWorldAutoUpdate=ar,this.matrixWorldNeedsUpdate=!1,this.layers=new ed,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(gl,e)}rotateY(e){return this.rotateOnAxis(_l,e)}rotateZ(e){return this.rotateOnAxis(xl,e)}translateOnAxis(e,t){return ml.copy(e).applyQuaternion(this.quaternion),this.position.add(ml.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gl,e)}translateY(e){return this.translateOnAxis(_l,e)}translateZ(e){return this.translateOnAxis(xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bs.copy(e):Bs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ds,Bs,this.up):Dn.lookAt(Bs,ds,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(Dn),this.quaternion.premultiply(Ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vl),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bu),ir.child=e,this.dispatchEvent(ir),ir.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vl),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,ku),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,Fu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),d=r(e.images),u=r(e.shapes),h=r(e.skeletons),_=r(e.animations),m=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),_.length>0&&(n.animations=_),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sr}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sr=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ar}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ar=e}}Lt.DEFAULT_UP=new z(0,1,0);class Pt extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gu={type:"move"};class rr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const f=t.getJointPose(x,n),g=this._getHandJoint(c,x);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),_=.02,m=.005;c.inputState.pinching&&h>_+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=_-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},ci={h:0,s:0,l:0};function or(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=Ru(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=or(r,a,e+1/3),this.g=or(r,a,e),this.b=or(r,a,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(a){a!==void 0&&parseFloat(a)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const n=td[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return Ke.workingToColorSpace(zt.copy(this),e),Math.round($e(zt.r*255,0,255))*65536+Math.round($e(zt.g*255,0,255))*256+Math.round($e(zt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(zt.copy(this),t);const n=zt.r,s=zt.g,a=zt.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=d<=.5?u/(r+o):u/(2-r-o),r){case n:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-n)/u+2;break;case a:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Wt){Ke.workingToColorSpace(zt.copy(this),e);const t=zt.r,n=zt.g,s=zt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hn),this.setHSL(hn.h+e,hn.s+t,hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hn),e.getHSL(ci),hn.s===0&&(hn.h=ci.h),ci.s===0&&(ci.h=hn.h);const n=Ja(hn.h,ci.h,t),s=Ja(hn.s,ci.s,t),a=Ja(hn.l,ci.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new Fe;Fe.NAMES=td;class Do{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new Do(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Hu extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const fn=new z,Nn=new z,lr=new z,Un=new z,Li=new z,Ii=new z,yl=new z,cr=new z,dr=new z,ur=new z,hr=new lt,fr=new lt,pr=new lt;class Bn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fn.subVectors(e,t),s.cross(fn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){fn.subVectors(s,t),Nn.subVectors(n,t),lr.subVectors(e,t);const r=fn.dot(fn),o=fn.dot(Nn),l=fn.dot(lr),c=Nn.dot(Nn),d=Nn.dot(lr),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const h=1/u,_=(c*l-o*d)*h,m=(r*d-o*l)*h;return a.set(1-_-m,m,_)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Un.x),l.addScaledVector(r,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return hr.setScalar(0),fr.setScalar(0),pr.setScalar(0),hr.fromBufferAttribute(e,t),fr.fromBufferAttribute(e,n),pr.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(hr,a.x),r.addScaledVector(fr,a.y),r.addScaledVector(pr,a.z),r}static isFrontFacing(e,t,n,s){return fn.subVectors(n,t),Nn.subVectors(e,t),fn.cross(Nn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),fn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return Bn.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return Bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;Li.subVectors(s,n),Ii.subVectors(a,n),cr.subVectors(e,n);const l=Li.dot(cr),c=Ii.dot(cr);if(l<=0&&c<=0)return t.copy(n);dr.subVectors(e,s);const d=Li.dot(dr),u=Ii.dot(dr);if(d>=0&&u<=d)return t.copy(s);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return r=l/(l-d),t.copy(n).addScaledVector(Li,r);ur.subVectors(e,a);const _=Li.dot(ur),m=Ii.dot(ur);if(m>=0&&_<=m)return t.copy(a);const x=_*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Ii,o);const f=d*m-_*u;if(f<=0&&u-d>=0&&_-m>=0)return yl.subVectors(a,s),o=(u-d)/(u-d+(_-m)),t.copy(s).addScaledVector(yl,o);const g=1/(f+x+h);return r=x*g,o=h*g,t.copy(n).addScaledVector(Li,r).addScaledVector(Ii,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class bi{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,pn):pn.fromBufferAttribute(a,r),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(e.matrixWorld),this.union(Gs)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(us),Hs.subVectors(this.max,us),Di.subVectors(e.a,us),Ni.subVectors(e.b,us),Ui.subVectors(e.c,us),!mr(Vu,Di,Ni,Ui,Hs)))return!1;Zn.subVectors(Ni,Di),jn.subVectors(Ui,Ni),di.subVectors(Di,Ui);let t=[0,-Zn.z,Zn.y,0,-jn.z,jn.y,0,-di.z,di.y,Zn.z,0,-Zn.x,jn.z,0,-jn.x,di.z,0,-di.x,-Zn.y,Zn.x,0,-jn.y,jn.x,0,-di.y,di.x,0];return mr(t,Di,Ni,Ui,Hs)?(Vs.crossVectors(Zn,jn),t=[Vs.x,Vs.y,Vs.z],mr(t,Di,Ni,Ui,Hs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zn=[new z,new z,new z,new z,new z,new z,new z,new z],pn=new z,Gs=new bi,Di=new z,Ni=new z,Ui=new z,Zn=new z,jn=new z,di=new z,us=new z,Hs=new z,Vs=new z,ui=new z,Vu=[1,0,0,0,1,0,0,0,1];function mr(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){ui.fromArray(i,a);const o=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),l=e.dot(ui),c=t.dot(ui),d=n.dot(ui);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const yt=new z,Ws=new De;let Wu=0;class xn extends yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kc,this.updateRanges=[],this.gpuType=jt,this.version=0,this._normalizationScale=e!==void 0?Va(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ws.fromBufferAttribute(this,t),Ws.applyMatrix3(e),this.setXY(t,Ws.x,Ws.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jc(e,this.array)}}class nd extends xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class id extends xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends xn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Xu=new bi,hs=new z,gr=new z;class Ei{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Xu.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hs.subVectors(e,this.center);const t=hs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(hs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hs.copy(e.center).add(gr)),this.expandByPoint(hs.copy(e.center).sub(gr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let qu=0;const an=new et,_r=new Lt,zi=new z,Kt=new bi,fs=new bi,yn=new z,Xs=new z,qs=new z;class It extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eu(e)?id:nd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Oe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return _r.lookAt(e),_r.updateMatrix(),this.applyMatrix4(_r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new _t(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];Kt.setFromBufferAttribute(a),this.morphTargetsRelative?(Xs.addVectors(this.boundingBox.min,Kt.min),qs.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Xs),this.boundingBox.expandByPoint(qs)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Xs.addVectors(Kt.min,fs.min),qs.addVectors(Kt.max,fs.max),Kt.expandByPoint(Xs),Kt.expandByPoint(qs)):(Kt.expandByPoint(fs.min),Kt.expandByPoint(fs.max))}Kt.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)yn.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(yn));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)yn.fromBufferAttribute(o,c),l&&(zi.fromBufferAttribute(e,c),yn.add(zi)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new z,l[C]=new z;const d=new z,u=new z,h=new z,_=new De,m=new De,x=new De,f=new z,g=new z;function v(C,R,N){c[C]=c[R]=c[N]=1,d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,N),_.fromBufferAttribute(a,C),m.fromBufferAttribute(a,R),x.fromBufferAttribute(a,N),u.sub(d),h.sub(d),m.sub(_),x.sub(_);const I=1/(m.x*x.y-x.x*m.y);isFinite(I)&&(f.copy(u).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(I),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(I),o[C].add(f),o[R].add(f),o[N].add(f),l[C].add(g),l[R].add(g),l[N].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,R=w.length;C<R;++C){const N=w[C],I=N.start,L=N.count;for(let H=I,V=Math.min(e.count,I+L);H<V;H+=3)v(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const b=new z,T=new z,S=new z,p=new z;function y(C){S.fromBufferAttribute(s,C),p.copy(S);const R=o[C];b.copy(R),b.sub(S.multiplyScalar(S.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),T.crossVectors(p,R);const I=T.dot(l[C])<0?-1:1;r.setXYZW(C,b.x,b.y,b.z,I)}for(let C=0,R=n.count;C<R;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,_=n.count;h<_;h++)n.setXYZ(h,0,0,0);const s=new z,a=new z,r=new z,o=new z,l=new z,c=new z,d=new z,u=new z;if(e)for(let h=0,_=e.count;h<_;h+=3){const m=e.getX(h+0),x=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,f),d.subVectors(r,a),u.subVectors(s,a),d.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),o.add(d),l.add(d),c.add(d),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,_=t.count;h<_;h+=3)s.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),d.subVectors(r,a),u.subVectors(s,a),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let _=0,m=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?_=l[x]*o.data.stride+o.offset:_=l[x]*d;for(let g=0;g<d;g++)h[m++]=c[_++]}return new xn(h,d,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],_=e(h,n);l.push(_)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const _=c[u];d.push(_.toJSON(e.data))}d.length>0&&(s[l]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const a=e.morphAttributes;for(const c in a){const d=[],u=a[c];for(let h=0,_=u.length;h<_;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,d=r.length;c<d;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $u{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kc,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Sl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Sl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Sl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Si()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Bt=new z;class za{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Va(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new za(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jc(e,this.data.array)}}const xr=new z,Yu=new z,Ku=new Oe;class ei{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=xr.subVectors(n,t).cross(Yu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(xr),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ku.getNormalMatrix(e),s=this.coplanarPoint(xr).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Zu=0;class ai extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=Rs,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Lc,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Za,this.stencilZFail=Za,this.stencilZPass=Za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ei().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class sd extends ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Oi;const ps=new z,ki=new z,Fi=new z,Bi=new De,ms=new De,ad=new et,$s=new z,gs=new z,Ys=new z,Ml=new De,vr=new De,bl=new De;class ju extends Lt{constructor(e=new sd){if(super(),this.isSprite=!0,this.type="Sprite",Oi===void 0){Oi=new It;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $u(t,5);Oi.setIndex([0,1,2,0,2,3]),Oi.setAttribute("position",new za(n,3,0,!1)),Oi.setAttribute("uv",new za(n,2,3,!1))}this.geometry=Oi,this.material=e,this.center=new De(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ki.setFromMatrixScale(this.matrixWorld),ad.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ki.multiplyScalar(-Fi.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const r=this.center;Ks($s.set(-.5,-.5,0),Fi,r,ki,s,a),Ks(gs.set(.5,-.5,0),Fi,r,ki,s,a),Ks(Ys.set(.5,.5,0),Fi,r,ki,s,a),Ml.set(0,0),vr.set(1,0),bl.set(1,1);let o=e.ray.intersectTriangle($s,gs,Ys,!1,ps);if(o===null&&(Ks(gs.set(-.5,.5,0),Fi,r,ki,s,a),vr.set(0,1),o=e.ray.intersectTriangle($s,Ys,gs,!1,ps),o===null))return;const l=e.ray.origin.distanceTo(ps);l<e.near||l>e.far||t.push({distance:l,point:ps.clone(),uv:Bn.getInterpolation(ps,$s,gs,Ys,Ml,vr,bl,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Ks(i,e,t,n,s,a){Bi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ms.x=a*Bi.x-s*Bi.y,ms.y=s*Bi.x+a*Bi.y):ms.copy(Bi),i.copy(e),i.x+=ms.x,i.y+=ms.y,i.applyMatrix4(ad)}const On=new z,yr=new z,Zs=new z,js=new z;class No{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yr.copy(e).add(t).multiplyScalar(.5),Zs.copy(t).sub(e).normalize(),js.copy(this.origin).sub(yr);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Zs),o=js.dot(this.direction),l=-js.dot(Zs),c=js.lengthSq(),d=Math.abs(1-r*r);let u,h,_,m;if(d>0)if(u=r*l-o,h=r*o-l,m=a*d,u>=0)if(h>=-m)if(h<=m){const x=1/d;u*=x,h*=x,_=u*(u+r*h+2*o)+h*(r*u+h+2*l)+c}else h=a,u=Math.max(0,-(r*h+o)),_=-u*u+h*(h+2*l)+c;else h=-a,u=Math.max(0,-(r*h+o)),_=-u*u+h*(h+2*l)+c;else h<=-m?(u=Math.max(0,-(-r*a+o)),h=u>0?-a:Math.min(Math.max(-a,-l),a),_=-u*u+h*(h+2*l)+c):h<=m?(u=0,h=Math.min(Math.max(-a,-l),a),_=h*(h+2*l)+c):(u=Math.max(0,-(r*a+o)),h=u>0?a:Math.min(Math.max(-a,-l),a),_=-u*u+h*(h+2*l)+c);else h=r>0?-a:a,u=Math.max(0,-(r*h+o)),_=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yr).addScaledVector(Zs,h),_}intersectSphere(e,t){if(e.radius<0)return null;On.subVectors(e.center,this.origin);const n=On.dot(this.direction),s=On.dot(On)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(a=(e.min.y-h.y)*d,r=(e.max.y-h.y)*d):(a=(e.max.y-h.y)*d,r=(e.min.y-h.y)*d),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,n,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-r.x,h=e.y-r.y,_=e.z-r.z,m=t.x-r.x,x=t.y-r.y,f=t.z-r.z,g=n.x-r.x,v=n.y-r.y,w=n.z-r.z,b=Math.abs(l),T=Math.abs(c),S=Math.abs(d);let p,y,C,R,N,I,L,H,V,J,B,Q;if(b>=T&&b>=S?(C=l,I=u,V=m,Q=g,l>=0?(p=c,y=d,R=h,N=_,L=x,H=f,J=v,B=w):(p=d,y=c,R=_,N=h,L=f,H=x,J=w,B=v)):T>=S?(C=c,I=h,V=x,Q=v,c>=0?(p=d,y=l,R=_,N=u,L=f,H=m,J=w,B=g):(p=l,y=d,R=u,N=_,L=m,H=f,J=g,B=w)):(C=d,I=_,V=f,Q=w,d>=0?(p=l,y=c,R=u,N=h,L=m,H=x,J=g,B=v):(p=c,y=l,R=h,N=u,L=x,H=m,J=v,B=g)),C===0)return null;const X=p/C,q=y/C,re=1/C,ve=R-X*I,Ne=N-q*I,Z=L-X*V,me=H-q*V,Se=J-X*Q,Re=B-q*Q,ge=Se*me-Re*Z,ke=ve*Re-Ne*Se,xt=Z*Ne-me*ve;if(s){if(ge<0||ke<0||xt<0)return null}else if((ge<0||ke<0||xt<0)&&(ge>0||ke>0||xt>0))return null;const Ce=ge+ke+xt;if(Ce===0)return null;const tt=re*(ge*I+ke*V+xt*Q);return(Ce>0?tt<0:tt>0)?null:this.at(tt/Ce,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Us extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const El=new et,hi=new No,Js=new Ei,wl=new z,Qs=new z,ea=new z,ta=new z,Tl=new z,Al=new z,Rl=new z,na=new De,ia=new De,sa=new De,Sr=new lt,aa=new lt,Cl=new z,ra=new z;class gt extends Lt{constructor(e=new It,t=new Us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(a,t);const l=this.morphTargetInfluences;if(r&&l){aa.setScalar(0);for(let c=0,d=r.length;c<d;c++){const u=l[c];u!==0&&(Sr.fromBufferAttribute(r[c],t),o?aa.addScaledVector(Sr,u):aa.addScaledVector(Sr.sub(n),u))}n.add(aa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(a),hi.copy(e.ray).recast(e.near),!(Js.containsPoint(hi.origin)===!1&&(hi.intersectSphere(Js,wl)===null||hi.origin.distanceToSquared(wl)>(e.far-e.near)**2))&&(El.copy(a).invert(),hi.copy(e.ray).applyMatrix4(El),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,u=a.attributes.normal,h=a.groups,_=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,x=h.length;m<x;m++){const f=h[m],g=r[f.materialIndex],v=Math.max(f.start,_.start),w=Math.min(o.count,Math.min(f.start+f.count,_.start+_.count));for(let b=v,T=w;b<T;b+=3){const S=o.getX(b),p=o.getX(b+1),y=o.getX(b+2);s=oa(this,g,e,n,c,d,u,S,p,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const m=Math.max(0,_.start),x=Math.min(o.count,_.start+_.count);for(let f=m,g=x;f<g;f+=3){const v=o.getX(f),w=o.getX(f+1),b=o.getX(f+2);s=oa(this,r,e,n,c,d,u,v,w,b),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,x=h.length;m<x;m++){const f=h[m],g=r[f.materialIndex],v=Math.max(f.start,_.start),w=Math.min(l.count,Math.min(f.start+f.count,_.start+_.count));for(let b=v,T=w;b<T;b+=3){const S=b,p=b+1,y=b+2;s=oa(this,g,e,n,c,d,u,S,p,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const m=Math.max(0,_.start),x=Math.min(l.count,_.start+_.count);for(let f=m,g=x;f<g;f+=3){const v=f,w=f+1,b=f+2;s=oa(this,r,e,n,c,d,u,v,w,b),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}}function Ju(i,e,t,n,s,a,r,o){let l;if(e.side===Vt?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===ni,o),l===null)return null;ra.copy(o),ra.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ra);return c<t.near||c>t.far?null:{distance:c,point:ra.clone(),object:i}}function oa(i,e,t,n,s,a,r,o,l,c){i.getVertexAttribute("position",o,Qs),i.getVertexAttribute("position",l,ea),i.getVertexAttribute("position",c,ta);const d=Ju(i,e,t,n,Qs,ea,ta,Cl);if(d){const u=new z;Bn.getBarycoord(Cl,Qs,ea,ta,u),s&&(i.getVertexAttribute("uv",o,na),i.getVertexAttribute("uv",l,ia),i.getVertexAttribute("uv",c,sa),d.uv=new De().addScaledVector(na,u.x).addScaledVector(ia,u.y).addScaledVector(sa,u.z)),a&&(i.getVertexAttribute("uv1",o,na),i.getVertexAttribute("uv1",l,ia),i.getVertexAttribute("uv1",c,sa),d.uv1=new De().addScaledVector(na,u.x).addScaledVector(ia,u.y).addScaledVector(sa,u.z)),r&&(i.getVertexAttribute("normal",o,Tl),i.getVertexAttribute("normal",l,Al),i.getVertexAttribute("normal",c,Rl),d.normal=new z().addScaledVector(Tl,u.x).addScaledVector(Al,u.y).addScaledVector(Rl,u.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new z,materialIndex:0};Bn.getNormal(Qs,ea,ta,h.normal),d.face=h,d.barycoord=u}return d}class rd extends kt{constructor(e=null,t=1,n=1,s,a,r,o,l,c=mt,d=mt,u,h){super(null,r,o,l,c,d,s,a,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pl extends xn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gi=new et,Ll=new et,la=[],Il=new bi,Qu=new et,_s=new gt,xs=new Ei;class eh extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gi),Il.copy(e.boundingBox).applyMatrix4(Gi),this.boundingBox.union(Il)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gi),xs.copy(e.boundingSphere).applyMatrix4(Gi),this.boundingSphere.union(xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),e.ray.intersectsSphere(xs)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Gi),Ll.multiplyMatrices(n,Gi),_s.matrixWorld=Ll,_s.raycast(e,la);for(let r=0,o=la.length;r<o;r++){const l=la[r];l.instanceId=a,l.object=this,t.push(l)}la.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rd(new Float32Array(s*this.count),s,this.count,Ro,jt));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const fi=new Ei,th=new De(.5,.5),ca=new z;class Ds{constructor(e=new ei,t=new ei,n=new ei,s=new ei,a=new ei,r=new ei){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_n,n=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],d=a[4],u=a[5],h=a[6],_=a[7],m=a[8],x=a[9],f=a[10],g=a[11],v=a[12],w=a[13],b=a[14],T=a[15];if(s[0].setComponents(c-r,_-d,g-m,T-v).normalize(),s[1].setComponents(c+r,_+d,g+m,T+v).normalize(),s[2].setComponents(c+o,_+u,g+x,T+w).normalize(),s[3].setComponents(c-o,_-u,g-x,T-w).normalize(),n)s[4].setComponents(l,h,f,b).normalize(),s[5].setComponents(c-l,_-h,g-f,T-b).normalize();else if(s[4].setComponents(c-l,_-h,g-f,T-b).normalize(),t===_n)s[5].setComponents(c+l,_+h,g+f,T+b).normalize();else if(t===Is)s[5].setComponents(l,h,f,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){fi.center.set(0,0,0);const t=th.distanceTo(e.center);return fi.radius=.7071067811865476+t,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ca.x=s.normal.x>0?e.max.x:e.min.x,ca.y=s.normal.y>0?e.max.y:e.min.y,ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Dl=new et;class Uo{constructor(){this.coordinateSystem=_n,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];Dl.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ds),n[s].setFromProjectionMatrix(Dl,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ds),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Uo().copy(this)}}class od extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Oa=new z,ka=new z,Nl=new et,vs=new No,da=new Ei,Mr=new z,Ul=new z;class nh extends Lt{constructor(e=new It,t=new od){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Oa.fromBufferAttribute(t,s-1),ka.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Oa.distanceTo(ka);e.setAttribute("lineDistance",new _t(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),da.radius+=a,e.ray.intersectsSphere(da)===!1)return;Nl.copy(s).invert(),vs.copy(e.ray).applyMatrix4(Nl);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){const _=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let x=_,f=m-1;x<f;x+=c){const g=d.getX(x),v=d.getX(x+1),w=ua(this,e,vs,l,g,v,x);w&&t.push(w)}if(this.isLineLoop){const x=d.getX(m-1),f=d.getX(_),g=ua(this,e,vs,l,x,f,m-1);g&&t.push(g)}}else{const _=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let x=_,f=m-1;x<f;x+=c){const g=ua(this,e,vs,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){const x=ua(this,e,vs,l,m-1,_,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function ua(i,e,t,n,s,a,r){const o=i.geometry.attributes.position;if(Oa.fromBufferAttribute(o,s),ka.fromBufferAttribute(o,a),t.distanceSqToSegment(Oa,ka,Mr,Ul)>n)return;Mr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Mr);if(!(c<e.near||c>e.far))return{distance:c,point:Ul.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}class ld extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const zl=new et,yo=new No,ha=new Ei,fa=new z;class ih extends Lt{constructor(e=new It,t=new ld){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),ha.radius+=a,e.ray.intersectsSphere(ha)===!1)return;zl.copy(s).invert(),yo.copy(e.ray).applyMatrix4(zl);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const h=Math.max(0,r.start),_=Math.min(c.count,r.start+r.count);for(let m=h,x=_;m<x;m++){const f=c.getX(m);fa.fromBufferAttribute(u,f),Ol(fa,f,l,s,e,t,this)}}else{const h=Math.max(0,r.start),_=Math.min(u.count,r.start+r.count);for(let m=h,x=_;m<x;m++)fa.fromBufferAttribute(u,m),Ol(fa,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ol(i,e,t,n,s,a,r){const o=yo.distanceSqToPoint(i);if(o<t){const l=new z;yo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class cd extends kt{constructor(e=[],t=ii,n,s,a,r,o,l,c,d){super(e,t,n,s,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sh extends kt{constructor(e,t,n,s,a,r,o,l,c){super(e,t,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class is extends kt{constructor(e,t,n=Pn,s,a,r,o=mt,l=mt,c,d=qn,u=1){if(d!==qn&&d!==Fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,s,a,r,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class dd extends is{constructor(e,t=Pn,n=ii,s,a,r=mt,o=mt,l,c=qn){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,n,s,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ud extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class wi extends It{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],u=[];let h=0,_=0;m("z","y","x",-1,-1,n,t,e,r,a,0),m("z","y","x",1,-1,n,t,-e,r,a,1),m("x","z","y",1,1,e,n,t,s,r,2),m("x","z","y",1,-1,e,n,-t,s,r,3),m("x","y","z",1,-1,e,t,n,s,a,4),m("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(u,2));function m(x,f,g,v,w,b,T,S,p,y,C){const R=b/p,N=T/y,I=b/2,L=T/2,H=S/2,V=p+1,J=y+1;let B=0,Q=0;const X=new z;for(let q=0;q<J;q++){const re=q*N-L;for(let ve=0;ve<V;ve++){const Ne=ve*R-I;X[x]=Ne*v,X[f]=re*w,X[g]=H,c.push(X.x,X.y,X.z),X[x]=0,X[f]=0,X[g]=S>0?1:-1,d.push(X.x,X.y,X.z),u.push(ve/p),u.push(1-q/y),B+=1}}for(let q=0;q<y;q++)for(let re=0;re<p;re++){const ve=h+re+V*q,Ne=h+re+V*(q+1),Z=h+(re+1)+V*(q+1),me=h+(re+1)+V*q;l.push(ve,Ne,me),l.push(Ne,Z,me),Q+=6}o.addGroup(_,Q,C),_+=Q,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class rs extends It{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const d=[],u=[],h=[],_=[];let m=0;const x=[],f=n/2;let g=0;v(),r===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(_,2));function v(){const b=new z,T=new z;let S=0;const p=(t-e)/n;for(let y=0;y<=a;y++){const C=[],R=y/a,N=R*(t-e)+e;for(let I=0;I<=s;I++){const L=I/s,H=L*l+o,V=Math.sin(H),J=Math.cos(H);T.x=N*V,T.y=-R*n+f,T.z=N*J,u.push(T.x,T.y,T.z),b.set(V,p,J).normalize(),h.push(b.x,b.y,b.z),_.push(L,1-R),C.push(m++)}x.push(C)}for(let y=0;y<s;y++)for(let C=0;C<a;C++){const R=x[C][y],N=x[C+1][y],I=x[C+1][y+1],L=x[C][y+1];(e>0||C!==0)&&(d.push(R,N,L),S+=3),(t>0||C!==a-1)&&(d.push(N,I,L),S+=3)}c.addGroup(g,S,0),g+=S}function w(b){const T=m,S=new De,p=new z;let y=0;const C=b===!0?e:t,R=b===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,f*R,0),h.push(0,R,0),_.push(.5,.5),m++;const N=m;for(let I=0;I<=s;I++){const H=I/s*l+o,V=Math.cos(H),J=Math.sin(H);p.x=C*J,p.y=f*R,p.z=C*V,u.push(p.x,p.y,p.z),h.push(0,R,0),S.x=V*.5+.5,S.y=J*.5*R+.5,_.push(S.x,S.y),m++}for(let I=0;I<s;I++){const L=T+I,H=N+I;b===!0?d.push(H,H+1,L):d.push(H+1,H,L),y+=3}c.addGroup(g,y,b===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zo extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],r=[];o(s),c(n),d(),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(a.slice(),3)),this.setAttribute("uv",new _t(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const w=new z,b=new z,T=new z;for(let S=0;S<t.length;S+=3)_(t[S+0],w),_(t[S+1],b),_(t[S+2],T),l(w,b,T,v)}function l(v,w,b,T){const S=T+1,p=[];for(let y=0;y<=S;y++){p[y]=[];const C=v.clone().lerp(b,y/S),R=w.clone().lerp(b,y/S),N=S-y;for(let I=0;I<=N;I++)I===0&&y===S?p[y][I]=C:p[y][I]=C.clone().lerp(R,I/N)}for(let y=0;y<S;y++)for(let C=0;C<2*(S-y)-1;C++){const R=Math.floor(C/2);C%2===0?(h(p[y][R+1]),h(p[y+1][R]),h(p[y][R])):(h(p[y][R+1]),h(p[y+1][R+1]),h(p[y+1][R]))}}function c(v){const w=new z;for(let b=0;b<a.length;b+=3)w.x=a[b+0],w.y=a[b+1],w.z=a[b+2],w.normalize().multiplyScalar(v),a[b+0]=w.x,a[b+1]=w.y,a[b+2]=w.z}function d(){const v=new z;for(let w=0;w<a.length;w+=3){v.x=a[w+0],v.y=a[w+1],v.z=a[w+2];const b=f(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;r.push(b,1-T)}m(),u()}function u(){for(let v=0;v<r.length;v+=6){const w=r[v+0],b=r[v+2],T=r[v+4],S=Math.max(w,b,T),p=Math.min(w,b,T);S>.9&&p<.1&&(w<.2&&(r[v+0]+=1),b<.2&&(r[v+2]+=1),T<.2&&(r[v+4]+=1))}}function h(v){a.push(v.x,v.y,v.z)}function _(v,w){const b=v*3;w.x=e[b+0],w.y=e[b+1],w.z=e[b+2]}function m(){const v=new z,w=new z,b=new z,T=new z,S=new De,p=new De,y=new De;for(let C=0,R=0;C<a.length;C+=9,R+=6){v.set(a[C+0],a[C+1],a[C+2]),w.set(a[C+3],a[C+4],a[C+5]),b.set(a[C+6],a[C+7],a[C+8]),S.set(r[R+0],r[R+1]),p.set(r[R+2],r[R+3]),y.set(r[R+4],r[R+5]),T.copy(v).add(w).add(b).divideScalar(3);const N=f(T);x(S,R+0,v,N),x(p,R+2,w,N),x(y,R+4,b,N)}}function x(v,w,b,T){T<0&&v.x===1&&(r[w]=v.x-1),b.x===0&&b.z===0&&(r[w]=T/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zo(e.vertices,e.indices,e.radius,e.detail)}}class Ti extends zo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ti(e.radius,e.detail)}}class Tn extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,u=e/o,h=t/l,_=[],m=[],x=[],f=[];for(let g=0;g<d;g++){const v=g*h-r;for(let w=0;w<c;w++){const b=w*u-a;m.push(b,-v,0),x.push(0,0,1),f.push(w/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){const w=v+c*g,b=v+c*(g+1),T=v+1+c*(g+1),S=v+1+c*g;_.push(w,b,S),_.push(b,T,S)}this.setIndex(_),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.width,e.height,e.widthSegments,e.heightSegments)}}class zs extends It{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const d=[],u=new z,h=new z,_=[],m=[],x=[],f=[];for(let g=0;g<=n;g++){const v=[],w=g/n,b=r+w*o,T=e*Math.cos(b),S=Math.sqrt(e*e-T*T);let p=0;g===0&&r===0?p=.5/t:g===n&&l===Math.PI&&(p=-.5/t);for(let y=0;y<=t;y++){const C=y/t,R=s+C*a;u.x=-S*Math.cos(R),u.y=T,u.z=S*Math.sin(R),m.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),f.push(C+p,1-w),v.push(c++)}d.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){const w=d[g][v+1],b=d[g][v],T=d[g+1][v],S=d[g+1][v+1];(g!==0||r>0)&&_.push(w,b,S),(g!==n-1||l<Math.PI)&&_.push(b,T,S)}this.setIndex(_),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ss(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(kl(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kl(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Gt(i){const e={};for(let t=0;t<i.length;t++){const n=ss(i[t]);for(const s in n)e[s]=n[s]}return e}function kl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ah(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const rh={clone:ss,merge:Gt};var oh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class si extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oh,this.fragmentShader=lh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=ah(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new De().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ch extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ns extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dh extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class uh extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Oo extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class hh extends Oo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const br=new et,Fl=new z,Bl=new z;class fd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Fl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fl),Bl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){br.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(br,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===Is||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(br)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const pa=new z,ma=new Mi,Sn=new z;class pd extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pa,ma,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Sn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pa,ma,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Sn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Jn=new z,Gl=new De,Hl=new De;class on extends pd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,Gl,Hl),t.subVectors(Hl,Gl)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ja*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class fh extends fd{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}}class ph extends Oo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class md extends pd{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class mh extends fd{constructor(){super(new md(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vl extends Oo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Hi=-90,Vi=1;class ko extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(Hi,Vi,e,t);s.layers=this.layers,this.add(s);const a=new on(Hi,Vi,e,t);a.layers=this.layers,this.add(a);const r=new on(Hi,Vi,e,t);r.layers=this.layers,this.add(r);const o=new on(Hi,Vi,e,t);o.layers=this.layers,this.add(o);const l=new on(Hi,Vi,e,t);l.layers=this.layers,this.add(l);const c=new on(Hi,Vi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,_),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class gh extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Wl(i,e,t,n){const s=_h(n);switch(t){case Wc:return i*e;case Ro:return i*e/s.components*s.byteLength;case Co:return i*e/s.components*s.byteLength;case vi:return i*e*2/s.components*s.byteLength;case Po:return i*e*2/s.components*s.byteLength;case Xc:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case Lo:return i*e*4/s.components*s.byteLength;case Ea:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gr:case Vr:return Math.max(i,16)*Math.max(e,8)/4;case Br:case Hr:return Math.max(i,8)*Math.max(e,8)/2;case Wr:case Xr:case $r:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qr:case Pa:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case eo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case no:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case io:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case so:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ro:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case oo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case co:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case uo:case ho:case fo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case po:case mo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case La:case go:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _h(i){switch(i){case Zt:case Bc:return{byteLength:1,components:1};case Ls:case Gc:case Ln:return{byteLength:2,components:1};case To:case Ao:return{byteLength:2,components:4};case Pn:case wo:case jt:return{byteLength:4,components:1};case Hc:case Vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bo}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bo);function gd(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function xh(i){const e=new WeakMap;function t(l,c){const d=l.array,u=l.usage,h=d.byteLength,_=i.createBuffer();i.bindBuffer(c,_),i.bufferData(c,d,u),l.onUploadCallback();let m;if(d instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)m=i.HALF_FLOAT;else if(d instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=i.SHORT;else if(d instanceof Uint32Array)m=i.UNSIGNED_INT;else if(d instanceof Int32Array)m=i.INT;else if(d instanceof Int8Array)m=i.BYTE;else if(d instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,d){const u=c.array,h=c.updateRanges;if(i.bindBuffer(d,l),h.length===0)i.bufferSubData(d,0,u);else{h.sort(s);let _=0;for(let m=1;m<h.length;m++){const x=h[_],f=h[m];f.start<=x.start+x.count+1?x.count=Math.max(x.count,f.start+f.count-x.start):(++_,h[_]=f)}h.length=_+1;for(let m=0,x=h.length;m<x;m++){const f=h[m];i.bufferSubData(d,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:a,remove:r,update:o}}var vh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yh=`#ifdef USE_ALPHAHASH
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
#endif`,Sh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wh=`#ifdef USE_AOMAP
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
#endif`,Th=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ah=`#ifdef USE_BATCHING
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
#endif`,Rh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ch=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ph=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ih=`#ifdef USE_IRIDESCENCE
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
#endif`,Dh=`#ifdef USE_BUMPMAP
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
#endif`,Nh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hh=`#define PI 3.141592653589793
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
} // validated`,Vh=`vec3 transformedNormal = objectNormal;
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
#endif`,Wh=`#ifdef USE_DISPLACEMENTMAP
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
#endif`,$h=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zh=`#ifdef USE_ENVMAP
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
#endif`,jh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jh=`#ifdef USE_ENVMAP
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
#endif`,Qh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,tf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rf=`#ifdef USE_GRADIENTMAP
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
}`,of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,df=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,uf=`#ifdef USE_ANISOTROPY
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
#endif`,hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gf=`PhysicalMaterial material;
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
#endif`,_f=`uniform sampler2D dfgLUT;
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
}`,xf=`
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
#endif`,vf=`#if defined( RE_IndirectDiffuse )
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
#endif`,yf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ef=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Af=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cf=`#if defined( USE_POINTS_UV )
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
#endif`,Pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,If=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Df=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`#ifdef USE_MORPHTARGETS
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
#endif`,zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Of=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hf=`#ifdef USE_NORMALMAP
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
#endif`,Vf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sp=`float getShadowMask() {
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
}`,ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rp=`#ifdef USE_SKINNING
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
#endif`,op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lp=`#ifdef USE_SKINNING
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
#endif`,cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fp=`#ifdef USE_TRANSMISSION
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
#endif`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yp=`uniform sampler2D t2D;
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`uniform float backgroundBlurriness;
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ep=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`#include <common>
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
}`,Tp=`#if DEPTH_PACKING == 3200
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
}`,Ap=`#define DISTANCE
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
}`,Rp=`#define DISTANCE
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`uniform float scale;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Dp=`#include <common>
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
}`,Np=`uniform vec3 diffuse;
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
}`,Up=`#define LAMBERT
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
}`,zp=`#define LAMBERT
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
}`,Op=`#define MATCAP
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
}`,kp=`#define MATCAP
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
}`,Fp=`#define NORMAL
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
}`,Bp=`#define NORMAL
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
}`,Gp=`#define PHONG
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
}`,Hp=`#define PHONG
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
}`,Vp=`#define STANDARD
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
}`,Wp=`#define STANDARD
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
}`,Xp=`#define TOON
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
}`,qp=`#define TOON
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
}`,$p=`uniform float size;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,Zp=`uniform vec3 color;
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
}`,jp=`uniform float rotation;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:vh,alphahash_pars_fragment:yh,alphamap_fragment:Sh,alphamap_pars_fragment:Mh,alphatest_fragment:bh,alphatest_pars_fragment:Eh,aomap_fragment:wh,aomap_pars_fragment:Th,batching_pars_vertex:Ah,batching_vertex:Rh,begin_vertex:Ch,beginnormal_vertex:Ph,bsdfs:Lh,iridescence_fragment:Ih,bumpmap_pars_fragment:Dh,clipping_planes_fragment:Nh,clipping_planes_pars_fragment:Uh,clipping_planes_pars_vertex:zh,clipping_planes_vertex:Oh,color_fragment:kh,color_pars_fragment:Fh,color_pars_vertex:Bh,color_vertex:Gh,common:Hh,defaultnormal_vertex:Vh,displacementmap_pars_vertex:Wh,displacementmap_vertex:Xh,emissivemap_fragment:qh,emissivemap_pars_fragment:$h,colorspace_fragment:Yh,colorspace_pars_fragment:Kh,envmap_fragment:Zh,envmap_common_pars_fragment:jh,envmap_pars_fragment:Jh,envmap_pars_vertex:Qh,envmap_physical_pars_fragment:uf,envmap_vertex:ef,fog_vertex:tf,fog_pars_vertex:nf,fog_fragment:sf,fog_pars_fragment:af,gradientmap_pars_fragment:rf,lightmap_pars_fragment:of,lights_lambert_fragment:lf,lights_lambert_pars_fragment:cf,lights_pars_begin:df,lights_toon_fragment:hf,lights_toon_pars_fragment:ff,lights_phong_fragment:pf,lights_phong_pars_fragment:mf,lights_physical_fragment:gf,lights_physical_pars_fragment:_f,lights_fragment_begin:xf,lights_fragment_maps:vf,lights_fragment_end:yf,lightprobes_pars_fragment:Sf,logdepthbuf_fragment:Mf,logdepthbuf_pars_fragment:bf,logdepthbuf_pars_vertex:Ef,logdepthbuf_vertex:wf,map_fragment:Tf,map_pars_fragment:Af,map_particle_fragment:Rf,map_particle_pars_fragment:Cf,metalnessmap_fragment:Pf,metalnessmap_pars_fragment:Lf,morphinstance_vertex:If,morphcolor_vertex:Df,morphnormal_vertex:Nf,morphtarget_pars_vertex:Uf,morphtarget_vertex:zf,normal_fragment_begin:Of,normal_fragment_maps:kf,normal_pars_fragment:Ff,normal_pars_vertex:Bf,normal_vertex:Gf,normalmap_pars_fragment:Hf,clearcoat_normal_fragment_begin:Vf,clearcoat_normal_fragment_maps:Wf,clearcoat_pars_fragment:Xf,iridescence_pars_fragment:qf,opaque_fragment:$f,packing:Yf,premultiplied_alpha_fragment:Kf,project_vertex:Zf,dithering_fragment:jf,dithering_pars_fragment:Jf,roughnessmap_fragment:Qf,roughnessmap_pars_fragment:ep,shadowmap_pars_fragment:tp,shadowmap_pars_vertex:np,shadowmap_vertex:ip,shadowmask_pars_fragment:sp,skinbase_vertex:ap,skinning_pars_vertex:rp,skinning_vertex:op,skinnormal_vertex:lp,specularmap_fragment:cp,specularmap_pars_fragment:dp,tonemapping_fragment:up,tonemapping_pars_fragment:hp,transmission_fragment:fp,transmission_pars_fragment:pp,uv_pars_fragment:mp,uv_pars_vertex:gp,uv_vertex:_p,worldpos_vertex:xp,background_vert:vp,background_frag:yp,backgroundCube_vert:Sp,backgroundCube_frag:Mp,cube_vert:bp,cube_frag:Ep,depth_vert:wp,depth_frag:Tp,distance_vert:Ap,distance_frag:Rp,equirect_vert:Cp,equirect_frag:Pp,linedashed_vert:Lp,linedashed_frag:Ip,meshbasic_vert:Dp,meshbasic_frag:Np,meshlambert_vert:Up,meshlambert_frag:zp,meshmatcap_vert:Op,meshmatcap_frag:kp,meshnormal_vert:Fp,meshnormal_frag:Bp,meshphong_vert:Gp,meshphong_frag:Hp,meshphysical_vert:Vp,meshphysical_frag:Wp,meshtoon_vert:Xp,meshtoon_frag:qp,points_vert:$p,points_frag:Yp,shadow_vert:Kp,shadow_frag:Zp,sprite_vert:jp,sprite_frag:Jp};class Fo extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new cd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wi(5,5,5),a=new si({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Zi});a.uniforms.tEquirect.value=t;const r=new gt(s,a),o=t.minFilter;return t.minFilter===ts&&(t.minFilter=Xt),new ko(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}class _d{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ko(1,10,null),this._boxMesh=new gt(new wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ii||e.mapping===xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ql(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xl(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ql(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Fa(i,e,t){return new Fo(i,{minFilter:ts,generateMipmaps:e,type:Ln,colorSpace:Ia,depthBuffer:t})}function os(i,e,t){return new si({name:i,uniforms:e,vertexShader:He.cube_vert,fragmentShader:t,side:Vt,blending:Zi,depthTest:!1,depthWrite:!1})}function Xl(i){return os(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ql(i){return os(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Qp=256,$l=256,em=512;class tm{constructor(e){this._cubeMapGenerator=new _d(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(vo(6/a),16),Qp),o=Math.min(2*r,$l),l=2/o,c=2/r,d=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Fa(r,!1,!1),n.texture.minFilter=Xt);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=nm());const h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=r>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===ii||e.mapping===xi?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(vo(s),$l),em);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fa(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function nm(){return os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const pe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},En={basic:{uniforms:Gt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Gt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Gt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Gt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Gt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Gt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Gt([pe.points,pe.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Gt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Gt([pe.common,pe.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Gt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Gt([pe.sprite,pe.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:Gt([pe.common,pe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:Gt([pe.lights,pe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};En.physical={uniforms:Gt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const ga={r:0,b:0,g:0},im=new et,xd=new Oe;xd.set(-1,0,0,0,1,0,0,0,1);function sm(i,e,t,n,s,a){const r=new Fe(0);let o=s===!0?0:1,l,c,d=null,u=0,h=null,_=new WeakMap,m=null;function x(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){const p=S.mapping;(p===ii||p===xi||p===Ma||p===ba)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(T):S=e.get(S)}return S}function f(T){const S=T.background;let p=_.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},_.set(T,p));const y=T.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==y){const C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new tm(i)),p.renderTarget=m.fromTexture(S,y,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function g(T){let S=!1;const p=x(T);p===null?w(r,o):p&&p.isColor&&(w(p,1),S=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,S){const p=x(S);p&&p.isCubeTexture?(c===void 0&&(c=new gt(new wi(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:ss(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(im.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xd),c.material.toneMapped=Ke.getTransfer(p.colorSpace)!==nt,(d!==p||u!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=p,u=p.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new gt(new Tn(2,2),new si({name:"BackgroundMaterial",uniforms:ss(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(p.colorSpace)!==nt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(d!==p||u!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=p,u=p.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,S){T.getRGB(ga,hd(i)),t.buffers.color.setClear(ga.r,ga.g,ga.b,S,a)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),_=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return r},setClearColor:function(T,S=1){r.set(T),o=S,w(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(r,o)},render:g,addToRenderList:v,dispose:b}}function am(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let a=s,r=!1;function o(N,I,L,H,V){let J=!1;const B=u(N,H,L,I);a!==B&&(a=B,c(a.object)),J=_(N,H,L,V),J&&m(N,H,L,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,b(N,I,L,H),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function d(N){return i.deleteVertexArray(N)}function u(N,I,L,H){const V=H.wireframe===!0;let J=n[I.id];J===void 0&&(J={},n[I.id]=J);const B=N.isInstancedMesh===!0?N.id:0;let Q=J[B];Q===void 0&&(Q={},J[B]=Q);let X=Q[L.id];X===void 0&&(X={},Q[L.id]=X);let q=X[V];return q===void 0&&(q=h(l()),X[V]=q),q}function h(N){const I=[],L=[],H=[];for(let V=0;V<t;V++)I[V]=0,L[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:H,object:N,attributes:{},index:null}}function _(N,I,L,H){const V=a.attributes,J=I.attributes;let B=0;const Q=L.getAttributes();for(const X in Q)if(Q[X].location>=0){const re=V[X];let ve=J[X];if(ve===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ve=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ve=N.instanceColor)),re===void 0||re.attribute!==ve||ve&&re.data!==ve.data)return!0;B++}return a.attributesNum!==B||a.index!==H}function m(N,I,L,H){const V={},J=I.attributes;let B=0;const Q=L.getAttributes();for(const X in Q)if(Q[X].location>=0){let re=J[X];re===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(re=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(re=N.instanceColor));const ve={};ve.attribute=re,re&&re.data&&(ve.data=re.data),V[X]=ve,B++}a.attributes=V,a.attributesNum=B,a.index=H}function x(){const N=a.newAttributes;for(let I=0,L=N.length;I<L;I++)N[I]=0}function f(N){g(N,0)}function g(N,I){const L=a.newAttributes,H=a.enabledAttributes,V=a.attributeDivisors;L[N]=1,H[N]===0&&(i.enableVertexAttribArray(N),H[N]=1),V[N]!==I&&(i.vertexAttribDivisor(N,I),V[N]=I)}function v(){const N=a.newAttributes,I=a.enabledAttributes;for(let L=0,H=I.length;L<H;L++)I[L]!==N[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function w(N,I,L,H,V,J,B){B===!0?i.vertexAttribIPointer(N,I,L,V,J):i.vertexAttribPointer(N,I,L,H,V,J)}function b(N,I,L,H){x();const V=H.attributes,J=L.getAttributes(),B=I.defaultAttributeValues;for(const Q in J){const X=J[Q];if(X.location>=0){let q=V[Q];if(q===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),q!==void 0){const re=q.normalized,ve=q.itemSize,Ne=e.get(q);if(Ne===void 0)continue;const Z=Ne.buffer,me=Ne.type,Se=Ne.bytesPerElement,Re=me===i.INT||me===i.UNSIGNED_INT||q.gpuType===wo;if(q.isInterleavedBufferAttribute){const ge=q.data,ke=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,xt=q.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ce=0;Ce<X.locationSize;Ce++)g(X.location+Ce,ge.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ce=0;Ce<X.locationSize;Ce++)f(X.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ce=0;Ce<X.locationSize;Ce++)w(X.location+Ce,ve/X.locationSize,me,re,ke*Se,(xt+ve/X.locationSize*Ce)*Se,Re)}else{if(q.isInstancedBufferAttribute){for(let ge=0;ge<X.locationSize;ge++)g(X.location+ge,q.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ge=0;ge<X.locationSize;ge++)f(X.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ge=0;ge<X.locationSize;ge++)w(X.location+ge,ve/X.locationSize,me,re,ve*Se,ve/X.locationSize*ge*Se,Re)}}else if(B!==void 0){const re=B[Q];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(X.location,re);break;case 3:i.vertexAttrib3fv(X.location,re);break;case 4:i.vertexAttrib4fv(X.location,re);break;default:i.vertexAttrib1fv(X.location,re)}}}}v()}function T(){C();for(const N in n){const I=n[N];for(const L in I){const H=I[L];for(const V in H){const J=H[V];for(const B in J)d(J[B].object),delete J[B];delete H[V]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;const I=n[N.id];for(const L in I){const H=I[L];for(const V in H){const J=H[V];for(const B in J)d(J[B].object),delete J[B];delete H[V]}}delete n[N.id]}function p(N){for(const I in n){const L=n[I];for(const H in L){const V=L[H];if(V[N.id]===void 0)continue;const J=V[N.id];for(const B in J)d(J[B].object),delete J[B];delete V[N.id]}}}function y(N){for(const I in n){const L=n[I],H=N.isInstancedMesh===!0?N.id:0,V=L[H];if(V!==void 0){for(const J in V){const B=V[J];for(const Q in B)d(B[Q].object),delete B[Q];delete V[J]}delete L[H],Object.keys(L).length===0&&delete n[I]}}}function C(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:f,disableUnusedAttributes:v}}function rm(i,e,t){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let _=0;_<d;_++)h+=c[_];t.update(h,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function om(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(p){return!(p!==wn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){const y=p===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Zt&&p!==jt&&!y&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(Ue("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:_,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:b,maxSamples:T,samples:S}}function lm(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new ei,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const _=u.length!==0||h||n!==0||s;return s=h,n=u.length,_},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,_){const m=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||a&&!f)a?d(null):c();else{const v=a?0:n,w=v*4;let b=g.clippingState||null;l.value=b,b=d(m,h,w,_);for(let T=0;T!==w;++T)b[T]=t[T];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,_,m){const x=u!==null?u.length:0;let f=null;if(x!==0){if(f=l.value,m!==!0||f===null){const g=_+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<g)&&(f=new Float32Array(g));for(let w=0,b=_;w!==x;++w,b+=4)r.copy(u[w]).applyMatrix4(v,o),r.normal.toArray(f,b),f[b+3]=r.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}const Yl=256,cm=3,dm=20,vd=256,yd=16,um=3,hm=new z,fm=new Fe;class Ba{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _d(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){const{size:r=256,position:o=hm}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,h=l.autoClearColor,_=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(fm));const f=new ko(n,s,d);return f.position.copy(o),f.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=_,l.autoClearStencil=m,e.background=x,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yl,vo(e))}_fromTexture(e,t){e.mapping===ii||e.mapping===xi?this._setSize(e.image.length===0?Yl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Fa(e,!1,!1),n=Math.log2(e)-cm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fa(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=pm(),this._integrationMaterial=mm());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/yd);for(let r=0;r<=n;r++){const o=Ba.lodToRoughness(r,n);if(r>n-um)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(vd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gm());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,n)}}function pm(){return os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vd}u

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
	`)}function mm(){return os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yd}},`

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
	`)}function gm(){return os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dm}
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
	`)}function _m(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,_=!1){return h==null?null:_?r(h):a(h)}function a(h){if(h&&h.isTexture){const _=h.mapping;if(_===Ma||_===ba)if(e.has(h)){const m=e.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const x=new Fo(m.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const _=h.mapping,m=_===Ma||_===ba,x=_===ii||_===xi;if(m||x){let f=t.get(h);const g=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Ba(i)),f=m?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{const v=h.image;return m&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Ba(i)),f=m?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",d),f.texture):null}}}return h}function o(h,_){return _===Ma?h.mapping=ii:_===ba&&(h.mapping=xi),h}function l(h){let _=0;const m=6;for(let x=0;x<m;x++)h[x]!==void 0&&_++;return _===m}function c(h){const _=h.target;_.removeEventListener("dispose",c);const m=e.get(_);m!==void 0&&(e.delete(_),m.dispose())}function d(h){const _=h.target;_.removeEventListener("dispose",d);const m=t.get(_);m!==void 0&&(t.delete(_),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function xm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Hn("WebGLRenderer: "+n+" extension not supported."),s}}}function vm(i,e,t,n){const s={},a=new WeakMap,r=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const f in m.attributes)e.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete s[m.id],r.unregister(m);const x=a.get(m);x&&(e.remove(x),a.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),t.memory.geometries++),x}function d(m){const x=m.attributes;for(const f in x)e.update(x[f],i.ARRAY_BUFFER)}function u(m){const x=m.index,f=m.attributes.position;let g=0;if(f===void 0)return;const v=x!==null?x.count:f.count-1,w=f.count>=65535?id:nd,b=new w(Math.ceil(v/3)*6,1),T=b.array;if(x!==null){const p=x.array;g=x.version;for(let y=0,C=0;y<v;y+=3){const R=p[y+0],N=p[y+1],I=p[y+2];T[C++]=R,T[C++]=N,T[C++]=N,T[C++]=I,T[C++]=I,T[C++]=R}}else{g=f.version;for(let p=0,y=0;p<v;p+=3){const C=p+0,R=p+1,N=p+2;T[y++]=C,T[y++]=R,T[y++]=R,T[y++]=N,T[y++]=N,T[y++]=C}}b.version=g;const S=a.get(m);S&&e.remove(S),a.set(m,b)}function h(m){const x=a.get(m);if(x){const f=m.index;f!==null&&x.version<f.version&&u(m)}else u(m);return a.get(m)}function _(){for(const m in s){const x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:d,getWireframeAttribute:h,dispose:_}}function ym(i,e,t){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,h){i.drawElements(n,h,a,u*r),t.update(h,n,1)}function c(u,h,_){_!==0&&(i.drawElementsInstanced(n,h,a,u*r,_),t.update(h,n,_))}function d(u,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,u,0,_);let x=0;for(let f=0;f<_;f++)x+=h[f];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Sm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:Je("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Mm(i,e,t){const n=new WeakMap,s=new lt;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let R=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var _=R;h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let b=0;m===!0&&(b=1),x===!0&&(b=2),f===!0&&(b=3);let T=o.attributes.position.count*b,S=1;T>e.maxTextureSize&&(S=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const p=new Float32Array(T*S*4*u),y=new Qc(p,T,S,u);y.type=jt,y.needsUpdate=!0;const C=b*4;for(let N=0;N<u;N++){const I=g[N],L=v[N],H=w[N],V=T*S*4*N;for(let J=0;J<I.count;J++){const B=J*C;m===!0&&(s.fromBufferAttribute(I,J),p[V+B+0]=s.x,p[V+B+1]=s.y,p[V+B+2]=s.z,p[V+B+3]=0),x===!0&&(s.fromBufferAttribute(L,J),p[V+B+4]=s.x,p[V+B+5]=s.y,p[V+B+6]=s.z,p[V+B+7]=0),f===!0&&(s.fromBufferAttribute(H,J),p[V+B+8]=s.x,p[V+B+9]=s.y,p[V+B+10]=s.z,p[V+B+11]=H.itemSize===4?s.w:1)}}h={count:u,texture:y,size:new De(T,S)},n.set(o,h),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let m=0;for(let f=0;f<c.length;f++)m+=c[f];const x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:a}}function bm(i,e,t,n,s){let a=new WeakMap;function r(c){const d=s.render.frame,u=c.geometry,h=e.get(c,u);if(a.get(h)!==d&&(e.update(h),a.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){const _=c.skeleton;a.get(_)!==d&&(_.update(),a.set(_,d))}return h}function o(){a=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}const Em={[Dc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[Eo]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[kc]:"NEUTRAL_TONE_MAPPING",[zc]:"CUSTOM_TONE_MAPPING"};function wm(i,e,t,n,s,a){const r=new Rn(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new It;d.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new _t([0,2,0,0,2,0],2));const u=new ch({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new gt(d,u),_=new md(-1,1,1,-1,0,1);let m=null,x=null,f=!1,g,v=null,w=[],b=!1,T=performance.now();this.setSize=function(S,p){r.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let y=0;y<w.length;y++){const C=w[y];C.setSize&&C.setSize(S,p)}},this.setEffects=function(S){w=S,b=w.length>0&&w[0].isRenderPass===!0;const p=r.width,y=r.height;w.length>0&&o===null&&(o=new Rn(p,y,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(p,y,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&w.some(R=>R.needsDepthTexture===!0);C!==(r.depthTexture!==null)&&(C===!0&&c===null&&(c=new is(p,y),a===!0&&(c.format=Fn,c.type=ns)),r.dispose(),r.depthTexture=C?c:null,r.resolveDepthBuffer=C,r.storeMultisampledDepthBuffer=C);for(let R=0;R<w.length;R++){const N=w[R];N.setSize&&N.setSize(p,y),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,p){if(f||S.toneMapping===Vn&&w.length===0)return!1;if(v=p,p!==null){const y=p.width,C=p.height;(r.width!==y||r.height!==C)&&this.setSize(y,C)}return b===!1&&S.setRenderTarget(r),g=S.toneMapping,S.toneMapping=Vn,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=g,f=!0;const p=performance.now(),y=(p-T)/1e3;T=p;let C=r,R=o;for(let N=0;N<w.length;N++){const I=w[N];I.enabled!==!1&&(I.render(S,R,C,y),I.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(m!==S.outputColorSpace||x!==S.toneMapping){m=S.outputColorSpace,x=S.toneMapping,u.defines={},Ke.getTransfer(m)===nt&&(u.defines.SRGB_TRANSFER="");const N=Em[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(v),S.render(h,_),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}const Sd=new kt,Md=new is(1,1),bd=new dd(1),Ed=new Qc,wd=new Nu,Td=new cd,Kl=[],Zl=[],jl=new Float32Array(16),Jl=new Float32Array(9),Ql=new Float32Array(4);function ls(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=Kl[s];if(a===void 0&&(a=new Float32Array(s),Kl[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wa(i,e){let t=Zl[e];t===void 0&&(t=new Int32Array(e),Zl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Am(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function Rm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function Cm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function Pm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,n))return;Ql.set(n),i.uniformMatrix2fv(this.addr,!1,Ql),Et(t,n)}}function Lm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,n))return;Jl.set(n),i.uniformMatrix3fv(this.addr,!1,Jl),Et(t,n)}}function Im(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,n))return;jl.set(n),i.uniformMatrix4fv(this.addr,!1,jl),Et(t,n)}}function Dm(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Nm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function Um(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function Om(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function Fm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function Bm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function Xa(i){return i.version===0&&(i.compareFunction=Yc,i.needsUpdate=!0),i}function Gm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Xa(Md):a=Sd,t.setTexture2D(e||a,s)}function Hm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wd,s)}function Vm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xa(bd):a=Td,t.setTextureCube(e||a,s)}function Wm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ed,s)}function Xm(i){switch(i){case 5126:return Tm;case 35664:return Am;case 35665:return Rm;case 35666:return Cm;case 35674:return Pm;case 35675:return Lm;case 35676:return Im;case 5124:case 35670:return Dm;case 35667:case 35671:return Nm;case 35668:case 35672:return Um;case 35669:case 35673:return zm;case 5125:return Om;case 36294:return km;case 36295:return Fm;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Vm;case 36289:case 36303:case 36311:case 36292:return Wm}}function qm(i,e){i.uniform1fv(this.addr,e)}function $m(i,e){const t=ls(e,this.size,2);i.uniform2fv(this.addr,t)}function Ym(i,e){const t=ls(e,this.size,3);i.uniform3fv(this.addr,t)}function Km(i,e){const t=ls(e,this.size,4);i.uniform4fv(this.addr,t)}function Zm(i,e){const t=ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jm(i,e){const t=ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jm(i,e){const t=ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qm(i,e){i.uniform1iv(this.addr,e)}function e0(i,e){i.uniform2iv(this.addr,e)}function t0(i,e){i.uniform3iv(this.addr,e)}function n0(i,e){i.uniform4iv(this.addr,e)}function i0(i,e){i.uniform1uiv(this.addr,e)}function s0(i,e){i.uniform2uiv(this.addr,e)}function a0(i,e){i.uniform3uiv(this.addr,e)}function r0(i,e){i.uniform4uiv(this.addr,e)}function o0(i,e,t){const n=this.cache,s=e.length,a=Wa(t,s);bt(n,a)||(i.uniform1iv(this.addr,a),Et(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Xa(Md):r=Sd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function l0(i,e,t){const n=this.cache,s=e.length,a=Wa(t,s);bt(n,a)||(i.uniform1iv(this.addr,a),Et(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||wd,a[r])}function c0(i,e,t){const n=this.cache,s=e.length,a=Wa(t,s);bt(n,a)||(i.uniform1iv(this.addr,a),Et(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xa(bd):r=Td;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function d0(i,e,t){const n=this.cache,s=e.length,a=Wa(t,s);bt(n,a)||(i.uniform1iv(this.addr,a),Et(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Ed,a[r])}function u0(i){switch(i){case 5126:return qm;case 35664:return $m;case 35665:return Ym;case 35666:return Km;case 35674:return Zm;case 35675:return jm;case 35676:return Jm;case 5124:case 35670:return Qm;case 35667:case 35671:return e0;case 35668:case 35672:return t0;case 35669:case 35673:return n0;case 5125:return i0;case 36294:return s0;case 36295:return a0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return d0}}class h0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xm(t.type)}}class f0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u0(t.type)}}class p0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const Er=/(\w+)(\])?(\[|\.)?/g;function ec(i,e){i.seq.push(e),i.map[e.id]=e}function m0(i,e,t){const n=i.name,s=n.length;for(Er.lastIndex=0;;){const a=Er.exec(n),r=Er.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){ec(t,c===void 0?new h0(o,i,e):new f0(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new p0(o),ec(t,u)),t=u}}}class Ra{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);m0(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function tc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const g0=37297;let _0=0;function x0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const nc=new Oe;function v0(i){Ke._getMatrix(nc,Ke.workingColorSpace,i);const e=`mat3( ${nc.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Da:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ic(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+x0(i.getShaderSource(e),o)}else return a}function y0(i,e){const t=v0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const S0={[Dc]:"Linear",[Nc]:"Reinhard",[Uc]:"Cineon",[Eo]:"ACESFilmic",[Oc]:"AgX",[kc]:"Neutral",[zc]:"Custom"};function M0(i,e){const t=S0[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _a=new z;function b0(){Ke.getLuminanceCoefficients(_a);const i=_a.x.toFixed(4),e=_a.y.toFixed(4),t=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function w0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function ws(i){return i!==""}function sc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ac(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const A0=/^[ \t]*#include +<([\w\d./]+)>/gm;function So(i){return i.replace(A0,R0)}function R0(i,e){const t=He[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return So(t)}const C0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rc(i){return i.replace(C0,P0)}function P0(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function oc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const L0={[Sa]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function I0(i){return L0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const D0={[xi]:"ENVMAP_MODE_REFRACTION"};function N0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":D0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const U0={[Ic]:"ENVMAP_BLENDING_MULTIPLY",[fu]:"ENVMAP_BLENDING_MIX",[pu]:"ENVMAP_BLENDING_ADD"};function z0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":U0[i.combine]||"ENVMAP_BLENDING_NONE"}function O0(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=I0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=N0(t),u=z0(t),h=E0(t),_=w0(a),m=s.createProgram();let x,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ws).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ws).join(`
`),f.length>0&&(f+=`
`)):(x=[oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),f=[oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?He.tonemapping_pars_fragment:"",t.toneMapping!==Vn?M0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,y0("linearToOutputTexel",t.outputColorSpace),b0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ws).join(`
`)),r=So(r),r=sc(r,t),r=ac(r,t),o=So(o),o=sc(o,t),o=ac(o,t),r=rc(r),o=rc(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=g+x+r,w=g+f+o,b=tc(s,s.VERTEX_SHADER,v),T=tc(s,s.FRAGMENT_SHADER,w);s.attachShader(m,b),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(R){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(T)||"",H=N.trim(),V=I.trim(),J=L.trim();let B=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,T);else{const X=ic(s,b,"vertex"),q=ic(s,T,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+X+`
`+q)}else H!==""?Ue("WebGLProgram: Program Info Log:",H):(V===""||J==="")&&(Q=!1);Q&&(R.diagnostics={runnable:B,programLog:H,vertexShader:{log:V,prefix:x},fragmentShader:{log:J,prefix:f}})}s.deleteShader(b),s.deleteShader(T),p=new Ra(s,m),y=T0(s,m)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,g0)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=T,this}let k0=0;class F0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new B0(e),t.set(e,n)),n}}class B0{constructor(e){this.id=k0++,this.code=e,this.usedTimes=0}}function G0(i){return i===vi||i===Pa||i===La}function H0(i,e,t,n,s,a){const r=new ed,o=new F0,l=new Set,c=[],d=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,y,C,R,N,I){const L=R.fog,H=N.geometry,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,B=e.get(p.envMap||V,J),Q=h[p.type];let X=n.precision;p.precision!==null&&(X=n.getMaxPrecision(p.precision),X!==p.precision&&Ue("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));const q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,re=q!==void 0?q.length:0;let ve=0;H.morphAttributes.position!==void 0&&(ve=1),H.morphAttributes.normal!==void 0&&(ve=2),H.morphAttributes.color!==void 0&&(ve=3);let Ne,Z,me,Se;if(Q){const fe=En[Q];Ne=fe.vertexShader,Z=fe.fragmentShader}else{Ne=p.vertexShader,Z=p.fragmentShader;const fe=o.getVertexShaderStage(p),Ge=o.getFragmentShaderStage(p);o.update(p,fe,Ge),me=fe.id,Se=Ge.id}const Re=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),ke=N.isInstancedMesh===!0,xt=N.isBatchedMesh===!0,Ce=!!p.map,tt=!!p.matcap,ct=!!B,We=ct&&B.isPMREMTexture===!0,At=!!p.aoMap,ft=!!p.lightMap,en=!!p.bumpMap&&p.wireframe===!1,dt=!!p.normalMap,ln=!!p.displacementMap,Rt=!!p.emissiveMap,$t=!!p.metalnessMap,tn=!!p.roughnessMap,nn=p.anisotropy>0,U=p.clearcoat>0,sn=p.diffuseRoughness>0,ut=p.dispersion>0,ht=p.retroreflectivity>0,oe=p.iridescence>0,St=p.sheen>0,Pe=p.transmission>0,ze=nn&&!!p.anisotropyMap,A=U&&!!p.clearcoatMap,M=U&&!!p.clearcoatNormalMap,k=U&&!!p.clearcoatRoughnessMap,ee=sn&&!!p.diffuseRoughnessMap,j=oe&&!!p.iridescenceMap,se=oe&&!!p.iridescenceThicknessMap,le=St&&!!p.sheenColorMap,Y=St&&!!p.sheenRoughnessMap,K=!!p.specularMap,ae=!!p.specularColorMap,ye=!!p.specularIntensityMap,P=Pe&&!!p.transmissionMap,$=Pe&&!!p.thicknessMap,te=!!p.gradientMap,ie=!!p.alphaMap,ue=p.alphaTest>0,he=!!p.alphaHash,Le=!!p.extensions;let ne=Vn;p.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ne=i.toneMapping);const Be=We?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,we={shaderID:Q,shaderType:p.type,shaderName:p.name,vertexShader:Ne,fragmentShader:Z,defines:p.defines,customVertexShaderID:me,customFragmentShaderID:Se,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:xt,batchingColor:xt&&N._colorsTexture!==null,instancing:ke,instancingColor:ke&&N.instanceColor!==null,instancingMorph:ke&&N.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ce,matcap:tt,envMap:ct,envMapMode:ct&&B.mapping,envMapPMREM:We,envMapMaxLod:We?Be.length-1:null,envMapSize:We?Be[0].width:null,aoMap:At,lightMap:ft,bumpMap:en,normalMap:dt,displacementMap:ln,emissiveMap:Rt,normalMapObjectSpace:dt&&p.normalMapType===_u,normalMapTangentSpace:dt&&p.normalMapType===_o,packedNormalMap:dt&&p.normalMapType===_o&&G0(p.normalMap.format),metalnessMap:$t,roughnessMap:tn,anisotropy:nn,anisotropyMap:ze,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:sn,diffuseRoughnessMap:ee,dispersion:ut,retroreflection:ht,iridescence:oe,iridescenceMap:j,iridescenceThicknessMap:se,sheen:St,sheenColorMap:le,sheenRoughnessMap:Y,specularMap:K,specularColorMap:ae,specularIntensityMap:ye,transmission:Pe,transmissionMap:P,thicknessMap:$,gradientMap:te,opaque:p.transparent===!1&&p.blending===Rs&&p.alphaToCoverage===!1,alphaMap:ie,alphaTest:ue,alphaHash:he,combine:p.combine,mapUv:Ce&&_(p.map.channel),aoMapUv:At&&_(p.aoMap.channel),lightMapUv:ft&&_(p.lightMap.channel),bumpMapUv:en&&_(p.bumpMap.channel),normalMapUv:dt&&_(p.normalMap.channel),displacementMapUv:ln&&_(p.displacementMap.channel),emissiveMapUv:Rt&&_(p.emissiveMap.channel),metalnessMapUv:$t&&_(p.metalnessMap.channel),roughnessMapUv:tn&&_(p.roughnessMap.channel),anisotropyMapUv:ze&&_(p.anisotropyMap.channel),clearcoatMapUv:A&&_(p.clearcoatMap.channel),clearcoatNormalMapUv:M&&_(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&_(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&_(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&_(p.iridescenceMap.channel),iridescenceThicknessMapUv:se&&_(p.iridescenceThicknessMap.channel),sheenColorMapUv:le&&_(p.sheenColorMap.channel),sheenRoughnessMapUv:Y&&_(p.sheenRoughnessMap.channel),specularMapUv:K&&_(p.specularMap.channel),specularColorMapUv:ae&&_(p.specularColorMap.channel),specularIntensityMapUv:ye&&_(p.specularIntensityMap.channel),transmissionMapUv:P&&_(p.transmissionMap.channel),thicknessMapUv:$&&_(p.thicknessMap.channel),alphaMapUv:ie&&_(p.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(dt||nn),vertexNormals:!!H.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(Ce||ie),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||H.attributes.normal===void 0&&dt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ve,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(fe=>fe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ce&&p.map.isVideoTexture===!0&&Ke.getTransfer(p.map.colorSpace)===nt,decodeVideoTextureEmissive:Rt&&p.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(p.emissiveMap.colorSpace)===nt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===gn,flipSided:p.side===Vt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Le&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&p.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function x(p){const y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(const C in p.defines)y.push(C),y.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(f(y,p),g(y,p)),y.push(p.customProgramCacheKey),y.join()}function f(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function g(p,y){r.disableAll(),y.instancing&&r.enable(0),y.instancingColor&&r.enable(1),y.instancingMorph&&r.enable(2),y.matcap&&r.enable(3),y.envMap&&r.enable(4),y.normalMapObjectSpace&&r.enable(5),y.normalMapTangentSpace&&r.enable(6),y.clearcoat&&r.enable(7),y.iridescence&&r.enable(8),y.alphaTest&&r.enable(9),y.vertexColors&&r.enable(10),y.vertexAlphas&&r.enable(11),y.vertexUv1s&&r.enable(12),y.vertexUv2s&&r.enable(13),y.vertexUv3s&&r.enable(14),y.vertexTangents&&r.enable(15),y.anisotropy&&r.enable(16),y.alphaHash&&r.enable(17),y.batching&&r.enable(18),y.dispersion&&r.enable(19),y.retroreflection&&r.enable(24),y.diffuseRoughness&&r.enable(25),y.batchingColor&&r.enable(20),y.gradientMap&&r.enable(21),y.packedNormalMap&&r.enable(22),y.vertexNormals&&r.enable(23),p.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),y.numLightProbeGrids>0&&r.enable(22),y.hasPositionAttribute&&r.enable(23),p.push(r.mask)}function v(p){const y=h[p.type];let C;if(y){const R=En[y];C=rh.clone(R.uniforms)}else C=p.uniforms;return C}function w(p,y){let C=d.get(y);return C!==void 0?++C.usedTimes:(C=new O0(i,y,p,s),c.push(C),d.set(y,C)),C}function b(p){if(--p.usedTimes===0){const y=c.indexOf(p);c[y]=c[c.length-1],c.pop(),d.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:S}}function V0(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function W0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function lc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cc(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(h){let _=0;return h.isInstancedMesh&&(_+=2),h.isSkinnedMesh&&(_+=1),_}function o(h,_,m,x,f,g){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:_,material:m,materialVariant:r(h),groupOrder:x,renderOrder:h.renderOrder,z:f,group:g},i[e]=v):(v.id=h.id,v.object=h,v.geometry=_,v.material=m,v.materialVariant=r(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=f,v.group=g),e++,v}function l(h,_,m,x,f,g,v){v.reversedDepth===!0&&(f=-f);const w=o(h,_,m,x,f,g);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):t.push(w)}function c(h,_,m,x,f,g){const v=o(h,_,m,x,f,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function d(h,_){t.length>1&&t.sort(h||W0),n.length>1&&n.sort(_||lc),s.length>1&&s.sort(_||lc)}function u(){for(let h=e,_=i.length;h<_;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:u,sort:d}}function X0(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new cc,i.set(n,[r])):s>=a.length?(r=new cc,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function q0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Fe};break;case"SpotLight":t={position:new z,direction:new z,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function $0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Y0=0;function K0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Z0(i){const e=new q0,t=$0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,a=new et,r=new et;function o(c){let d=0,u=0,h=0,_=0,m=0,x=0,f=0,g=0,v=0,w=0,b=0,T=0,S=0,p=0,y=0,C=0;c.sort(K0);for(let N=0,I=c.length;N<I;N++){const L=c[N],H=L.color,V=L.intensity,J=L.distance;let B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===vi?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=H.r*V,u+=H.g*V,h+=H.b*V;else if(L.isSunLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,q=t.get(L);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=q,n.sunShadowMap[m]=B;const re=X.getViewportCount();for(let ve=0;ve<re;ve++)n.sunShadowMatrix[x+ve]=X.getMatrix(ve),n.sunShadowCascade[x+ve]=X._cascadeData[ve];x+=re,m++}n.sun[_]=Q,_++}else if(L.isDirectionalLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,q=t.get(L);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=L.shadow.matrix,T++}n.directional[f]=Q,f++}else if(L.isSpotLight){const Q=e.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(H).multiplyScalar(V),Q.distance=J,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[v]=Q;const X=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,X.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[v]=X.matrix,L.castShadow){const q=t.get(L);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=B,p++}v++}else if(L.isRectAreaLight){const Q=e.get(L);Q.color.copy(H).multiplyScalar(V),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=Q,w++}else if(L.isPointLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){const X=L.shadow,q=t.get(L);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,q.shadowCameraNear=X.camera.near,q.shadowCameraFar=X.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=Q,g++}else if(L.isHemisphereLight){const Q=e.get(L);Q.skyColor.copy(L.color).multiplyScalar(V),Q.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[b]=Q,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const R=n.hash;(R.sunLength!==_||R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==w||R.hemiLength!==b||R.numSunShadows!==m||R.numDirectionalShadows!==T||R.numPointShadows!==S||R.numSpotShadows!==p||R.numSpotMaps!==y)&&(n.sun.length=_,n.directional.length=f,n.spot.length=v,n.rectArea.length=w,n.point.length=g,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,R.sunLength=_,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=w,R.hemiLength=b,R.numSunShadows=m,R.numDirectionalShadows=T,R.numPointShadows=S,R.numSpotShadows=p,R.numSpotMaps=y,n.version=Y0++)}function l(c,d){let u=0,h=0,_=0,m=0,x=0,f=0;const g=d.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){const b=c[v];if(b.isSunLight){const T=n.sun[u];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),u++}else if(b.isDirectionalLight){const T=n.directional[h];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),h++}else if(b.isSpotLight){const T=n.spot[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(b.isRectAreaLight){const T=n.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),r.identity(),a.copy(b.matrixWorld),a.premultiply(g),r.extractRotation(a),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),x++}else if(b.isPointLight){const T=n.point[_];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),_++}else if(b.isHemisphereLight){const T=n.hemi[f];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function dc(i){const e=new Z0(i),t=[],n=[],s=[];function a(u){d.camera=u,t.length=0,n.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function j0(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new dc(i),e.set(s,[o])):a>=r.length?(o=new dc(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const J0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q0=`uniform sampler2D shadow_pass;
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
}`,eg=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],tg=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],uc=new et,ys=new z,wr=new z;function ng(i,e,t){let n=new Ds;const s=new De,a=new De,r=new lt,o=new dh,l=new uh,c={},d=t.maxTextureSize,u={[ni]:Vt,[Vt]:ni,[gn]:gn},h=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:J0,fragmentShader:Q0}),_=h.clone();_.defines.HORIZONTAL_PASS=1;const m=new It;m.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new gt(m,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sa;let g=this.type;this.render=function(S,p,y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===Cc&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sa);const C=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Zi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const L=g!==this.type;L&&p.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(V=>V.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,V=S.length;H<V;H++){const J=S[H],B=J.shadow;if(B===void 0){Ue("WebGLShadowMap:",J,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const Q=B.getFrameExtents();s.multiply(Q),a.copy(B.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/Q.x),s.x=a.x*Q.x,B.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/Q.y),s.y=a.y*Q.y,B.mapSize.y=a.y));const X=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Es){if(J.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Rn(s.x,s.y,{format:vi,type:Ln,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),B.map.texture.name=J.name+".shadowMap",B.map.depthTexture=new is(s.x,s.y,jt),B.map.depthTexture.name=J.name+".shadowMapDepth",B.map.depthTexture.format=qn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=mt,B.map.depthTexture.magFilter=mt}else J.isPointLight?(B.map=new Fo(s.x),B.map.depthTexture=new dd(s.x,Pn)):(B.map=new Rn(s.x,s.y),B.map.depthTexture=new is(s.x,s.y,Pn)),B.map.depthTexture.name=J.name+".shadowMap",B.map.depthTexture.format=qn,this.type===Sa?(B.map.depthTexture.compareFunction=X?$c:qc,B.map.depthTexture.minFilter=Xt,B.map.depthTexture.magFilter=Xt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=mt,B.map.depthTexture.magFilter=mt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();J.isPointLight!==!0&&B.updateMatrices(J,y);const re=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let ve=0;ve<q;ve++){const Ne=B.getCamera(ve);if(J.isPointLight){const Z=B.camera,me=B.matrix,Se=J.distance||Z.far;Se!==Z.far&&(Z.far=Se,Z.updateProjectionMatrix()),ys.setFromMatrixPosition(J.matrixWorld),Z.position.copy(ys),wr.copy(Z.position),wr.add(eg[ve]),Z.up.copy(tg[ve]),Z.lookAt(wr),Z.updateMatrixWorld(),me.makeTranslation(-ys.x,-ys.y,-ys.z),uc.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(uc,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(B.map),i.clear());const Z=B.getViewport(ve);r.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),I.viewport(r)}n=B.getFrustum(ve),b(p,y,Ne,J,re,this.type)}B.isPointLightShadow!==!0&&this.type===Es&&v(B,y),B.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(C,R,N)};function v(S,p){const y=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,_.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,_.needsUpdate=!0),S.mapPass===null?S.mapPass=new Rn(s.x,s.y,{format:vi,type:Ln}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(p,null,y,h,x,null),_.uniforms.shadow_pass.value=S.mapPass.texture,_.uniforms.resolution.value.set(S.map.width,S.map.height),_.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(p,null,y,_,x,null)}function w(S,p,y,C){let R=null;const N=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=y.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){const I=R.uuid,L=p.uuid;let H=c[I];H===void 0&&(H={},c[I]=H);let V=H[L];V===void 0&&(V=R.clone(),H[L]=V,p.addEventListener("dispose",T)),R=V}if(R.visible=p.visible,R.wireframe=p.wireframe,C===Es?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:u[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const I=i.properties.get(R);I.light=y}return R}function b(S,p,y,C,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Es)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);const H=e.update(S),V=S.material;if(Array.isArray(V)){const J=H.groups;for(let B=0,Q=J.length;B<Q;B++){const X=J[B],q=V[X.materialIndex];if(q&&q.visible){const re=w(S,q,C,N);S.onBeforeShadow(i,S,p,y,H,re,X),i.renderBufferDirect(y,null,H,re,S,X),S.onAfterShadow(i,S,p,y,H,re,X)}}}else if(V.visible){const J=w(S,V,C,N);S.onBeforeShadow(i,S,p,y,H,J,null),i.renderBufferDirect(y,null,H,J,S,null),S.onAfterShadow(i,S,p,y,H,J,null)}}const L=S.children;for(let H=0,V=L.length;H<V;H++)b(L[H],p,y,C,R,N)}function T(S){S.target.removeEventListener("dispose",T);for(const y in c){const C=c[y],R=S.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function ig(i,e){function t(){let P=!1;const $=new lt;let te=null;const ie=new lt(0,0,0,0);return{setMask:function(ue){te!==ue&&!P&&(i.colorMask(ue,ue,ue,ue),te=ue)},setLocked:function(ue){P=ue},setClear:function(ue,he,Le,ne,Be){Be===!0&&(ue*=ne,he*=ne,Le*=ne),$.set(ue,he,Le,ne),ie.equals($)===!1&&(i.clearColor(ue,he,Le,ne),ie.copy($))},reset:function(){P=!1,te=null,ie.set(-1,0,0,0)}}}function n(){let P=!1,$=!1,te=null,ie=null,ue=null;return{setReversed:function(he){if($!==he){const Le=e.get("EXT_clip_control");he?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),$=he;const ne=ue;ue=null,this.setClear(ne)}},getReversed:function(){return $},setTest:function(he){he?ge(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(he){te!==he&&!P&&(i.depthMask(he),te=he)},setFunc:function(he){if($&&(he=Au[he]),ie!==he){switch(he){case Ir:i.depthFunc(i.NEVER);break;case Dr:i.depthFunc(i.ALWAYS);break;case Nr:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case Ur:i.depthFunc(i.EQUAL);break;case zr:i.depthFunc(i.GEQUAL);break;case Or:i.depthFunc(i.GREATER);break;case kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=he}},setLocked:function(he){P=he},setClear:function(he){ue!==he&&(ue=he,$&&(he=1-he),i.clearDepth(he))},reset:function(){P=!1,te=null,ie=null,ue=null,$=!1}}}function s(){let P=!1,$=null,te=null,ie=null,ue=null,he=null,Le=null,ne=null,Be=null;return{setTest:function(we){P||(we?ge(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(we){$!==we&&!P&&(i.stencilMask(we),$=we)},setFunc:function(we,fe,Ge){(te!==we||ie!==fe||ue!==Ge)&&(i.stencilFunc(we,fe,Ge),te=we,ie=fe,ue=Ge)},setOp:function(we,fe,Ge){(he!==we||Le!==fe||ne!==Ge)&&(i.stencilOp(we,fe,Ge),he=we,Le=fe,ne=Ge)},setLocked:function(we){P=we},setClear:function(we){Be!==we&&(i.clearStencil(we),Be=we)},reset:function(){P=!1,$=null,te=null,ie=null,ue=null,he=null,Le=null,ne=null,Be=null}}}const a=new t,r=new n,o=new s;let l={};const c=new WeakMap;let d={},u={},h={},_=new WeakMap,m=[],x=null,f=!1,g=null,v=null,w=null,b=null,T=null,S=null,p=null,y=new Fe(0,0,0),C=0,R=!1,N=null,I=null,L=null,H=null,V=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Q=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=Q>=2);let q=null,re={};const ve=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),Z=new lt().fromArray(ve),me=new lt().fromArray(Ne);function Se(P,$,te,ie){const ue=new Uint8Array(4),he=i.createTexture();i.bindTexture(P,he),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<te;Le++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D($+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return he}const Re={};Re[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),r.setFunc(Ps),dt(!1),ln(il),ge(i.CULL_FACE),ft(Zi);function ge(P){d[P]!==!0&&(i.enable(P),d[P]=!0)}function ke(P){d[P]!==!1&&(i.disable(P),d[P]=!1)}function xt(P,$){return P===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===$&&h[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),h[i.DRAW_FRAMEBUFFER]=$,h[i.READ_FRAMEBUFFER]=$,!0):h[P]===$?!1:(i.bindFramebuffer(P,$),h[P]=$,!0)}function Ce(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),h[P]||null}function tt(P,$){let te=m,ie=!1;if(P){te=_.get($),te===void 0&&(te=[],_.set($,te));const ue=P.textures;if(te.length!==ue.length||te[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Le=ue.length;he<Le;he++)te[he]=i.COLOR_ATTACHMENT0+he;te.length=ue.length,ie=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,ie=!0);ie&&i.drawBuffers(te)}function ct(P){return x!==P?(i.useProgram(P),x=P,!0):!1}const We={[Ki]:i.FUNC_ADD,[Zd]:i.FUNC_SUBTRACT,[jd]:i.FUNC_REVERSE_SUBTRACT};We[Jd]=i.MIN,We[Qd]=i.MAX;const At={[eu]:i.ZERO,[tu]:i.ONE,[nu]:i.SRC_COLOR,[Pc]:i.SRC_ALPHA,[lu]:i.SRC_ALPHA_SATURATE,[ru]:i.DST_COLOR,[su]:i.DST_ALPHA,[iu]:i.ONE_MINUS_SRC_COLOR,[Lc]:i.ONE_MINUS_SRC_ALPHA,[ou]:i.ONE_MINUS_DST_COLOR,[au]:i.ONE_MINUS_DST_ALPHA,[cu]:i.CONSTANT_COLOR,[du]:i.ONE_MINUS_CONSTANT_COLOR,[uu]:i.CONSTANT_ALPHA,[hu]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(P,$,te,ie,ue,he,Le,ne,Be,we){if(P===Zi){f===!0&&(ke(i.BLEND),f=!1);return}if(f===!1&&(ge(i.BLEND),f=!0),P!==Kd){if(P!==g||we!==R){if((v!==Ki||T!==Ki)&&(i.blendEquation(i.FUNC_ADD),v=Ki,T=Ki),we)switch(P){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sl:i.blendFunc(i.ONE,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",P);break}else switch(P){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case al:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rl:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",P);break}w=null,b=null,S=null,p=null,y.set(0,0,0),C=0,g=P,R=we}return}ue=ue||$,he=he||te,Le=Le||ie,($!==v||ue!==T)&&(i.blendEquationSeparate(We[$],We[ue]),v=$,T=ue),(te!==w||ie!==b||he!==S||Le!==p)&&(i.blendFuncSeparate(At[te],At[ie],At[he],At[Le]),w=te,b=ie,S=he,p=Le),(ne.equals(y)===!1||Be!==C)&&(i.blendColor(ne.r,ne.g,ne.b,Be),y.copy(ne),C=Be),g=P,R=!1}function en(P,$){P.side===gn?ke(i.CULL_FACE):ge(i.CULL_FACE);let te=P.side===Vt;$&&(te=!te),dt(te),P.blending===Rs&&P.transparent===!1?ft(Zi):ft(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),a.setMask(P.colorWrite);const ie=P.stencilWrite;o.setTest(ie),ie&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),$t(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(P){N!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),N=P)}function ln(P){P!==$d?(ge(i.CULL_FACE),P!==I&&(P===il?i.cullFace(i.BACK):P===Yd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),I=P}function Rt(P){P!==L&&(B&&i.lineWidth(P),L=P)}function $t(P,$,te){P?(ge(i.POLYGON_OFFSET_FILL),(H!==$||V!==te)&&(H=$,V=te,r.getReversed()&&($=-$,te=-te),i.polygonOffset($,te))):ke(i.POLYGON_OFFSET_FILL)}function tn(P){P?ge(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function nn(P){P===void 0&&(P=i.TEXTURE0+J-1),q!==P&&(i.activeTexture(P),q=P)}function U(P,$,te){te===void 0&&(q===null?te=i.TEXTURE0+J-1:te=q);let ie=re[te];ie===void 0&&(ie={type:void 0,texture:void 0},re[te]=ie),(ie.type!==P||ie.texture!==$)&&(q!==te&&(i.activeTexture(te),q=te),i.bindTexture(P,$||Re[P]),ie.type=P,ie.texture=$)}function sn(){const P=re[q];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ut(){try{i.compressedTexImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function ht(){try{i.compressedTexImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function oe(){try{i.texSubImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function St(){try{i.texSubImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function Pe(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function A(){try{i.texStorage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function M(){try{i.texStorage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function k(){try{i.texImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function ee(){try{i.texImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function j(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function se(P,$){u[P]!==$&&(i.pixelStorei(P,$),u[P]=$)}function le(P){Z.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function Y(P){me.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),me.copy(P))}function K(P,$){let te=c.get($);te===void 0&&(te=new WeakMap,c.set($,te));let ie=te.get(P);ie===void 0&&(ie=i.getUniformBlockIndex($,P.name),i.uniformBlockBinding($,ie,ie),te.set(P,ie))}function ae(P,$,te){const ue=c.get($).get(P);l[ue]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,ue,te),l[ue]=te)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},q=null,re={},h={},l={},_=new WeakMap,m=[],x=null,f=!1,g=null,v=null,w=null,b=null,T=null,S=null,p=null,y=new Fe(0,0,0),C=0,R=!1,N=null,I=null,L=null,H=null,V=null,Z.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ge,disable:ke,bindFramebuffer:xt,getBoundFramebuffer:Ce,drawBuffers:tt,useProgram:ct,setBlending:ft,setMaterial:en,setFlipSided:dt,setCullFace:ln,setLineWidth:Rt,setPolygonOffset:$t,setScissorTest:tn,activeTexture:nn,bindTexture:U,unbindTexture:sn,compressedTexImage2D:ut,compressedTexImage3D:ht,texImage2D:k,texImage3D:ee,pixelStorei:se,getParameter:j,updateUBOMapping:K,uniformBlockBinding:ae,texStorage2D:A,texStorage3D:M,texSubImage2D:oe,texSubImage3D:St,compressedTexSubImage2D:Pe,compressedTexSubImage3D:ze,scissor:le,viewport:Y,reset:ye}}function sg(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,d=new WeakMap,u=new Set;let h;const _=new WeakMap,m=new Set,x=new FinalizationRegistry(A=>m.delete(A));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return f?new OffscreenCanvas(A,M):Na("canvas")}function v(A,M,k){let ee=1;const j=ze(A);if((j.width>k||j.height>k)&&(ee=k/Math.max(j.width,j.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const se=Math.floor(ee*j.width),le=Math.floor(ee*j.height);h===void 0&&(h=g(se,le));const Y=M?g(se,le):h;return Y.width=se,Y.height=le,Y.getContext("2d").drawImage(A,0,0,se,le),Ue("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+se+"x"+le+")."),Y}else return"data"in A&&Ue("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function w(A){return A.type===jt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function b(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,M,k,ee,j,se=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let le;ee&&(le=e.get("EXT_texture_norm16"),le||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=M;if(M===i.RED&&(k===i.FLOAT&&(Y=i.R32F),k===i.HALF_FLOAT&&(Y=i.R16F),k===i.UNSIGNED_BYTE&&(Y=i.R8),k===i.UNSIGNED_SHORT&&le&&(Y=le.R16_EXT),k===i.SHORT&&le&&(Y=le.R16_SNORM_EXT)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.R8UI),k===i.UNSIGNED_SHORT&&(Y=i.R16UI),k===i.UNSIGNED_INT&&(Y=i.R32UI),k===i.BYTE&&(Y=i.R8I),k===i.SHORT&&(Y=i.R16I),k===i.INT&&(Y=i.R32I)),M===i.RG&&(k===i.FLOAT&&(Y=i.RG32F),k===i.HALF_FLOAT&&(Y=i.RG16F),k===i.UNSIGNED_BYTE&&(Y=i.RG8),k===i.UNSIGNED_SHORT&&le&&(Y=le.RG16_EXT),k===i.SHORT&&le&&(Y=le.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RG8UI),k===i.UNSIGNED_SHORT&&(Y=i.RG16UI),k===i.UNSIGNED_INT&&(Y=i.RG32UI),k===i.BYTE&&(Y=i.RG8I),k===i.SHORT&&(Y=i.RG16I),k===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),k===i.UNSIGNED_INT&&(Y=i.RGB32UI),k===i.BYTE&&(Y=i.RGB8I),k===i.SHORT&&(Y=i.RGB16I),k===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),k===i.UNSIGNED_INT&&(Y=i.RGBA32UI),k===i.BYTE&&(Y=i.RGBA8I),k===i.SHORT&&(Y=i.RGBA16I),k===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_SHORT&&le&&(Y=le.RGB16_EXT),k===i.SHORT&&le&&(Y=le.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),M===i.RGBA){const K=se?Da:Ke.getTransfer(j);k===i.FLOAT&&(Y=i.RGBA32F),k===i.HALF_FLOAT&&(Y=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Y=K===nt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&le&&(Y=le.RGBA16_EXT),k===i.SHORT&&le&&(Y=le.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function p(A,M){let k;return A?M===null||M===Pn||M===ns?k=i.DEPTH24_STENCIL8:M===jt?k=i.DEPTH32F_STENCIL8:M===Ls&&(k=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Pn||M===ns?k=i.DEPTH_COMPONENT24:M===jt?k=i.DEPTH_COMPONENT32F:M===Ls&&(k=i.DEPTH_COMPONENT16),k}function y(A,M){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==mt&&A.minFilter!==Xt?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function C(A){const M=new WeakRef(A);n.get(A).__ref=M,m.add(M),x.register(A,M,M)}function R(A){const M=n.get(A).__ref;M!==void 0&&(m.delete(M),x.unregister(M))}function N(A){L(A.target)}function I(A){H(A.target)}function L(A){A.removeEventListener("dispose",N),R(A),J(A),A.isVideoTexture&&d.delete(A),A.isHTMLTexture&&u.delete(A)}function H(A){A.removeEventListener("dispose",I),R(A),Q(A)}function V(){for(const A of m){const M=A.deref();M!==void 0&&(M.isRenderTarget===!0?H(M):L(M))}m.clear(),u.clear()}function J(A){const M=n.get(A);if(M.__webglInit===void 0)return;const k=A.source,ee=_.get(k);if(ee){const j=ee[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(A),Object.keys(ee).length===0&&_.delete(k)}n.remove(A)}function B(A){const M=n.get(A);i.deleteTexture(M.__webglTexture);const k=A.source,ee=_.get(k);delete ee[M.__cacheKey],r.memory.textures--}function Q(A){const M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();const k=A.depthTexture;if(k&&k.renderTarget===A&&L(k),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let se=0;se<M.__webglFramebuffer[j].length;se++)i.deleteFramebuffer(M.__webglFramebuffer[j][se]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const ee=A.textures;for(let j=0,se=ee.length;j<se;j++){const le=n.get(ee[j]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),r.memory.textures--),n.remove(ee[j])}n.remove(A)}let X=0;function q(){X=0}function re(){return X}function ve(A){X=A}function Ne(){const A=X;return A>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function Z(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function me(A,M){const k=n.get(A);if(A.isVideoTexture&&St(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const ee=A.image;if(ee===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function Se(A,M){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ft(k,A,M);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function Re(A,M){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ft(k,A,M);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function ge(A,M){const k=n.get(A);if(A.version>0&&k.__version!==A.version){en(k,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}const ke={[gi]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[Fr]:i.MIRRORED_REPEAT},xt={[mt]:i.NEAREST,[Ka]:i.NEAREST_MIPMAP_NEAREST,[ol]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[mu]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},Ce={[vu]:i.NEVER,[Yc]:i.ALWAYS,[yu]:i.LESS,[qc]:i.LEQUAL,[Su]:i.EQUAL,[$c]:i.GEQUAL,[Mu]:i.GREATER,[bu]:i.NOTEQUAL};function tt(A,M){let k=M.magFilter,ee=M.minFilter;if(M.type===jt&&M.format!==qn&&M.format!==Fn&&e.has("OES_texture_float_linear")===!1&&((k!==mt||ee!==mt&&ee!==Ka)&&Hn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=mt,ee=ee!==mt&&ee!==Xt&&M.mipmaps.length>0?Ka:mt),i.texParameteri(A,i.TEXTURE_WRAP_S,ke[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ke[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ke[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,xt[k]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,xt[ee]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ce[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===mt||M.minFilter!==ol&&M.minFilter!==ts||M.type===jt&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ct(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",N),C(M));const ee=M.source;let j=_.get(ee);j===void 0&&(j={},_.set(ee,j));const se=Z(M);if(se!==A.__cacheKey){j[se]===void 0&&(j[se]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,k=!0),j[se].usedTimes++;const le=j[A.__cacheKey];le!==void 0&&(j[A.__cacheKey].usedTimes--,le.usedTimes===0&&B(M)),A.__cacheKey=se,A.__webglTexture=j[se].texture}return k}function We(A,M,k){return Math.floor(Math.floor(A/k)/M)}function At(A,M,k,ee){const se=A.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,ee,M.data);else{se.sort((ye,P)=>ye.start-P.start);let le=0;for(let ye=1;ye<se.length;ye++){const P=se[le],$=se[ye],te=P.start+P.count,ie=We($.start,M.width,4),ue=We(P.start,M.width,4);$.start<=te+1&&ie===ue&&We($.start+$.count-1,M.width,4)===ie?P.count=Math.max(P.count,$.start+$.count-P.start):(++le,se[le]=$)}se.length=le+1;const Y=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ye=0,P=se.length;ye<P;ye++){const $=se[ye],te=Math.floor($.start/4),ie=Math.ceil($.count/4),ue=te%M.width,he=Math.floor(te/M.width),Le=ie,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,he),t.texSubImage2D(i.TEXTURE_2D,0,ue,he,Le,ne,k,ee,M.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function ft(A,M,k){let ee=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ee=i.TEXTURE_3D);const j=ct(A,M),se=M.source;t.bindTexture(ee,A.__webglTexture,i.TEXTURE0+k);const le=n.get(se);if(se.version!==le.__version||j===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const ne=Ke.getPrimaries(Ke.workingColorSpace),Be=M.colorSpace===ti?null:Ke.getPrimaries(M.colorSpace),we=M.colorSpace===ti||ne===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let K=v(M.image,!1,s.maxTextureSize);K=Pe(M,K);const ae=a.convert(M.format,M.colorSpace),ye=a.convert(M.type);let P=S(M.internalFormat,ae,ye,M.normalized,M.colorSpace,M.isVideoTexture);tt(ee,M);let $;const te=M.mipmaps,ie=M.isVideoTexture!==!0,ue=le.__version===void 0||j===!0,he=se.dataReady,Le=y(M,K);if(M.isDepthTexture)P=p(M.format===Fn,M.type),ue&&(ie?t.texStorage2D(i.TEXTURE_2D,1,P,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,ae,ye,null));else if(M.isDataTexture)if(te.length>0){ie&&ue&&t.texStorage2D(i.TEXTURE_2D,Le,P,te[0].width,te[0].height);for(let ne=0,Be=te.length;ne<Be;ne++)$=te[ne],ie?he&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,$.width,$.height,ae,ye,$.data):t.texImage2D(i.TEXTURE_2D,ne,P,$.width,$.height,0,ae,ye,$.data);M.generateMipmaps=!1}else ie?(ue&&t.texStorage2D(i.TEXTURE_2D,Le,P,K.width,K.height),he&&At(M,K,ae,ye)):t.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,ae,ye,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ie&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,P,te[0].width,te[0].height,K.depth);for(let ne=0,Be=te.length;ne<Be;ne++)if($=te[ne],M.format!==wn)if(ae!==null)if(ie){if(he)if(M.layerUpdates.size>0){const we=Wl($.width,$.height,M.format,M.type);for(const fe of M.layerUpdates){const Ge=$.data.subarray(fe*we/$.data.BYTES_PER_ELEMENT,(fe+1)*we/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,fe,$.width,$.height,1,ae,Ge)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,$.width,$.height,K.depth,ae,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,P,$.width,$.height,K.depth,0,$.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,$.width,$.height,K.depth,ae,ye,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,P,$.width,$.height,K.depth,0,ae,ye,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ie&&ue&&t.texStorage2D(i.TEXTURE_2D,Le,P,te[0].width,te[0].height);for(let ne=0,Be=te.length;ne<Be;ne++)$=te[ne],M.format!==wn?ae!==null?ie?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,$.width,$.height,ae,$.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,P,$.width,$.height,0,$.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?he&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,$.width,$.height,ae,ye,$.data):t.texImage2D(i.TEXTURE_2D,ne,P,$.width,$.height,0,ae,ye,$.data)}else if(M.isDataArrayTexture)if(ie){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,P,K.width,K.height,K.depth),he)if(M.layerUpdates.size>0){const ne=Wl(K.width,K.height,M.format,M.type);for(const Be of M.layerUpdates){const we=K.data.subarray(Be*ne/K.data.BYTES_PER_ELEMENT,(Be+1)*ne/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,K.width,K.height,1,ae,ye,we)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ae,ye,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,ae,ye,K.data);else if(M.isData3DTexture)ie?(ue&&t.texStorage3D(i.TEXTURE_3D,Le,P,K.width,K.height,K.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ae,ye,K.data)):t.texImage3D(i.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,ae,ye,K.data);else if(M.isFramebufferTexture){if(ue)if(ie)t.texStorage2D(i.TEXTURE_2D,Le,P,K.width,K.height);else{let ne=K.width,Be=K.height;for(let we=0;we<Le;we++)t.texImage2D(i.TEXTURE_2D,we,P,ne,Be,0,ae,ye,null),ne>>=1,Be>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ne){ne.appendChild(K),u.add(M),ne.onpaint=Ge=>{const vt=Ge.changedElements;for(const cn of u)vt.includes(cn.image)&&(cn.needsUpdate=!0)},ne.requestPaint();return}let Be;try{Be=ne.getElementImageDefaultSize(K)}catch(Ge){if(Ge.name!=="InvalidStateError")throw Ge;ne.requestPaint();return}const we=Math.ceil(Be.width),fe=Math.ceil(Be.height);if(we===0||fe===0)return;(ue||A.__width!==we||A.__height!==fe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,we,fe,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=we,A.__height=fe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:we,height:fe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(ie&&ue){const ne=ze(te[0]);t.texStorage2D(i.TEXTURE_2D,Le,P,ne.width,ne.height)}for(let ne=0,Be=te.length;ne<Be;ne++)$=te[ne],ie?he&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ae,ye,$):t.texImage2D(i.TEXTURE_2D,ne,P,ae,ye,$);M.generateMipmaps=!1}else if(ie){if(ue){const ne=ze(K);t.texStorage2D(i.TEXTURE_2D,Le,P,ne.width,ne.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,ye,K)}else t.texImage2D(i.TEXTURE_2D,0,P,ae,ye,K);w(M)&&M.mipmapsAutoUpdate===!0&&b(ee),le.__version=se.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function en(A,M,k){if(M.image.length!==6)return;const ee=ct(A,M),j=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);const se=n.get(j);if(j.version!==se.__version||ee===!0){t.activeTexture(i.TEXTURE0+k);const le=Ke.getPrimaries(Ke.workingColorSpace),Y=M.colorSpace===ti?null:Ke.getPrimaries(M.colorSpace),K=M.colorSpace===ti||le===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const ae=M.isCompressedTexture||M.image[0].isCompressedTexture,ye=M.image[0]&&M.image[0].isDataTexture,P=[];for(let fe=0;fe<6;fe++)!ae&&!ye?P[fe]=v(M.image[fe],!0,s.maxCubemapSize):P[fe]=ye?M.image[fe].image:M.image[fe],P[fe]=Pe(M,P[fe]);const $=P[0],te=a.convert(M.format,M.colorSpace),ie=a.convert(M.type);let ue=S(M.internalFormat,te,ie,M.normalized,M.colorSpace);const he=M.isVideoTexture!==!0,Le=se.__version===void 0||ee===!0,ne=j.dataReady;let Be=y(M,$);tt(i.TEXTURE_CUBE_MAP,M);let we;if(M.isDepthTexture){if(ue=p(M.format===Fn,M.type),Le)if(he)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,$.width,$.height);else for(let fe=0;fe<6;fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ue,$.width,$.height,0,te,ie,null)}else if(ae){he&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,ue,$.width,$.height);for(let fe=0;fe<6;fe++){we=P[fe].mipmaps;for(let Ge=0;Ge<we.length;Ge++){const vt=we[Ge];M.format!==wn?te!==null?he?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,0,0,vt.width,vt.height,te,vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,ue,vt.width,vt.height,0,vt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,0,0,vt.width,vt.height,te,ie,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,ue,vt.width,vt.height,0,te,ie,vt.data)}}}else{if(we=M.mipmaps,he&&Le){we.length>0&&Be++;const fe=ze(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,ue,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ye){he?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,P[fe].width,P[fe].height,te,ie,P[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ue,P[fe].width,P[fe].height,0,te,ie,P[fe].data);for(let Ge=0;Ge<we.length;Ge++){const cn=we[Ge].image[fe].image;he?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,0,0,cn.width,cn.height,te,ie,cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,ue,cn.width,cn.height,0,te,ie,cn.data)}}else{he?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,te,ie,P[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ue,te,ie,P[fe]);for(let Ge=0;Ge<we.length;Ge++){const vt=we[Ge];he?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,0,0,te,ie,vt.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,ue,te,ie,vt.image[fe])}}}w(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),se.__version=j.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function dt(A,M,k,ee,j,se){const le=a.convert(k.format,k.colorSpace),Y=a.convert(k.type),K=S(k.internalFormat,le,Y,k.normalized,k.colorSpace),ae=n.get(M),ye=n.get(k);if(ye.__renderTarget=M,!ae.__hasExternalTextures){const P=Math.max(1,M.width>>se),$=Math.max(1,M.height>>se);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,se,K,P,$,M.depth,0,le,Y,null):t.texImage2D(j,se,K,P,$,0,le,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,j,ye.__webglTexture,0,ht(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,j,ye.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ln(A,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){const ee=M.depthTexture,j=ee&&ee.isDepthTexture?ee.type:null,se=p(M.stencilBuffer,j),le=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(M),se,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(M),se,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,se,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,A)}else{const ee=M.textures;for(let j=0;j<ee.length;j++){const se=ee[j],le=a.convert(se.format,se.colorSpace),Y=a.convert(se.type),K=S(se.internalFormat,le,Y,se.normalized,se.colorSpace);oe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(M),K,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(M),K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(A,M,k){const ee=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(M.depthTexture);j.__renderTarget=M;const se=ee?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||se.width!==M.width||se.height!==M.height)&&(se.width=M.width,se.height=M.height,M.depthTexture.needsUpdate=!0),ee?ge(M.depthTexture,0):me(M.depthTexture,0);const le=j.__webglTexture,Y=ht(M),K=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ae=M.depthTexture.format===Fn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===qn)oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,K,le,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ae,K,le,0);else if(M.depthTexture.format===Fn)oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,K,le,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ae,K,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(A){const M=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const ee=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ee){const j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ee.removeEventListener("dispose",j)};ee.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=ee}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let ee=0;ee<6;ee++)Rt(M.__webglFramebuffer[ee],A,ee);else A.texture.mipmaps.length>0?Rt(M.__webglFramebuffer[0],A,0):Rt(M.__webglFramebuffer,A,0);else if(k){M.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ee]),M.__webglDepthbuffer[ee]===void 0)M.__webglDepthbuffer[ee]=i.createRenderbuffer(),ln(M.__webglDepthbuffer[ee],A,!1);else{const j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,se)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ln(M.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(A,M,k){const ee=n.get(A);M!==void 0&&dt(ee.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&$t(A)}function nn(A){const M=A.texture,k=n.get(A),ee=n.get(M);A.addEventListener("dispose",I),C(A);const j=A.textures,se=A.isWebGLCubeRenderTarget===!0,le=j.length>1;if(le||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=M.version,r.memory.textures++),se){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let K=0;K<M.mipmaps.length;K++)k.__webglFramebuffer[Y][K]=i.createFramebuffer()}else k.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)k.__webglFramebuffer[Y]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(le)for(let Y=0,K=j.length;Y<K;Y++){const ae=n.get(j[Y]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),r.memory.textures++)}if(A.samples>0&&oe(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){const K=j[Y];k.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);const ae=a.convert(K.format,K.colorSpace),ye=a.convert(K.type),P=S(K.internalFormat,ae,ye,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),$=ht(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,P,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ln(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),tt(i.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)dt(k.__webglFramebuffer[Y][K],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else dt(k.__webglFramebuffer[Y],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);w(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(le){for(let Y=0,K=j.length;Y<K;Y++){const ae=j[Y],ye=n.get(ae);let P=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,ye.__webglTexture),tt(P,ae),dt(k.__webglFramebuffer,A,ae,i.COLOR_ATTACHMENT0+Y,P,0),w(ae)&&b(P)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,ee.__webglTexture),tt(Y,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)dt(k.__webglFramebuffer[K],A,M,i.COLOR_ATTACHMENT0,Y,K);else dt(k.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,Y,0);w(M)?b(Y):M.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&$t(A)}function U(A){const M=A.textures;for(let k=0,ee=M.length;k<ee;k++){const j=M[k];if(w(j)&&j.mipmapsAutoUpdate===!0){const se=T(A),le=n.get(j).__webglTexture;t.bindTexture(se,le),b(se),t.unbindTexture()}}}const sn=[];function ut(A){if(A.samples>0){if(oe(A)===!1){const M=A.textures,k=A.width,ee=A.height;let j=i.COLOR_BUFFER_BIT;const se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(A),Y=M.length>1;if(Y)for(let ae=0;ae<M.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ae=0;ae<M.length;ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[ae]);const ye=n.get(M[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,k,ee,0,0,k,ee,j,i.NEAREST),l===!0&&(sn.length=0,sn.push(i.COLOR_ATTACHMENT0+ae),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&sn.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,sn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ae=0;ae<M.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,le.__webglColorRenderbuffer[ae]);const ye=n.get(M[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ht(A){return Math.min(s.maxSamples,A.samples)}function oe(A){const M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function St(A){const M=r.render.frame;d.get(A)!==M&&(d.set(A,M),A.update())}function Pe(A,M){const k=A.colorSpace,ee=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Ia&&k!==ti&&(Ke.getTransfer(k)===nt?(ee!==wn||j!==Zt)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",k)),M}function ze(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=q,this.getTextureUnits=re,this.setTextureUnits=ve,this.setTexture2D=me,this.setTexture2DArray=Se,this.setTexture3D=Re,this.setTextureCube=ge,this.rebindTextures=tn,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=oe,this.dispose=V}function ag(i,e){function t(n,s=ti){let a;const r=Ke.getTransfer(s);if(n===Zt)return i.UNSIGNED_BYTE;if(n===To)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bc)return i.BYTE;if(n===Gc)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===wo)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===jt)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===Wc)return i.ALPHA;if(n===Xc)return i.RGB;if(n===wn)return i.RGBA;if(n===qn)return i.DEPTH_COMPONENT;if(n===Fn)return i.DEPTH_STENCIL;if(n===Ro)return i.RED;if(n===Co)return i.RED_INTEGER;if(n===vi)return i.RG;if(n===Po)return i.RG_INTEGER;if(n===Lo)return i.RGBA_INTEGER;if(n===Ea||n===wa||n===Ta||n===Aa)if(r===nt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Ea)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Ea)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Br||n===Gr||n===Hr||n===Vr)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Br)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wr||n===Xr||n===qr||n===$r||n===Yr||n===Pa||n===Kr)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Wr||n===Xr)return r===nt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===qr)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===$r)return a.COMPRESSED_R11_EAC;if(n===Yr)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return a.COMPRESSED_RG11_EAC;if(n===Kr)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zr||n===jr||n===Jr||n===Qr||n===eo||n===to||n===no||n===io||n===so||n===ao||n===ro||n===oo||n===lo||n===co)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Zr)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jr)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jr)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qr)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eo)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===to)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===no)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===io)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===so)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ao)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ro)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oo)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lo)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===co)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uo||n===ho||n===fo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===uo)return r===nt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ho)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===po||n===mo||n===La||n===go)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===po)return a.COMPRESSED_RED_RGTC1_EXT;if(n===mo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===go)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,og=`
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

}`;class lg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new ud(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new si({vertexShader:rg,fragmentShader:og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cg extends yi{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,_=null,m=null;const x=typeof XRWebGLBinding<"u",f=new lg,g={},v=t.getContextAttributes();let w=null,b=null;const T=[],S=[],p=new De;let y=null,C=null;const R=new on;R.viewport=new lt;const N=new on;N.viewport=new lt;const I=[R,N],L=new gh;let H=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let me=T[Z];return me===void 0&&(me=new rr,T[Z]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Z){let me=T[Z];return me===void 0&&(me=new rr,T[Z]=me),me.getGripSpace()},this.getHand=function(Z){let me=T[Z];return me===void 0&&(me=new rr,T[Z]=me),me.getHandSpace()};function J(Z){const me=S.indexOf(Z.inputSource);if(me===-1)return;const Se=T[me];Se!==void 0&&(Se.update(Z.inputSource,Z.frame,c||r),Se.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<T.length;Z++){const me=S[Z];me!==null&&(S[Z]=null,T[Z].disconnect(me))}H=null,V=null,f.reset();for(const Z in g)delete g[Z];if(e.setRenderTarget(w),_=null,h=null,u=null,s=null,b=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(p.width,p.height,!1),C!==null){const Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:_},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(p),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Re=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?Fn:qn,Re=v.stencil?ns:Pn);const ke={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:a};u=this.getBinding(),h=u.createProjectionLayer(ke),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Rn(h.textureWidth,h.textureHeight,{format:wn,type:Zt,depthTexture:new is(h.textureWidth,h.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),b=new Rn(_.framebufferWidth,_.framebufferHeight,{format:wn,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Q(Z){for(let me=0;me<Z.removed.length;me++){const Se=Z.removed[me],Re=S.indexOf(Se);Re>=0&&(S[Re]=null,T[Re].disconnect(Se))}for(let me=0;me<Z.added.length;me++){const Se=Z.added[me];let Re=S.indexOf(Se);if(Re===-1){for(let ke=0;ke<T.length;ke++)if(ke>=S.length){S.push(Se),Re=ke;break}else if(S[ke]===null){S[ke]=Se,Re=ke;break}if(Re===-1)break}const ge=T[Re];ge&&ge.connect(Se)}}function X(Z,me){me===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(me.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let me=Z.near,Se=Z.far;f.texture!==null&&(f.depthNear>0&&(me=f.depthNear),f.depthFar>0&&(Se=f.depthFar)),L.near=N.near=R.near=me,L.far=N.far=R.far=Se,(H!==L.near||V!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),H=L.near,V=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;const Re=Z.parent,ge=L.cameras;X(L,Re);for(let ke=0;ke<ge.length;ke++)X(ge[ke],Re);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,L,Re)};function q(Z,me,Se){Se===null?Z.matrix.copy(me.matrixWorld):(Z.matrix.copy(Se.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(me.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(me.projectionMatrix),Z.projectionMatrixInverse.copy(me.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=xo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&_===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function(Z){return g[Z]};let re=null;function ve(Z,me){if(d=me.getViewerPose(c||r),m=me,d!==null){const Se=d.views;_!==null&&(e.setRenderTargetFramebuffer(b,_.framebuffer),e.setRenderTarget(b));let Re=!1;Se.length!==L.cameras.length&&(L.cameras.length=0,Re=!0);for(let Ce=0;Ce<Se.length;Ce++){const tt=Se[Ce];let ct=null;if(_!==null)ct=_.getViewport(tt);else{const At=u.getViewSubImage(h,tt);ct=At.viewport,Ce===0&&(e.setRenderTargetTextures(b,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(b))}let We=I[Ce];We===void 0&&(We=new on,We.layers.enable(Ce),We.viewport=new lt,I[Ce]=We),We.matrix.fromArray(tt.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(tt.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(ct.x,ct.y,ct.width,ct.height),Ce===0&&(L.matrix.copy(We.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Re===!0&&L.cameras.push(We)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Ce=u.getDepthInformation(Se[0]);Ce&&Ce.isValid&&Ce.texture&&f.init(Ce,s.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ce=0;Ce<Se.length;Ce++){const tt=Se[Ce].camera;if(tt){let ct=g[tt];ct||(ct=new ud,g[tt]=ct);const We=u.getCameraImage(tt);ct.sourceTexture=We}}}}for(let Se=0;Se<T.length;Se++){const Re=S[Se],ge=T[Se];Re!==null&&ge!==void 0&&ge.update(Re,me,c||r)}re&&re(Z,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),m=null}const Ne=new gd;Ne.setAnimationLoop(ve),this.setAnimationLoop=function(Z){re=Z},this.dispose=function(){}}}const dg=new et,Ad=new Oe;Ad.set(-1,0,0,0,1,0,0,0,1);function ug(i,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,hd(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,v,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(f,g):g.isMeshLambertMaterial?(a(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(f,g),u(f,g)):g.isMeshPhongMaterial?(a(f,g),d(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(f,g),h(f,g),g.isMeshPhysicalMaterial&&_(f,g,b)):g.isMeshMatcapMaterial?(a(f,g),m(f,g)):g.isMeshDepthMaterial?a(f,g):g.isMeshDistanceMaterial?(a(f,g),x(f,g)):g.isMeshNormalMaterial?a(f,g):g.isLineBasicMaterial?(r(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,v,w):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Vt&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Vt&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);const v=e.get(g),w=v.envMap,b=v.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(dg.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Ad),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function r(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,v,w){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*v,f.scale.value=w*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function d(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function u(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function h(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function _(f,g,v){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Vt&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function x(f,g){const v=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hg(i,e,t,n){let s={},a={};function r(v,w){const b=w.program;n.uniformBlockBinding(v,b,s[v.id])}function o(v,w){let b=s[v.id];b===void 0&&(m(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",f));const T=w.program;n.updateUBOMapping(v,T);const S=e.render.frame;a[v.id]!==S&&(c(v),a[v.id]=S)}function l(v){const w=i.createBuffer(),b=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){const w=s[v.id],b=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,p=b.length;S<p;S++){const y=b[S];if(Array.isArray(y))for(let C=0,R=y.length;C<R;C++)d(y[C],S,C,T);else d(y,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,w,b,T){if(h(v,w,b,T)===!0){const S=v.__offset,p=v.value;if(Array.isArray(p)){let y=0;for(let C=0;C<p.length;C++){const R=p[C],N=x(R,!0);u(R,v.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,w,b){typeof v=="number"||typeof v=="boolean"?w[b]=v:v.isMatrix3?(w[b]=v.elements[0],w[b+1]=v.elements[1],w[b+2]=v.elements[2],w[b+3]=0,w[b+4]=v.elements[3],w[b+5]=v.elements[4],w[b+6]=v.elements[5],w[b+7]=0,w[b+8]=v.elements[6],w[b+9]=v.elements[7],w[b+10]=v.elements[8],w[b+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-b),b):v.toArray(w,b)}function h(v,w,b,T){const S=v.value,p=w+"_"+b;if(Array.isArray(S)){T[p]===void 0&&(T[p]=[]);const y=T[p];let C=!1;for(let R=0;R<S.length;R++)_(S[R],y,R)===!0&&(C=!0);return C}return _(S,T,p)}function _(v,w,b){if(w[b]===void 0)return typeof v=="number"||typeof v=="boolean"?w[b]=v:ArrayBuffer.isView(v)?w[b]=v.slice():w[b]=v.clone(),!0;{const T=w[b];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return w[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function m(v){const w=v.uniforms;let b=0;const T=16;for(let p=0,y=w.length;p<y;p++){const C=Array.isArray(w[p])?w[p]:[w[p]];for(let R=0,N=C.length;R<N;R++){const I=C[R],L=Array.isArray(I.value)?I.value:[I.value],H=Array.isArray(w[p])||Array.isArray(I.value);let V=b;for(let B=0,Q=L.length;B<Q;B++){const X=L[B],q=x(X,H),re=b%T,ve=re%q.boundary,Ne=re+ve;b+=ve,Ne!==0&&T-Ne<q.storage&&(b+=T-Ne),B===0&&(V=b),b+=q.storage}const J=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new J((b-V)/Float32Array.BYTES_PER_ELEMENT),I.__offset=V}}const S=b%T;return S>0&&(b+=T-S),v.__size=b,v.__cache={},this}function x(v,w){const b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function f(v){const w=v.target;w.removeEventListener("dispose",f),i.deleteBuffer(s[w.id]),delete s[w.id],delete a[w.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);s={},a={}}return{bind:r,update:o,dispose:g}}const fg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mn=null;function pg(){return Mn===null&&(Mn=new rd(fg,16,16,vi,Ln),Mn.name="DFG_LUT",Mn.minFilter=Xt,Mn.magFilter=Xt,Mn.wrapS=Gn,Mn.wrapT=Gn,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}class mg{constructor(e={}){const{canvas:t=wu(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:_=Zt}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const x=_,f=new Set([Lo,Po,Co]),g=new Set([Zt,Pn,Ls,ns,To,Ao]),v=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,S=null;const p=[],y=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,I=null,L=null,H=null,V=null;this._outputColorSpace=Wt;let J=0,B=0,Q=null,X=-1,q=null;const re=new lt,ve=new lt;let Ne=null;const Z=new Fe(0);let me=0,Se=t.width,Re=t.height,ge=1,ke=null,xt=null;const Ce=new lt(0,0,Se,Re),tt=new lt(0,0,Se,Re);let ct=!1;const We=new Ds,At=new Uo;let ft=!1,en=!1;const dt=new et,ln=new z,Rt=new lt,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tn=!1;function nn(){return Q===null?ge:1}let U=n;function sn(E,D){return t.getContext(E,D)}let ut,ht,oe,St,Pe,ze,A,M,k,ee,j,se,le,Y,K,ae,ye,P,$,te,ie,ue,he;try{const E={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bo}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",fe,!1),U===null){const D="webgl2";if(U=sn(D,E),U===null)throw sn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(E){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Je("WebGLRenderer: "+E.message),E}function Le(){ut=new xm(U),ut.init(),ie=new ag(U,ut),ht=new om(U,ut,e,ie),oe=new ig(U,ut),ht.reversedDepthBuffer&&h&&oe.buffers.depth.setReversed(!0),L=U.createFramebuffer(),H=U.createFramebuffer(),V=U.createFramebuffer(),St=new Sm(U),Pe=new V0,ze=new sg(U,ut,oe,Pe,ht,ie,St),A=new _m(R),M=new xh(U),ue=new am(U,M),k=new vm(U,M,St,ue),ee=new bm(U,k,M,ue,St),P=new Mm(U,ht,ze),K=new lm(Pe),j=new H0(R,A,ut,ht,ue,K),se=new ug(R,Pe),le=new X0,Y=new j0(ut),ye=new sm(R,A,oe,ee,m,l),ae=new ng(R,ee,ht),he=new hg(U,St,ht,oe),$=new rm(U,ut,St),te=new ym(U,ut,St),St.programs=j.programs,R.capabilities=ht,R.extensions=ut,R.properties=Pe,R.renderLists=le,R.shadowMap=ae,R.state=oe,R.info=St}x!==Zt&&(C=new wm(x,t.width,t.height,o,s,a));const ne=new cg(R,U);this.xr=ne,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=ut.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ut.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(E){E===void 0||E===ge||(ge=E,this.setSize(Se,Re,!1))},this.getSize=function(E){return E.set(Se,Re)},this.setSize=function(E,D,W=!0){if(ne.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=E,Re=D,t.width=Math.floor(E*ge),t.height=Math.floor(D*ge),W===!0&&(t.style.width=E+"px",t.style.height=D+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,D)},this.getDrawingBufferSize=function(E){return E.set(Se*ge,Re*ge).floor()},this.setDrawingBufferSize=function(E,D,W){Se=E,Re=D,ge=W,t.width=Math.floor(E*W),t.height=Math.floor(D*W),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,D)},this.setEffects=function(E){if(x===Zt){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let D=0;D<E.length;D++)if(E[D].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(re)},this.getViewport=function(E){return E.copy(Ce)},this.setViewport=function(E,D,W,F){E.isVector4?Ce.set(E.x,E.y,E.z,E.w):Ce.set(E,D,W,F),oe.viewport(re.copy(Ce).multiplyScalar(nn()).round())},this.getScissor=function(E){return E.copy(tt)},this.setScissor=function(E,D,W,F){E.isVector4?tt.set(E.x,E.y,E.z,E.w):tt.set(E,D,W,F),oe.scissor(ve.copy(tt).multiplyScalar(nn()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(E){oe.setScissorTest(ct=E)},this.setOpaqueSort=function(E){ke=E},this.setTransparentSort=function(E){xt=E},this.getClearColor=function(E){return E.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(E=!0,D=!0,W=!0){let F=0;if(E){let G=!1;if(Q!==null){const ce=Q.texture.format;G=f.has(ce)}if(G){const ce=Q.texture.type,Me=g.has(ce),de=ye.getClearColor(),_e=ye.getClearAlpha(),Te=de.r,Ie=de.g,Xe=de.b;Me?(v[0]=Te,v[1]=Ie,v[2]=Xe,v[3]=_e,U.clearBufferuiv(U.COLOR,0,v)):(w[0]=Te,w[1]=Ie,w[2]=Xe,w[3]=_e,U.clearBufferiv(U.COLOR,0,w))}else F|=U.COLOR_BUFFER_BIT}D&&(F|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(F|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&U.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),C!==null&&C.dispose(),ye.dispose(),le.dispose(),Y.dispose(),ze.dispose(),Pe.dispose(),A.dispose(),ee.dispose(),k.dispose(),ue.dispose(),he.dispose(),j.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",$o),ne.removeEventListener("sessionend",Yo),ri.stop()};function Be(E){E.preventDefault(),Ua("WebGLRenderer: Context Lost."),N=!0}function we(){Ua("WebGLRenderer: Context Restored."),N=!1;const E=St.autoReset,D=ae.enabled,W=ae.autoUpdate,F=ae.needsUpdate,G=ae.type;Le(),St.autoReset=E,ae.enabled=D,ae.autoUpdate=W,ae.needsUpdate=F,ae.type=G}function fe(E){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ge(E){const D=E.target;D.removeEventListener("dispose",Ge),vt(D)}function vt(E){cn(E),Pe.remove(E)}function cn(E){const D=Pe.get(E).programs;D!==void 0&&(D.forEach(function(W){j.releaseProgram(W)}),(E.isShaderMaterial||E.isNodeMaterial)&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,D,W,F,G,ce){D===null&&(D=$t);const Me=G.isMesh&&G.matrixWorld.determinantAffine()<0,de=Wd(E,D,W,F,G);oe.setMaterial(F,Me);let _e=W.index,Te=1;if(F.wireframe===!0){if(_e=k.getWireframeAttribute(W),_e===void 0)return;Te=2}const Ie=W.drawRange,Xe=W.attributes.position;let Ee=Ie.start*Te,Ve=(Ie.start+Ie.count)*Te;ce!==null&&(Ee=Math.max(Ee,ce.start*Te),Ve=Math.min(Ve,(ce.start+ce.count)*Te)),_e!==null?(Ee=Math.max(Ee,0),Ve=Math.min(Ve,_e.count)):Xe!=null&&(Ee=Math.max(Ee,0),Ve=Math.min(Ve,Xe.count));const pt=Ve-Ee;if(pt<0||pt===1/0)return;ue.setup(G,F,de,W,_e);let st,it=$;if(_e!==null&&(st=M.get(_e),it=te,it.setIndex(st)),G.isMesh)F.wireframe===!0?(oe.setLineWidth(F.wireframeLinewidth*nn()),it.setMode(U.LINES)):it.setMode(U.TRIANGLES);else if(G.isLine){let Dt=F.linewidth;Dt===void 0&&(Dt=1),oe.setLineWidth(Dt*nn()),G.isLineSegments?it.setMode(U.LINES):G.isLineLoop?it.setMode(U.LINE_LOOP):it.setMode(U.LINE_STRIP)}else G.isPoints?it.setMode(U.POINTS):G.isSprite&&it.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))it.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Dt=G._multiDrawStarts,be=G._multiDrawCounts,Ft=G._multiDrawCount,Qe=_e?M.get(_e).bytesPerElement:1,oi=Pe.get(F).currentProgram.getUniforms();for(let Nt=0;Nt<Ft;Nt++)oi.setValue(U,"_gl_DrawID",Nt),it.render(Dt[Nt]/Qe,be[Nt])}else if(G.isInstancedMesh)it.renderInstances(Ee,pt,G.count);else if(W.isInstancedBufferGeometry){const Dt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,be=Math.min(W.instanceCount,Dt);it.renderInstances(Ee,pt,be)}else it.render(Ee,pt)};function qo(E,D,W,F){I!==null&&E.isNodeMaterial&&I.setObject(F,E),ft===!0&&K.setState(E,W,!1),E.transparent===!0&&E.side===gn&&E.forceSinglePass===!1?(E.side=Vt,E.needsUpdate=!0,cs(E,D,F),E.side=ni,E.needsUpdate=!0,cs(E,D,F),E.side=gn):cs(E,D,F)}this.compile=function(E,D,W=null){W===null&&(W=E),I!==null&&I.renderStart(E,D,W),S=Y.get(W),S.init(D),y.push(S),W.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),E!==W&&E.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),en=this.localClippingEnabled,ft=K.init(this.clippingPlanes,en),ft===!0&&K.setGlobalState(this.clippingPlanes,D),I!==null&&ae.render(S.state.shadowsArray,W,D);const F=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ce=G.material;if(ce)if(Array.isArray(ce))for(let Me=0;Me<ce.length;Me++){const de=ce[Me];qo(de,W,D,G),F.add(de)}else qo(ce,W,D,G),F.add(ce)}),S=y.pop(),I!==null&&I.renderEnd(),F},this.compileAsync=function(E,D,W=null){const F=this.compile(E,D,W);return new Promise(G=>{function ce(){if(F.forEach(function(Me){const _e=Pe.get(Me).currentProgram;(_e===void 0||_e.isReady())&&F.delete(Me)}),F.size===0){G(E);return}setTimeout(ce,10)}ut.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let $a=null;function Hd(E){$a&&$a(E)}function $o(){ri.stop()}function Yo(){ri.start()}const ri=new gd;ri.setAnimationLoop(Hd),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(E){$a=E,ne.setAnimationLoop(E),E===null?ri.stop():ri.start()},ne.addEventListener("sessionstart",$o),ne.addEventListener("sessionend",Yo),this.render=function(E,D){if(D!==void 0&&D.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;I!==null&&I.renderStart(E,D);const W=ne.enabled===!0&&ne.isPresenting===!0,F=C!==null&&(Q===null||W)&&C.begin(R,Q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(D),D=ne.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,D,Q),S=Y.get(E,y.length),S.init(D),S.state.textureUnits=ze.getTextureUnits(),y.push(S),dt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?At.setFromArrayCamera(D):We.setFromProjectionMatrix(dt,_n,D.reversedDepth),en=this.localClippingEnabled,ft=K.init(this.clippingPlanes,en),T=le.get(E,p.length),T.init(),p.push(T),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){const Me=R.xr.getDepthSensingMesh();Me!==null&&Ya(Me,D,-1/0,R.sortObjects)}Ya(E,D,0,R.sortObjects),T.finish(),I!==null&&I.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(ke,xt),tn=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,tn&&ye.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),ft===!0&&K.beginShadows();const G=S.state.shadowsArray;if(ae.render(G,E,D),ft===!0&&K.endShadows(),(F&&C.hasRenderPass())===!1){const Me=T.opaque,de=T.transmissive;if(S.setupLights(),D.isArrayCamera){const _e=D.cameras;if(de.length>0)for(let Te=0,Ie=_e.length;Te<Ie;Te++){const Xe=_e[Te];Zo(Me,de,E,Xe)}tn&&ye.render(E);for(let Te=0,Ie=_e.length;Te<Ie;Te++){const Xe=_e[Te];Ko(T,E,Xe,Xe.viewport)}}else de.length>0&&Zo(Me,de,E,D),tn&&ye.render(E),Ko(T,E,D)}Q!==null&&B===0&&(ze.updateMultisampleRenderTarget(Q),ze.updateRenderTargetMipmap(Q)),F&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,D),ue.resetDefaultState(),X=-1,q=null,y.pop(),y.length>0?(S=y[y.length-1],ze.setTextureUnits(S.state.textureUnits),ft===!0&&K.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,I!==null&&I.renderEnd()};function Ya(E,D,W,F){if(E.visible===!1)return;if(E.layers.test(D.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(D);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){const Me=D.isArrayCamera?At:We;if(!E.frustumCulled||E.intersectsFrustum(Me)){F&&Rt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(dt);const de=ee.update(E),_e=E.material;_e.visible&&T.push(E,de,_e,W,Rt.z,null,D)}}else if(E.isMesh||E.isLine||E.isPoints){const Me=D.isArrayCamera?At:We;if(!E.frustumCulled||E.intersectsFrustum(Me)){const de=ee.update(E),_e=E.material;if(F&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Rt.copy(E.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Rt.copy(de.boundingSphere.center)),Rt.applyMatrix4(E.matrixWorld).applyMatrix4(dt)),Array.isArray(_e)){const Te=de.groups;for(let Ie=0,Xe=Te.length;Ie<Xe;Ie++){const Ee=Te[Ie],Ve=_e[Ee.materialIndex];Ve&&Ve.visible&&T.push(E,de,Ve,W,Rt.z,Ee,D)}}else _e.visible&&T.push(E,de,_e,W,Rt.z,null,D)}}}const ce=E.children;for(let Me=0,de=ce.length;Me<de;Me++)Ya(ce[Me],D,W,F)}function Ko(E,D,W,F){const{opaque:G,transmissive:ce,transparent:Me}=E;S.setupLightsView(W),ft===!0&&K.setGlobalState(R.clippingPlanes,W),F&&oe.viewport(re.copy(F)),G.length>0&&Os(G,D,W),ce.length>0&&Os(ce,D,W),Me.length>0&&Os(Me,D,W),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Zo(E,D,W,F){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[F.id]===void 0){const Ee=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[F.id]=new Rn(1,1,{generateMipmaps:!0,type:Ee?Ln:Zt,minFilter:ts,samples:Math.max(4,ht.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const ce=S.state.transmissionRenderTarget[F.id],Me=F.viewport||re;ce.setSize(Me.z*R.transmissionResolutionScale,Me.w*R.transmissionResolutionScale);const de=R.getRenderTarget(),_e=R.getActiveCubeFace(),Te=R.getActiveMipmapLevel();R.setRenderTarget(ce),R.getClearColor(Z),me=R.getClearAlpha(),me<1&&R.setClearColor(16777215,.5),R.clear(),tn&&ye.render(W);const Ie=R.toneMapping;R.toneMapping=Vn;const Xe=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),S.setupLightsView(F),ft===!0&&K.setGlobalState(R.clippingPlanes,F),Os(E,W,F),ze.updateMultisampleRenderTarget(ce),ze.updateRenderTargetMipmap(ce),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Ve=0,pt=D.length;Ve<pt;Ve++){const st=D[Ve],{object:it,geometry:Dt,material:be,group:Ft}=st;if(be.side===gn&&it.layers.test(F.layers)){const Qe=be.side;be.side=Vt,be.needsUpdate=!0,jo(it,W,F,Dt,be,Ft),be.side=Qe,be.needsUpdate=!0,Ee=!0}}Ee===!0&&(ze.updateMultisampleRenderTarget(ce),ze.updateRenderTargetMipmap(ce))}R.setRenderTarget(de,_e,Te),R.setClearColor(Z,me),Xe!==void 0&&(F.viewport=Xe),R.toneMapping=Ie}function Os(E,D,W){const F=D.isScene===!0?D.overrideMaterial:null;for(let G=0,ce=E.length;G<ce;G++){const Me=E[G],{object:de,geometry:_e,group:Te}=Me;let Ie=Me.material;Ie.allowOverride===!0&&F!==null&&(Ie=F),de.layers.test(W.layers)&&jo(de,D,W,_e,Ie,Te)}}function jo(E,D,W,F,G,ce){I!==null&&G.isNodeMaterial&&I.setObject(E,G),E.onBeforeRender(R,D,W,F,G,ce),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(R,D,W,F,E,ce),G.transparent===!0&&G.side===gn&&G.forceSinglePass===!1?(G.side=Vt,G.needsUpdate=!0,R.renderBufferDirect(W,D,F,G,E,ce),G.side=ni,G.needsUpdate=!0,R.renderBufferDirect(W,D,F,G,E,ce),G.side=gn):R.renderBufferDirect(W,D,F,G,E,ce),E.onAfterRender(R,D,W,F,G,ce)}function Jo(E){let D=0;for(const W of E)W.texture!==null&&D++;return D}function cs(E,D,W){D.isScene!==!0&&(D=$t);const F=Pe.get(E),G=S.state.lights,ce=S.state.shadowsArray,Me=G.state.version,de=j.getParameters(E,G.state,ce,D,W,S.state.lightProbeGridArray),_e=j.getProgramCacheKey(de);let Te=F.programs;F.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?D.environment:null,F.fog=D.fog;const Ie=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;F.envMap=A.get(E.envMap||F.environment,Ie),F.envMapRotation=F.environment!==null&&E.envMap===null?D.environmentRotation:E.envMapRotation,Te===void 0&&(E.addEventListener("dispose",Ge),Te=new Map,F.programs=Te,F.programVariants=new Map);let Xe=Te.get(_e);if(Xe!==void 0){if(F.currentProgram===Xe&&F.lightsStateVersion===Me)return el(E,de),Xe}else de.uniforms=j.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,W,de),E.onBeforeCompile(de,R),Xe=j.acquireProgram(de,_e),Te.set(_e,Xe),F.uniforms=de.uniforms;const Ee=F.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ee.clippingPlanes=K.uniform),el(E,de),F.needsLights=qd(E),F.lightsStateVersion=Me,F.needsLights&&(Ee.ambientLightColor.value=G.state.ambient,Ee.sunLights.value=G.state.sun,Ee.sunLightShadows.value=G.state.sunShadow,Ee.directionalLights.value=G.state.directional,Ee.directionalLightShadows.value=G.state.directionalShadow,Ee.spotLights.value=G.state.spot,Ee.spotLightShadows.value=G.state.spotShadow,Ee.rectAreaLights.value=G.state.rectArea,Ee.ltc_1.value=G.state.rectAreaLTC1,Ee.ltc_2.value=G.state.rectAreaLTC2,Ee.pointLights.value=G.state.point,Ee.pointLightShadows.value=G.state.pointShadow,Ee.hemisphereLights.value=G.state.hemi,Ee.sunShadowMatrix.value=G.state.sunShadowMatrix,Ee.sunShadowCascade.value=G.state.sunShadowCascade,Ee.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ee.spotLightMatrix.value=G.state.spotLightMatrix,Ee.spotLightMap.value=G.state.spotLightMap,Ee.pointShadowMatrix.value=G.state.pointShadowMatrix),F.numLightProbeGrids=Jo(S.state.lightProbeGridArray),F.currentProgram=Xe,F.uniformsList=null,Xe}function Vd(E,D,W,F,G){const ce=Pe.get(E),Me=ce.currentProgram.id+","+F+","+G;let de=ce.programVariants.get(Me);return de===void 0?(de=cs(E,D,W),ce.programVariants.set(Me,de)):(ce.currentProgram=de,ce.uniformsList=null,ce.outputColorSpace=F,ce.toneMapping=G),de}function Qo(E){if(E.uniformsList===null){const D=E.currentProgram.getUniforms();E.uniformsList=Ra.seqWithValue(D.seq,E.uniforms)}return E.uniformsList}function el(E,D){const W=Pe.get(E);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function Wd(E,D,W,F,G){D.isScene!==!0&&(D=$t),ze.resetTextureUnits();const ce=D.fog,Me=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?D.environment:null,de=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ke.workingColorSpace,_e=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Te=A.get(F.envMap||Me,_e),Ie=F.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xe=!!W.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ee=!!W.morphAttributes.position,Ve=!!W.morphAttributes.normal,pt=!!W.morphAttributes.color;let st=Vn;F.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(st=R.toneMapping);const it=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Dt=it!==void 0?it.length:0,be=Pe.get(F),Ft=S.state.lights;if(ft===!0&&(en===!0||E!==q)){const ot=E===q&&F.id===X;K.setState(F,E,ot)}let Qe=!1,oi=!1;F.version===be.__version?be.needsLights&&be.lightsStateVersion!==Ft.state.version||G.isBatchedMesh&&be.batching===!1||!G.isBatchedMesh&&be.batching===!0||G.isBatchedMesh&&be.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&be.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&be.instancing===!1||!G.isInstancedMesh&&be.instancing===!0||G.isSkinnedMesh&&be.skinning===!1||!G.isSkinnedMesh&&be.skinning===!0||G.isInstancedMesh&&be.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&be.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&be.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&be.instancingMorph===!1&&G.morphTexture!==null||be.envMap!==Te||F.fog===!0&&be.fog!==ce||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==K.numPlanes||be.numIntersection!==K.numIntersection)||be.vertexAlphas!==Ie||be.vertexTangents!==Xe||be.morphTargets!==Ee||be.morphNormals!==Ve||be.morphColors!==pt||be.morphTargetsCount!==Dt||be.numLightProbeGrids!==Jo(S.state.lightProbeGridArray)?Qe=!0:(be.outputColorSpace!==de||be.toneMapping!==st)&&(oi=!0):(Qe=!0,be.__version=F.version);let Nt=be.currentProgram;(Qe===!0||oi===!0)&&(Nt=oi===!0?Vd(F,D,G,de,st):cs(F,D,G),I&&F.isNodeMaterial&&I.onUpdateProgram(F,Nt,be));let ks=!1,Yn=!1,li=!1;const Ze=Nt.getUniforms(),wt=be.uniforms;if(oe.useProgram(Nt.program)&&(ks=!0,Yn=!0,li=!0),F.id!==X&&(X=F.id,Yn=!0),ks||q!==E){oe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ze.setValue(U,"projectionMatrix",E.projectionMatrix),Ze.setValue(U,"viewMatrix",E.matrixWorldInverse);const Mt=Ze.map.cameraPosition;Mt!==void 0&&Mt.setValue(U,ln.setFromMatrixPosition(E.matrixWorld)),ht.logarithmicDepthBuffer&&Ze.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Ze.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,Yn=!0,li=!0)}if(be.needsLights&&(Ft.state.sunShadowMap.length>0&&Ze.setValue(U,"sunShadowMap",Ft.state.sunShadowMap,ze),Ft.state.directionalShadowMap.length>0&&Ze.setValue(U,"directionalShadowMap",Ft.state.directionalShadowMap,ze),Ft.state.spotShadowMap.length>0&&Ze.setValue(U,"spotShadowMap",Ft.state.spotShadowMap,ze),Ft.state.pointShadowMap.length>0&&Ze.setValue(U,"pointShadowMap",Ft.state.pointShadowMap,ze)),G.isSkinnedMesh){Ze.setOptional(U,G,"bindMatrix"),Ze.setOptional(U,G,"bindMatrixInverse");const ot=G.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),Ze.setValue(U,"boneTexture",ot.boneTexture,ze))}G.isBatchedMesh&&(Ze.setOptional(U,G,"batchingTexture"),Ze.setValue(U,"batchingTexture",G._matricesTexture,ze),Ze.setOptional(U,G,"batchingIdTexture"),Ze.setValue(U,"batchingIdTexture",G._indirectTexture,ze),Ze.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Ze.setValue(U,"batchingColorTexture",G._colorsTexture,ze));const dn=W.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&P.update(G,W,Nt),(Yn||be.receiveShadow!==G.receiveShadow)&&(be.receiveShadow=G.receiveShadow,Ze.setValue(U,"receiveShadow",G.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&D.environment!==null&&(wt.envMapIntensity.value=D.environmentIntensity),wt.dfgLUT!==void 0&&(wt.dfgLUT.value=pg()),Yn){if(Ze.setValue(U,"toneMappingExposure",R.toneMappingExposure),be.needsLights&&Xd(wt,li),ce&&F.fog===!0&&se.refreshFogUniforms(wt,ce),se.refreshMaterialUniforms(wt,F,ge,Re,S.state.transmissionRenderTarget[E.id]),be.needsLights&&be.numLightProbeGrids>0){const ot=b;let Mt=0;for(const vn of S.state.lightProbeGridArray)vn.texture!==null&&(ot.textures[Mt]=vn.texture,ot.min[Mt]=vn.boundingBox.min,ot.max[Mt]=vn.boundingBox.max,ot.resolution[Mt]=vn.resolution,ot.intensity[Mt]=vn.intensity,Mt++);for(const vn in ot)ot[vn].length=Mt;wt.probesSH.value=ot.textures,wt.probesMin.value=ot.min,wt.probesMax.value=ot.max,wt.probesResolution.value=ot.resolution,wt.probesIntensity.value=ot.intensity}Ra.upload(U,Qo(be),wt,ze)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Ra.upload(U,Qo(be),wt,ze),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Ze.setValue(U,"center",G.center),Ze.setValue(U,"modelViewMatrix",G.modelViewMatrix),Ze.setValue(U,"normalMatrix",G.normalMatrix),Ze.setValue(U,"modelMatrix",G.matrixWorld),F.uniformsGroups!==void 0){const ot=F.uniformsGroups;for(let Mt=0,vn=ot.length;Mt<vn;Mt++){const nl=ot[Mt];he.update(nl,Nt),he.bind(nl,Nt)}}return Nt}function Xd(E,D){E.ambientLightColor.needsUpdate=D,E.sunLights.needsUpdate=D,E.sunLightShadows.needsUpdate=D,E.directionalLights.needsUpdate=D,E.directionalLightShadows.needsUpdate=D,E.pointLights.needsUpdate=D,E.pointLightShadows.needsUpdate=D,E.spotLights.needsUpdate=D,E.spotLightShadows.needsUpdate=D,E.rectAreaLights.needsUpdate=D,E.hemisphereLights.needsUpdate=D}function qd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(E,D,W){const F=Pe.get(E);F.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Pe.get(E.texture).__webglTexture=D,Pe.get(E.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:W,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,D){const W=Pe.get(E);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(E,D=0,W=0){Q=E,J=D,B=W;let F=null,G=!1,ce=!1;if(E){const de=Pe.get(E);if(de.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(U.FRAMEBUFFER,de.__webglFramebuffer),re.copy(E.viewport),ve.copy(E.scissor),Ne=E.scissorTest,oe.viewport(re),oe.scissor(ve),oe.setScissorTest(Ne),X=-1;return}else if(de.__webglFramebuffer===void 0)ze.setupRenderTarget(E);else if(de.__hasExternalTextures)ze.rebindTextures(E,Pe.get(E.texture).__webglTexture,Pe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ie=E.depthTexture;if(de.__boundDepthTexture!==Ie){if(Ie!==null&&Pe.has(Ie)&&(E.width!==Ie.image.width||E.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(E)}}const _e=E.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ce=!0);const Te=Pe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Te[D])?F=Te[D][W]:F=Te[D],G=!0):E.samples>0&&ze.useMultisampledRTT(E)===!1?F=Pe.get(E).__webglMultisampledFramebuffer:Array.isArray(Te)?F=Te[W]:F=Te,re.copy(E.viewport),ve.copy(E.scissor),Ne=E.scissorTest}else re.copy(Ce).multiplyScalar(ge).round(),ve.copy(tt).multiplyScalar(ge).round(),Ne=ct;if(W!==0&&(F=L),oe.bindFramebuffer(U.FRAMEBUFFER,F)&&oe.drawBuffers(E,F),oe.viewport(re),oe.scissor(ve),oe.setScissorTest(Ne),G){const de=Pe.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,de.__webglTexture,W)}else if(ce){const de=D;for(let _e=0;_e<E.textures.length;_e++){const Te=Pe.get(E.textures[_e]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+_e,Te.__webglTexture,W,de)}}else if(E!==null&&W!==0){const de=Pe.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,de.__webglTexture,W)}X=-1};function tl(E){const D=Pe.get(E);return(D.__readFormat!==E.format||D.__readType!==E.type)&&(D.__readFormat=E.format,D.__readType=E.type,D.__formatReadable=ht.textureFormatReadable(E.format),D.__typeReadable=ht.textureTypeReadable(E.type)),D}this.readRenderTargetPixels=function(E,D,W,F,G,ce,Me,de=0){if(!(E&&E.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me]),Array.isArray(_e)&&(_e=_e[0]),_e){const Te=oe.getBoundFramebuffer(U.READ_FRAMEBUFFER);oe.bindFramebuffer(U.READ_FRAMEBUFFER,_e);try{const Ie=E.textures[de],Xe=Ie.format,Ee=Ie.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);const Ve=tl(Ie);if(Ve.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=E.width-F&&W>=0&&W<=E.height-G&&U.readPixels(D,W,F,G,ie.convert(Xe),ie.convert(Ee),ce)}finally{oe.bindFramebuffer(U.READ_FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(E,D,W,F,G,ce,Me,de=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me]),Array.isArray(_e)&&(_e=_e[0]),_e)if(D>=0&&D<=E.width-F&&W>=0&&W<=E.height-G){const Te=oe.getBoundFramebuffer(U.READ_FRAMEBUFFER);oe.bindFramebuffer(U.READ_FRAMEBUFFER,_e);const Ie=E.textures[de],Xe=Ie.format,Ee=Ie.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);const Ve=tl(Ie);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,pt),U.bufferData(U.PIXEL_PACK_BUFFER,ce.byteLength,U.STREAM_READ),U.readPixels(D,W,F,G,ie.convert(Xe),ie.convert(Ee),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(U.READ_FRAMEBUFFER,Te);const st=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Tu(U,st,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,pt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ce),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(pt),U.deleteSync(st),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,D=null,W=0){const F=Math.pow(2,-W),G=Math.floor(E.image.width*F),ce=Math.floor(E.image.height*F),Me=D!==null?D.x:0,de=D!==null?D.y:0;ze.setTexture2D(E,0),oe.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Me,de,G,ce),oe.unbindTexture()},this.copyTextureToTexture=function(E,D,W=null,F=null,G=0,ce=0){let Me,de,_e,Te,Ie,Xe,Ee,Ve,pt;const st=E.isCompressedTexture?E.mipmaps[ce]:E.image;if(W!==null)Me=W.max.x-W.min.x,de=W.max.y-W.min.y,_e=W.isBox3?W.max.z-W.min.z:1,Te=W.min.x,Ie=W.min.y,Xe=W.isBox3?W.min.z:0;else{const Ze=Math.pow(2,-G);Me=Math.floor(E.width*Ze),de=Math.floor(E.height*Ze),E.isDataArrayTexture?_e=st.depth:E.isData3DTexture?_e=Math.floor(st.depth*Ze):_e=1,Te=0,Ie=0,Xe=0}F!==null?(Ee=F.x,Ve=F.y,pt=F.z):(Ee=0,Ve=0,pt=0);const it=ie.convert(D.format),Dt=ie.convert(D.type);let be;D.isData3DTexture?(ze.setTexture3D(D,0),be=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(ze.setTexture2DArray(D,0),be=U.TEXTURE_2D_ARRAY):(ze.setTexture2D(D,0),be=U.TEXTURE_2D),oe.activeTexture(U.TEXTURE0),oe.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),oe.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),oe.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);const Ft=oe.getParameter(U.UNPACK_ROW_LENGTH),Qe=oe.getParameter(U.UNPACK_IMAGE_HEIGHT),oi=oe.getParameter(U.UNPACK_SKIP_PIXELS),Nt=oe.getParameter(U.UNPACK_SKIP_ROWS),ks=oe.getParameter(U.UNPACK_SKIP_IMAGES);oe.pixelStorei(U.UNPACK_ROW_LENGTH,st.width),oe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,st.height),oe.pixelStorei(U.UNPACK_SKIP_PIXELS,Te),oe.pixelStorei(U.UNPACK_SKIP_ROWS,Ie),oe.pixelStorei(U.UNPACK_SKIP_IMAGES,Xe);const Yn=E.isDataArrayTexture||E.isData3DTexture,li=D.isDataArrayTexture||D.isData3DTexture;if(E.isDepthTexture){const Ze=Pe.get(E),wt=Pe.get(D),dn=Pe.get(Ze.__renderTarget),ot=Pe.get(wt.__renderTarget);oe.bindFramebuffer(U.READ_FRAMEBUFFER,dn.__webglFramebuffer),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let Mt=0;Mt<_e;Mt++)Yn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.get(E).__webglTexture,G,Xe+Mt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.get(D).__webglTexture,ce,pt+Mt)),U.blitFramebuffer(Te,Ie,Te+Me,Ie+de,Ee,Ve,Ee+Me,Ve+de,U.DEPTH_BUFFER_BIT,U.NEAREST);oe.bindFramebuffer(U.READ_FRAMEBUFFER,null),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Pe.has(E)){const Ze=Pe.get(E),wt=Pe.get(D);oe.bindFramebuffer(U.READ_FRAMEBUFFER,H),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let dn=0;dn<_e;dn++)Yn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ze.__webglTexture,G,Xe+dn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ze.__webglTexture,G),li?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wt.__webglTexture,ce,pt+dn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wt.__webglTexture,ce),G!==0?U.blitFramebuffer(Te,Ie,Te+Me,Ie+de,Ee,Ve,Ee+Me,Ve+de,U.COLOR_BUFFER_BIT,U.NEAREST):li?U.copyTexSubImage3D(be,ce,Ee,Ve,pt+dn,Te,Ie,Me,de):U.copyTexSubImage2D(be,ce,Ee,Ve,Te,Ie,Me,de);oe.bindFramebuffer(U.READ_FRAMEBUFFER,null),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else li?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(be,ce,Ee,Ve,pt,Me,de,_e,it,Dt,st.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(be,ce,Ee,Ve,pt,st.width,st.height,_e,it,st.data):U.texSubImage3D(be,ce,Ee,Ve,pt,Me,de,_e,it,Dt,st):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ce,Ee,Ve,Me,de,it,Dt,st.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ce,Ee,Ve,st.width,st.height,it,st.data):U.texSubImage2D(U.TEXTURE_2D,ce,Ee,Ve,Me,de,it,Dt,st);oe.pixelStorei(U.UNPACK_ROW_LENGTH,Ft),oe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qe),oe.pixelStorei(U.UNPACK_SKIP_PIXELS,oi),oe.pixelStorei(U.UNPACK_SKIP_ROWS,Nt),oe.pixelStorei(U.UNPACK_SKIP_IMAGES,ks),ce===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(be),oe.unbindTexture()},this.initRenderTarget=function(E){Pe.get(E).__webglFramebuffer===void 0&&ze.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ze.setTextureCube(E,0):E.isData3DTexture?ze.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ze.setTexture2DArray(E,0):ze.setTexture2D(E,0),oe.unbindTexture()},this.resetState=function(){J=0,B=0,Q=null,oe.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}function gg(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},r={},o=i[0].morphTargetsRelative,l=new It;l.morphTargetsRelative=o;let c=0;for(let d=0;d<i.length;++d){const u=i[d];let h=0,_=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.morphAttributes[m]),_++}if(_!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,d),c+=m}}if(t){let d=0;const u=[];for(let h=0;h<i.length;++h){const _=i[h].index;for(let m=0;m<_.count;++m)u.push(_.getX(m)+d);d+=i[h].attributes.position.count}l.setIndex(u)}for(const d in a){const u=hc(a[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(const d in r){const u=r[d][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<u;++h){const _=[];for(let x=0;x<r[d].length;++x)_.push(r[d][x][h]);const m=hc(_);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(m)}}}return l}function hc(i){let e,t,n,s=-1,a=0;for(let c=0;c<i.length;++c){const d=i[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=d.isInterleavedBufferAttribute?jt:d.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=d.count*t}const r=new e(a),o=new xn(r,t,n);let l=0;for(let c=0;c<i.length;++c){const d=i[c];if(d.isInterleavedBufferAttribute){const u=l/t;for(let h=0,_=d.count;h<_;h++)for(let m=0;m<t;m++){const x=d.getComponent(h,m);o.setComponent(h+u,m,x)}}else r.set(d.array,l);l+=d.count*t}return s!==void 0&&(o.gpuType=s),o}const _g=new Float64Array(1);new Int32Array(_g.buffer);const xg=new wi(1,1,1),vg=new Tn(1,1);new rs(1,1,1,10);new Ti(1,0);new Ti(1,1);const yg=(()=>{const i=new It;return i.setAttribute("position",new _t([-.16,0,0,.16,0,0,0,-.42,0],3)),i.setAttribute("uv",new _t([0,1,1,1,.5,0],2)),i.computeVertexNormals(),i})();function rn(i,e=0,t=0){const n=new Fe(i);return n.offsetHSL(0,t,e),"#"+n.getHexString()}function In(i=1){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}const Sg=(i,e,t)=>Math.max(e,Math.min(t,i)),Ji=new Map;function O(i,e={}){const t=i+JSON.stringify(e);return Ji.has(t)||Ji.set(t,new Ns({color:i,roughness:.88,metalness:0,flatShading:!0,...e})),Ji.get(t)}function as(i,e={}){const t="basic:"+i+JSON.stringify(e);return Ji.has(t)||Ji.set(t,new Us({color:i,...e})),Ji.get(t)}function Qi(i,e={}){return new Ns({map:i,roughness:.92,metalness:0,...e})}function Mg(i,e={}){return new Us({map:i,toneMapped:!1,transparent:!!e.transparent,alphaTest:e.alphaTest||0,side:e.doubleSide?gn:ni,depthWrite:e.depthWrite!==!1,...e})}class Qt{constructor(){this.buckets=new Map}addGeometry(e,t,n,s=!1){let a=e.index?e.toNonIndexed():e.clone();a.applyMatrix4(n),a.hasAttribute("uv2")&&a.deleteAttribute("uv2"),a.clearGroups();const r=t.uuid+(s?"|c":"|n");this.buckets.has(r)||this.buckets.set(r,{material:t,cast:s,geos:[]}),this.buckets.get(r).geos.push(a)}_matrix(e,t,n,s=0,a=0,r=0,o=1,l=1,c=1){const d=new Mi().setFromEuler(new $n(s,a,r,"YXZ"));return new et().compose(new z(e,t,n),d,new z(o,l,c))}box(e,t,n,s,a,r,o,l={}){return this.addGeometry(xg,e,this._matrix(a,r,o,l.rx,l.ry,l.rz,t,n,s),!!l.cast),this}cyl(e,t,n,s,a,r,o,l,c={}){const d=new rs(t,n,s,a);return this.addGeometry(d,e,this._matrix(r,o,l,c.rx,c.ry,c.rz),!!c.cast),this}ico(e,t,n,s,a,r,o={}){const l=new Ti(t,n);return this.addGeometry(l,e,this._matrix(s,a,r,o.rx,o.ry,o.rz,o.sx||1,o.sy||1,o.sz||1),!!o.cast),this}sphere(e,t,n,s,a,r={}){const o=new zs(t,r.ws||10,r.hs||7);return this.addGeometry(o,e,this._matrix(n,s,a,r.rx,r.ry,r.rz,r.sx||1,r.sy||1,r.sz||1),!!r.cast),this}build(e){for(const t of this.buckets.values()){if(!t.geos.length)continue;const n=gg(t.geos,!1);for(const a of t.geos)a.dispose();if(!n)continue;const s=new gt(n,t.material);s.castShadow=t.cast,s.receiveShadow=!0,e.add(s)}return this.buckets.clear(),e}}function qt(i,e,t,{repeat:n=null,anisotropy:s=4}={}){const a=document.createElement("canvas");a.width=i,a.height=e;const r=a.getContext("2d");t(r,i,e);const o=new sh(a);return o.colorSpace=Wt,o.anisotropy=s,n&&(o.wrapS=o.wrapT=gi,o.repeat.set(n[0],n[1])),o}function fc(i,e,t,n,s,a=400){let r=Math.floor(n);do{if(i.font=`${a} ${r}px "${s}", sans-serif`,i.measureText(e).width<=t)break;r-=2}while(r>10);return r}function Jt(i,e={}){const{w:t=512,h:n=128,bg:s="#efe2c4",fg:a="#2c2118",border:r=8,borderColor:o=null,stripe:l=null,stripePos:c="both",font:d="Russo One",weight:u=400,size:h=null,sub:_=null,subColor:m=null,subSize:x=.3,subFont:f="PT Sans",padding:g=26,grain:v=.08,seed:w=7,autoCase:b=!1}=e,T=b?i.toUpperCase():i;return qt(t,n,S=>{S.fillStyle=s,S.fillRect(0,0,t,n);const p=S.createLinearGradient(0,0,0,n);p.addColorStop(0,"rgba(255,255,255,0.12)"),p.addColorStop(.55,"rgba(255,255,255,0)"),p.addColorStop(1,"rgba(0,0,0,0.10)"),S.fillStyle=p,S.fillRect(0,0,t,n);const y=o||a;if(r>0&&(S.strokeStyle=y,S.lineWidth=r,S.strokeRect(r/2+2,r/2+2,t-r-4,n-r-4)),l){S.fillStyle=l;const I=Math.max(5,n*.06);c!=="bottom"&&S.fillRect(r+2,r+2,t-r*2-4,I),c!=="top"&&S.fillRect(r+2,n-r-2-I,t-r*2-4,I)}if(v>0){const I=In(w+t),L=Math.floor(t*n/700*v*8);for(let H=0;H<L;H++)S.fillStyle=I()>.5?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.07)",S.fillRect(I()*t,I()*n,1+I()*3,1+I()*2)}const C=t-g*2,R=_?n*(1-x-.1):n;let N=h||Math.floor(R*.62);if(N=fc(S,T,C,N,d,u),S.fillStyle=a,S.textAlign="center",S.textBaseline="middle",S.font=`${u} ${N}px "${d}", sans-serif`,S.fillText(T,t/2,_?n*(.5-x/2-.02):n*.5+2),_){let I=Math.min(n*x,t*.85/Math.max(8,_.length)*1.75);I=fc(S,_,C,I,f,700),S.fillStyle=m||a,S.font=`700 ${I}px "${f}", sans-serif`,S.fillText(_,t/2,n*(.5+(1-x)/2-.01))}})}function bg({title:i,sub:e,top:t="PRL • 1980",bg:n="#efe1c2",fg:s="#a62e28",accent:a="#2f4f7a",w:r=1024,h:o=320}){return qt(r,o,l=>{l.fillStyle=n,l.fillRect(0,0,r,o),l.save(),l.translate(105,o/2);for(let d=0;d<12;d++)l.rotate(Math.PI/6),l.fillStyle=d%2?a:s,l.globalAlpha=.9,l.beginPath(),l.moveTo(0,0),l.lineTo(260,-24),l.lineTo(260,24),l.closePath(),l.fill();l.restore(),l.fillStyle=n,l.beginPath(),l.arc(105,o/2,62,0,Math.PI*2),l.fill(),l.strokeStyle=s,l.lineWidth=8,l.stroke(),l.fillStyle=s,l.font='400 28px "Russo One", sans-serif',l.textAlign="center",l.fillText("★",105,o/2+11),l.textAlign="center",l.fillStyle=a,l.font='700 26px "PT Mono", monospace',l.fillText(t,r/2+70,48),l.fillStyle=s;let c=168;do l.font=`400 ${c}px "Russo One", sans-serif`,c-=4;while(l.measureText(i).width>r-360&&c>40);if(l.fillText(i,r/2+70,o*.53),e){l.fillStyle=a;let d=32;do l.font=`700 ${d}px "PT Sans", sans-serif`,d-=2;while(l.measureText(e).width>r-360&&d>15);l.fillText(e,r/2+70,o-40)}l.strokeStyle=a,l.lineWidth=8,l.strokeRect(14,14,r-28,o-28)})}function Rd(i,e="#efe2c4",t=8){return qt(256,128,(n,s,a)=>{const r=s/t;for(let o=0;o<t;o++)n.fillStyle=o%2?e:i,n.fillRect(o*r,0,r+1,a),n.fillStyle="rgba(0,0,0,0.07)",n.fillRect(o*r+r-2,0,2,a);n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(0,a-8,s,8),n.fillStyle="rgba(255,255,255,0.07)",n.fillRect(0,0,s,10)})}function Cd(i,e="#efe2c4",t=12){return qt(768,84,(n,s,a)=>{const r=s/t;for(let o=0;o<t;o++){const l=o*r,c=l+r/2;n.fillStyle=o%2?e:i,n.beginPath(),n.moveTo(l,0),n.lineTo(l,24),n.arc(c,24,r/2,Math.PI,0,!0),n.lineTo(l+r,0),n.closePath(),n.fill(),n.strokeStyle="rgba(0,0,0,0.14)",n.lineWidth=2,n.stroke(),n.fillStyle="rgba(0,0,0,0.07)",n.fillRect(l,0,2,24)}n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(0,0,s,6)})}function pc(i=3,e=["#b4a58f","#a69680","#b9ab95","#9a8c79","#c0af96","#8f8373"]){return qt(512,512,(t,n,s)=>{const a=In(i);t.fillStyle="#7e7364",t.fillRect(0,0,n,s);const r=10,o=6,l=s/r,c=n/o;for(let d=0;d<r;d++){const u=d%2*c*.5;for(let h=-1;h<=o;h++){const _=h*c+u+2.5,m=d*l+2.5,x=c-5,f=l-5;t.fillStyle=e[Math.floor(a()*e.length)],t.beginPath(),t.roundRect(_,m,x,f,6),t.fill(),t.fillStyle="rgba(255,255,255,0.10)",t.fillRect(_+5,m+4,x-10,3),t.fillStyle="rgba(0,0,0,0.10)",t.fillRect(_+5,m+f-7,x-10,3),a()<.35&&(t.fillStyle="rgba(60,50,40,0.10)",t.beginPath(),t.arc(_+x*a(),m+f*a(),8+a()*16,0,Math.PI*2),t.fill())}}for(let d=0;d<900;d++)t.fillStyle=a()>.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",t.fillRect(a()*n,a()*s,2,2)})}function Eg(){return qt(256,256,(i,e,t)=>{const n=In(91);i.fillStyle="#6c6964",i.fillRect(0,0,e,t);for(let s=0;s<2600;s++)i.fillStyle=n()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.10)",i.fillRect(n()*e,n()*t,1+n()*2,1+n()*2)})}function wg(){return qt(512,256,(i,e,t)=>{i.fillStyle="#7c3329",i.fillRect(0,0,e,t),i.strokeStyle="#d4b277",i.lineWidth=10,i.strokeRect(12,12,e-24,t-24),i.strokeStyle="#3f2c24",i.lineWidth=4,i.strokeRect(28,28,e-56,t-56),i.save(),i.translate(e/2,t/2),i.rotate(Math.PI/4),i.fillStyle="#3c3f48",i.fillRect(-58,-58,116,116),i.strokeStyle="#d4b277",i.lineWidth=7,i.strokeRect(-58,-58,116,116),i.fillStyle="#d4b277",i.fillRect(-22,-22,44,44),i.restore(),i.fillStyle="#d4b277";for(const n of[90,e-90])for(const s of[70,t-70])i.save(),i.translate(n,s),i.rotate(Math.PI/4),i.fillRect(-15,-15,30,30),i.restore();i.fillStyle="#d4b277";for(let n=8;n<t;n+=12)i.fillRect(0,n,12,5),i.fillRect(e-12,n,12,5)})}function Tg(){return qt(512,384,(i,e,t)=>{i.fillStyle="#071a0c",i.fillRect(0,0,e,t);for(let n=0;n<t;n+=4)i.fillStyle="rgba(0,0,0,0.22)",i.fillRect(0,n,e,2);i.fillStyle="#8dff92",i.shadowColor="#5dff70",i.shadowBlur=12,i.font='400 46px "Russo One", sans-serif',i.fillText("UNITRA",30,62),i.font='700 24px "PT Mono", monospace',i.fillText("MERKURY 80",32,94),i.fillStyle="#b6ffba",i.font='400 22px "PT Mono", monospace',i.fillText("> SYSTEM ZAOPATRZENIA",32,160),i.fillText("> TARGOWISKO v1.980",32,192),i.fillText("> KATALOG: 12 POZYCJI",32,224),i.fillStyle="#e1ffe2",i.fillText("GOTOWY _",32,290),i.fillStyle="#8dff92",i.fillRect(32,318,448,4),i.font='400 16px "PT Mono", monospace',i.fillText("NACISNIJ [K] ABY ROZPOCZĄĆ",32,352),i.shadowBlur=0})}function Ag(){return qt(384,448,(i,e,t)=>{i.fillStyle="#243a32",i.fillRect(0,0,e,t),i.strokeStyle="#c9a76c",i.lineWidth=16,i.strokeRect(10,10,e-20,t-20),i.fillStyle="#f3ead7",i.textAlign="center",i.font='400 62px "Russo One", sans-serif',i.fillText("CENNIK",e/2,102),i.strokeStyle="rgba(243,234,215,0.7)",i.lineWidth=4,i.beginPath(),i.moveTo(50,126),i.lineTo(e-50,128),i.stroke(),i.font='700 44px "PT Sans", sans-serif',i.fillStyle="#ffd27a",i.fillText("od 25 zł",e/2,194),i.fillStyle="#f3ead7",i.font='700 34px "PT Sans", sans-serif',i.fillText("TARGOWANIE",e/2,286),i.fillText("WSKAZANE!",e/2,330),i.font='700 27px "PT Mono", monospace',i.fillStyle="#b8d8c1",i.fillText("JEANSY USA",e/2,392)})}function Rg(i,{fg:e="#9a2f27",bg:t="#f4ead2"}={}){return qt(256,128,(n,s,a)=>{n.fillStyle=t,n.fillRect(0,0,s,a),n.strokeStyle=e,n.lineWidth=7,n.strokeRect(6,6,s-12,a-12),n.fillStyle=e,n.textAlign="center",n.textBaseline="middle";let r=62;do n.font=`400 ${r}px "Russo One", sans-serif`,r-=2;while(n.measureText(i).width>s-40&&r>20);n.fillText(i,s/2,a/2+3)})}function Cg(){return qt(512,256,(i,e,t)=>{i.fillStyle="#d5c7aa",i.fillRect(0,0,e,t);const n=[["TYGODNIK","#b63a2f","#f5e6c8"],["KRONIKA","#2e4f7c","#f5e6c8"],["MALUCH","#d7a534","#2c241c"],["MODA","#e7d7b8","#8e2f66"],["SPORT","#3c6b4a","#f5e6c8"],["FILM","#6a3f76","#ffd77a"],["GIEŁDA","#e8dcc3","#2c5a6a"],["DZIAŁKOWIEC","#4c7a3d","#f5e6c8"]],s=e/4,a=t/2;for(let r=0;r<8;r++){const o=r%4*s,l=Math.floor(r/4)*a,[c,d,u]=n[r];i.fillStyle=d,i.fillRect(o+6,l+6,s-12,a-12),i.fillStyle="rgba(0,0,0,0.15)",i.fillRect(o+s-11,l+6,5,a-12),i.fillStyle=u,i.textAlign="center";let h=29;do i.font=`400 ${h}px "Russo One", sans-serif`,h-=2;while(i.measureText(c).width>s-24&&h>12);i.fillText(c,o+s/2,l+46),i.globalAlpha=.5,i.fillRect(o+24,l+64,s-48,a-88),i.globalAlpha=1,i.fillStyle=d,i.beginPath(),i.arc(o+s/2,l+64+(a-88)/2,16,0,Math.PI*2),i.fill()}})}function Tr({top:i="TARGOWISKO MIEJSKIE",title:e="KUPUJ TANIO",sub:t="I SMACZNIE!",bg:n="#efe1c2",fg:s="#25201c",accent:a="#b1372e",motif:r="sun"}){return qt(384,512,(o,l,c)=>{if(o.fillStyle=n,o.fillRect(0,0,l,c),o.fillStyle=a,r==="sun"){o.beginPath(),o.arc(l/2,200,118,Math.PI,0),o.fill();for(let h=0;h<7;h++)o.save(),o.translate(l/2,200),o.rotate(-Math.PI+(h+.5)*Math.PI/7),o.fillRect(-5,-170,10,52),o.restore()}else if(r==="bars")for(let h=0;h<5;h++)o.fillStyle=h%2?s:a,o.fillRect(0,70+h*42,l,30);else r==="diamond"&&(o.save(),o.translate(l/2,200),o.rotate(Math.PI/4),o.fillRect(-105,-105,210,210),o.fillStyle=n,o.fillRect(-60,-60,120,120),o.fillStyle=a,o.fillRect(-26,-26,52,52),o.restore());o.fillStyle=s,o.textAlign="center",o.font='700 23px "PT Mono", monospace',o.fillText(i.toUpperCase(),l/2,42),o.font='400 52px "Russo One", sans-serif';let d=54;do o.font=`400 ${d}px "Russo One", sans-serif`,d-=2;while(o.measureText(e).width>l-40&&d>24);o.fillText(e,l/2,374),o.fillStyle=a,o.font='700 37px "PT Sans", sans-serif';let u=38;do o.font=`700 ${u}px "PT Sans", sans-serif`,u-=2;while(o.measureText(t).width>l-40&&u>18);o.fillText(t,l/2,426),o.strokeStyle=s,o.lineWidth=8,o.strokeRect(12,12,l-24,c-24),o.fillStyle=s,o.fillRect(40,456,l-80,5),o.font='700 19px "PT Mono", monospace',o.fillText("PRL • HANDEL • 1980",l/2,490)})}function rt(i,e,t,n,s,a,r,o={}){const l=Mg(e,o),c=new gt(vg,l);return c.scale.set(t,n,1),c.position.set(s,a,r),c.rotation.set(o.rx||0,o.ry||0,o.rz||0,"YXZ"),c.renderOrder=o.renderOrder||0,i.add(c),c}function Pg(i){const e=new si({side:Vt,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new Fe("#4779a8")},midColor:{value:new Fe("#e9c293")},bottomColor:{value:new Fe("#d7b48e")}},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 bottomColor;
      varying vec3 vWorld;
      void main() {
        float h = normalize(vWorld).y;
        vec3 col = mix(bottomColor, midColor, smoothstep(-0.08, 0.12, h));
        col = mix(col, topColor, smoothstep(0.10, 0.72, h));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),t=new gt(new zs(120,24,14),e);t.renderOrder=-10,i.add(t);const n=qt(256,256,(l,c,d)=>{const u=l.createRadialGradient(c/2,d/2,4,c/2,d/2,c/2);u.addColorStop(0,"rgba(255,244,214,1)"),u.addColorStop(.18,"rgba(255,224,160,0.95)"),u.addColorStop(.45,"rgba(255,196,120,0.35)"),u.addColorStop(1,"rgba(255,180,100,0)"),l.fillStyle=u,l.fillRect(0,0,c,d)}),s=new ju(new sd({map:n,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1,opacity:.95}));s.position.set(-34,25,-62),s.scale.set(34,34,1),i.add(s);const a=new Us({color:"#f8e5cb",transparent:!0,opacity:.55,depthWrite:!1,fog:!1,toneMapped:!1}),r=new Qt,o=[[-26,30,-54,1.5],[-6,34,-62,2],[18,29,-50,1.6],[36,33,-58,1.8],[-42,26,-44,1.2]];for(const[l,c,d,u]of o)r.ico(a,2.6,1,l,c,d,{sx:1.8*u,sy:.55*u,sz:.8*u}),r.ico(a,2.2,1,l+2.8*u,c-.2,d,{sx:1.5*u,sy:.48*u,sz:.75*u}),r.ico(a,2,1,l-2.7*u,c-.25,d+.2,{sx:1.4*u,sy:.42*u,sz:.7*u});r.build(i)}function Lg(i,e){const t=Math.min(8,e.capabilities.getMaxAnisotropy?.()||4),n=new gt(new Tn(160,160),O("#918673",{roughness:1}));n.rotation.x=-Math.PI/2,n.position.y=-.05,n.receiveShadow=!0,i.add(n);const s=pc(11);s.anisotropy=t,s.wrapS=s.wrapT=gi,s.repeat.set(11,6.6);const a=new gt(new Tn(48,28.2),Qi(s,{roughness:.97}));a.rotation.x=-Math.PI/2,a.position.set(0,0,2.7),a.receiveShadow=!0,i.add(a);const r=pc(29,["#c9bba3","#b9aa92","#d1c3aa","#b1a28c"]);r.anisotropy=t,r.wrapS=r.wrapT=gi,r.repeat.set(4.2,3.4);const o=new gt(new Tn(13.6,11.2),Qi(r,{roughness:.95}));o.rotation.x=-Math.PI/2,o.position.set(0,.008,2.9),o.receiveShadow=!0,i.add(o);const l=new Qt,c=Eg();c.wrapS=c.wrapT=gi,c.repeat.set(10,1);const d=new gt(new Tn(64,3.5),Qi(c,{roughness:.96}));d.rotation.x=-Math.PI/2,d.position.set(0,.015,-12.85),d.receiveShadow=!0,i.add(d),l.box(O("#b6ad9e"),66,.12,1.2,0,0,-15),l.box(O("#a79d8c"),66,.14,.5,0,.02,-14.55),l.box(O("#a79d8c"),66,.14,.5,0,.02,-11.2),l.box(O("#d3cbb8"),66,.035,.055,0,.12,-16.05),l.box(O("#d3cbb8"),66,.035,.055,0,.12,-14.05);for(let h=-28;h<=28;h+=4.1)l.box(O("#c2b9a7"),.035,.018,1.25,h,.065,-15);for(const h of[-20.5,-6.5,6.5,20.5])l.cyl(O("#555752"),.09,.12,4.6,8,h,2.3,-16.15),l.box(O("#555752"),.2,.16,.75,h,4.55,-15.75),l.box(O("#e8d69c"),.58,.08,.48,h,4.42,-15.55);l.box(O("#d1c7ad"),.06,5.8,.06,-22,2.9,-19.5),l.box(O("#d1c7ad"),.06,5.8,.06,22,2.9,-19.5),l.box(O("#77766f"),44.5,.08,.08,0,5.55,-19.5),l.box(O("#77766f"),44.5,.08,.08,0,5.18,-20.7),l.box(O("#b9b0a0"),48.4,.16,.34,0,.02,-11.05),l.box(O("#b9b0a0"),.34,.16,28.2,-24.1,.02,2.7),l.box(O("#b9b0a0"),.34,.16,28.2,24.1,.02,2.7);const u=O("#d9cfb8",{roughness:.9});for(let h=-27;h<=27;h+=3.6)Math.abs(h)<2.4||l.box(u,1.7,.02,.13,h,.033,-12.85);for(let h=0;h<7;h++)l.box(u,.48,.02,3,-2.1+h*.7,.034,-12.85);l.cyl(O("#5f5a52"),.42,.42,.025,12,-6.2,.02,10.6),l.cyl(O("#5f5a52"),.35,.35,.025,12,7,.02,10.2),l.build(i)}function mc(i,e,t=1){const n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)}function Ss(i,e){const t=new Pt;t.position.set(e.x,0,e.z),t.rotation.y=e.ry||0,i.add(t);const n=new Qt,s=In(e.seed||1),a=3.2+e.floors*2.8+.45,r=e.color,o=O(r),l=O(rn(r,-.07)),c=O("#4d4b47"),d=O("#2c3d48",{roughness:.3,metalness:.15}),u=O("#ffd78c",{emissive:"#ffbb55",emissiveIntensity:.75,roughness:.5}),h=O(rn(r,.12)),_=O("#b6afa2");n.box(o,e.w,a,e.d,0,a/2,0),n.box(l,e.w,.5,e.d+.12,0,.25,0),n.box(l,e.w+.16,.24,e.d+.16,0,3.15,0),n.box(c,e.w+.5,.38,e.d+.5,0,a+.19,0),n.box(c,e.w+.24,.5,.26,0,a+.5,e.d/2+.12),n.box(l,e.w,.34,.2,0,a+.56,e.d/2-.05);const m=1.15,x=e.w-2*m,f=b=>-e.w/2+m+(b+.5)*x/e.cols;if(e.stairCol!=null){const b=f(e.stairCol);n.box(l,x/e.cols*1.02,a-3.3,.09,b,3.2+(a-3.2)/2,e.d/2+.05)}for(let b=0;b<e.floors;b++)for(let T=0;T<e.cols;T++){if(e.mural&&b===e.mural.floor&&e.mural.skipCols.includes(T))continue;const p=f(T),y=3.2+b*2.8+1.5,C=mc(T,b,e.seed)<.16;n.box(C?u:d,.88,1.16,.12,p,y,e.d/2+.04),n.box(h,1.02,.085,.2,p,y-.62,e.d/2+.1),n.box(h,.055,1.16,.04,p,y,e.d/2+.115)}const g=e.balconyCols||[],v=["#f0e2c8","#b83c33","#3c5f88","#d6ad4a","#d5c1b0","#5f7f65"];for(let b=0;b<e.floors;b++)for(const T of g){if(e.mural&&b===e.mural.floor&&e.mural.skipCols.includes(T))continue;const S=f(T)+.15,p=3.2+b*2.8+.34,y=e.d/2+.5;if(n.box(_,2.15,.13,1.05,S,p,y),n.box(O("#98948b"),2.1,.84,.07,S,p+.48,y+.49),n.box(O("#c8c1b4"),2.18,.065,.12,S,p+.93,y+.49),n.box(_,.1,.86,1.02,S-1.03,p+.47,y),n.box(_,.1,.86,1.02,S+1.03,p+.47,y),mc(T+9,b,e.seed)<.42){const C=v[Math.floor(s()*v.length)];n.box(O(C),.34,.62,.035,S-.55,p+.62,y+.55,{rz:.02}),n.box(O(v[Math.floor(s()*v.length)]),.3,.52,.035,S-.18,p+.56,y+.56,{rz:-.03})}}const w=e.groundSigns?.length||0;if(w>0){n.box(l,e.w,2.72,.14,0,1.6,e.d/2+.02);const b=e.w/w;e.groundSigns.forEach((T,S)=>{const p=-e.w/2+(S+.5)*b,y=e.d/2+.13;n.box(d,b*.58,1.72,.1,p-b*.09,1.58,y);const C=S%2===0?O("#ffd38a",{emissive:"#ffc266",emissiveIntensity:.5,roughness:.6}):O("#e8b878",{emissive:"#d99b55",emissiveIntensity:.35,roughness:.6});n.box(C,b*.26,1.05,.05,p-b*.2,1.62,y+.065),n.box(d,.055,1.72,.08,p-b*.09,1.58,y+.09),n.box(O("#4b3324"),.64,2.1,.12,p+b*.32,1.2,y+.02),n.box(O("#2d3d48",{roughness:.35}),.42,.72,.06,p+b*.32,1.65,y+.09);const R=T.awning?O(T.awning):null;R&&n.box(R,b*.84,.09,.9,p,2.56,y+.42,{rx:.2});const N=Jt(T.text,{w:640,h:140,bg:T.bg||"#efe2c4",fg:T.fg||"#2b2118",sub:T.sub||null,subColor:T.subColor||null,stripe:T.stripe||null,border:8,size:T.size||62,subSize:.3,padding:30,grain:.08,seed:(e.seed||1)+S*7}),I=b*.84,L=.64;n.box(O(T.board||"#332b24"),I+.14,L+.14,.12,p,2.98,y+.08),rt(t,N,I,L,p,2.98,y+.15),T.neon&&n.box(as(T.neon),I*.86,.045,.03,p,2.62,y+.18)})}if(e.mural){const b=e.mural,T=b.skipCols,S=T[0],p=T[T.length-1],y=(f(S)+f(p))/2,C=Math.abs(f(p)-f(S))+x/e.cols+.5,R=3.2+b.floor*2.8+1.45;n.box(O(rn(r,.02)),C+.3,2.45,.08,y,R,e.d/2+.06);const N=Jt(b.text,{w:1200,h:240,bg:rn(r,.02),fg:b.fg,sub:b.sub||null,subColor:b.fg,border:0,font:"Russo One",size:124,subSize:.28,padding:26,grain:.22,seed:(e.seed||3)+50});rt(t,N,C,2.3,y,R,e.d/2+.105)}if(e.billboard){const b=e.billboard,T=b.w||8.4,S=b.h||2.6,p=a+1.9,y=e.d/2-1.2;n.box(O("#4a4642"),.18,2.6,.18,-T*.32,a+.9,y-.08),n.box(O("#4a4642"),.18,2.6,.18,T*.32,a+.9,y-.08),n.box(O("#3e3a36"),.12,1.9,.12,0,a+1,y-.06,{rz:.7}),n.box(O("#5a554f"),T+.3,S+.3,.16,0,p,y);const C=bg({title:b.title,sub:b.sub,top:b.top});rt(t,C,T,S,0,p,y+.1)}for(let b=0;b<3;b++){const T=-e.w*.36+b*e.w*.34+s()*.8,S=1.5+s()*1.5;n.box(O("#4c4b4a"),.055,S,.055,T,a+.55+S/2,-e.d*.18+s()*1.2),n.box(O("#4c4b4a"),.9,.045,.045,T,a+.55+S*.82,-e.d*.18),n.box(O("#4c4b4a"),.6,.04,.04,T,a+.55+S*.62,-e.d*.18)}return n.box(l,1.6,.9,1.3,e.w*.28,a+.82,-e.d*.15),n.box(O("#6b6761"),1.8,.1,1.5,e.w*.28,a+1.3,-e.d*.15),n.build(t),t}function Ig(i){Ss(i,{x:-12.7,z:-19.5,w:12.2,d:7.8,floors:4,cols:6,seed:11,color:"#a8a49b",stairCol:2,balconyCols:[1,4],groundSigns:[{text:"BAR MLECZNY",sub:"ZUPA • PLACEK • NABIAŁ",bg:"#f0e3c8",fg:"#9e2f29",stripe:"#9e2f29",board:"#d9caad",awning:"#b33a2f",neon:"#f3d9a0"}]}),Ss(i,{x:.5,z:-19.55,w:13.4,d:8.4,floors:5,cols:7,seed:23,color:"#b9aa8d",stairCol:3,balconyCols:[1,4,5],groundSigns:[{text:"PEWEX",sub:"TOWARY Z IMPORTU",bg:"#204f8c",fg:"#f8eed9",subColor:"#ffd766",stripe:"#e0b33f",board:"#1d3b63",awning:"#234f8a",neon:"#ffd766"},{text:"DOM TOWAROWY",sub:"CENTRUM HANDLOWE",bg:"#7e2c26",fg:"#f7ebd3",stripe:"#dcb45c",board:"#5d211d",awning:"#7e2c26"}],billboard:{title:"POKÓJ",sub:"NIECH ŻYJE POKÓJ NA ŚWIECIE",top:"PRL • LIPIEC 1980",w:8.8,h:2.75}}),Ss(i,{x:13.5,z:-19.5,w:11.8,d:7.8,floors:4,cols:5,seed:37,color:"#9fa19c",stairCol:1,balconyCols:[0,3],groundSigns:[{text:"KSIĄŻKI • PRASA",sub:"RUCH • PISMA • KSIĄŻKI",bg:"#e8d9b9",fg:"#293d4d",stripe:"#b33a2f",board:"#cbbda0",awning:"#33556f"}]}),Ss(i,{x:-23.6,z:-4.8,w:16,d:8,floors:5,cols:7,seed:41,ry:Math.PI/2,color:"#9c9992",stairCol:2,balconyCols:[0,3,6],groundSigns:[{text:"SKLEP SPOŻYWCZY",sub:"ARTYKUŁY ŻYWNOŚCIOWE",bg:"#e9dcc2",fg:"#3e5f3e",stripe:"#3e5f3e",board:"#d2c4a7",awning:"#4c6e4a"},{text:"MIĘSO I WĘDLINY",sub:"ŚWIEŻE • CODZIENNIE",bg:"#f0e0c3",fg:"#9e2f29",stripe:"#9e2f29",board:"#ddcaad",awning:"#a43a2f"}],mural:{text:"Czyn społeczny",sub:"BUDUJE NASZĄ WSPÓLNĄ PRZYSZŁOŚĆ",floor:4,skipCols:[2,3,4,5],bg:"#9c9992",fg:"#efe0c2"}}),Ss(i,{x:23.6,z:-5,w:16,d:8,floors:5,cols:7,seed:53,ry:-Math.PI/2,color:"#b2a588",stairCol:5,balconyCols:[0,3,6],groundSigns:[{text:"KINO POKÓJ",sub:"FILM RADZIECKI • BILETY 15 zł",bg:"#2d2b4a",fg:"#ffd77a",subColor:"#f2ece0",stripe:"#c94a4a",board:"#201e38",awning:"#3c3a66",neon:"#ffcf5a"},{text:"KWIACIARNIA",sub:"KWIATY CIĘTE I DONICZKOWE",bg:"#f2e5ca",fg:"#a1352d",stripe:"#4f7c4a",board:"#dccdb0",awning:"#b33a2f"}],mural:{text:"PRZODUJEMY W PRACY",sub:"BRYGADA SOCJALISTYCZNEJ PRACY",floor:4,skipCols:[1,2,3,4,5],bg:"#b2a588",fg:"#8e2d27"}});const e=new Qt,t=O("#a94438"),n=O("#31536b");e.box(O("#c9b99b"),8.4,.14,1.25,-20.5,.12,-16.7),e.box(O("#5e5b54"),.16,2.25,.16,-24.35,1.12,-16.65),e.box(O("#e2d7bc"),3.2,.58,.12,-22.8,2.18,-16.65),e.box(n,2.7,.42,.1,-22.8,2.05,-16.55),e.box(O("#efe6cd"),1.35,.25,.06,-22.8,2.02,-16.48),e.box(t,1,.12,.1,-22.8,1.85,-16.48),e.box(O("#6b6b64"),.12,2,.12,17.4,1,-16.7),e.box(O("#31536b"),2.65,.95,.12,17.4,2.12,-16.7),e.box(O("#f5e8c8"),2.35,.12,.14,17.4,2.3,-16.62),e.box(O("#f5e8c8"),.18,.44,.14,16.65,1.97,-16.62),e.box(O("#f5e8c8"),.18,.44,.14,18.15,1.97,-16.62),e.box(O("#4d6d58"),1.8,1.35,1.2,-25.8,.68,-17.15),e.cyl(O("#efddb3"),.58,.58,1.15,12,-28.2,.58,-17.1),e.box(O("#efddb3"),.95,.12,.7,-28.2,1.18,-17.1),e.box(t,1.25,.25,.62,-28.2,.78,-17.1),e.build(i);const s=new Qt,a=O("#9d9b96"),r=O("#aaa298"),o=O("#6f7780",{roughness:.5}),l=[[-24,-35,10,26,9,r],[-10,-38,11,31,10,a],[6,-36,9,24,9,r],[20,-39,12,29,10,a],[33,-35,9,21,9,r]];for(const[_,m,x,f,g,v]of l){s.box(v,x,f,g,_,f/2,m),s.box(O("#74716c"),x+.4,.45,g+.4,_,f+.2,m);const w=In(Math.floor(_*7+99));for(let b=0;b<Math.floor((f-4)/3);b++)for(let T=0;T<4;T++)w()<.25||s.box(w()<.15?O("#e9c17a"):o,.95,1.25,.12,_-x/2+1.3+T*(x-2.6)/3,4.2+b*3,m+g/2+.05);s.box(O("#55524e"),.08,3.2,.08,_+x*.2,f+1.6,m-1)}s.cyl(O("#a7a29a"),1.1,1.9,34,10,-36,17,-52),s.cyl(O("#b84a3e"),1.14,1.14,3,10,-36,32,-52);const c=new Qt,d=O("#5f5d58"),u=O("#343936"),h=O("#725a42");c.box(d,12,5.2,7,-31,2.6,-58),c.box(h,13.4,.45,8.4,-31,5.65,-58,{rx:.03}),c.box(u,5.2,3.6,.25,-31,2.2,-54.32),c.box(h,6.2,.35,.55,-31,4.25,-54.05);for(const _ of[-35.5,-26.5])c.box(u,.22,11.5,.22,_,5.75,-56.5);c.box(u,9.2,.35,.35,-31,11.2,-56.5),c.box(u,.45,9.5,.45,-31,7,-56.5),c.box(O("#b8a37f"),1.8,1,.35,-31,7.9,-56.2),c.cyl(O("#7d7b73"),1.15,1.15,1.8,12,-31,10.2,-56.5),c.box(h,1.8,.22,2.2,-31,11.35,-56.5),c.box(O("#d3bd82"),.32,.32,.12,-31,7.9,-55.95),c.build(i),s.build(i)}const Dg=new wi(1,1,1),Ms=new Ti(1,1),gc=new zs(1,10,6,0,Math.PI*2,0,Math.PI*.56),Ng=new rs(.78,1.15,1,8),mn=new rs(1,1,1,10),Ar=new Map;function qe(i,e={}){const t=i+JSON.stringify(e);return Ar.has(t)||Ar.set(t,new Ns({color:i,roughness:.88,metalness:0,flatShading:!0,...e})),Ar.get(t)}function xe(i,e,t,n,s,a,r,o,l,c={}){const d=new gt(e,t);return d.scale.set(n,s,a),d.position.set(r,o,l),c.rx&&(d.rotation.x=c.rx),c.ry&&(d.rotation.y=c.ry),c.rz&&(d.rotation.z=c.rz),d.castShadow=c.cast!==!1,d.receiveShadow=!1,i.add(d),d}const Pd=["#e3b08b","#d9a37c","#c98f68","#efc09c","#c58c61","#e8b895"],Ld=["#2c211a","#4a3323","#6a4a2f","#8a6a45","#3a2a20","#5a3a26","#9a8b7a","#241d19"],Id=["#8a4b32","#c78b3a","#5a6b3c","#3f5d73","#7b3b45","#b56a4a","#9c8b6b","#4a4a63","#8f5b3d","#3f6f66","#b9a37a","#6b3f5a","#a84e2c","#4b6e56","#d2b56b","#6d4c3d","#2f5166","#9a3f3a"],Dd=["#3a3a42","#4a3f34","#2f3f55","#4c4c4c","#5c4a3a","#36454f","#6a5d4f","#2c3340"],Nd=["#2a1c14","#1e1a18","#3a2a20","#4a3526","#171717"],Bo=["#b23a30","#2f5a86","#c6a03c","#3f6b4a","#8b4a6a","#d9c9a8","#6b3f2a","#3e5c68"];let Cs=1;function bn(){return Cs=Cs*1664525+1013904223>>>0,Cs/4294967296}function Ht(i){return i[Math.floor(bn()*i.length)]}function Ud(i="",e=0){Cs=7919+e*131+17;const t=/Pani|Babcia|Studentka|Dorotka|Kasia|Wanda|Koleżanka|Narzeczona|Krystyna|Genowefa|Halina|Ania|Basia|Bożenka|księgowości/i.test(i)||!i&&bn()<.5,n=bn();let s="pants";t&&(s=n<.42?"dress":n<.78?"skirt":"pants");const a=bn();let r=null;t?r=a<.28?"scarf":a<.52?"hat":a<.64?"bun":null:r=a<.24?"cap":a<.38?"beret":a<.5?"hat":a<.57?"bald":null;const o=Ht(Id),l=Ht(Bo),c=bn(),d=c<.3?"net":c<.55?"bag":c<.68?"briefcase":null;return{skin:Ht(Pd),hair:Ht(Ld),top:o,bottom:s==="dress"?o:Ht(Dd),accent:l,shoes:Ht(Nd),style:s,hat:r,female:t,shirtStrip:bn()<.65?Ht(["#e8dcc3","#2c2c2c","#f1e6d0","#6c8ea6"]):null,mustache:!t&&bn()<.42,glasses:bn()<.25,bag:d,apron:null,scale:.88+bn()*.1}}const Ug={skin:"#dcab84",hair:"#3a281c",top:"#6d4a31",bottom:"#3b5c84",accent:"#e9dcc0",shoes:"#2a1c14",style:"pants",hat:null,female:!1,shirtStrip:"#eadfc8",mustache:!0,glasses:!1,bag:null,apron:null,scale:.95},zg={skin:"#d8a27c",hair:"#3d2c20",top:"#253550",bottom:"#1c2940",accent:"#b4372e",shoes:"#121212",style:"pants",hat:"milicja",female:!1,shirtStrip:"#e8e2d2",mustache:!0,glasses:!1,bag:null,apron:null,scale:.98};function Og(i=0){return Cs=4231+i*97,{skin:Ht(Pd),hair:Ht(Ld),top:Ht(Id),bottom:Ht(Dd),accent:Ht(Bo),shoes:Ht(Nd),style:"pants",hat:i%2?"scarf":"cap",female:i%2===1,shirtStrip:"#e8dcc3",mustache:i%2===0,glasses:i%3===0,bag:null,apron:Ht(["#e7dfcc","#d9cdb3","#c9d3d8"]),scale:.94}}function Ts(i){const e=i,t=new Pt;t.name="person";const n=new Pt;t.add(n);const s=e.scale??.94;t.scale.setScalar(s);const a=qe(e.skin),r=qe(e.top),o=qe(e.bottom);qe(e.accent);const l=qe(e.shoes),c=qe(e.hair),d=qe("#1e1a17"),u=Dg,h={body:n,legL:null,legR:null,armL:null,armR:null,head:null,phase:bn()*6},_=w=>{const b=new Pt;b.position.set(w*.145,.86,0);const T=e.style==="dress"?a:o;return xe(b,u,T,.185,.68,.2,0,-.34,0),e.style!=="dress"&&xe(b,u,T,.19,.26,.21,0,-.64,0),xe(b,u,l,.21,.115,.34,0,-.795,.075),n.add(b),b};if(h.legL=_(-1),h.legR=_(1),e.style==="skirt"||e.style==="dress"){const w=e.style==="dress"?r:o,b=xe(n,Ng,w,.285,.5,.265,0,.72,0);b.castShadow=!0}const m=e.female?.48:.54;xe(n,u,r,m,.64,.31,0,1.2,0),xe(n,u,d,m+.015,.07,.325,0,.91,0),xe(n,u,qe("#b79a5a"),.09,.075,.03,0,.91,.162),e.shirtStrip&&xe(n,u,qe(e.shirtStrip),.105,.5,.02,0,1.25,.16),e.style!=="dress"&&(xe(n,u,r,.12,.33,.035,-.115,1.39,.17,{rz:-.2,rx:.05}),xe(n,u,r,.12,.33,.035,.115,1.39,.17,{rz:.2,rx:.05})),e.apron&&(xe(n,u,qe(e.apron),.39,.7,.035,0,1.03,.175),xe(n,u,qe(e.apron),.24,.12,.045,0,1.08,.195));const x=w=>{const b=new Pt;return b.position.set(w*(m/2+.065),1.46,0),xe(b,u,r,.155,.6,.18,0,-.28,0),xe(b,mn,qe(e.female&&e.style==="dress"?e.skin:e.top),.08,.08,.085,0,-.59,0),xe(b,Ms,a,.086,.095,.086,0,-.65,0),b.rotation.z=w*.06,n.add(b),b};if(h.armL=x(-1),h.armR=x(1),e.bag==="net"){const w=qe("#e6dfcf",{roughness:.95});xe(h.armR,Ms,w,.15,.19,.12,.02,-.9,.02),xe(h.armR,u,qe("#8a8378"),.02,.14,.02,0,-.73,.02)}else e.bag==="bag"?(xe(h.armR,u,qe(Ht(Bo)),.26,.25,.13,.03,-.86,.02),xe(h.armR,u,qe("#3a2a20"),.045,.2,.03,.03,-.69,.02)):e.bag==="briefcase"&&(xe(h.armR,u,qe("#5a3c27"),.36,.29,.11,.03,-.88,.02),xe(h.armR,u,qe("#3a2618"),.1,.05,.12,.03,-.74,.02),xe(h.armR,u,qe("#c7a85c"),.05,.05,.14,.03,-.87,.04));xe(n,mn,a,.085,.14,.085,0,1.55,0);const f=new Pt;if(f.position.set(0,1.76,0),n.add(f),h.head=f,xe(f,Ms,a,.21,.235,.205,0,0,0),xe(f,u,a,.065,.075,.075,0,-.015,.205),xe(f,u,a,.055,.1,.07,-.21,0,0),xe(f,u,a,.055,.1,.07,.21,0,0),e.hat!=="bald"){const w=xe(f,gc,c,.222,.235,.22,0,.035,-.015,{rx:-.08});w.castShadow=!1}else xe(f,u,c,.055,.13,.16,-.205,.02,-.02),xe(f,u,c,.055,.13,.16,.205,.02,-.02);e.female&&(xe(f,u,c,.37,.34,.14,0,-.06,-.12),xe(f,u,c,.085,.32,.15,-.2,-.07,-.05),xe(f,u,c,.085,.32,.15,.2,-.07,-.05));const g=qe("#221a15");if(xe(f,u,g,.042,.048,.02,-.075,.04,.197),xe(f,u,g,.042,.048,.02,.075,.04,.197),xe(f,u,c,.075,.022,.02,-.078,.105,.19,{rz:e.female?.08:-.08}),xe(f,u,c,.075,.022,.02,.078,.105,.19,{rz:e.female?-.08:.08}),xe(f,u,qe("#7a3f36"),.09,.025,.02,0,-.105,.195),e.mustache&&(xe(f,u,c,.17,.052,.035,0,-.058,.208),xe(f,u,c,.07,.036,.03,-.1,-.068,.2,{rz:-.3}),xe(f,u,c,.07,.036,.03,.1,-.068,.2,{rz:.3})),e.glasses){const w=qe("#1a1612",{roughness:.5});xe(f,u,w,.115,.03,.025,-.075,.045,.216),xe(f,u,w,.115,.03,.025,.075,.045,.216),xe(f,u,w,.03,.025,.025,0,.045,.216),xe(f,u,w,.03,.025,.2,-.13,.045,.11),xe(f,u,w,.03,.025,.2,.13,.045,.11)}const v=.15;if(e.hat==="cap"){const w=qe(e.accent==="#d9c9a8"?"#5c5142":e.accent);xe(f,mn,w,.235,.13,.235,0,v+.12,0),xe(f,u,w,.36,.055,.32,0,v+.19,0),xe(f,u,w,.27,.035,.19,0,v+.075,.225,{rx:.12})}else if(e.hat==="beret"){const w=qe(e.accent==="#d9c9a8"?"#6f563c":e.accent);xe(f,Ms,w,.28,.115,.255,.035,v+.18,-.015,{rz:.2}),xe(f,mn,w,.025,.06,.025,.04,v+.3,0)}else if(e.hat==="scarf"){const w=qe(e.accent);xe(f,gc,w,.25,.25,.245,0,.025,-.025,{rx:-.1}),xe(f,u,w,.16,.16,.12,0,-.13,-.13),xe(f,u,w,.13,.1,.08,0,-.17,.15,{rx:.25})}else if(e.hat==="bun")xe(f,Ms,c,.125,.125,.125,0,.17,-.24),xe(f,mn,c,.09,.04,.09,0,.22,-.2,{rx:.5});else if(e.hat==="hat"){const w=qe(e.accent==="#d9c9a8"?"#c9b383":"#b39a6a");xe(f,mn,w,.33,.03,.31,0,v+.105,0),xe(f,mn,w,.2,.17,.19,0,v+.2,0),xe(f,mn,qe("#5b3a2a"),.207,.055,.197,0,v+.155,0)}else if(e.hat==="milicja"){const w=qe("#22314c"),b=qe("#a82d2b");xe(f,mn,w,.215,.08,.215,0,v+.06,0),xe(f,mn,w,.26,.15,.25,0,v+.16,.015),xe(f,mn,b,.222,.028,.222,0,v+.1,0),xe(f,u,qe("#121722"),.34,.04,.22,0,v+.035,.215,{rx:.12}),xe(f,u,qe("#d7b34e"),.075,.075,.025,0,v+.17,.272),xe(f,u,qe("#d7b34e"),.045,.045,.02,0,v+.17,.286)}return e.hat==="milicja"&&(xe(h.armL,u,qe("#b4372e"),.17,.065,.19,0,-.06,0),xe(n,u,qe("#d7b34e"),.055,.07,.02,-.12,1.42,.165),xe(n,u,qe("#9c8f7c"),.52,.055,.335,0,.955,0),xe(n,u,qe("#9c8f7c"),.07,.07,.03,0,.955,.17)),t.userData.rig=h,t.userData.look=e,t}function bs(i,e,t,n){const s=i.userData.rig;if(!s)return;if(t>.12){s.phase+=e*(4.6+t*1.5);const r=Math.min(1,t/2.2)*.62,o=Math.sin(s.phase);s.legL.rotation.x=o*r,s.legR.rotation.x=-o*r,s.armL.rotation.x=-o*r*.72,s.armR.rotation.x=o*r*.72,s.armL.rotation.z=-.06,s.armR.rotation.z=.06,s.body.position.y=Math.abs(Math.cos(s.phase))*.035,s.body.rotation.z=o*.025}else{const r=1-Math.exp(-e*8);s.legL.rotation.x+=(0-s.legL.rotation.x)*r,s.legR.rotation.x+=(0-s.legR.rotation.x)*r;const o=Math.sin(n*1.25+s.phase)*.035;s.armL.rotation.x+=(o-s.armL.rotation.x)*r,s.armR.rotation.x+=(-o-s.armR.rotation.x)*r,s.body.position.y=Math.sin(n*1.5+s.phase)*.012,s.body.rotation.z*=.9,s.head&&(s.head.rotation.y=Math.sin(n*.65+s.phase)*.12)}}function Wi(i,e,t){let n=(e-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*t}const Xi=["#b3392f","#c94b30","#4f7a3b","#5d3a72","#d98f35","#7f9a5e","#d97a2e","#c7a53d"],Rr=["#d94b5a","#f0c24a","#e9dcc8","#b45a9a","#e67a3c","#d7d0e8","#c43a4a","#f2e3a0"];function kg(i,e,t,n,s=1){const a=O("#746c62"),r=O("#57534d");i.box(a,.065,2.55,.065,-t*.4,1.275,e),i.box(a,.065,2.55,.065,t*.4,1.275,e),i.box(r,t*.82,.065,.065,0,2.55,e);const o=6,l=In(s*13+5);for(let c=0;c<o;c++){const d=-t*.32+c*(t*.64/(o-1)),u=O(n[Math.floor(l()*n.length)]),h=2.05+(l()-.5)*.05;i.box(O("#4a4037"),.035,.24,.035,d,2.44,e+.01),i.box(u,.45,.68+l()*.1,.085,d,h,e+.03,{rz:(l()-.5)*.08}),i.box(u,.15,.5,.09,d-.295,h-.06,e+.03,{rz:-.16}),i.box(u,.15,.5,.09,d+.295,h-.06,e+.03,{rz:.16}),i.box(O("#efe2c8"),.13,.15,.03,d,h+.26,e+.08)}}function Fg(i,e,t,n,s,a=1){const r=In(a*7+3),o=["#c9783b","#b84a3c","#3f6f66","#355f96","#c9b383","#6b4f2d","#7b3b45","#e2d5b8"];for(const l of[-.3,.05,.34]){const c=n*l,d=2+Math.floor(r()*2);for(let u=0;u<d;u++)i.box(O(o[Math.floor(r()*o.length)]),.44-u*.015,.075,.34,c+(r()-.5)*.03,t+.04+u*.075,e+.04,{ry:(r()-.5)*.18})}i.box(O(s),.34,.03,.2,0,t+.035,e-.1,{ry:.15})}function Bg(i,e,t,n,s,a,r,o){kg(e,o,n,t.clothes||["#b84a3c","#d7c4a0","#386a66","#c9783b","#355f96","#d2b56b"],t.seed),Fg(e,a,r,n,t.accent,t.seed),e.box(O("#8b623d"),.85,.5,.55,n*.42,.25,s/2+.2),e.box(O("#6d4a2d"),.9,.07,.6,n*.42,.52,s/2+.2)}function Gg(i,e,t,n,s,a,r,o,l){const c=In(l*19+1);for(let d=0;d<4;d++){e.box(O("#a97c4f"),.48,.32,.36,-n*.33+d*.5,.16,o);for(let u=0;u<3;u++)e.ico(O(Xi[Math.floor(c()*Xi.length)]),.09,0,-n*.33+d*.5+(u-1)*.11,.38,o+(c()-.5)*.12)}for(let d=0;d<4;d++){const u=-n*.33+d*n*.22;e.box(O("#b08a5a"),.68,.11,.44,u,r+.07,a),e.box(O("#8d6b44"),.68,.04,.46,u,r+.16,a);const h=Xi[d%Xi.length],_=Xi[(d+3)%Xi.length];for(let m=0;m<9;m++)e.ico(O(m%4===0?_:h),.105,0,u+(m%3-1)*.19+(c()-.5)*.04,r+.23+(m>5?.1:0),a+(Math.floor(m/3)-1)*.13);e.box(O("#efe2c4"),.34,.16,.03,u,r+.02,a+.27,{rx:-.25}),e.box(O("#9f322b"),.2,.035,.04,u,r+.03,a+.29,{rx:-.25})}e.box(O("#8d8a84"),.12,.42,.12,n*.37,r+.25,a-.02),e.box(O("#6f6d68"),.85,.06,.08,n*.37,r+.46,a-.02),e.cyl(O("#8b8882"),.2,.15,.08,10,n*.37-.42,r+.52,a-.02),e.cyl(O("#8b8882"),.2,.15,.08,10,n*.37+.42,r+.52,a-.02)}function Hg(i,e,t,n,s,a,r,o,l){const c=In(l*23+7),d=[[-n*.34,0,a+.04,.62],[-n*.12,0,a+.04,.66],[n*.12,0,a-.04,.6],[n*.33,0,a+.02,.64],[-n*.42,1,s/2+.25,.72],[-n*.14,1,s/2+.3,.78],[n*.2,1,s/2+.25,.7]];for(const[u,h,_,m]of d){const x=h?0:r,f=O(c()>.5?"#6e7f8d":"#8e9aa3",{metalness:.25,roughness:.5});e.cyl(f,.19,.15,.32,10,u,x+.16,_);const g=6;for(let v=0;v<g;v++){const w=u+(c()-.5)*.34,b=_+(c()-.5)*.26,T=m+(c()-.5)*.18;e.box(O("#4c7040"),.025,T,.025,w,x+.32+T/2-.05,b,{rz:(c()-.5)*.16}),e.ico(O(Rr[Math.floor(c()*Rr.length)]),.105,0,w,x+.34+T-.04,b),e.ico(O("#e8c24f"),.045,0,w,x+.38+T-.04,b+.07)}}for(const u of[-.3,.28])e.box(O("#5b4a38"),.03,.35,.03,n*u,2.55,o+.02),e.ico(O(Rr[u>0?1:0]),.22,0,n*u,2.36,o+.04,{sy:1.15})}function xa(i,e,t){const n=new Pt;n.position.set(e.x,0,e.z),n.rotation.y=e.ry||0,i.add(n);const s=new Qt,a=e.width||4.6,r=e.depth||3.2,o=e.accent,l=e.cream||"#efe2c4",c=a*.92,d=r/2-.36,u=.92,h=u+.075,_=-r/2+.38;s.box(O(rn(o,-.32)),a+.7,.02,r+.55,0,.012,.08),s.box(O("#c9b17d"),a+.4,.023,r+.25,0,.013,.08),s.box(O(rn(o,-.32)),a+.26,.025,r+.11,0,.014,.08);const m=O("#6b462c");s.box(m,c,u,.62,0,u/2,d),s.box(O("#c79a60"),c+.22,.09,.8,0,u+.045,d),s.box(O(rn("#6b462c",-.07)),c,.36,.06,0,.27,d+.34),s.box(O(rn(o,-.12)),c*.94,.075,.08,0,.55,d+.345);const x=Jt(e.name,{w:900,h:170,bg:o,fg:"#f7ecd5",sub:e.sub||null,subColor:"#ffe1a3",border:6,size:86,subSize:.27,padding:34,grain:.05,seed:e.seed+2});rt(n,x,c*.82,.48,0,.38,d+.385),e.type==="produce"?Gg(n,s,e,c,r,d,h,_,e.seed):e.type==="flowers"?Hg(n,s,e,c,r,d,h,_,e.seed):Bg(n,s,e,c,r,d,h,_);const f=a+.65,g=r+.95,v=3.08,w=.1,b=Qi(Rd(o,l,8),{roughness:.95});s.box(b,f,.11,g,0,v,w,{cast:!0});const T=Cd(o,l,12);rt(n,T,f,.46,0,v-.05-.23,w+g/2+.006,{transparent:!0,alphaTest:.45,doubleSide:!0}),rt(n,T,f,.4,0,v-.05-.2,w-g/2-.006,{transparent:!0,alphaTest:.45,doubleSide:!0,ry:Math.PI});const S=O("#6f675d");for(const L of[-1,1])s.box(S,.085,v,.085,L*(f/2-.12),v/2,w+g/2-.16,{cast:!0}),s.box(S,.085,v,.085,L*(f/2-.12),v/2,w-g/2+.16,{cast:!0}),s.box(S,.05,.05,.8,L*(f/2-.12),2.92,w+g/2-.45,{rx:.65});const p=a*.82,y=.68,C=v+.62,R=w+g/2-.2;s.box(O(rn(o,-.3)),p+.18,y+.18,.1,0,C,R-.06),s.box(S,.06,.55,.06,-p*.36,C-y/2-.22,R-.07),s.box(S,.06,.55,.06,p*.36,C-y/2-.22,R-.07);const N=Jt(e.name,{w:900,h:150,bg:l,fg:rn(o,-.25),sub:e.sub||null,subColor:rn(o,-.15),stripe:o,border:7,size:82,subSize:.28,padding:34,grain:.09,seed:e.seed+5});rt(n,N,p,y,0,C,R+.01),s.box(O("#98754d"),.62,.42,.5,-c*.46,.21,d+.48,{ry:.16}),s.box(O("#805f3d"),.5,.3,.4,c*.45,.15,d+.5,{ry:-.2,cast:!0}),s.build(n);const I=Ts(Og(e.seed));return I.position.set(e.type==="clothes"?.15:-.3,0,-.02),I.rotation.y=.05,n.add(I),t.push(I),n}function Vg(i,e){const t=new Pt;t.position.set(e.x,0,e.z),t.rotation.y=e.ry||0,i.add(t);const n=new Qt,s=e.w,a=e.d,r=e.h,o=O(e.color);n.box(o,s,r,a,0,r/2,0),n.box(O(rn(e.color,-.12)),s+.2,.45,a+.2,0,.225,0),n.box(O("#524e49"),s+.5,.26,a+.5,0,r+.13,0),n.box(O("#3f3c38"),s+.2,.3,.2,0,r+.4,a/2+.02);const l=s*.62,c=-s*.12,d=a/2+.1;n.box(O("#2a3b44",{roughness:.3,metalness:.15}),l+.16,2.12,.12,c,1.78,d),e.windowTexture?rt(t,e.windowTexture,l,1.92,c,1.78,d+.075):n.box(O("#f2d391",{emissive:"#f0b660",emissiveIntensity:.55,roughness:.6}),l-.12,1.9,.05,c,1.78,d+.07),n.box(O("#4a3325"),.78,2.15,.12,s*.36,1.22,a/2+.08),n.box(O("#2b3b44",{roughness:.3}),.5,1,.06,s*.36,1.68,a/2+.15);const u=Jt(e.name,{w:900,h:160,bg:e.signBg||"#efe2c4",fg:e.signFg||"#2c2118",sub:e.sub||null,subColor:e.subColor||null,stripe:e.stripe||null,border:8,size:88,subSize:.28,padding:36,grain:.08,seed:e.seed||3}),h=s*.88;return n.box(O(e.board||"#302a25"),h+.18,.92,.12,0,r-.2,a/2+.02),rt(t,u,h,.78,0,r-.2,a/2+.09),n.build(t),t}function Wg(i){const e=[];return xa(i,{x:-8.3,z:1.45,ry:.24,width:4.6,depth:3.2,type:"clothes",seed:3,accent:"#3a6a5c",name:"MODA MĘSKA",sub:"U ZBYSZKA • OD 30 ZŁ",clothes:["#6b5b45","#3a5b70","#9c5a3a","#b9aa8d","#4e5f3b","#7b3b45"]},e),xa(i,{x:8.35,z:1.5,ry:-.24,width:4.7,depth:3.2,type:"clothes",seed:8,accent:"#2d4f7c",name:"TEKSAS & DŻINSY",sub:"TOWAR Z IMPORTU",clothes:["#355f96","#3f6f9a","#56789b","#b84a3c","#d9c9a8","#2c3e59"]},e),xa(i,{x:-8.6,z:8.45,ry:.36,width:4.5,depth:3,type:"produce",seed:14,accent:"#4f7a3f",name:"WARZYWA I OWOCE",sub:"ŚWIEŻE • CODZIENNIE"},e),xa(i,{x:8.6,z:8.4,ry:-.36,width:4.4,depth:3,type:"flowers",seed:21,accent:"#b3423a",name:"KWIATY",sub:"CIĘTE I DONICZKOWE"},e),Vg(i,{x:-12.55,z:-8,w:2.1,d:1.8,h:2.65,color:"#d4c5a6",board:"#5a2a24",name:"RUCH",sub:"PISMA • KSIĄŻKI",signBg:"#b3362c",signFg:"#f7ecd5",stripe:"#f7ecd5",windowTexture:Cg(),seed:43}),{vendors:e}}function Xg(){return qt(256,96,(i,e,t)=>{i.fillStyle="#b7a688",i.fillRect(0,0,e,t),i.fillStyle="#4a4136";for(let n=0;n<4;n++)for(let s=0;s<12;s++)n===3&&s>2&&s<9||i.fillRect(8+s*20.2,8+n*21,16,15);i.fillRect(68,71,120,15)})}function qg(i,e,t,n,s,a="shirt",r=1){const o=O(s),l=O("#4a4037");if(i.box(l,.035,.23,.035,e,t+.43,n+.02),a==="jeans")i.box(o,.48,.2,.085,e,t+.3,n+.03,{rz:.015}),i.box(o,.2,.68,.085,e-.125,t-.08,n+.035,{rz:.03}),i.box(o,.2,.68,.085,e+.125,t-.08,n+.035,{rz:-.03}),i.box(O("#d8b56a"),.07,.11,.03,e-.125,t-.34,n+.085),i.box(O("#d8b56a"),.07,.11,.03,e+.125,t-.34,n+.085);else{const c=a==="jacket"?.03:0;i.box(o,.47,.68,.1+c,e,t,n+.035,{rz:(r%3-1)*.03}),i.box(o,.155,.52,.105+c,e-.3,t-.06,n+.035,{rz:-.15}),i.box(o,.155,.52,.105+c,e+.3,t-.06,n+.035,{rz:.15}),i.box(O("#efe2c8"),.14,.16,.035,e,t+.27,n+.1),a==="shirt"&&i.box(O("#2d2a26"),.035,.6,.03,e,t,n+.095)}}function $g(i){const e=new Qt,t=O("#6b452b"),n=O("#553621"),s=O("#c8995f"),a=O("#6f675d"),r="#b33a2e",o="#efe2c4",l=wg(),c=new gt(new Tn(7.1,3.55),Qi(l,{roughness:1}));c.rotation.x=-Math.PI/2,c.position.set(0,.02,1.15),c.receiveShadow=!0,i.add(c);const d=3.62,u=7.7,h=4.4,_=1.13,m=Qi(Rd(r,o,10),{roughness:.95});e.box(m,u,.1,h,0,d,_,{cast:!0});const x=Cd(r,o,14);rt(i,x,u,.46,0,d-.05-.23,_+h/2+.008,{transparent:!0,alphaTest:.45,doubleSide:!0}),rt(i,x,h,.42,u/2+.005,d-.05-.21,_,{transparent:!0,alphaTest:.45,doubleSide:!0,ry:Math.PI/2}),rt(i,x,h,.42,-u/2-.005,d-.05-.21,_,{transparent:!0,alphaTest:.45,doubleSide:!0,ry:-Math.PI/2});for(const q of[-1,1])e.box(a,.095,d,.095,q*3.66,d/2,3.05,{cast:!0}),e.box(a,.095,d,.095,q*3.66,d/2,-.82,{cast:!0}),e.box(a,.055,.055,.85,q*3.66,3.38,2.6,{rx:.6});const f=as("#ffd58f");for(let q=0;q<5;q++){const re=-2.8+q*1.4;e.box(O("#4a4037"),.025,.14,.025,re,d-.12,2.92),e.ico(f,.075,0,re,d-.23,2.92)}const g=5.8,v=1.04,w=4.64,b=-.7;e.box(O("#55211c"),g+.24,v+.24,.13,0,w,b-.06,{cast:!0}),e.box(a,.07,.62,.07,-g*.33,w-v/2-.27,b-.07),e.box(a,.07,.62,.07,g*.33,w-v/2-.27,b-.07);const T=Jt("U ZDZISIA",{w:1152,h:200,bg:"#f1e3c6",fg:"#5b241e",sub:"UBRANIA • MODA • CIUCHY • OD 1980",subColor:"#8f2f27",stripe:r,border:9,size:116,subSize:.3,padding:46,grain:.1,seed:17});rt(i,T,g,v,0,w,b+.015);const S=2.6;e.box(t,6.4,.92,.7,0,.46,S,{cast:!0}),e.box(s,6.74,.09,.86,0,.955,S,{cast:!0}),e.box(n,6.1,.36,.07,0,.24,S+.375);for(const q of[-1,1])e.box(n,.16,.95,.82,q*3.19,.475,S);e.box(O("#a9794a"),6.3,.07,.08,0,.56,S+.39);const p=Jt("CIUCHY • MODA • TARGOWANIE",{w:1152,h:150,bg:"#8f2f27",fg:"#f4e6ca",sub:"TARGOWANIE WSKAZANE • CENY PRZYSTĘPNE",subColor:"#f2d28e",stripe:"#d9b15c",border:6,size:68,subSize:.3,padding:38,grain:.07,seed:23});rt(i,p,4.85,.47,0,.62,S+.416);const y=-2,C=2.62;e.box(O("#6a4630"),.62,.35,.23,y,1.185,C,{cast:!0}),e.box(O("#d4c4a6"),.065,.35,.235,y+.1,1.185,C+.002),e.cyl(O("#2c2b2a"),.115,.115,.035,12,y-.13,1.19,C+.115,{rx:Math.PI/2}),e.cyl(O("#bd9f6b"),.055,.055,.04,10,y-.13,1.19,C+.12,{rx:Math.PI/2}),e.box(O("#2c2b2a"),.035,.015,.02,y+.1,1.25,C+.125),e.box(O("#c8b89a"),.022,.6,.022,y+.22,1.62,C-.05,{rz:-.35});const R=[{x:-1.28,cols:["#d08a48","#c9783b","#e0a05a"],tag:"34 zł"},{x:-.52,cols:["#b84a3c","#a84236","#c85a48"],tag:"58 zł"},{x:.26,cols:["#386a66","#2f5a58","#4a7c76"],tag:"86 zł"},{x:1.04,cols:["#355f96","#2c527f","#416ea6"],tag:"295 zł"}];for(const q of R){q.cols.forEach((ve,Ne)=>{e.box(O(ve),.46-Ne*.012,.078,.35-Ne*.008,q.x+(Ne%2?.012:-.012),1.045+Ne*.079,2.57,{ry:(Ne-1)*.06,cast:Ne===2})});const re=Rg(q.tag,{fg:q.tag==="295 zł"?"#254e82":"#9a2f27"});rt(i,re,.3,.15,q.x,.9,S+.3+.13,{rx:-.08}),e.box(O("#e7d9bc"),.32,.035,.18,q.x,1.065,2.36,{rx:-.25})}const N=Jt("JEANSY USA",{w:512,h:240,bg:"#f4ead2",fg:"#254e82",sub:"295 zł",subColor:"#9a2f27",border:7,size:68,subSize:.32,padding:28,grain:.06,seed:5});rt(i,N,.68,.32,1.04,1.43,2.35,{rx:-.2,ry:-.04}),e.box(O("#7a5a3c"),.05,.42,.05,1.04,1.21,2.42),rt(i,Ag(),.56,.66,2.8,1.53,2.28,{rx:-.16,ry:-.24}),e.box(O("#3a2a1e"),.62,.72,.05,2.8,1.52,2.25,{rx:-.16,ry:-.24});const I=-2.58,L=.6;e.box(s,1.62,.075,.84,I,.92,L,{cast:!0});for(const[q,re]of[[-.72,-.32],[.72,-.32],[-.72,.32],[.72,.32]])e.box(n,.085,.9,.085,I+q,.45,L+re);e.box(t,1.4,.22,.06,I,.76,L+.36),e.box(O("#cdbc9c"),.84,.62,.62,I-.02,1.3,L-.1,{cast:!0}),e.box(O("#dbc9a8"),.9,.7,.07,I-.02,1.3,L+.23,{cast:!0}),e.box(O("#3c352c"),.66,.5,.04,I-.02,1.35,L+.25),rt(i,Tg(),.64,.48,I-.02,1.36,L+.285);for(let q=0;q<4;q++)e.box(O("#9e8f76"),.36,.025,.02,I-.02,1.63,L-.41);e.box(as("#ff5c4a"),.055,.035,.025,I+.32,.985,L+.265),e.box(O("#5a5142"),.15,.03,.025,I+.16,.985,L+.265),e.box(O("#c4b392"),.84,.06,.3,I+.03,.985,L+.48,{rx:.06,cast:!0}),rt(i,Xg(),.76,.245,I+.03,1.02,L+.48,{rx:-Math.PI/2+.06}),e.box(O("#efe4cc"),.22,.015,.3,I+.62,.97,L-.18,{ry:.3}),e.box(O("#2e3a52"),.17,.025,.17,I-.68,.975,L+.25,{ry:-.25}),e.box(O("#d7d0c2"),.1,.03,.05,I-.68,.985,L+.3,{ry:-.25});const H=new ph("#79ff86",1.6,3.2,2);H.position.set(I-.02,1.45,L+.78),i.add(H);const V=-.45;e.box(a,.07,2.72,.07,-.82,1.36,V),e.box(a,.07,2.72,.07,3.28,1.36,V),e.box(O("#55514b"),4.18,.07,.07,1.23,2.7,V),[[-.4,"#b84a3c","shirt"],[.14,"#d2b073","shirt"],[.68,"#355f96","jacket"],[1.22,"#3e6c62","shirt"],[1.76,"#c9783b","jacket"],[2.3,"#d8c7a5","shirt"],[2.84,"#355f96","jeans"]].forEach(([q,re,ve],Ne)=>qg(e,q,2.06,V+.02,re,ve,Ne));const B=O("#b28a5a");e.box(B,.78,.6,.68,2.92,.3,.58,{ry:-.08,cast:!0}),e.box(O("#c9a675"),.5,.34,.46,2.78,.78,.58,{ry:.16,cast:!0}),e.box(O("#8f6b44"),.08,.01,.7,2.92,.605,.58,{ry:-.08});const Q=Jt("PEWEX",{w:360,h:128,bg:"#204f8c",fg:"#f8eed9",stripe:"#e0b33f",border:6,size:64,padding:22,grain:.05});rt(i,Q,.46,.2,2.9,.34,.925,{ry:-.08}),e.box(B,.72,.56,.6,-1.3,.28,.05,{ry:.12,cast:!0}),e.box(O("#c19b69"),.6,.42,.52,-1.22,.77,.06,{ry:-.08,cast:!0});const X=Jt("OD 1980",{w:256,h:96,bg:"#f1e3c6",fg:"#8f2f27",border:5,size:46,padding:16,grain:.07});return rt(i,X,.7,.25,-3.66,2.6,3.12),rt(i,X,.7,.25,3.66,2.6,3.12),e.build(i),{glow:H}}const Cr=["#b33a2f","#f0e2c6","#d7a53a","#3f6b4a","#315a86","#c8683a"];function _c(i,e,t,n=.8,s=22,a=1){const r=new Pt;i.add(r);const o=x=>{const f=e[0]+(t[0]-e[0])*x,g=e[2]+(t[2]-e[2])*x,v=e[1]+(t[1]-e[1])*x-n*4*x*(1-x);return new z(f,v,g)},l=[];for(let x=0;x<=40;x++)l.push(o(x/40));const c=new nh(new It().setFromPoints(l),new od({color:"#3d3731"}));r.add(c);const d=new Lt,u=Cr.map(()=>[]),h=In(a*31+9);for(let x=0;x<s;x++){const f=(x+.5)/s,g=o(f);u[(x+Math.floor(h()*2))%Cr.length].push({pos:g,tilt:(h()-.5)*.35,s:.86+h()*.26})}const _=new z(t[0]-e[0],0,t[2]-e[2]).normalize(),m=Math.atan2(_.x,_.z)+Math.PI/2;return u.forEach((x,f)=>{if(!x.length)return;const g=new eh(yg,O(Cr[f],{side:gn,roughness:.9}),x.length);x.forEach((v,w)=>{d.position.copy(v.pos),d.rotation.set(0,m,v.tilt),d.scale.setScalar(v.s),d.updateMatrix(),g.setMatrixAt(w,d.matrix)}),g.instanceMatrix.needsUpdate=!0,g.frustumCulled=!1,r.add(g)}),r}function xc(i,e,t,n=5.3){const s=new Pt;s.position.set(e,0,t),i.add(s);const a=new Qt,r=O("#3e4b43",{roughness:.6,metalness:.25});a.cyl(r,.3,.38,.26,10,0,.13,0),a.cyl(r,.2,.28,.34,10,0,.42,0),a.cyl(r,.065,.1,n,8,0,n/2+.2,0,{cast:!0}),a.ico(r,.105,0,0,n+.26,0);const o=n-.22;a.box(r,1.65,.07,.07,0,o,0,{cast:!0});for(const c of[-1,1])a.box(r,.055,.34,.055,c*.72,o-.16,0),a.cyl(r,.07,.27,.2,10,c*.72,o-.38,0,{cast:!0}),a.ico(as("#ffe2a4"),.12,0,c*.72,o-.48,0,{cast:!1});const l=Jt("TARG 1980",{w:360,h:110,bg:"#e9dcc1",fg:"#2c3f36",border:7,size:52,padding:22,grain:.1,seed:Math.floor(e*7+30)});return a.box(O("#39463f"),.66,.24,.05,0,2.35,.09),rt(s,l,.6,.19,0,2.35,.12),a.build(s),s}function vc(i,{x:e,z:t,ry:n=0,color:s="#e2cf8c",kind:a="maluch",roofSign:r=null,stripe:o=null,sideText:l=null}){const c=new Pt;c.position.set(e,0,t),c.rotation.y=n,i.add(c);const d=new Qt,u=O(s,{roughness:.55,metalness:.15}),h=O("#2b3d47",{roughness:.22,metalness:.25}),_=O("#b6b9b7",{roughness:.35,metalness:.55}),m=O("#1b1b1c",{roughness:.9}),x=as("#ffe7a8"),f=as("#b9322a"),g=a==="duzy",v=g?1.58:1.38,w=g?3.9:2.85,b=g?1.24:.86;for(const y of[-1,1])for(const C of[-1,1])d.cyl(m,.32,.32,.2,12,y*(v/2-.02),.32,C*b,{rz:Math.PI/2,cast:!0}),d.cyl(_,.15,.15,.215,10,y*(v/2-.01),.32,C*b,{rz:Math.PI/2});d.box(u,v,.52,w,0,.62,0,{cast:!0}),d.box(u,v*.94,.22,w*.24,0,.91,w*.36,{cast:!0}),g&&d.box(u,v*.94,.22,w*.2,0,.91,-w*.39,{cast:!0});const T=g?1.72:1.42,S=g?-.1:-.22,p=g?.64:.6;d.box(u,v*.88,p,T,0,.9+p/2,S,{cast:!0}),d.box(h,v*.74,p*.66,.06,0,.93+p/2,S+T/2+.035,{rx:-.05}),d.box(h,v*.72,p*.62,.06,0,.93+p/2,S-T/2-.035);for(const y of[-1,1])d.box(h,.06,p*.56,T*.38,y*(v*.44+.03),.95+p/2,S+T*.24),d.box(h,.06,p*.56,T*.34,y*(v*.44+.03),.95+p/2,S-T*.22),d.box(m,.11,.075,.05,y*(v/2+.08),1.08,S+T/2-.18),d.box(_,.3,.1,.12,y*(v/2-.25),.5,w/2+.05),d.box(_,.3,.1,.12,y*(v/2-.25),.5,-w/2-.05);for(const y of[-1,1])d.cyl(x,.115,.115,.06,10,y*v*.31,.72,w/2+.015,{rx:Math.PI/2}),d.box(f,.2,.11,.05,y*v*.32,.72,-w/2-.015);if(d.box(O("#efe8d8"),.44,.13,.04,0,.48,w/2+.12),d.box(O("#1d1d1d"),.3,.035,.045,0,.49,w/2+.14),o&&d.box(O(o),v+.015,.16,w*.72,0,.7,.08),l){const y=Jt(l,{w:512,h:110,bg:"#e7ecec",fg:"#1f3f74",border:4,size:68,padding:20,grain:.06,seed:12});for(const C of[-1,1])rt(c,y,1.25,.27,C*(v/2+.02),.76,.2,{ry:C*Math.PI/2})}if(r){const y=Jt(r,{w:512,h:130,bg:"#1f3f74",fg:"#fff4df",border:6,size:70,padding:22,grain:.05,seed:8});d.box(O("#1b2c47"),.96,.3,.24,0,.9+p+.16,S+.1),rt(c,y,.88,.23,0,.9+p+.16,S+.225)}return d.box(O("#3a3a3a"),.025,.9,.025,v*.3,.9+p+.4,S-T*.35,{rx:-.3}),d.build(c),c}function Pr(i,{x:e,z:t,ry:n=0,poster:s,w:a=1.15,h:r=1.52,stand:o=.45,seed:l=1,legs:c=!0}){const d=new Pt;d.position.set(e,0,t),d.rotation.y=n,i.add(d);const u=new Qt,h=O("#60452e"),_=o+r/2;return c?(u.box(h,.09,_+r/2+.1,.09,-a/2-.06,(_+r/2)/2,0,{cast:!0}),u.box(h,.09,_+r/2+.1,.09,a/2+.06,(_+r/2)/2,0,{cast:!0}),u.box(h,a+.3,.09,.12,0,_+.3,-.02),u.box(h,.07,.07,.9,0,_-r/2-.27,-.26,{rx:.65})):u.box(h,a+.22,r+.22,.14,0,_,-.07),u.box(h,a+.18,.1,.14,0,_+r/2+.05,-.04),u.box(h,a+.18,.1,.14,0,_-r/2-.05,-.04),u.build(d),rt(d,s,a,r,0,_,.015),d}function Yg(i){xc(i,-5.45,6.3,5.35),xc(i,5.5,6.3,5.35),_c(i,[-9.55,3.95,-6.75],[10.05,3.95,-6.82],.8,28,4),_c(i,[-5.45,5.12,6.3],[5.5,5.12,6.3],.72,22,9),vc(i,{x:-12.45,z:-3.1,ry:.15,color:"#e3d08c",kind:"maluch"}),vc(i,{x:12.55,z:-3.45,ry:-.13,color:"#c7d7de",kind:"duzy",roofSign:"MILICJA",stripe:"#2b4e85"});const e=Tr({top:"TARGOWISKO MIEJSKIE",title:"KUPUJ TANIO",sub:"I SMACZNIE!",bg:"#efe1c2",fg:"#25201c",accent:"#b1372e",motif:"sun"}),t=Tr({top:"PEWEX ZAPRASZA",title:"MODA Z ZACHODU",sub:"DOSTĘPNA OD RĘKI",bg:"#1e4a82",fg:"#f5ead3",accent:"#e0b33f",motif:"diamond"}),n=Tr({top:"KAMPANIA SPOŁECZNA",title:"CZYSTE TARGOWISKO",sub:"TO NASZA WSPÓLNA SPRAWA",bg:"#e7d8b8",fg:"#2b342c",accent:"#3f6b4a",motif:"bars"});Pr(i,{x:-4.35,z:-5.35,ry:.14,poster:e,w:1.12,h:1.5,stand:.55,seed:1}),Pr(i,{x:4.45,z:-5.5,ry:-.16,poster:t,w:1.1,h:1.46,stand:.55,seed:2}),Pr(i,{x:-4.2,z:4.5,ry:.35,poster:n,w:.92,h:1.22,stand:.42,seed:3,legs:!0});const s=new Qt,a=O("#8f6c45");s.box(a,.8,.55,.62,-11.4,.275,4.1,{ry:.2,cast:!0}),s.box(O("#a17c53"),.7,.48,.55,-11.5,.8,4.15,{ry:-.1,cast:!0}),s.box(a,.78,.5,.6,11.5,.25,4.4,{ry:-.25,cast:!0}),s.cyl(O("#4e5d50"),.26,.21,.62,10,-12.1,.31,6.2),s.cyl(O("#3c4940"),.28,.28,.05,10,-12.1,.63,6.2),s.cyl(O("#4e5d50"),.26,.21,.62,10,12.15,.31,6.1),s.cyl(O("#3c4940"),.28,.28,.05,10,12.15,.63,6.1),s.build(i)}const Lr=[{x:.8,z:4.05},{x:2.2,z:4.28},{x:3.55,z:4.58},{x:4.8,z:4.95},{x:5.95,z:5.35}],va=[{x:-10.4,z:12.6},{x:10.4,z:12.6}],qi={x:-3.6,z:4.62},yc={x:-2.58,z:.6},Qn=[{x:4.8,z:11.6},{x:4.8,z:6.2},{x:3.9,z:5.25},{x:-3.9,z:5.25},{x:-4.8,z:6.2},{x:-4.8,z:11.6},{x:0,z:11.85}];class Kg{constructor(e){this.canvas=e,this.isCoarse=window.matchMedia?.("(pointer: coarse)").matches||!1,this.renderer=new mg({canvas:e,antialias:!this.isCoarse,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.isCoarse?1.25:1.6)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Cc,this.renderer.toneMapping=Eo,this.renderer.toneMappingExposure=1.1,this.renderer.outputColorSpace=Wt,this.scene=new Hu,this.scene.background=new Fe("#d9b690"),this.scene.fog=new Do("#e2c09a",.0082),this.camera=new on(42,1,.1,240),this.time=0,this.elapsed=0,this.viewW=1,this.viewH=1,this.camInit=!1,this.camPos=new z,this.camLook=new z,this._tmp=new z,this._desPos=new z,this._desLook=new z,this.cameraYaw=0,this.cameraPitch=0,this._cameraDragging=!1,this._cameraPointerId=null,this._cameraLastX=0,this._cameraLastY=0,this._bindCameraControls(),this.player={x:.35,z:1.32,yaw:0,phase:0},this.officerState={mode:"patrol",pathIndex:0,returnIndex:3,x:Qn[0].x,z:Qn[0].z,yaw:0},this.strollers=[],this.vendors=[],this.pigeons=[],this.emptyCount=0,this.obstacles=[{x1:-3.36,x2:3.36,z1:2.08,z2:3.03},{x1:-3.38,x2:-1.8,z1:.14,z2:1.08},{x1:-.92,x2:3.38,z1:-.78,z2:-.08},{x1:2.45,x2:3.4,z1:.12,z2:1.04},{x1:-1.75,x2:-.86,z1:-.3,z2:.42},{x1:-10.95,x2:-5.7,z1:-.6,z2:3.55},{x1:5.7,x2:11,z1:-.55,z2:3.55},{x1:-11.25,x2:-6,z1:6.25,z2:10.55},{x1:6,x2:11.25,z1:6.2,z2:10.55},{x1:-4.85,x2:-3.55,z1:4,z2:5},{x1:-6.05,x2:-4.85,z1:5.9,z2:7},{x1:4.9,x2:6.1,z1:5.9,z2:7}],this.bounds={minX:-11.6,maxX:11.6,minZ:-4.35,maxZ:11.8},this._build(),this._onResize=()=>this.resize(),window.addEventListener("resize",this._onResize),this.resize()}_bindCameraControls(){const e=this.canvas,t=(s,a,r)=>Math.max(a,Math.min(r,s)),n=s=>s instanceof Element?!!s.closest("#hud, #overlay, .screen, .joystick, button, input, select, textarea"):!1;this._cameraPointerDown=s=>{if(!(s.pointerType==="mouse"&&s.button!==0)&&!n(s.target)&&!(this._cameraMode==="title"||this._cameraMode==="inspect")){this._cameraDragging=!0,this._cameraPointerId=s.pointerId,this._cameraLastX=s.clientX,this._cameraLastY=s.clientY;try{e.setPointerCapture(s.pointerId)}catch{}e.style.cursor="grabbing"}},this._cameraPointerMove=s=>{if(!this._cameraDragging||this._cameraPointerId!==s.pointerId||n(s.target))return;const a=s.clientX-this._cameraLastX,r=s.clientY-this._cameraLastY;this._cameraLastX=s.clientX,this._cameraLastY=s.clientY;const o=s.pointerType==="touch"?.0042:.0032;this.cameraYaw=t(this.cameraYaw-a*o,-.62,.62),this.cameraPitch=t(this.cameraPitch-r*o,-.22,.16)},this._cameraPointerUp=s=>{this._cameraPointerId===s.pointerId&&(this._cameraDragging=!1,this._cameraPointerId=null,e.style.cursor="")},e.addEventListener("pointerdown",this._cameraPointerDown),e.addEventListener("pointermove",this._cameraPointerMove),e.addEventListener("pointerup",this._cameraPointerUp),e.addEventListener("pointercancel",this._cameraPointerUp),e.addEventListener("lostpointercapture",this._cameraPointerUp)}_build(){const e=this.scene;this.hemi=new hh("#d3e4ff","#7d644b",1.25),e.add(this.hemi),this.sun=new Vl("#ffd3a4",2.9),this.sun.position.set(-14,21,11),this.sun.target.position.set(0,0,1.5),this.sun.castShadow=!0;const t=this.isCoarse?1024:2048;this.sun.shadow.mapSize.set(t,t),this.sun.shadow.camera.left=-15,this.sun.shadow.camera.right=15,this.sun.shadow.camera.top=15,this.sun.shadow.camera.bottom=-12,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=58,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.035,e.add(this.sun),e.add(this.sun.target);const n=new Vl("#9fbcdc",.42);n.position.set(11,8,14),e.add(n),Pg(e),Lg(e,this.renderer),Ig(e);const{vendors:s}=Wg(e);this.vendors=s,$g(e),Yg(e),this.player.mesh=Ts(Ug),this.player.mesh.position.set(this.player.x,0,this.player.z),this.player.mesh.rotation.y=0,e.add(this.player.mesh),this.officer=Ts(zg),this.officer.position.set(this.officerState.x,0,this.officerState.z),e.add(this.officer);const a=[[[-12.15,5],[-12.15,11],[-9,11.7]],[[12.2,11.4],[12.2,5.3],[10.3,4.2]],[[-5.8,10.8],[5.8,10.8],[8,7.8]],[[-4.3,-3.6],[4.3,-3.6]],[[-6.8,6.2],[-2.8,6.2],[2.2,7],[6.8,6]],[[7.4,3.2],[7.4,8.4],[4.7,10.1]],[[-7,3.4],[-7,8],[-3.8,9.8]]];for(let m=0;m<a.length;m++){const x=Ts(Ud("",m+40)),f=a[m].map(([g,v])=>new z(g,0,v));x.position.copy(f[m%f.length]),this.scene.add(x),this.strollers.push({mesh:x,pts:f,idx:(m+1)%f.length,dir:1,speed:.72+m*.09})}const r=new Ti(1,0),o=new Ns({color:"#8a8d91",roughness:.9,flatShading:!0}),l=new Ns({color:"#4c4f55",roughness:.9,flatShading:!0}),c=new Us({color:"#d8a24a"}),d=[[4.4,7.45],[-3.3,7.7],[5.6,8.6],[-5.6,4.6],[2.2,6.9],[-2.6,9.2]];for(let m=0;m<d.length;m++){const x=new Pt,f=new gt(r,o);f.scale.set(.095,.075,.13),f.position.y=.11,x.add(f);const g=new gt(r,l);g.scale.set(.055,.055,.055),g.position.set(0,.17,.1),x.add(g);const v=new gt(r,c);v.scale.set(.018,.018,.04),v.position.set(0,.165,.155),x.add(v);const w=new gt(r,l);w.scale.set(.06,.02,.09),w.position.set(0,.11,-.14),w.rotation.x=-.25,x.add(w),x.position.set(d[m][0],0,d[m][1]),x.rotation.y=m*1.7%6.28,e.add(x),this.pigeons.push({g:x,body:f,baseY:.11,phase:m*1.9,speed:.7+m*.13})}const u=110,h=new Float32Array(u*3);this.dustBase=new Float32Array(u*3);for(let m=0;m<u;m++){const x=(Math.random()-.5)*26,f=.4+Math.random()*8,g=-8+Math.random()*21;h[m*3]=this.dustBase[m*3]=x,h[m*3+1]=this.dustBase[m*3+1]=f,h[m*3+2]=this.dustBase[m*3+2]=g}const _=new It;_.setAttribute("position",new xn(h,3)),this.dust=new ih(_,new ld({color:"#ffe1ab",size:.07,transparent:!0,opacity:.55,depthWrite:!1,sizeAttenuation:!0,fog:!1})),e.add(this.dust)}resize(){this.viewW=window.innerWidth,this.viewH=window.innerHeight,this.renderer.setSize(this.viewW,this.viewH,!1),this.camera.aspect=this.viewW/this.viewH,this.camera.updateProjectionMatrix()}onResize(){this._onResize?.()}spawnCustomer(e){if(e.mesh)return;const t=Ts(e.look);t.position.set(e.spawn.x,0,e.spawn.z),t.rotation.y=Math.atan2(e.target.x-e.spawn.x,e.target.z-e.spawn.z),this.scene.add(t),e.mesh=t,e.arrivedExit=!1}removeCustomer(e){e.mesh&&(this.scene.remove(e.mesh),e.mesh=null)}callOfficer(){const e=this.officerState;(e.mode==="patrol"||e.mode==="return")&&(e.mode="approach")}releaseOfficer(){const e=this.officerState;(e.mode==="approach"||e.mode==="wait")&&(e.mode="return",e.returnIndex=3)}isOfficerAtStall(){return this.officerState.mode==="wait"}get officerMode(){return this.officerState.mode}resetOfficer(){const e=this.officerState;e.mode="patrol",e.pathIndex=0,e.x=Qn[0].x,e.z=Qn[0].z,e.yaw=0,this.officer&&this.officer.position.set(e.x,0,e.z)}update(e,t){this.elapsed+=e;const n=t.mode||"title";this._cameraMode=n,(n==="title"||n==="inspect")&&(this.cameraYaw*=Math.exp(-e*8),this.cameraPitch*=Math.exp(-e*8));const s=n==="play",a=s||n==="title";a&&(this.time+=e),this._updatePlayer(e,t.move||{x:0,z:0},s),this._updateCustomers(e,t.customers||[],s),this._updateOfficer(e,a,s),this._updateAmbient(e,a),this._updateCamera(e,n),this.renderer.render(this.scene,this.camera)}_canStand(e,t){if(e<this.bounds.minX||e>this.bounds.maxX||t<this.bounds.minZ||t>this.bounds.maxZ)return!1;for(const s of this.obstacles)if(e>s.x1-.33&&e<s.x2+.33&&t>s.z1-.33&&t<s.z2+.33)return!1;return!0}_updatePlayer(e,t,n){const s=this.player;let a=t.x||0,r=t.z||0;const o=Math.hypot(a,r);if(n&&o>.05){const l=1/Math.max(1,o);a*=l,r*=l;const c=4*(t.run?1.35:1),d=s.x+a*c*e,u=s.z+r*c*e;this._canStand(d,s.z)&&(s.x=d),this._canStand(s.x,u)&&(s.z=u);const h=Math.atan2(a,r);s.yaw=Wi(s.yaw,h,1-Math.exp(-e*12))}s.mesh.position.set(s.x,0,s.z),s.mesh.rotation.y=s.yaw,s.mesh.visible=!1,bs(s.mesh,e,0,this.elapsed)}_updateCustomers(e,t,n){for(const s of t){if(!s.mesh||!s.target)continue;const a=s.mesh,r=s.target.x-a.position.x,o=s.target.z-a.position.z,l=Math.hypot(r,o);let c=!1,d=0;if(n||s.leaving)if(l>.07){s.arrived=!1,d=s.leaving?2.9:2.15;const u=Math.min(l,d*e);a.position.x+=r/l*u,a.position.z+=o/l*u;const h=Math.atan2(r,o);a.rotation.y=Wi(a.rotation.y,h,1-Math.exp(-e*9)),c=!0}else s.leaving?(s.arrived=!1,s.arrivedExit=!0):(s.arrived=!0,s.faceYaw!=null&&(a.rotation.y=Wi(a.rotation.y,s.faceYaw,1-Math.exp(-e*8))));else s.arrived=!s.leaving&&l<=.07;bs(a,e,c?d:0,this.elapsed)}}_updateOfficer(e,t,n){const s=this.officerState,a=this.officer;let r=null,o=null,l=0,c=!1;if(s.mode==="patrol"){if(t){const d=Qn[s.pathIndex];r=d.x,o=d.z,l=1.72,Math.hypot(r-s.x,o-s.z)<.12?s.pathIndex=(s.pathIndex+1)%Qn.length:c=!0}}else if(s.mode==="approach")n&&(r=qi.x,o=qi.z,l=2.55,Math.hypot(r-s.x,o-s.z)<.1?(s.mode="wait",s.x=r,s.z=o):c=!0);else if(s.mode==="wait")n&&Math.hypot(qi.x-s.x,qi.z-s.z)>.05&&(r=qi.x,o=qi.z,l=2.2,c=!0);else if(s.mode==="return"&&n){const d=Qn[s.returnIndex];r=d.x,o=d.z,l=1.95,Math.hypot(r-s.x,o-s.z)<.15?(s.mode="patrol",s.pathIndex=(s.returnIndex+1)%Qn.length):c=!0}if(c&&r!=null){const d=r-s.x,u=o-s.z,h=Math.hypot(d,u),_=Math.min(h,l*e);h>.001&&(s.x+=d/h*_,s.z+=u/h*_,s.yaw=Wi(s.yaw,Math.atan2(d,u),1-Math.exp(-e*9)))}else s.mode==="wait"&&(s.yaw=Wi(s.yaw,Math.PI,1-Math.exp(-e*7)));a.position.set(s.x,0,s.z),a.rotation.y=s.yaw,bs(a,e,c?l:0,this.elapsed)}_updateAmbient(e,t){for(const a of this.vendors)bs(a,e,0,this.elapsed);for(const a of this.strollers){const r=a.mesh;let o=!1;if(t){const l=a.pts[a.idx],c=l.x-r.position.x,d=l.z-r.position.z,u=Math.hypot(c,d);if(u<.15)a.pts.length===2?(a.dir*=-1,a.idx=a.dir>0?1:0):a.idx=(a.idx+1)%a.pts.length;else{const h=Math.min(u,a.speed*e);r.position.x+=c/u*h,r.position.z+=d/u*h,r.rotation.y=Wi(r.rotation.y,Math.atan2(c,d),1-Math.exp(-e*6)),o=!0}}bs(r,e,o?a.speed:0,this.elapsed)}for(const a of this.pigeons){const r=this.time*a.speed+a.phase,o=Math.max(0,Math.sin(r*1.7))**8;a.g.position.y=Math.abs(Math.sin(r*2.2))*.02*(t?1:0),a.body.rotation.x=o*.6,a.g.rotation.y+=(t?e*.12:0)*Math.sin(r*.31)}const n=this.dust.geometry.attributes.position,s=this.elapsed;for(let a=0;a<n.count;a++)n.array[a*3]=this.dustBase[a*3]+Math.sin(s*.25+a)*.5,n.array[a*3+1]=this.dustBase[a*3+1]+Math.sin(s*.4+a*1.7)*.25,n.array[a*3+2]=this.dustBase[a*3+2]+Math.cos(s*.21+a)*.4;n.needsUpdate=!0}_updateCamera(e,t){const s=this.camera.aspect<.82||this.viewW<720,a=this._desPos,r=this._desLook;let o=41,l=1-Math.exp(-e*3.5);if(t==="title"){const c=this.time;if(s){const d=Math.sin(c*.075)*.42-.35;a.set(Math.sin(d)*13.5+1.5,10.2+Math.sin(c*.05)*.5,Math.cos(d)*13.5+11),r.set(0,2.5,2),o=49}else{const d=Math.sin(c*.075)*.55-.38;a.set(Math.sin(d)*13.2-1.8,8.1+Math.sin(c*.06)*.45,Math.cos(d)*13.2+6.8),r.set(-2.5,2.35,1.6),o=44}l=1-Math.exp(-e*1.8)}else if(t==="inspect")s?(a.set(2.2,12.5,19.5),r.set(-1,1.6,3.3),o=45):(a.set(2.3,8.4,12.1),r.set(-.9,1.7,3.4),o=38),l=1-Math.exp(-e*2.6);else{const c=this.player;s?(a.set(c.x,2.55,c.z-.9),r.set(c.x*.35,1.65,c.z+10.8),o=62):(a.set(c.x,2.72,c.z-.75),r.set(c.x*.42,1.55,c.z+11.4),o=54);const d=r.clone().sub(a),u=d.length();d.normalize();const h=Math.atan2(d.x,d.z),_=Math.asin(Sg(d.y,-1,1)),m=h+this.cameraYaw,x=_+this.cameraPitch;r.set(a.x+Math.sin(m)*Math.cos(x)*u,a.y+Math.sin(x)*u,a.z+Math.cos(m)*Math.cos(x)*u)}this.camInit?(this.camPos.lerp(a,l),this.camLook.lerp(r,l),this.camera.fov+=(o-this.camera.fov)*(1-Math.exp(-e*2.5))):(this.camInit=!0,this.camPos.copy(a),this.camLook.copy(r),this.camera.fov=o),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook),this.camera.updateProjectionMatrix()}project(e,t,n,s={}){return this._tmp.set(e,t,n).project(this.camera),s.x=(this._tmp.x*.5+.5)*this.viewW,s.y=(-this._tmp.y*.5+.5)*this.viewH,s.visible=this._tmp.z<1&&this._tmp.z>-1&&s.x>-40&&s.x<this.viewW+40&&s.y>-40&&s.y<this.viewH+40,s}dispose(){window.removeEventListener("resize",this._onResize),this.canvas.removeEventListener("pointerdown",this._cameraPointerDown),this.canvas.removeEventListener("pointermove",this._cameraPointerMove),this.canvas.removeEventListener("pointerup",this._cameraPointerUp),this.canvas.removeEventListener("pointercancel",this._cameraPointerUp),this.canvas.removeEventListener("lostpointercapture",this._cameraPointerUp),this.renderer.dispose()}}const Zg=18,_i=7500,jg=250,Jg=24,As=480,zd=1200,Qg=3.2,pi=1080,e_=5,t_={koszula:3,sweter:2,dres:1,jeansy:1},Cn=[{id:"koszula",name:"Koszula w kratę",short:"Koszula",tier:"pl",icon:"shirt",color:"#c9783b",cost:18,price:34,risk:0,rep:1,req:{},desc:"Klasyk z Łodzi. W kratę, bo w życiu trzeba mieć plan."},{id:"sweter",name:"Sweter z wełny",short:"Sweter",tier:"pl",icon:"sweater",color:"#b84a3c",cost:30,price:58,risk:0,rep:1,req:{},desc:"Bielsko-Biała. Grzeje i wygląda, jakby kosztował więcej."},{id:"czapka",name:"Czapka uszatka",short:"Uszatka",tier:"pl",icon:"hat",color:"#7b5a43",cost:12,price:26,risk:0,rep:1,req:{},desc:"Na lipiec może i głupia, ale na zimę? Inwestycja."},{id:"dres",name:"Dres „Turysta”",short:"Dres",tier:"pl",icon:"tracksuit",color:"#386a66",cost:44,price:86,risk:1,rep:1,req:{rank:1},desc:"Trzy paski, zero kompleksów. Król parkietu i przystanku."},{id:"kurtka",name:"Kurtka „Deszcz”",short:"Kurtka",tier:"pl",icon:"jacket",color:"#4d5d3a",cost:64,price:122,risk:2,rep:2,req:{rank:2},desc:"Nieprzemakalna podobno. Sprawdzimy w październiku."},{id:"garnitur",name:"Garnitur „Wesele”",short:"Garnitur",tier:"pl",icon:"suit",color:"#3c3a52",cost:130,price:252,risk:3,rep:3,req:{rank:3},desc:"Na wesele, chrzciny i zebranie zakładowe. Wszędzie pasuje."},{id:"jeansy",name:"Jeansy z USA",short:"Jeansy USA",tier:"west",icon:"jeans",color:"#355f96",cost:120,price:295,risk:16,rep:3,req:{},desc:"Prawdziwe USA. Wartość: jak złoto. Rola: towar i łapówka."},{id:"hawajska",name:"Koszula z Hawajów",short:"Hawajska",tier:"west",icon:"hawaiian",color:"#d56a3a",cost:74,price:172,risk:10,rep:2,req:{},desc:"Wzór: zachód słońca nad Wisłą. Import prosto z portu."},{id:"adidasy",name:"Adidasy z RFN",short:"Adidasy",tier:"west",icon:"sneaker",color:"#e2d5b8",cost:155,price:352,risk:15,rep:3,req:{rank:1},desc:"Trzy paski gwarantują szybkie tempo sprzedaży."},{id:"shetland",name:"Sweter shetlandzki",short:"Shetland",tier:"west",icon:"sweater",color:"#6f8a55",cost:104,price:228,risk:12,rep:2,req:{rank:2},desc:"Miękki jak obietnice przedwyborcze. Tylko lepszy."},{id:"bomber",name:"Kurtka bomber",short:"Bomber",tier:"west",icon:"bomber",color:"#6b4f2d",cost:235,price:510,risk:22,rep:4,req:{rank:3},desc:"Lotnicza elegancja z Zachodu. Klienci się o nią biją."},{id:"trencz",name:"Trencz z Londynu",short:"Trencz",tier:"west",icon:"trench",color:"#b39262",cost:390,price:880,risk:30,rep:5,req:{rank:4},desc:"Wyglądasz jak z telewizji. Tej zachodniej."}],kn=Object.fromEntries(Cn.map(i=>[i.id,i])),Go=[{id:"sign",name:"Szyld i neon",icon:"sign",max:3,costs:[420,1050,2300],desc:"+14% klientów na poziom. Neon przyciąga wzrok i portfele.",effect:i=>`+${i*14}% klientów`},{id:"stand",name:"Lada z gablotą",icon:"stand",max:3,costs:[550,1400,3e3],desc:"+6% cen sprzedaży na poziom. Prestiż kosztuje, ale się zwraca.",effect:i=>`+${i*6}% cen`},{id:"storage",name:"Magazynek pod ladą",icon:"box",max:3,costs:[320,780,1650],desc:"+8 miejsc na towar na poziom. Więcej miejsca, więcej interesu.",effect:i=>`+${i*8} miejsc`},{id:"pewex",name:"Kontakt w Pewexie",icon:"pewex",max:2,costs:[1500,3400],desc:"Import -12% ceny i +1 limit towaru z Zachodu na poziom.",effect:i=>`import -${i*12}%`},{id:"calc",name:"Kalkulator kieszonkowy",icon:"calc",max:3,costs:[280,720,1550],desc:"+10% szansy na targowanie i +3% cen na poziom.",effect:i=>`+${i*10}% targowania, +${i*3}% cen`},{id:"screen",name:"Parawan i zasłonka",icon:"screen",max:2,costs:[750,1800],desc:"-20% podejrzeń milicji na poziom. Ciekawe, co tam stoi...",effect:i=>`-${i*20}% podejrzeń`}],Ga=Object.fromEntries(Go.map(i=>[i.id,i])),mi=[{name:"Dorabiacz z walizki",min:0,priceBonus:0,trafficBonus:0,desc:"Każdy od czegoś zaczynał. Ty zaczynasz od straganu i siedmiu ciuchów."},{name:"Znawca ciuchów",min:18,priceBonus:.02,trafficBonus:.06,desc:"+2% cen, +6% klientów. Odblokowuje dres, adidasy i większy przydział."},{name:"Handlarz z błyskiem",min:55,priceBonus:.04,trafficBonus:.12,desc:"+4% cen, +12% klientów. Odblokowuje kurtkę, shetlandy i lepszy przydział."},{name:"Postrach Pewexu",min:110,priceBonus:.07,trafficBonus:.2,desc:"+7% cen, +20% klientów, import -8%. Odblokowuje bomberkę."},{name:"Król targowiska",min:185,priceBonus:.12,trafficBonus:.32,desc:"+12% cen, +32% klientów. Odblokowuje trencz z Londynu."}],n_={normal:{key:"normal",label:"Zwykły dzień",headline:"Targ żyje własnym rytmem",deck:"Handel idzie swoim tempem, a kolejka rośnie powoli.",traffic:1,risk:1},slonce:{key:"slonce",label:"Upalne lato",headline:"Słońce praży, tłumy na targu",deck:"Gorący lipiec wygonił wszystkich z mieszkań. Klientów nie zabraknie.",traffic:1.15,risk:1},deszcz:{key:"deszcz",label:"Przelotny deszcz",headline:"Deszcz przegonił klientów",deck:"Parasole zamiast siatek. Dziś sprzedasz mniej, ale nikt nie zmókł.",traffic:.86,risk:.9},wyplata:{key:"wyplata",label:"Dzień wypłaty",headline:"Wypłaty przyszły! Portfele pełne",deck:"Zakłady pracy wypłaciły pensje. Ludzie mają gest i chcą się pokazać.",traffic:1.28,risk:1},festyn:{key:"festyn",label:"Festyn zakładowy",headline:"Festyn przyciągnął spacerowiczów",deck:"Orkiestra, balony i tłum ciekawskich. Dobry dzień na handel.",traffic:1.18,risk:1.05},kontrola:{key:"kontrola",label:"Wzmocnione patrole",headline:"Milicja obywatelska wzmacnia patrole",deck:"Na targu pojawiło się więcej mundurów. Zachowaj spokój i czysty rachunek.",traffic:.96,risk:1.25}},Sc=["normal","slonce","wyplata","normal","deszcz","festyn","kontrola","slonce","wyplata","normal","deszcz","festyn","kontrola","wyplata","slonce","normal","kontrola","wyplata"],i_=["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","września","października","listopada","grudnia"];function Mc(i){const e=new Date(1980,6,6+i);return`${e.getDate()} ${i_[e.getMonth()]} 1980`}function bc(i){let e;if(i<=Sc.length)e=Sc[i-1];else{const t=["normal","slonce","deszcz","wyplata","festyn","kontrola"];e=t[Math.floor(Math.random()*t.length)]}return n_[e]}const Ec=[{name:"Pani Halina",quote:"Czy to prawdziwe z USA? Mąż mówił, że drogo, ale co on wie."},{name:"Pan Zdzisiek",quote:"Biorę! Tylko owijcie w gazetę, sąsiad nie może widzieć."},{name:"Krystyna z kadr",quote:"Na wesele jak znalazł. Sąsiadka pęknie z zazdrości."},{name:"Mirek z warsztatu",quote:"Płacę gotówką i bez pytań. Tak jak w........"},{name:"Babcia Genowefa",quote:"Dla wnuka. Albo dla siebie. Zdecyduję przy kasie."},{name:"Studentka Ania",quote:"Mam stypendium. To znaczy: mam połowę stypendium."},{name:"Górnik Bogdan",quote:"Braliśmy wczoraj. Dziś przyszliśmy po resztę."},{name:"Pan Mietek",quote:"W Pewexie drożej, a tu bliżej. I jakoś tak swojsko."},{name:"Dorotka z mięsnego",quote:"Tylko niech nikt nie widzi. Zwłaszcza szwagier."},{name:"Listonosz Henryk",quote:"Przyniosłem pensję i od razu ją wydam. Tak trzeba."},{name:"Pani Basia",quote:"Czy z tego będzie faktura? Żartuję, oczywiście."},{name:"Wujek Rysiek",quote:"Kupuję, zanim rząd zmieni ceny. Znowu."},{name:"Narzeczona Kasia",quote:"Ślub za tydzień, a ja wciąż bez ciuchów. Ratuj."},{name:"Pan Roman z PGR-u",quote:"U nas tego nie ma. U was jest. To biorę."},{name:"Zenek z budowy",quote:"Ekipa się zrzuciła. Mam listę i pełne portki gotówki."},{name:"Pani Wanda",quote:"Wygląda na dobre. A przynajmniej na drogie."},{name:"Chłopak z technikum",quote:"Mama dała na podręczniki. Podręczniki poczekają."},{name:"Kierownik Czesiek",quote:"Oficjalnie: to na cele służbowe. Nieoficjalnie: dla siebie."},{name:"Koleżanka Bożenka",quote:"Wszyscy będą pytać, skąd mam. Powiem: z Pewexu."},{name:"Emeryt Pan Leon",quote:"Emerytura mała, ale gust wielki. Targuję się zawsze."},{name:"Taksówkarz Janusz",quote:"Wiozę pasażera na dworzec, ale najpierw zakupy."},{name:"Pani z księgowości",quote:"Liczę szybko. Jeśli się opłaca, to biorę od razu."},{name:"Baloniarz spod fontanny",quote:"Dzień festynu, dzień cudów. Dziś stać mnie na wszystko!"},{name:"Sąsiad z bloku obok",quote:"Obiecałem żonie coś ładnego. Ty masz ładne. Biorę."}],Tt={intro:"Lipiec 1980. Zielony Rynek. W kieszeni dwieście pięćdziesiąt złotych, w głowie plan na milion, a w straganie siedem ciuchów. Zaczynamy.",first_computer:"Unitra Merkury 80. Cud techniki. Podobno mieści się w niej cały plan gospodarczy. Na razie mieści się katalog ciuchów.",first_order_pl:"Zamówienie przyjęte. Dostawa jutro o siódmej. Punktualnie, czyli rano.",first_order_west:"Towar z Zachodu. Drogi, ale klient zapłaci. Milicja też się ucieszy.",first_sale:"Pierwsza sprzedaż! Interes się kręci. Powoli, ale w dobrą stronę.",first_west_sale:"Jeansy z USA! W Ameryce kosztują tyle co nic, u nas tyle co wszystko.",first_bribe:"Kapitan spojrzał na jeansy. Spojrzał na ciebie. Spojrzał w drugą stronę. Profesjonalizm.",first_takings:"Utarg dnia właśnie zmienił właściciela. Podobno na fundusz remontu komisariatu.",clean_check:"Milicja przeszukała stragan. Znalazła dwie skarpetki i gazetę. Przeprosiła i poszła.",high_suspicion:"Kapitan Nowak właśnie przypomniał sobie o twoim straganie. Zbieg okoliczności. Podobno.",haggle_success:"Wytargowane! Klient płaci więcej, a ty rośniesz w oczach sąsiadów.",haggle_fail:"Klient się obraził. Trudno, wróci. Po obniżce.",no_stock:"Klient chce coś, czego nie masz. Klasyka gatunku. Zamów towar w komputerze.",victory:"Udało się! Własny sklep, własny szyld i własna księgowa. Podobno księgowa jest z milicji.",extend:"Sezon się kończy, a sklep wciąż w sferze planów. Możesz dograć pięć dni. Partia w ciebie wierzy. Znaczy się: my w ciebie wierzymy.",rankUp:"Awans! Jeszcze trochę i będą o tobie pisać w gazecie. Na razie w kronice towarzyskiej.",closed:"Stragan zamknięty. Kasa policzona, nogi bolą, jutro znowu otwieramy.",milestone1000:"Tysiąc złotych utargu! To już nie handel, to instytucja."},Ca={bribe_done:"Jeansy zniknęły w teczce. Teczka zrobiła się podejrzanie wypukła.",takings_done:"Utarg dnia przeszedł do historii. I do kieszeni kapitana.",inspection_risk:"Milicjant zagląda do każdej skrzynki. Zapowiada się ciekawie.",order_ok:"Klik. Zamówienie poszło. Klik. Kasa się skurczyła. Klik. Jutro będzie towar."};function s_(i){return`${Tt.rankUp} Twoja nowa ranga: ${i}.`}function a_(i,e){return`Dzień ${i} za nami. W kasie ${e} zł. Jutro znowu otwieramy — mam nadzieję, że z czystym sumieniem.`}const ya=(i,e,t)=>Math.max(e,Math.min(t,i)),r_=()=>Object.fromEntries(Cn.map(i=>[i.id,0])),wc=()=>({cashStart:0,revenue:0,utarg:0,itemsSold:0,served:0,lost:0,refused:0,haggleWins:0,haggleFails:0,orderSpend:0,upgradeSpend:0,takingsGiven:0,fines:0,bribes:0,confiscated:0,cleanChecks:0,warnedHigh:!1,milestone1000:!1,closeNarrated:!1,firstCustomerLine:!1,delivered:[],bestSale:null});class o_{constructor(){this.listeners=new Map,this.reset()}on(e,t){return this.listeners.has(e)||this.listeners.set(e,[]),this.listeners.get(e).push(t),()=>{const n=this.listeners.get(e),s=n?n.indexOf(t):-1;s>=0&&n.splice(s,1)}}emit(e,t){const n=this.listeners.get(e);if(n)for(const s of n.slice())try{s(t)}catch(a){console.error(`[game:${e}]`,a)}}narrate(e,t={}){e&&this.emit("narrate",{text:e,...t})}reset(){this.phase="title",this.paused=!1,this.day=1,this.seasonDays=Zg,this.time=As,this.cash=jg,this.rep=0,this.rankIndex=0,this.inventory=r_();for(const[e,t]of Object.entries(t_))this.inventory[e]=t;this.upgrades=Object.fromEntries(Go.map(e=>[e.id,0])),this.today=wc(),this.event=bc(1),this.eventKey=this.event.key,this.queue=[],this.pendingOrders=[],this.checks=[],this.nextCustomerAt=As+8,this.suspicion=0,this.pendingInspection=null,this.inspection=null,this.inspectionCooldownUntil=0,this.nextId=1,this.flags={firstComputer:!1},this.totals={itemsSold:0,revenue:0,bribes:0,takingsLost:0,fines:0,upgrades:0,days:0,haggleWins:0,haggleFails:0,customersLost:0,bestDay:0,confiscated:0},this.victoryShown=!1,this.extensions=0}get rank(){return mi[this.rankIndex]}get nextRank(){return mi[this.rankIndex+1]||null}get priceMult(){return(1+this.rank.priceBonus)*(1+.06*this.upgrades.stand+.03*this.upgrades.calc)}get capacity(){return Jg+8*this.upgrades.storage}get stockTotal(){return Object.values(this.inventory).reduce((e,t)=>e+t,0)}get pendingTotal(){return this.pendingOrders.reduce((e,t)=>e+t.qty,0)}get westStockUnits(){return Cn.reduce((e,t)=>e+(t.tier==="west"&&this.inventory[t.id]||0),0)}get trafficMult(){return this.event.traffic*(1+this.rank.trafficBonus)*(1+.14*this.upgrades.sign)*(1+Math.min(.24,(this.day-1)*.012))}get importCostMult(){return(1-.12*this.upgrades.pewex)*(this.rankIndex>=3?.92:1)}get activeCustomer(){const e=this.queue[0];return e&&e.arrived&&!e.leaving?e:null}dateLabel(){return Mc(this.day)}isUnlocked(e){return(e.req?.rank||0)<=this.rankIndex}itemCost(e){return e.tier==="west"?Math.round(e.cost*this.importCostMult):e.cost}itemMarketPrice(e){return Math.round(e.price*this.priceMult)}itemMargin(e){return this.itemMarketPrice(e)-this.itemCost(e)}orderLimit(e){return e.tier==="west"?2+Math.floor(this.rankIndex/2)+this.upgrades.pewex:4+this.rankIndex*2}haggleChance(e){return ya(.42+.05*this.rankIndex+.1*this.upgrades.calc+.12*(e.patience/e.patienceMax),.1,.93)}upgradeCost(e){const t=Ga[e];if(!t)return null;const n=this.upgrades[e]||0;return n<t.max?t.costs[n]:null}startGame(){this.reset(),this.phase="play",this.emit("game:start"),this._beginDay(!0),this.narrate(Tt.intro,{force:!0})}_beginDay(e=!1){this.time=As,this.event=bc(this.day),this.eventKey=this.event.key;const t=[];for(const a of this.pendingOrders)this.inventory[a.itemId]=(this.inventory[a.itemId]||0)+a.qty,t.push({...a,item:kn[a.itemId]});this.pendingOrders=[];const n=this.cash;this.today=wc(),this.today.cashStart=n,this.today.delivered=t,this.queue=[],this.pendingInspection=null,this.inspection=null,this.inspectionCooldownUntil=0,this.nextCustomerAt=As+6+Math.random()*5;const s=5+this.westStockUnits*4+(this.day>=4?4:0)+(this.rankIndex>=3?4:0);this.suspicion=ya(Math.round(s*this.event.risk*(1-.2*this.upgrades.screen)),0,100),this.checks=[{at:760,kind:"routine",done:!1},{at:995,kind:"routine",done:!1}],this.eventKey==="kontrola"&&(this.checks.push({at:615,kind:"raid",done:!1}),this.checks.push({at:890,kind:"raid",done:!1})),this.checks.sort((a,r)=>a.at-r.at),this.emit("day:start",{day:this.day,event:this.event,delivered:t,first:e}),this.suspicion>=70&&(this.today.warnedHigh=!0,this.emit("toast",{text:"Milicja już coś podejrzewa — masz dużo towaru z Zachodu.",tone:"bad"}))}update(e){if(this.phase!=="play"||this.paused||this.pendingInspection||this.inspection)return;const t=e*Qg,n=this.time;if(this.time+=t,!this.today.closeNarrated&&this.time>=pi&&n<pi&&(this.today.closeNarrated=!0,this.emit("day:closing"),this.narrate(Tt.closed,{soft:!0})),this.time>=this.inspectionCooldownUntil){for(const a of this.checks)if(!a.done&&this.time>=a.at&&(a.done=!0,this._evaluateCheck(a),this.pendingInspection||this.inspection))return}const s=this.queue[0];if(s&&s.arrived&&!s.leaving&&(s.patience=Math.max(0,s.patience-t),s.patience<=0&&this._expireActive(s)),this.time<pi&&this.time>=this.nextCustomerAt&&(this.queue.length<e_?this._spawnCustomer():this.nextCustomerAt=this.time+4),this.time>=zd){this.endDay("auto");return}this.time>=pi+25&&this.queue.length===0&&this.endDay("auto")}_spawnCustomer(){const e=Ec[Math.floor(Math.random()*Ec.length)],t=Cn.filter(m=>this.isUnlocked(m)),n=t.filter(m=>(this.inventory[m.id]||0)>0);let s;n.length&&Math.random()<.8?s=n[Math.floor(Math.random()*n.length)]:s=t[Math.floor(Math.random()*t.length)];const r=(this.inventory[s.id]||0)>=2&&Math.random()<(s.tier==="west"?.16:.26)?2:1,o=s.price*this.priceMult,l=s.tier==="west"?.94+Math.random()*.2:.86+Math.random()*.28,c=Math.max(1,Math.round(o*l)),d=88+Math.random()*68,u=va[Math.floor(Math.random()*va.length)],h=this.nextId++,_={id:h,name:e.name,quote:e.quote,look:Ud(e.name,h),itemId:s.id,qty:r,offer:c,patience:d,patienceMax:d,arrived:!1,leaving:!1,state:"walking",spawn:{x:u.x,z:u.z},target:{...Lr[0]},faceYaw:Math.PI};return this.queue.push(_),this._syncQueueTargets(),this.nextCustomerAt=Math.min(pi,this.time+(38+Math.random()*24)/this.trafficMult),this.emit("customer:spawn",_),this.today.firstCustomerLine||(this.today.firstCustomerLine=!0,this.emit("first-customer",_)),_}_syncQueueTargets(){this.queue.forEach((e,t)=>{if(e.leaving)return;const n=Lr[Math.min(t,Lr.length-1)];e.target={x:n.x,z:n.z},e.faceYaw=Math.PI})}_leaveCustomer(e,t){const n=this.queue.indexOf(e);n>=0&&this.queue.splice(n,1),e.leaving=!0,e.arrived=!1,e.state="leaving";const s=va[e.id%va.length];e.target={x:s.x+(e.id%5-2)*.35,z:s.z+(e.id%3-1)*.3},this._syncQueueTargets(),this.emit("customer:leave",{cust:e,reason:t})}_expireActive(e){this.rep=Math.max(0,this.rep-2),this.today.lost+=1,this.totals.customersLost+=1,this._leaveCustomer(e,"patience"),this.emit("toast",{text:`${e.name} nie doczekał się obsługi i odszedł. -2 reputacji.`,tone:"bad"})}acceptSale(){if(this.pendingInspection||this.inspection)return{ok:!1,error:"Trwa kontrola milicji."};const e=this.activeCustomer;if(!e)return{ok:!1,error:"Brak klienta przy ladzie."};const t=kn[e.itemId];return(this.inventory[t.id]||0)<e.qty?(this.emit("error",{text:`Brak na stanie: ${t.name} (${e.qty} szt.).`}),{ok:!1,error:"stock"}):this._completeSale(e,e.offer,!1)}haggleSale(){if(this.pendingInspection||this.inspection)return{ok:!1,error:"Trwa kontrola milicji."};const e=this.activeCustomer;if(!e)return{ok:!1,error:"Brak klienta przy ladzie."};const t=kn[e.itemId];if((this.inventory[t.id]||0)<e.qty)return this.emit("error",{text:`Brak na stanie: ${t.name} (${e.qty} szt.).`}),{ok:!1,error:"stock"};const n=this.haggleChance(e);if(Math.random()<n){const s=Math.max(e.offer+2,Math.round(e.offer*1.14));this.today.haggleWins+=1,this.totals.haggleWins+=1;const a=this._completeSale(e,s,!0);return a.ok&&this.narrate(Tt.haggle_success,{soft:!0}),{...a,haggle:!0,success:!0}}return this.today.haggleFails+=1,this.totals.haggleFails+=1,this.rep=Math.max(0,this.rep-2),this._leaveCustomer(e,"haggled"),this.emit("haggle:fail",{cust:e}),this.narrate(Tt.haggle_fail,{soft:!0}),{ok:!1,haggle:!0,success:!1,error:"haggle"}}refuseActive(){if(this.pendingInspection||this.inspection)return{ok:!1,error:"Trwa kontrola milicji."};const e=this.activeCustomer;if(!e)return{ok:!1,error:"Brak klienta przy ladzie."};const t=(this.inventory[e.itemId]||0)>=e.qty;return t&&(this.rep=Math.max(0,this.rep-1)),this.today.refused+=1,this._leaveCustomer(e,"refused"),this.emit("toast",{text:t?`Odmówiono klientowi (${e.name}). -1 reputacji.`:`${e.name} chciał towar, którego nie masz.`,tone:t?"info":"bad"}),t||this.narrate(Tt.no_stock,{soft:!0}),{ok:!0,hadStock:t}}_completeSale(e,t,n){const s=kn[e.itemId];this.inventory[s.id]-=e.qty;const a=t*e.qty;this.cash+=a,this.today.revenue+=a,this.today.utarg+=a,this.today.itemsSold+=e.qty,this.today.served+=1,this.rep+=s.rep*e.qty+(n?1:0),this.totals.itemsSold+=e.qty,this.totals.revenue+=a,(!this.today.bestSale||a>this.today.bestSale.total)&&(this.today.bestSale={name:s.name,total:a,qty:e.qty}),s.tier==="west"&&this._addSuspicion(s.risk*e.qty*.55);const r=this._checkRankUp();let o=null,l=!1;r?(o=s_(r.name),l=!0):s.tier==="west"&&!this.flags.firstWestSale?(this.flags.firstWestSale=!0,o=Tt.first_west_sale,l=!0):this.flags.firstSale?this.today.revenue>=1e3&&!this.today.milestone1000&&(this.today.milestone1000=!0,o=Tt.milestone1000,l=!0):(this.flags.firstSale=!0,o=Tt.first_sale,l=!0),this._leaveCustomer(e,"served");const c={cust:e,item:s,qty:e.qty,unitPrice:t,total:a,offer:e.offer,haggled:n,rankUp:r,speech:o};return r&&this.emit("rank:up",{rank:r,rankIndex:this.rankIndex}),this.emit("sale",c),o&&this.narrate(o,{force:l}),{ok:!0,...c}}_checkRankUp(){let e=null;for(;this.rankIndex<mi.length-1&&this.rep>=mi[this.rankIndex+1].min;)this.rankIndex+=1,e=mi[this.rankIndex];return e}_addSuspicion(e){if(e<=0)return;const t=e*this.event.risk*(1-.2*this.upgrades.screen);this.suspicion=ya(this.suspicion+t,0,100),this.suspicion>=70&&!this.today.warnedHigh&&(this.today.warnedHigh=!0,this.narrate(Tt.high_suspicion,{soft:!0}),this.emit("toast",{text:"Podejrzenie milicji jest wysokie!",tone:"bad"})),this.emit("suspicion",this.suspicion)}_evaluateCheck(e){const t=ya((e.kind==="raid"?.42:.05)+this.suspicion*this.event.risk*.011,.03,.95);Math.random()<t&&(this.pendingInspection={reason:e.kind},this.emit("militia:approach",{reason:e.kind}))}inspectionSnapshot(){return{westStock:this.westStockUnits,jeans:this.inventory.jeansy||0,utarg:this.today.utarg,cash:this.cash,fine:Math.min(this.cash,400),reason:this.inspection?.reason||"routine"}}openInspection(){if(!this.pendingInspection||this.inspection)return null;const e=this.pendingInspection.reason;this.pendingInspection=null,this.inspection={reason:e};const t=this.inspectionSnapshot();return this.emit("inspection:open",t),t}resolveInspection(e){if(!this.inspection)return null;const t=this.inspectionSnapshot(),n={choice:e,ok:!0};if(e==="bribe"){if(t.jeans<1)return null;this.inventory.jeansy-=1,this.today.bribes+=1,this.totals.bribes+=1,this.suspicion=0,n.title="Umowa stoi",n.text="Kapitan znika za rogiem, a teczka zrobiła się podejrzanie wypukła.",n.detail="„Nie widziałem niczego, obywatelu. Miłego handlu.”",n.speech=this.flags.firstBribe?Ca.bribe_done:Tt.first_bribe,this.flags.firstBribe=!0}else if(e==="takings"){const a=this.today.utarg;this.cash-=a,this.today.utarg=0,this.today.takingsGiven+=a,this.totals.takingsLost+=a,this.suspicion=0,n.amount=a,n.title="Utarg oddany",n.text=a>0?`Cały dzisiejszy utarg — ${a} zł — znika w kieszeni kapitana.`:"Dziś jeszcze nic nie zarobiłeś. Kapitan wzdycha i odchodzi.",n.detail="„Na fundusz remontu komisariatu. Obywatelska postawa.”",n.speech=this.flags.firstTakings?Ca.takings_done:Tt.first_takings,this.flags.firstTakings=!0}else if(e==="bluff")if(t.westStock===0)this.rep+=3,this.today.cleanChecks+=1,this.suspicion=0,n.title="Czysto!",n.text="Milicjant przeszukał skrzynki, znalazł dwie skarpetki i gazetę. Przeprosił.",n.detail="„Nie ma towaru z importu. Kolejny fałszywy donos.” (+3 reputacji)",n.speech=Tt.clean_check;else{const a=Math.min(this.cash,400);this.cash-=a;let r=0;for(const o of Cn)o.tier==="west"&&(r+=this.inventory[o.id]||0,this.inventory[o.id]=0);this.rep=Math.max(0,this.rep-8),this.today.fines+=a,this.today.confiscated+=r,this.totals.fines+=a,this.totals.confiscated+=r,this.suspicion=0,n.ok=!1,n.fine=a,n.confiscated=r,n.title="Mandat i konfiskata",n.text=`W skrzynkach znaleziono ${r} szt. towaru z Zachodu. Mandat: ${a} zł, towar przepada.`,n.detail="„Następnym razem lepiej mieć jeansy na łapówkę.”",n.speech="No i po interesie. Mandat, konfiskata i wpis do kroniki. Następnym razem miej jeansy na łapówkę."}else return null;this.today.warnedHigh=!1,this.inspectionCooldownUntil=this.time+110,this.inspection=null;const s={...n,snapshot:t};return this.emit("inspection:resolved",s),s}order(e){if(this.phase!=="play")return{ok:!1,error:"Gra nie jest w toku."};const t=[];let n=0,s=0;const a=[];for(const[u,h]of Object.entries(e||{})){const _=Math.floor(h||0);if(!_)continue;const m=kn[u];if(!m)continue;if(!this.isUnlocked(m)){a.push(`${m.name}: wymaga wyższej rangi.`);continue}const x=this.orderLimit(m);if(_>x){a.push(`${m.name}: limit ${x} szt.`);continue}const f=this.itemCost(m);t.push({itemId:u,qty:_,unitCost:f,cost:f*_,item:m}),n+=f*_,s+=_}if(!t.length)return{ok:!1,error:a[0]||"Koszyk jest pusty."};if(a.length)return{ok:!1,error:a[0]};const r=this.stockTotal+this.pendingTotal+s;if(r>this.capacity)return{ok:!1,error:`Brak miejsca w magazynku (${r}/${this.capacity}).`};if(n>this.cash)return{ok:!1,error:`Brakuje ${n-this.cash} zł w kasie.`};this.cash-=n,this.today.orderSpend+=n;for(const u of t){const h=this.pendingOrders.find(_=>_.itemId===u.itemId);h?h.qty+=u.qty:this.pendingOrders.push({itemId:u.itemId,qty:u.qty})}const o=t.some(u=>u.item.tier==="west");let l,c=!0;o&&!this.flags.orderedWest?(l=Tt.first_order_west,c=!1,this.flags.orderedWest=!0,this.flags.orderedPl=!0):this.flags.orderedPl?l=Ca.order_ok:(l=Tt.first_order_pl,c=!1,this.flags.orderedPl=!0),this.narrate(l,{soft:c});const d={ok:!0,total:n,qtySum:s,hasWest:o,lines:t.map(({item:u,...h})=>({...h,name:u.name}))};return this.emit("order",d),d}buyUpgrade(e){const t=Ga[e];if(!t)return{ok:!1,error:"Nie ma takiej inwestycji."};const n=this.upgrades[e]||0;if(n>=t.max)return{ok:!1,error:"Maksymalny poziom."};const s=t.costs[n];if(this.cash<s)return{ok:!1,error:`Brakuje ${s-this.cash} zł.`};this.cash-=s,this.upgrades[e]=n+1,this.today.upgradeSpend+=s,this.totals.upgrades+=1;const a={ok:!0,id:e,lvl:n+1,cost:s};return this.emit("upgrade",a),a}endDay(e="manual"){if(this.phase!=="play")return null;this.phase="summary",this.pendingInspection=null,this.inspection=null;for(const s of this.queue.slice())this._leaveCustomer(s,"closing");this.queue=[],this.today.closeReason=e,this.totals.days+=1,this.totals.bestDay=Math.max(this.totals.bestDay,this.today.revenue);let t="summary";this.cash>=_i&&!this.victoryShown?(t="victory",this.victoryShown=!0):this.day>=this.seasonDays&&(t="seasonEnd");const n={outcome:t,summary:this.buildSummary(),day:this.day};return this.emit("day:end",n),this.narrate(a_(this.day,this.cash),{soft:!0}),n}buildSummary(){const e=this.today;return{day:this.day,date:Mc(this.day),event:this.event,cash:this.cash,cashStart:e.cashStart,delta:this.cash-e.cashStart,revenue:e.revenue,utarg:e.utarg,itemsSold:e.itemsSold,served:e.served,lost:e.lost,refused:e.refused,haggleWins:e.haggleWins,haggleFails:e.haggleFails,orderSpend:e.orderSpend,upgradeSpend:e.upgradeSpend,takingsGiven:e.takingsGiven,fines:e.fines,bribes:e.bribes,confiscated:e.confiscated,cleanChecks:e.cleanChecks,delivered:e.delivered,pendingOrders:this.pendingOrders.map(t=>({...t,item:kn[t.itemId]})),bestSale:e.bestSale,goal:_i,goalReached:this.cash>=_i,rep:this.rep,rankIndex:this.rankIndex,rank:this.rank,nextRank:this.nextRank,seasonDays:this.seasonDays,dayOfSeason:this.day,extensions:this.extensions,totals:{...this.totals},upgrades:{...this.upgrades}}}nextDay(){this.day+=1,this.phase="play",this._beginDay(!1),this.emit("day:next",{day:this.day})}extendSeason(){this.seasonDays+=5,this.extensions+=1,this.nextDay(),this.narrate(Tt.extend,{force:!0})}}const Tc={intro:"intro.mp3",first_computer:"first_computer.mp3",first_order_pl:"first_order_pl.mp3",first_order_west:"first_order_west.mp3",first_sale:"first_sale.mp3",first_west_sale:"first_west_sale.mp3",first_bribe:"first_bribe.mp3",first_takings:"first_takings.mp3",clean_check:"clean_check.mp3",high_suspicion:"high_suspicion.mp3",haggle_success:"haggle_success.mp3",haggle_fail:"haggle_fail.mp3",no_stock:"no_stock.mp3",stock_empty:"stock_empty.mp3",storage_full:"storage_full.mp3",low_cash:"low_cash.mp3",victory:"victory.mp3",extend:"extend.mp3",rankUp:"rankUp.mp3",closed:"closed.mp3",milestone1000:"milestone1000.mp3",rumor:"rumor.mp3",bribe_done:"bribe_done.mp3",takings_done:"takings_done.mp3",inspection_risk:"inspection_risk.mp3",order_ok:"order_ok.mp3",rankup_1:"rankup_1.mp3",rankup_2:"rankup_2.mp3",rankup_3:"rankup_3.mp3",rankup_4:"rankup_4.mp3",inspection_fail:"inspection_fail.mp3",lektor_ready:"lektor_ready.mp3",day_1:"day_1.mp3",day_2:"day_2.mp3",day_3:"day_3.mp3",day_4:"day_4.mp3",day_5:"day_5.mp3",day_6:"day_6.mp3",day_7:"day_7.mp3",day_8:"day_8.mp3",day_9:"day_9.mp3",day_10:"day_10.mp3",day_11:"day_11.mp3",day_12:"day_12.mp3",day_13:"day_13.mp3",day_14:"day_14.mp3",day_15:"day_15.mp3",day_16:"day_16.mp3",day_17:"day_17.mp3",day_18:"day_18.mp3",day_19:"day_19.mp3",day_20:"day_20.mp3",day_21:"day_21.mp3",day_22:"day_22.mp3",day_23:"day_23.mp3",day_24:"day_24.mp3",day_25:"day_25.mp3",day_26:"day_26.mp3",day_27:"day_27.mp3",day_28:"day_28.mp3",day_29:"day_29.mp3",day_30:"day_30.mp3",cash_prefix:"cash_prefix.mp3",digit_0:"digit_0.mp3",digit_1:"digit_1.mp3",digit_2:"digit_2.mp3",digit_3:"digit_3.mp3",digit_4:"digit_4.mp3",digit_5:"digit_5.mp3",digit_6:"digit_6.mp3",digit_7:"digit_7.mp3",digit_8:"digit_8.mp3",digit_9:"digit_9.mp3",cash_suffix:"cash_suffix.mp3"},l_={"Lipiec 1980. Zielony Rynek. W kieszeni dwieście pięćdziesiąt złotych, w głowie plan na milion, a w straganie siedem ciuchów. Zaczynamy.":"intro","Unitra Merkury 80. Cud techniki. Podobno mieści się w niej cały plan gospodarczy. Na razie mieści się katalog ciuchów.":"first_computer","Zamówienie przyjęte. Dostawa jutro o siódmej. Punktualnie, czyli rano.":"first_order_pl","Towar z Zachodu. Drogi, ale klient zapłaci. Milicja też się ucieszy.":"first_order_west","Pierwsza sprzedaż! Interes się kręci. Powoli, ale w dobrą stronę.":"first_sale","Jeansy z USA! W Ameryce kosztują tyle co nic, u nas tyle co wszystko.":"first_west_sale","Kapitan spojrzał na jeansy. Spojrzał na ciebie. Spojrzał w drugą stronę. Profesjonalizm.":"first_bribe","Utarg dnia właśnie zmienił właściciela. Podobno na fundusz remontu komisariatu.":"first_takings","Milicja przeszukała stragan. Znalazła dwie skarpetki i gazetę. Przeprosiła i poszła.":"clean_check","Kapitan Nowak właśnie przypomniał sobie o twoim straganie. Zbieg okoliczności. Podobno.":"high_suspicion","Wytargowane! Klient płaci więcej, a ty rośniesz w oczach sąsiadów.":"haggle_success","Klient się obraził. Trudno, wróci. Po obniżce.":"haggle_fail","Klient chce coś, czego nie masz. Klasyka gatunku. Zamów towar w komputerze.":"no_stock","Półki świecą pustkami. Czas na zakupy w komputerze.":"stock_empty","Magazynek pęka w szwach. Czas na inwestycję albo wyprzedaż.":"storage_full","Kasa świeci pustkami. Na szczęście państwo ma plan. Niestety, nie dla twojej kieszeni.":"low_cash","Udało się! Własny sklep, własny szyld i własna księgowa. Podobno księgowa jest z milicji.":"victory","Sezon się kończy, a sklep wciąż w sferze planów. Możesz dograć pięć dni. Partia w ciebie wierzy. Znaczy się: my w ciebie wierzymy.":"extend","Awans! Jeszcze trochę i będą o tobie pisać w gazecie. Na razie w kronice towarzyskiej.":"rankUp","Stragan zamknięty. Kasa policzona, nogi bolą, jutro znowu otwieramy.":"closed","Tysiąc złotych utargu! To już nie handel, to instytucja.":"milestone1000","Plotka niesie, że na targu można dostać prawdziwe jeansy z USA. Milicja też podobno słyszała.":"rumor","Jeansy zniknęły w teczce. Teczka zrobiła się podejrzanie wypukła.":"bribe_done","Utarg dnia przeszedł do historii. I do kieszeni kapitana.":"takings_done","Milicjant zagląda do każdej skrzynki. Zapowiada się ciekawie.":"inspection_risk","Klik. Zamówienie poszło. Klik. Kasa się skurczyła. Klik. Jutro będzie towar.":"order_ok","Awans! Jeszcze trochę i będą o tobie pisać w gazecie. Na razie w kronice towarzyskiej. Twoja nowa ranga: Znawca ciuchów.":"rankup_1","Awans! Jeszcze trochę i będą o tobie pisać w gazecie. Na razie w kronice towarzyskiej. Twoja nowa ranga: Handlarz z błyskiem.":"rankup_2","Awans! Jeszcze trochę i będą o tobie pisać w gazecie. Na razie w kronice towarzyskiej. Twoja nowa ranga: Postrach Pewexu.":"rankup_3","Awans! Jeszcze trochę i będą o tobie pisać w gazecie. Na razie w kronice towarzyskiej. Twoja nowa ranga: Król targowiska.":"rankup_4","No i po interesie. Mandat, konfiskata i wpis do kroniki. Następnym razem miej jeansy na łapówkę.":"inspection_fail","Lektor gotowy do pracy.":"lektor_ready","Dzień pierwszy za nami.":"day_1","Dzień drugi za nami.":"day_2","Dzień trzeci za nami.":"day_3","Dzień czwarty za nami.":"day_4","Dzień piąty za nami.":"day_5","Dzień szósty za nami.":"day_6","Dzień siódmy za nami.":"day_7","Dzień ósmy za nami.":"day_8","Dzień dziewiąty za nami.":"day_9","Dzień dziesiąty za nami.":"day_10","Dzień jedenasty za nami.":"day_11","Dzień dwunasty za nami.":"day_12","Dzień trzynasty za nami.":"day_13","Dzień czternasty za nami.":"day_14","Dzień piętnasty za nami.":"day_15","Dzień szesnasty za nami.":"day_16","Dzień siedemnasty za nami.":"day_17","Dzień osiemnasty za nami.":"day_18","Dzień dziewiętnasty za nami.":"day_19","Dzień dwudziesty za nami.":"day_20","Dzień dwudziesty pierwszy za nami.":"day_21","Dzień dwudziesty drugi za nami.":"day_22","Dzień dwudziesty trzeci za nami.":"day_23","Dzień dwudziesty czwarty za nami.":"day_24","Dzień dwudziesty piąty za nami.":"day_25","Dzień dwudziesty szósty za nami.":"day_26","Dzień dwudziesty siódmy za nami.":"day_27","Dzień dwudziesty ósmy za nami.":"day_28","Dzień dwudziesty dziewiąty za nami.":"day_29","Dzień trzydziesty za nami.":"day_30","W kasie":"cash_prefix",zero:"digit_0",jeden:"digit_1",dwa:"digit_2",trzy:"digit_3",cztery:"digit_4",pięć:"digit_5",sześć:"digit_6",siedem:"digit_7",osiem:"digit_8",dziewięć:"digit_9","złotych. Jutro znowu otwieramy. Mam nadzieję, że z czystym sumieniem.":"cash_suffix"},$i=i=>440*Math.pow(2,(i-69)/12),c_=[{root:45,chord:[57,60,64],melody:[[0,76,2],[3,72,2],[6,69,2],[8,72,2],[11,74,2],[14,76,2]]},{root:45,chord:[57,60,64],melody:[[0,76,4],[6,79,2],[8,76,2],[11,72,2],[14,74,2]]},{root:41,chord:[53,57,60],melody:[[0,77,2],[3,72,2],[6,69,2],[8,72,2],[11,77,2],[14,76,2]]},{root:43,chord:[55,59,62],melody:[[0,74,2],[3,71,2],[6,67,2],[8,71,2],[11,74,2],[14,79,2]]},{root:45,chord:[57,60,64],melody:[[0,69,2],[3,72,2],[6,76,2],[8,81,2],[11,79,2],[14,76,2]]},{root:45,chord:[57,60,64],melody:[[0,72,2],[3,76,2],[6,74,2],[8,72,2],[11,71,2],[14,69,2]]},{root:38,chord:[50,53,57],melody:[[0,74,2],[3,77,2],[6,81,2],[8,77,2],[11,76,2],[14,74,2]]},{root:40,chord:[52,56,59],melody:[[0,71,2],[3,68,2],[6,64,2],[8,68,2],[11,71,2],[14,74,2]]}];class d_{constructor(){this.ctx=null,this.master=null,this.musicBus=null,this.sfxBus=null,this.noiseBuffer=null,this.schedulerId=null,this.nextNoteTime=0,this.step=0,this.soundOn=!0,this.voiceOn=!0,this.voice=null,this.polishVoiceFound=!1,this.voicesReady=!1,this.currentUtterance=null,this.pendingSpeech=null,this.boundSpeechText="",this.mp3Clip=null,this.mp3Url="",this._loadVoices=this._loadVoices.bind(this)}init(){if(!this.ctx)try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.soundOn?.8:0,this.master.connect(this.ctx.destination),this.musicBus=this.ctx.createGain(),this.musicBus.gain.value=.34,this.musicBus.connect(this.master),this.sfxBus=this.ctx.createGain(),this.sfxBus.gain.value=.7,this.sfxBus.connect(this.master);const t=this.ctx.sampleRate*2;this.noiseBuffer=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);let s=0;for(let a=0;a<t;a++){const r=Math.random()*2-1;s=(s+.02*r)/1.02,n[a]=s*3.2}this._startAmbience(),this.nextNoteTime=this.ctx.currentTime+.15,this.schedulerId=setInterval(()=>this._scheduler(),110),"speechSynthesis"in window&&(window.speechSynthesis.addEventListener?.("voiceschanged",this._loadVoices),this._loadVoices())}catch(e){console.warn("Audio niedostępne:",e)}}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})}setSound(e){this.soundOn=e,this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.linearRampToValueAtTime(e?.8:0,this.ctx.currentTime+.15)),e&&this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.08,this.resume())}setVoice(e){this.voiceOn=e,e||this.stopSpeaking()}_loadVoices(){if(!("speechSynthesis"in window))return;const e=window.speechSynthesis.getVoices()||[];if(!e.length)return;const t=e.filter(s=>/^pl\b|^pl[-_]/i.test(s.lang||"")),n=t.find(s=>/male|męski|meski|jacek|jan|marek|krzysztof|adam|zbigniew|piotr/i.test(s.name));if(this.voice=n||t[0]||null,this.polishVoiceFound=!!this.voice,this.voicesReady=!0,this.voice&&this.pendingSpeech&&this.voiceOn){const s=this.pendingSpeech;this.pendingSpeech=null,this.speak(s)}}speak(e){if(!this.voiceOn||!e)return;this.stopSpeaking();const t=l_[e];if(t&&Tc[t]){const n=`./voice/${Tc[t]}`;this.pendingSpeech=null,this._playMp3(n,e);return}this._fallbackTts(e)}_playMp3(e,t){try{const n=new Audio(e);this.mp3Clip=n,this.mp3Url=e,n.preload="auto",n.volume=1,n.onerror=()=>{this.mp3Clip===n&&(this.mp3Clip=null),this._fallbackTts(t)},n.onended=()=>{this.mp3Clip===n&&(this.mp3Clip=null)};const s=n.play();s?.catch&&s.catch(()=>{this.mp3Clip===n&&(this.mp3Clip=null),this._fallbackTts(t)})}catch{this._fallbackTts(t)}}_fallbackTts(e){if(!(!this.voiceOn||!("speechSynthesis"in window)))try{if(this.voicesReady||this._loadVoices(),!this.voice){this.pendingSpeech=e;return}this.pendingSpeech=null;const t=new SpeechSynthesisUtterance(e);t.voice=this.voice,t.lang=this.voice.lang||"pl-PL",t.rate=1.06,t.pitch=.82,t.volume=1,t.onerror=()=>{},this.currentUtterance=t,window.speechSynthesis.speak(t)}catch{}}stopSpeaking(){if(this.mp3Clip){try{this.mp3Clip.pause(),this.mp3Clip.currentTime=0}catch{}this.mp3Clip=null}if("speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}this.currentUtterance=null}_tone({freq:e=440,freqEnd:t=null,dur:n=.15,type:s="sine",gain:a=.1,when:r=0,bus:o=null,attack:l=.006,detune:c=0}){if(!this.ctx)return;const d=this.ctx.currentTime+r,u=this.ctx.createOscillator(),h=this.ctx.createGain();u.type=s,u.frequency.setValueAtTime(e,d),c&&(u.detune.value=c),t&&u.frequency.exponentialRampToValueAtTime(Math.max(20,t),d+n),h.gain.setValueAtTime(1e-4,d),h.gain.exponentialRampToValueAtTime(a,d+l),h.gain.exponentialRampToValueAtTime(1e-4,d+n),u.connect(h),h.connect(o||this.sfxBus||this.master),u.start(d),u.stop(d+n+.03)}_noise({dur:e=.1,gain:t=.1,when:n=0,filterFreq:s=2e3,filterType:a="highpass",bus:r=null}){if(!this.ctx||!this.noiseBuffer)return;const o=this.ctx.currentTime+n,l=this.ctx.createBufferSource();l.buffer=this.noiseBuffer;const c=this.ctx.createBiquadFilter();c.type=a,c.frequency.value=s;const d=this.ctx.createGain();d.gain.setValueAtTime(t,o),d.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(d),d.connect(r||this.sfxBus||this.master),l.start(o),l.stop(o+e+.03)}_startAmbience(){if(!this.ctx||!this.noiseBuffer)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.value=420,t.Q.value=.55;const n=this.ctx.createGain();n.gain.value=.055;const s=this.ctx.createOscillator();s.frequency.value=.13;const a=this.ctx.createGain();a.gain.value=.022,s.connect(a),a.connect(n.gain),e.connect(t),t.connect(n),n.connect(this.musicBus),e.start(),s.start()}_scheduler(){if(!this.ctx||!this.soundOn)return;const e=60/104/4;for(this.nextNoteTime<this.ctx.currentTime-.05&&(this.nextNoteTime=this.ctx.currentTime+.05);this.nextNoteTime<this.ctx.currentTime+.22;)this._playStep(this.step,this.nextNoteTime),this.step=(this.step+1)%128,this.nextNoteTime+=e}_playStep(e,t){const n=Math.max(0,t-this.ctx.currentTime),s=Math.floor(e/16),a=e%16,r=c_[s],o=60/104/4,l=this.musicBus;if((a===0||a===8||s%2===1&&a===14)&&this._tone({freq:140,freqEnd:46,dur:.16,type:"sine",gain:.55,when:n,bus:l}),(a===4||a===12)&&(this._noise({dur:.11,gain:.2,when:n,filterFreq:1600,filterType:"bandpass",bus:l}),this._tone({freq:190,freqEnd:150,dur:.07,type:"triangle",gain:.12,when:n,bus:l})),a%2===0&&this._noise({dur:.035,gain:a%4===2?.065:.04,when:n,filterFreq:6500,filterType:"highpass",bus:l}),[0,3,6,8,11,14].includes(a)){const c=r.root+(a===6||a===14?7:a===11?12:0);this._tone({freq:$i(c),dur:o*1.7,type:"triangle",gain:.22,when:n,bus:l}),this._tone({freq:$i(c),dur:o*1.2,type:"sawtooth",gain:.045,when:n,bus:l})}if(a===0||a===6||a===10){const c=a===0?o*4.4:o*2.2;for(const d of r.chord)this._tone({freq:$i(d),dur:c,type:"sawtooth",gain:.034,when:n,bus:l,attack:.03,detune:4}),this._tone({freq:$i(d),dur:c,type:"square",gain:.014,when:n,bus:l,attack:.04,detune:-5})}for(const[c,d,u]of r.melody)if(c===a){const h=o*u*.92;this._tone({freq:$i(d),dur:h,type:"square",gain:.055,when:n,bus:l,attack:.015}),this._tone({freq:$i(d+12),dur:h*.7,type:"triangle",gain:.025,when:n,bus:l,attack:.02})}}click(){this._tone({freq:620,freqEnd:420,dur:.045,type:"square",gain:.05})}key(){this._tone({freq:980+Math.random()*160,dur:.025,type:"square",gain:.035})}beep(){this._tone({freq:880,dur:.08,type:"square",gain:.055})}error(){this._tone({freq:180,freqEnd:110,dur:.22,type:"sawtooth",gain:.085}),this._tone({freq:120,freqEnd:90,dur:.26,type:"square",gain:.045,when:.1})}cash(){this._noise({dur:.06,gain:.12,filterFreq:2500,filterType:"bandpass"}),this._tone({freq:1318,dur:.12,type:"triangle",gain:.1,when:.01}),this._tone({freq:1760,dur:.24,type:"triangle",gain:.11,when:.09}),this._tone({freq:2637,dur:.2,type:"sine",gain:.05,when:.09})}sale(){this._tone({freq:660,dur:.08,type:"square",gain:.05}),this._tone({freq:880,dur:.08,type:"square",gain:.055,when:.07}),this._tone({freq:1320,dur:.16,type:"triangle",gain:.07,when:.14})}computerOn(){this._tone({freq:120,freqEnd:620,dur:.28,type:"sawtooth",gain:.045}),this._tone({freq:990,dur:.09,type:"square",gain:.045,when:.3}),this._tone({freq:1320,dur:.12,type:"square",gain:.04,when:.4})}computerOff(){this._tone({freq:620,freqEnd:90,dur:.22,type:"sawtooth",gain:.04})}order(){for(let e=0;e<5;e++)this._noise({dur:.025,gain:.09,when:e*.055,filterFreq:3e3,filterType:"bandpass"});this._tone({freq:740,dur:.1,type:"square",gain:.05,when:.32}),this._tone({freq:988,dur:.16,type:"square",gain:.055,when:.42}),this._tone({freq:1318,dur:.22,type:"triangle",gain:.06,when:.52})}upgrade(){[523,659,784,1047].forEach((e,t)=>this._tone({freq:e,dur:.2,type:"triangle",gain:.075,when:t*.08}))}rankUp(){[392,523,659,784,1047,1318].forEach((e,t)=>{this._tone({freq:e,dur:.32,type:"triangle",gain:.09,when:t*.1}),this._tone({freq:e*.5,dur:.34,type:"square",gain:.03,when:t*.1})})}alarm(){for(let e=0;e<4;e++)this._tone({freq:e%2?760:560,dur:.22,type:"sawtooth",gain:.06,when:e*.24})}siren(){for(let e=0;e<6;e++)this._tone({freq:e%2?880:640,dur:.26,type:"square",gain:.045,when:e*.27})}whoosh(){this._noise({dur:.25,gain:.06,filterFreq:700,filterType:"bandpass"})}}const u_={shirt:"👔",sweater:"🧶",hat:"🧢",tracksuit:"🏃",jacket:"🧥",suit:"🤵",jeans:"👖",hawaiian:"🌺",sneaker:"👟",bomber:"✈️",trench:"🕵️"},h_={sign:"🪧",stand:"🧾",storage:"📦",pewex:"💵",calc:"🧮",screen:"🪟"},Ac=["🧑","👩","👨","👵","👴","👩‍🦰","👨‍🦰","🧓","👩‍🦳","🧑‍🦱","👨‍🦱","👩‍🦱"];function Mo(i){return u_[i?.icon]||"👕"}function f_(i){return h_[i?.icon]||"🔧"}function p_(i){const e=Math.abs(Number(i?.id)||0)%Ac.length;return Ac[e]}function Ye(i){const e=Math.round(Number(i)||0);return`${String(e).replace(/\B(?=(\d{3})+(?!\d))/g," ")} zł`}function Xn(i){return String(Math.round(Number(i)||0)).replace(/\B(?=(\d{3})+(?!\d))/g," ")}const je=i=>String(i??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),m_=(i,e,t)=>Math.max(e,Math.min(t,i));function g_(i,e){return i.pendingOrders.reduce((t,n)=>t+(n.itemId===e?n.qty:0),0)}function __(i,e){let t=0,n=0;for(const s of Cn){const a=e[s.id]||0;a>0&&(t+=a,n+=a*i.itemCost(s))}return{count:t,cost:n}}function x_({game:i,tab:e="catalog",cart:t={},message:n=null}){const{count:s,cost:a}=__(i,t),r=i.stockTotal+i.pendingTotal,o=i.capacity-r-s,l=i.cash-a,c=s>0&&(l<0||o<0),d=`
    <div class="crt-status">
      <span>KASA: <b>${Ye(i.cash)}</b></span>
      <span>ZAPAS: <b>${i.stockTotal} / ${i.capacity}</b></span>
      <span>W DRODZE: <b>${i.pendingTotal} szt.</b></span>
      <span>RANGA: <b>${je(i.rank.name)}</b></span>
      <span>REP: <b>${i.rep} pkt</b></span>
      <span>DZIEŃ: <b>${i.day} / ${i.seasonDays}</b></span>
    </div>`;let u="";e==="catalog"?u=`${Cn.map(m=>{const x=i.isUnlocked(m),f=m.req?.rank,g=t[m.id]||0,v=i.inventory[m.id]||0,w=g_(i,m.id),b=i.orderLimit(m),T=i.itemCost(m),S=i.itemMarketPrice(m),p=i.itemMargin(m),y=x&&g<b&&r+s+1<=i.capacity&&a+T<=i.cash,C=f!=null?mi[f]?.name:null,R=f!=null?Math.max(0,(mi[f]?.min||0)-i.rep):0;return`
        <div class="crt-item ${x?"":"locked"}">
          <div class="crt-item-top">
            <span class="crt-item-icon">${Mo(m)}</span>
            <div class="crt-item-name">
              <b>${je(m.name)}</b>
              <small>${je(m.desc)}</small>
            </div>
            <span class="crt-badge ${m.tier==="west"?"west":"pl"}">${m.tier==="west"?"ZACHÓD":"KRAJ"}</span>
          </div>
          <div class="crt-item-stats">
            <span>Zakup: <b>${Xn(T)} zł</b></span>
            <span>Cena rynkowa: <b>${Xn(S)} zł</b></span>
            <span>Marża: <b>+${Xn(p)} zł</b></span>
            <span>Reputacja: <b>+${m.rep}/szt.</b></span>
            <span>Ryzyko: <b>${m.risk>0?`+${m.risk}`:"0"}</b></span>
          </div>
          <div class="crt-item-meta">
            <span class="${v>0?"stock-ok":"stock-none"}">Na stanie: ${v} szt.</span>
            <span>W drodze: ${w} szt.</span>
            <span>Limit zamówienia: ${b} szt.</span>
          </div>
          ${x?`
          <div class="crt-item-buy">
            <div class="crt-qty">
              <button type="button" data-act="comp-qty" data-id="${m.id}" data-delta="-1" ${g<=0?"disabled":""} aria-label="Zmniejsz ilość: ${je(m.name)}">−</button>
              <span aria-label="Ilość w koszyku">${g}</span>
              <button type="button" data-act="comp-qty" data-id="${m.id}" data-delta="1" ${y?"":"disabled"} aria-label="Zwiększ ilość: ${je(m.name)}">+</button>
              <span class="crt-qty-label">w koszyku</span>
            </div>
            <span class="crt-line-total">${g>0?Ye(T*g):"—"}</span>
          </div>`:`
          <div class="crt-locked">🔒 ZABLOKOWANE — wymaga rangi „${je(C||"wyższa ranga")}”${R>0?` (brakuje ${R} pkt reputacji)`:""}.</div>`}
        </div>`}).join("")}
      <div class="crt-catalog-note">
        ZAMÓWIENIA REALIZOWANE SĄ NASTĘPNEGO DNIA O 7:00. Płatność pobierana od razu z kasy.
        ${i.pendingTotal>0?` Na jutro zamówiono już ${i.pendingTotal} szt.`:""}
      </div>`:u=`<div class="crt-catalog-note">INWESTYCJE DZIAŁAJĄ OD ZARAZ I NIE ZAJMUJĄ MIEJSCA W MAGAZYKU. Zakupy robisz raz — zostają do końca sezonu.</div>${Go.map(m=>{const x=i.upgrades[m.id]||0,f=i.upgradeCost(m.id),g=f==null,v=!g&&i.cash>=f,w=Array.from({length:m.max},(T,S)=>`<i class="${S<x?"on":""}"></i>`).join(""),b=g?"MAKS. POZIOM":v?`KUP ▸ ${Ye(f)}`:`BRAKUJE ${Ye(f-i.cash)}`;return`
        <div class="crt-upgrade">
          <div class="crt-up-top">
            <span class="up-icon">${f_(m)}</span>
            <div>
              <b>${je(m.name)}</b>
              <small>${je(m.desc)}</small>
            </div>
          </div>
          <div class="crt-up-meta">
            <span class="up-pips" aria-label="Poziom ${x} z ${m.max}">${w}</span>
            <span>POZIOM: <b>${x} / ${m.max}</b></span>
            <span class="crt-up-effect">DZIAŁA: <b>${je(m.effect(x))}</b>${g?"":` → <b>${je(m.effect(x+1))}</b>`}</span>
          </div>
          <div class="crt-up-buy">
            <button type="button" class="crt-btn ${v?"primary":""}" data-act="comp-upgrade" data-id="${m.id}" ${v?"":"disabled"}>${b}</button>
          </div>
        </div>`}).join("")}`;const h=i.pendingOrders.length?i.pendingOrders.map(_=>`${Cn.find(m=>m.id===_.itemId)?.name||_.itemId} ×${_.qty}`).join(" • "):"";return`
  <div class="computer-shell">
    <div class="crt-frame">
      <div class="crt-bezel-top">
        <span class="crt-brand">UNITRA</span>
        <span class="crt-model">MERKURY 80 • SYSTEM HANDLOWY „TARG” 1.0</span>
        <span class="crt-led" aria-hidden="true"></span>
      </div>
      <div class="crt-screen">
        <div class="crt-inner">
          <div class="crt-head">
            <div>
              <div class="crt-title">UNITRA <span>MERKURY 80</span></div>
              <div class="crt-sub">ZIELONY RYNEK • ${je(i.dateLabel())} • ${je(i.event.label.toUpperCase())}</div>
            </div>
            <button type="button" class="crt-close" data-act="comp-close">[ESC] WYŁĄCZ</button>
          </div>
          ${d}
          <div class="crt-tabs" role="tablist" aria-label="Program komputerowy">
            <button type="button" class="crt-tab ${e==="catalog"?"active":""}" data-act="comp-tab" data-tab="catalog" role="tab" aria-selected="${e==="catalog"}">▣ KATALOG TOWARU</button>
            <button type="button" class="crt-tab ${e==="upgrades"?"active":""}" data-act="comp-tab" data-tab="upgrades" role="tab" aria-selected="${e==="upgrades"}">⚙ INWESTYCJE</button>
          </div>
          ${n?`<div class="crt-message ${n.tone==="err"?"err":""}" role="status">${je(n.text)}</div>`:""}
          <div class="crt-body">${u}</div>
          <div class="crt-footer">
            <div class="crt-cart">
              <div class="crt-cart-info">
                <span>KOSZYK: <b>${s} szt.</b></span>
                <span>KOSZT: <b class="${l<0?"warn":""}">${Ye(a)}</b></span>
                <span>WOLNE MIEJSCE: <b class="${o<0?"warn":""}">${o}</b></span>
                <span>KASA PO ZAKUPIE: <b class="${l<0?"warn":""}">${Ye(l)}</b></span>
              </div>
              <div class="crt-cart-actions">
                <button type="button" class="crt-btn ghost" data-act="comp-clear" ${s===0?"disabled":""}>WYCZYŚĆ</button>
                <button type="button" class="crt-btn primary" data-act="comp-order" ${s===0||c?"disabled":""}>ZAMÓW ▸</button>
              </div>
            </div>
            <div class="crt-pending">${h?`<b>W DRODZE NA JUTRO:</b> ${je(h)}`:"BRAK ZAMÓWIEŃ W DRODZE. Dostawa następnego dnia o 7:00."}</div>
          </div>
        </div>
        <div class="crt-scanlines" aria-hidden="true"></div>
      </div>
      <div class="crt-bezel-bottom">
        <span>ZAKŁADY TELEWIZYJNE UNITRA • ELWRO 1980</span>
        <span class="crt-vents" aria-hidden="true"></span>
        <span>MODEL 80 • 220V</span>
      </div>
    </div>
  </div>`}function v_(i){const e=i.reason==="raid",t=i.jeans>=1,n=i.westStock===0;return`
  <div class="inspection-modal" role="document">
    <div class="insp-stripe" aria-hidden="true"></div>
    <div class="insp-head">
      <div class="insp-badge" aria-hidden="true">👮</div>
      <div>
        <div class="insp-kicker">KONTROLA MILICJI OBYWATELSKIEJ • ${e?"NALOT":"PATROL"}</div>
        <h2 class="insp-title">Kontrola!</h2>
        <p class="insp-sub">„Obywatelu, a co to tutaj mamy? Prawdziwe jeansy z USA?”</p>
      </div>
    </div>
    <p class="insp-text">${e?"Sektorowy zwiad doniósł, że w tym sektorze kwitnie prywatna inicjatywa. Kapitan Nowak postanowił sprawdzić osobiście — podobno ma dzisiaj dobry humor.":"Rutynowa kontrola prywatnej inicjatywy. Kapitan Nowak twierdzi, że to czysta formalność. Teczka pod pachą mówi co innego."}</p>
    <div class="insp-case" aria-label="Stan straganu podczas kontroli">
      <div><span>Jeansy USA</span><b>${i.jeans} szt.</b></div>
      <div><span>Towar z Zachodu</span><b>${i.westStock} szt.</b></div>
      <div><span>Utarg dnia</span><b>${Ye(i.utarg)}</b></div>
      <div><span>Kasa</span><b>${Ye(i.cash)}</b></div>
    </div>
    <div class="insp-options">
      <button type="button" class="insp-opt ${t?"recommended":""}" data-act="insp-choice" data-choice="bribe" ${t?"":"disabled"}>
        <span class="opt-key">1</span>
        <div>
          <b>Wręcz łapówkę: jeansy USA</b>
          <small>${t?"Kapitan spojrzy w drugą stronę. Podejrzenia spadają do zera, towar zostaje w kieszeni.":"Potrzebujesz co najmniej 1 pary jeansów USA, żeby zapłacić capie."}</small>
        </div>
        <span class="opt-tag">-1 jeans USA</span>
      </button>
      <button type="button" class="insp-opt" data-act="insp-choice" data-choice="takings">
        <span class="opt-key">2</span>
        <div>
          <b>Oddaj cały dzisiejszy utarg</b>
          <small>Kapitan weźmie wszystko, co dziś zarobiłeś, i wróci do patrolu. Podejrzenia spadają do zera, towar zostaje.</small>
        </div>
        <span class="opt-tag">-${Ye(i.utarg)}</span>
      </button>
      <button type="button" class="insp-opt ${n?"recommended":"danger"}" data-act="insp-choice" data-choice="bluff">
        <span class="opt-key">3</span>
        <div>
          <b>${n?"Pokaż puste skrzynki":"Nie masz nic do ukrycia"}</b>
          <small>${n?"Na straganie nie ma towaru z Zachodu. Milicjant przeprosi, a ty zyskasz +3 reputacji.":`Milicjant przeszuka skrzynki. Jeśli znajdzie towar z Zachodu: mandat do 400 zł, konfiskata wszystkich ${i.westStock} szt. i -8 reputacji.`}</small>
        </div>
        <span class="opt-tag">${n?"+3 reputacji":"RYZYKO"}</span>
      </button>
    </div>
    <div class="insp-foot">Kontrola wstrzymuje czas. Wybierz świadomie — milicjant nie lubi, gdy każe na siebie czekać.</div>
  </div>`}function y_(i,e){const t=i.ok!==!1,n=i.choice==="bribe"?"🤝":i.choice==="takings"?"💸":t?"✅":"🚨",s=[];return i.choice==="bribe"&&s.push("−1 jeans USA","podejrzenia: 0"),i.choice==="takings"&&s.push(`−${Ye(i.amount||0)} utargu`,"podejrzenia: 0"),i.choice==="bluff"&&S_(i)&&s.push("+3 reputacji","czysta kontrola"),i.choice==="bluff"&&!t&&s.push(`mandat ${Ye(i.fine||0)}`,`konfiskata ${i.confiscated||0} szt.`,"−8 reputacji"),s.push(`kasa: ${Ye(e.cash)}`,`reputacja: ${e.rep}`),`
  <div class="inspection-modal result" role="document">
    <div class="insp-stripe" aria-hidden="true"></div>
    <div class="insp-result-icon" aria-hidden="true">${n}</div>
    <div class="insp-kicker">KONTROLA ZAKOŃCZONA</div>
    <h2 class="insp-title">${je(i.title)}</h2>
    <p class="insp-text">${je(i.text)}</p>
    ${i.detail?`<div class="insp-quote">${je(i.detail)}</div>`:""}
    <div class="insp-result-stats">${s.map(a=>`<span>${je(a)}</span>`).join("")}</div>
    <button type="button" class="btn btn-primary btn-lg" data-act="insp-continue">Wracam do handlu</button>
  </div>`}function S_(i){return i.choice==="bluff"&&i.ok!==!1&&!i.fine&&!i.confiscated}function M_(i){const e=i.summary,t=i.outcome,n=m_(e.cash/e.goal*100,0,100),s=e.delta>=0?"+":"−",a=Ye(Math.abs(e.delta)),r=t==="victory"?"Własny sklep!":t==="seasonEnd"?"Sezon minął…":`Dzień ${e.day} za nami`,o=t==="victory"?"CEL OSIĄGNIĘTY • GRATULACJE":t==="seasonEnd"?"KONIEC SEZONU":"PODSUMOWANIE DNIA",l=t==="victory"?Tt.victory:t==="seasonEnd"?`Do własnego sklepu zabrakło ${Ye(Math.max(0,e.goal-e.cash))}. Sezon się skończył, ale partia w ciebie wierzy — możesz dograć jeszcze pięć dni.`:"Zamknięte, policzone, zapisane w zeszycie. Jutro znowu otwieramy o 8:00.",c=e.bestSale?`${je(e.bestSale.name)} ×${e.bestSale.qty} — ${Ye(e.bestSale.total)}`:"Brak transakcji",d=[];e.bribes&&d.push(`${e.bribes}× łapówka jeansami`),e.takingsGiven&&d.push(`oddany utarg ${Ye(e.takingsGiven)}`),e.fines&&d.push(`mandat ${Ye(e.fines)}`),e.confiscated&&d.push(`konfiskata ${e.confiscated} szt.`),e.cleanChecks&&d.push(`${e.cleanChecks}× czysta kontrola`);const u=d.length?e.fines||e.confiscated?"Wpadka":"Jakoś poszło":"Spokój",h=d.length?d.join(" • "):"Nikt nie zaglądał do skrzynek.",_=e.delivered.length?e.delivered.map(g=>`${je(g.item.name)} ×${g.qty}`).join(" • "):null,m=e.pendingOrders.length?e.pendingOrders.map(g=>`${je(g.item.name)} ×${g.qty}`).join(" • "):null,x=(g,v,w,b="")=>`
    <div class="sum-stat ${b}">
      <span>${je(g)}</span>
      <b>${v}</b>
      <small>${w}</small>
    </div>`;let f="";return t==="victory"?f=`
      <button type="button" class="btn btn-primary btn-lg" data-act="summary-next">Graj dalej →</button>
      <button type="button" class="btn btn-ghost btn-lg" data-act="summary-new">Nowa gra</button>`:t==="seasonEnd"?f=`
      <button type="button" class="btn btn-primary btn-lg" data-act="summary-extend">Dograj 5 dni →</button>
      <button type="button" class="btn btn-ghost btn-lg" data-act="summary-new">Nowa gra</button>`:f='<button type="button" class="btn btn-primary btn-lg" data-act="summary-next">Następny dzień →</button>',`
  <div class="summary-modal paper ${t}" role="document">
    <div class="sum-top ${t}">
      <div class="sum-kicker">${o}</div>
      <h2 class="sum-title">${je(r)}</h2>
      <p class="sum-sub">${je(e.date)} • ${je(e.event.label)} • ranga: ${je(e.rank.name)}</p>
    </div>
    <div class="sum-body">
      <p class="sum-story ${t}">${je(l)}</p>
      <div class="sum-hero">
        <div class="sum-cash">
          <span>KASA</span>
          <b>${Ye(e.cash)}</b>
          <em class="${e.delta>=0?"up":"down"}">${s}${a} względem poranka</em>
        </div>
        <div class="sum-goal">
          <div class="sum-goal-row"><span>Cel: własny sklep</span><b>${Xn(e.cash)} / ${Xn(e.goal)} zł</b></div>
          <div class="meter"><div class="meter-fill gold" style="width:${n}%"></div></div>
          <small>${e.goalReached?"Cel osiągnięty! Możesz grać dalej dla rekordu.":`Brakuje ${Ye(Math.max(0,e.goal-e.cash))}. Do końca sezonu: ${Math.max(0,e.seasonDays-e.day)} dni.`}</small>
        </div>
      </div>
      <div class="sum-grid">
        ${x("Utarg dnia",Ye(e.revenue),`${e.served} transakcji • ${e.itemsSold} szt.`)}
        ${x("Klienci",`${e.served} obsłużonych`,`straceni: ${e.lost} • odmowy: ${e.refused}`,e.lost>0?"warn":"")}
        ${x("Targowanie",`${e.haggleWins} wygrane`,`${e.haggleFails} przegrane`,e.haggleFails>0?"warn":"")}
        ${x("Zakupy i inwestycje",`−${Ye(e.orderSpend+e.upgradeSpend)}`,`towar: ${Ye(e.orderSpend)} • inwestycje: ${Ye(e.upgradeSpend)}`)}
        ${x("Milicja",je(u),je(h),e.fines>0||e.confiscated>0?"bad":"")}
        ${x("Największa transakcja",c,`${e.cleanChecks} czystych kontroli • ${e.bribes} łapówek`)}
      </div>
      <div class="sum-notes">
        ${_?`<div><b>Dostarczono dziś:</b> ${_}</div>`:""}
        ${m?`<div><b>W drodze na jutro:</b> ${m}</div>`:""}
        <div><b>Stan interesu:</b> reputacja ${e.rep} pkt • ranga „${je(e.rank.name)}”${e.nextRank?` • do rangi „${je(e.nextRank.name)}”: ${Math.max(0,e.nextRank.min-e.rep)} pkt`:" • najwyższa ranga"}</div>
        <div><b>Cały sezon:</b> ${e.totals.days} dni • ${Ye(e.totals.revenue)} przychodu • ${e.totals.customersLost} straconych klientów • ${e.totals.bribes} łapówek • ${e.totals.confiscated} skonfiskowanych szt.</div>
      </div>
    </div>
    <div class="sum-actions">${f}</div>
  </div>`}function b_(){return`
  <div class="info-modal paper" role="document">
    <div class="modal-stripe" aria-hidden="true"></div>
    <div class="info-head">
      <div>
        <div class="modal-kicker">INSTRUKCJA OBOWIĄZKOWA • DO ZAPOZNANIA SIĘ</div>
        <h2 class="info-title">Jak handlować w 1980 roku?</h2>
      </div>
      <button type="button" class="btn btn-ghost" data-act="help-close">Zamknij [Esc]</button>
    </div>
    <div class="info-body">
      <div class="help-grid">
        <section class="help-card">
          <h3>🎯 Cel</h3>
          <p>Uzbieraj <b>${Xn(_i)} zł</b> w kasie i kup własny sklep. Sezon ma <b>18 dni</b>. Kasa to jednocześnie Twój cel i portfel — zamówienia oraz inwestycje płacisz od razu.</p>
        </section>
        <section class="help-card">
          <h3>🕗 Rytm dnia</h3>
          <p>Stragan otwarty jest od <b>8:00</b>. Klienci podchodzą do lady, mają ograniczoną cierpliwość i ustawiają się w kolejce. Po <b>18:00</b> możesz użyć przycisku <b>„Zamknij dzień”</b>; jeśli kolejka jest pusta, dzień zamknie się sam.</p>
        </section>
        <section class="help-card">
          <h3>👕 Sprzedaż</h3>
          <p>Karta klienta pokazuje, czego chce i ile oferuje. <b>Sprzedaj</b> — bierzesz ofertę. <b>Targuj się</b> — masz szansę na wyższą cenę, ale nieudane targowanie obraża klienta (−2 reputacji). <b>Odmów</b> — klient odchodzi (−1 reputacji, jeśli miałeś towar).</p>
        </section>
        <section class="help-card">
          <h3>💻 Unitra Merkury 80</h3>
          <p>Otwórz komputer klawiszem <kbd>K</kbd>, przyciskiem w HUD lub podejdź do biurka i naciśnij <kbd>E</kbd>. Towar krajowy jest tani; import z Zachodu drogi, ale daje większą marżę i reputację. Dostawa przychodzi <b>następnego dnia o 7:00</b>. Uważaj na limit miejsca w magazynku.</p>
        </section>
        <section class="help-card">
          <h3>🚔 Milicja</h3>
          <p>Sprzedaż towaru z Zachodu podnosi <b>podejrzenie</b>. Kontrole wypadają około <b>12:40</b> i <b>16:35</b>, a w dni „Wzmocnionych patroli” częściej. Gdy milicja Cię złapie, masz trzy wyjścia: dać <b>1 parę jeansów USA</b> w łapówce, oddać <b>cały dzisiejszy utarg</b> albo ryzykować przeszukanie (czysty stragan = +3 reputacji; towar z Zachodu = mandat do 400 zł, konfiskata i −8 reputacji).</p>
        </section>
        <section class="help-card">
          <h3>📈 Rozwój</h3>
          <p>Reputacja zdobywana sprzedażą podnosi rangę. Wyższe rangi dają lepsze ceny, więcej klientów i odblokowują droższe towary. W zakładce <b>Inwestycje</b> kupisz szyld, gablotę, magazynek, kalkulator, parawan i kontakty w Pewexie.</p>
        </section>
      </div>
      <div class="help-controls">
        <div><b>Klawiatura:</b> <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / strzałki — ruch • <kbd>Shift</kbd> — bieg • <kbd>E</kbd> — interakcja / sprzedaż • <kbd>K</kbd> — komputer • <kbd>P</kbd> — pauza • <kbd>Esc</kbd> — zamknij okno</div>
        <div><b>Dotyk:</b> lewy drążek — ruch • przycisk 💻 — komputer • przycisk ✋ — obsłuż klienta lub podejdź do komputera • wszystkie akcje klienta są na karcie na dole ekranu.</div>
        <div><b>Kontrola milicji:</b> klawisze <kbd>1</kbd>, <kbd>2</kbd>, <kbd>3</kbd> wybierają opcję, <kbd>Enter</kbd> zamyka wynik.</div>
      </div>
    </div>
  </div>`}function E_(i){return`
  <div class="pause-modal paper" role="document">
    <div class="modal-stripe" aria-hidden="true"></div>
    <div class="pause-head">
      <div class="modal-kicker">TARGOWISKO '80 • ${je(i.dateLabel())}</div>
      <h2 class="pause-title">Pauza</h2>
      <p class="pause-sub">Handel poczeka. Milicja też. Podobno.</p>
    </div>
    <div class="pause-body">
      <div class="pause-facts">
        <div><span>Kasa</span><b>${Ye(i.cash)}</b></div>
        <div><span>Cel</span><b>${Xn(_i)} zł</b></div>
        <div><span>Ranga</span><b>${je(i.rank.name)}</b></div>
        <div><span>Dzień</span><b>${i.day} / ${i.seasonDays}</b></div>
      </div>
      <p class="pause-tip">Postęp zapisuje się tylko w tej karcie przeglądarki. Nowa gra wyczyści kasę, magazynek, inwestycje i rangę.</p>
    </div>
    <div class="pause-actions">
      <button type="button" class="btn btn-primary btn-lg" data-act="pause-resume">Wznów grę [P]</button>
      <button type="button" class="btn btn-ghost btn-lg" data-act="pause-new">Nowa gra</button>
    </div>
  </div>`}function w_(i){const e=Math.max(As,Math.min(zd,Math.floor(i))),t=Math.floor(e/60)%24,n=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}const Ae=i=>document.getElementById(i),Od=(i,e,t)=>Math.max(e,Math.min(t,i));function at(i,e){const t=typeof i=="string"?Ae(i):i;t&&t.textContent!==e&&(t.textContent=e)}function Yi(i,e){const t=typeof i=="string"?Ae(i):i;if(!t)return;const n=`${Od(e,0,100).toFixed(1)}%`;t.style.width!==n&&(t.style.width=n)}class T_{constructor({game:e,audio:t,world:n}){this.game=e,this.audio=t,this.world=n,this.overlay=null,this.paused=!1,this.cart={},this.compTab="catalog",this.compMsg=null,this.joy={x:0,z:0,active:!1,pointerId:null},this._hudT=0,this._lastNarr=-1e9,this._lastNarrText="",this._narrTimer=null,this._bannerTimer=null,this._stockSig="",this._cardMode="",this._idleKey="",this._custId=null,this._custStatic="",this._patienceLevel="",this._promptSig="",this._bubbleCustId=null,this._proj={},this._wasBlocked=!1,this._cardH=0,this.contentEl=Ae("overlay-content"),this.overlayEl=Ae("overlay"),this._bindStatic(),this._bindOverlay(),this._bindJoystick(),this._bindGame(),this._bindOverlayKeys(),this._syncAudioButtons(),this._detectTouch(),window.addEventListener("resize",()=>{this._cardH=0,setTimeout(()=>this._syncCardHeight(),60)}),setTimeout(()=>this._syncCardHeight(),400);try{document.fonts?.ready?.then(()=>setTimeout(()=>this._syncCardHeight(),50))}catch{}}_syncCardHeight(){const e=Ae("customer-card");if(!e)return;const t=Math.round(e.offsetHeight);t>0&&Math.abs(t-this._cardH)>1&&(this._cardH=t,document.documentElement.style.setProperty("--card-h",`${t}px`))}_detectTouch(){(window.matchMedia?.("(pointer: coarse)").matches||(navigator.maxTouchPoints||0)>0||"ontouchstart"in window)&&document.body.classList.add("touch"),window.addEventListener("touchstart",()=>document.body.classList.add("touch"),{once:!0,passive:!0})}_syncAudioButtons(){const e=this.audio.soundOn,t=this.audio.voiceOn,n=Ae("toggle-sound-title");n&&(n.setAttribute("aria-pressed",String(e)),n.textContent=`♪ Dźwięk: ${e?"WŁ.":"WYŁ."}`);const s=Ae("toggle-voice-title");s&&(s.setAttribute("aria-pressed",String(t)),s.textContent=`🎙 Lektor: ${t?"WŁ.":"WYŁ."}`);const a=Ae("btn-sound");a&&a.setAttribute("aria-pressed",String(e));const r=Ae("btn-voice");r&&r.setAttribute("aria-pressed",String(t))}toggleSound(){const e=!this.audio.soundOn;e&&(this.audio.init(),this.audio.resume()),this.audio.setSound(e),this._syncAudioButtons(),e&&this.audio.ctx&&this.audio.click()}toggleVoice(){const e=!this.audio.voiceOn;this.audio.setVoice(e),this._syncAudioButtons(),this.audio.init(),this.audio.resume(),e&&(this.audio.beep(),this.audio.voice||this.audio._loadVoices?.(),this.audio.voice&&this.audio.speak("Lektor gotowy do pracy."))}_bindStatic(){Ae("btn-start")?.addEventListener("click",()=>this.startGame()),Ae("btn-howto")?.addEventListener("click",()=>this.openHelp()),Ae("toggle-sound-title")?.addEventListener("click",()=>this.toggleSound()),Ae("toggle-voice-title")?.addEventListener("click",()=>this.toggleVoice()),Ae("btn-open-computer")?.addEventListener("click",()=>this.openComputer()),Ae("btn-sound")?.addEventListener("click",()=>this.toggleSound()),Ae("btn-voice")?.addEventListener("click",()=>this.toggleVoice()),Ae("btn-pause")?.addEventListener("click",()=>this.togglePause()),Ae("btn-help")?.addEventListener("click",()=>this.openHelp()),Ae("btn-close-day")?.addEventListener("click",()=>this.closeDay()),Ae("btn-touch-computer")?.addEventListener("click",()=>this.openComputer()),Ae("btn-touch-interact")?.addEventListener("click",()=>this.interact()),Ae("btn-sell")?.addEventListener("click",()=>this.sellActive()),Ae("btn-haggle")?.addEventListener("click",()=>this.haggleActive()),Ae("btn-refuse")?.addEventListener("click",()=>this.refuseActive())}_bindGame(){const e=this.game;e.on("game:start",()=>{Ae("title-screen")?.classList.add("hidden"),Ae("hud")?.classList.remove("hidden"),document.body.classList.add("playing"),this.overlay&&this.closeOverlay(!0),this.paused=!1,this.cart={},this.compTab="catalog",this.compMsg=null,Ae("toasts").innerHTML="",Ae("day-banner")?.classList.add("hidden"),Ae("narrator")?.classList.add("hidden"),this._stockSig="",this._cardMode="",this._custId=null,this._idleKey="",this._promptSig="",this._hudT=0,this._syncAudioButtons(),this.updateHUD(!0),setTimeout(()=>this._syncCardHeight(),0)}),e.on("day:start",({day:t,event:n,delivered:s})=>{if(this._showBanner(t,n),s&&s.length){const a=s.map(r=>`${r.item.name} ×${r.qty}`).join(", ");this.addToast({text:`Dostawa przyjęta: ${a}.`,tone:"good",duration:3800})}this._stockSig="",this._cardMode="",this._custId=null,this.updateHUD(!0)}),e.on("day:next",()=>this.updateHUD(!0)),e.on("day:closing",()=>{this.addToast({text:"18:00 — stragan zaraz zamyka się. Dokończ kolejkę albo kliknij „Zamknij dzień”.",tone:"gold"})}),e.on("customer:spawn",()=>{this._cardMode=""}),e.on("sale",({item:t,qty:n,total:s,haggled:a,offer:r})=>{this.audio.sale(),this.audio.cash(),a?this.addToast({text:`Wytargowane! ${t.name} ×${n} — ${Ye(s)} (zamiast ${Ye(r*n)}).`,tone:"gold"}):this.addToast({text:`Sprzedano: ${t.name} ×${n} za ${Ye(s)}.`,tone:"good"}),this.updateHUD(!0)}),e.on("rank:up",({rank:t})=>{this.audio.rankUp(),this.addToast({text:`Awans! Nowa ranga: „${t.name}”.`,tone:"gold",duration:5200})}),e.on("haggle:fail",()=>{this.audio.error(),this.addToast({text:"Targowanie nie wyszło — klient obrażony odchodzi. −2 reputacji.",tone:"bad"})}),e.on("militia:approach",({reason:t})=>{this.audio.siren(),this.world.callOfficer(),this.addToast({text:t==="raid"?"NALOT! Milicja idzie do straganu!":"Kontrola! Milicja zmierza do straganu.",tone:"bad",duration:3600}),e.narrate(Ca.inspection_risk,{force:!0})}),e.on("inspection:open",t=>{this.audio.alarm(),this._mount("inspection",v_(t),{canClose:!1,overlayClass:"inspection-open"}),this.resetJoystick()}),e.on("inspection:resolved",t=>{t.choice==="bluff"&&t.ok===!1?this.audio.siren():t.choice==="bribe"?this.audio.cash():t.choice==="takings"?this.audio.error():this.audio.beep(),this._mount("inspectionResult",y_(t,e),{canClose:!1,overlayClass:"inspection-open"}),this.addToast({text:`Kontrola zakończona: ${t.title}.`,tone:t.ok===!1?"bad":"info"}),this.updateHUD(!0)}),e.on("order",t=>{this.audio.order(),this.addToast({text:`Zamówienie przyjęte: ${t.qtySum} szt. za ${Ye(t.total)}. Dostawa jutro o 7:00.`,tone:"good"})}),e.on("upgrade",t=>{this.audio.upgrade(),this.addToast({text:`Inwestycja: ${Ga[t.id]?.name||t.id} — poziom ${t.lvl}.`,tone:"good"})}),e.on("error",({text:t})=>{this.audio.error(),this.addToast({text:t,tone:"bad"})}),e.on("narrate",({text:t,force:n,soft:s})=>this.showNarration(t,{force:n,soft:s})),e.on("day:end",t=>{this.resetJoystick();const n=t.outcome;n==="victory"?this.audio.rankUp():n==="seasonEnd"?this.audio.whoosh():this.audio.click(),this._mount("summary",M_(t),{canClose:!1,overlayClass:"summary-open"}),this.updateHUD(!0)})}showNarration(e,{force:t=!1,soft:n=!1}={}){if(!e)return;const s=performance.now();if(!t&&n&&s-this._lastNarr<4200||!t&&e===this._lastNarrText&&s-this._lastNarr<1800)return;this._lastNarr=s,this._lastNarrText=e;const a=Ae("narrator"),r=Ae("narrator-text");a&&r&&(r.textContent=e,a.classList.remove("hidden"),clearTimeout(this._narrTimer),this._narrTimer=setTimeout(()=>a.classList.add("hidden"),t?7800:n?5200:6500)),this.audio.speak(e)}addToast({text:e,tone:t="info",duration:n=3e3}){const s=Ae("toasts");if(!s||!e)return;for(;s.children.length>=4;)s.firstElementChild.remove();const a=document.createElement("div");a.className=`toast ${t}`,a.textContent=e,s.appendChild(a),setTimeout(()=>{a.classList.add("out"),setTimeout(()=>a.remove(),300)},n)}_showBanner(e,t){const n=Ae("day-banner");n&&(at("day-banner-label",`DZIEŃ ${e}`),at("day-banner-title",t.headline),at("day-banner-deck",t.deck),n.classList.remove("hidden"),clearTimeout(this._bannerTimer),this._bannerTimer=setTimeout(()=>n.classList.add("hidden"),6200))}startGame(){this.audio.init(),this.audio.resume(),this.closeOverlay(!0),this.paused=!1,this.game.paused=!1,this.cart={},this.compTab="catalog",this.compMsg=null,this.game.startGame()}restartGame(){this.audio.init(),this.audio.resume(),this.closeOverlay(!0),this.paused=!1,this.game.paused=!1,this.cart={},this.compTab="catalog",this.compMsg=null,this.game.startGame()}togglePause(){if(this.overlay){this.overlay.type==="pause"&&this.closeOverlay();return}this.game.phase==="play"&&(this.paused=!0,this.game.paused=!0,this.resetJoystick(),this.audio.click(),this._mount("pause",E_(this.game),{canClose:!0}))}closeDay(){this.overlay||this.game.phase!=="play"||this.game.pendingInspection||this.game.inspection||this.game.endDay("manual")}isBlocking(){return!!this.overlay}_mount(e,t,{canClose:n=!1,overlayClass:s=""}={}){this.overlay={type:e,canClose:n};const a=this.overlayEl;a.className=`overlay${s?` ${s}`:""}`,a.setAttribute("aria-hidden","false"),this.contentEl.className="overlay-content",this.contentEl.scrollTop=0,this.contentEl.innerHTML=t,this.resetJoystick()}_refresh(e){const t=this.contentEl.scrollTop,n=this.contentEl.querySelector(".crt-body"),s=n?n.scrollTop:0;this.contentEl.innerHTML=e,this.contentEl.scrollTop=t;const a=this.contentEl.querySelector(".crt-body");a&&(a.scrollTop=s)}closeOverlay(e=!1){if(!this.overlay||!e&&!this.overlay.canClose)return!1;const t=this.overlay;return this.overlay=null,this.overlayEl.className="overlay hidden",this.overlayEl.setAttribute("aria-hidden","true"),this.contentEl.className="overlay-content",this.contentEl.innerHTML="",this.resetJoystick(),t.type==="computer"&&(this.audio.computerOff(),this.compMsg=null),t.type==="pause"&&(this.paused=!1,this.game.paused=!1,this.audio.click()),t.type==="inspectionResult"&&this.world.releaseOfficer(),!0}_bindOverlay(){this.contentEl.addEventListener("click",e=>{const t=e.target.closest("[data-act]");if(!t||t.disabled||!this.overlay)return;const n=t.dataset.act;if(n==="comp-close"){this.closeOverlay();return}if(n==="comp-tab"){this.compTab=t.dataset.tab==="upgrades"?"upgrades":"catalog",this.compMsg=null,this.audio.key(),this.renderComputer(!0);return}if(n==="comp-qty"){const s=t.dataset.id,a=Number(t.dataset.delta)||0,r=Math.max(0,(this.cart[s]||0)+a);r>0?this.cart[s]=r:delete this.cart[s],this.compMsg=null,this.audio.key(),this.renderComputer(!0);return}if(n==="comp-clear"){this.cart={},this.compMsg=null,this.audio.click(),this.renderComputer(!0);return}if(n==="comp-order"){const s=this.game.order(this.cart);s.ok?(this.cart={},this.compMsg={text:`Zamówienie przyjęte: ${s.qtySum} szt. za ${Ye(s.total)}. Dostawa jutro o 7:00.`}):(this.audio.error(),this.compMsg={tone:"err",text:s.error||"Nie udało się złożyć zamówienia."}),this.renderComputer(!0),this.updateHUD(!0);return}if(n==="comp-upgrade"){const s=t.dataset.id,a=this.game.buyUpgrade(s);a.ok?this.compMsg={text:`Zainstalowano: ${Ga[s]?.name||s} — poziom ${a.lvl}.`}:(this.audio.error(),this.compMsg={tone:"err",text:a.error||"Nie udało się kupić inwestycji."}),this.renderComputer(!0),this.updateHUD(!0);return}if(n==="insp-choice"){this.game.resolveInspection(t.dataset.choice)||(this.audio.error(),this.addToast({text:"Ta opcja jest teraz niedostępna.",tone:"bad"}));return}if(n==="insp-continue"){this.continueInspection();return}if(n==="help-close"){this.closeOverlay();return}if(n==="pause-resume"){this.closeOverlay();return}if(n==="pause-new"){this.restartGame();return}if(n==="summary-next"){this.closeOverlay(!0),this.audio.click(),this.game.nextDay(),this.updateHUD(!0);return}if(n==="summary-extend"){this.closeOverlay(!0),this.audio.click(),this.game.extendSeason(),this.updateHUD(!0);return}if(n==="summary-new"){this.restartGame();return}})}_bindOverlayKeys(){window.addEventListener("keydown",e=>{if(!this.overlay||e.repeat)return;const t=this.overlay.type;let n=!0;if(e.code==="Escape"&&this.overlay.canClose)this.closeOverlay();else if(t==="pause"&&e.code==="KeyP")this.closeOverlay();else if(t==="inspection"&&["Digit1","Digit2","Digit3","Numpad1","Numpad2","Numpad3"].includes(e.code)){const s={1:"bribe",2:"takings",3:"bluff"}[Number(e.code.slice(-1))],a=this.contentEl.querySelector(`[data-act="insp-choice"][data-choice="${s}"]`);a&&!a.disabled&&a.click()}else t==="inspectionResult"&&["Enter","Space","KeyE"].includes(e.code)?this.continueInspection():n=!1;n&&(e.preventDefault(),e.stopImmediatePropagation())},!0)}openComputer(){const e=this.game;return e.phase!=="play"||this.overlay||e.pendingInspection||e.inspection?!1:(this.audio.init(),this.audio.resume(),this.cart={},this.compTab="catalog",this.compMsg=null,this.audio.computerOn(),e.flags.firstComputer||(e.flags.firstComputer=!0,e.narrate(Tt.first_computer,{force:!0})),this.renderComputer(!1),!0)}renderComputer(e=!1){const t=x_({game:this.game,tab:this.compTab,cart:this.cart,message:this.compMsg});e&&this.overlay?.type==="computer"?this._refresh(t):this._mount("computer",t,{canClose:!0,overlayClass:"computer-open"})}openHelp(){this.overlay||(this.audio.init(),this.audio.click(),this._mount("help",b_(),{canClose:!0,overlayClass:"help-open"}))}nearComputer(){const e=this.world.player;return Math.hypot(e.x-yc.x,e.z-yc.z)<2.15}interact(){const e=this.game;if(e.phase!=="play"||this.overlay||e.pendingInspection||e.inspection)return;if(this.nearComputer()){this.openComputer();return}if(e.activeCustomer){const n=e.acceptSale();if(n.ok)return;n.error==="stock"&&(this.audio.error(),this.addToast({text:"Brak towaru na stanie. Otwórz komputer (K) i zamów dostawę na jutro.",tone:"bad"}))}}sellActive(){const e=this.game;if(e.phase!=="play"||this.overlay||e.pendingInspection||e.inspection||!e.activeCustomer)return;e.acceptSale().ok&&this.audio.click()}haggleActive(){const e=this.game;if(e.phase!=="play"||this.overlay||e.pendingInspection||e.inspection)return;const t=e.activeCustomer;if(t){if((e.inventory[t.itemId]||0)<t.qty){this.audio.error();return}this.audio.click(),e.haggleSale()}}refuseActive(){const e=this.game;e.phase!=="play"||this.overlay||e.pendingInspection||e.inspection||e.activeCustomer&&(this.audio.click(),e.refuseActive())}continueInspection(){this.overlay?.type==="inspectionResult"&&(this.audio.click(),this.closeOverlay(!0),this.world.releaseOfficer(),this.updateHUD(!0))}resetJoystick(){this.joy.x=0,this.joy.z=0,this.joy.active=!1,this.joy.pointerId=null;const e=Ae("joystick-knob");e&&(e.style.transform="translate(-50%, -50%)")}_bindJoystick(){const e=Ae("joystick"),t=Ae("joystick-knob");if(!e||!t)return;const n=a=>{const r=e.getBoundingClientRect();if(!r.width)return;const o=r.left+r.width/2,l=r.top+r.height/2,c=r.width*.27;let d=a.clientX-o,u=a.clientY-l;const h=Math.hypot(d,u);h>c&&(d=d/h*c,u=u/h*c),this.joy.x=d/c,this.joy.z=u/c,this.joy.active=Math.hypot(d,u)>3,t.style.transform=`translate(calc(-50% + ${d.toFixed(1)}px), calc(-50% + ${u.toFixed(1)}px))`};e.addEventListener("pointerdown",a=>{if(!this.overlay){a.preventDefault(),this.joy.pointerId=a.pointerId;try{e.setPointerCapture(a.pointerId)}catch{}n(a)}}),e.addEventListener("pointermove",a=>{this.joy.pointerId===a.pointerId&&(a.preventDefault(),n(a))});const s=a=>{this.joy.pointerId===a.pointerId&&this.resetJoystick()};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),e.addEventListener("lostpointercapture",s)}tick(e){if(this.game.phase==="title")return;const t=!!this.overlay;t!==this._wasBlocked&&(this._wasBlocked=t,this._promptSig=""),this._hudT-=e,this._hudT<=0&&(this._hudT=.1,this.updateHUD()),this.updateCustomerCard(),this.updateBubbles(),this.updatePrompt()}updateHUD(e=!1){const t=this.game;if(t.phase==="title")return;at("hud-date",t.dateLabel()),at("hud-event",t.event.label),at("hud-clock",w_(t.time)),at("hud-day-count",`Dzień ${t.day} / ${t.seasonDays}`),at("hud-cash",Ye(t.cash)),at("hud-utarg",Ye(t.today.utarg)),at("hud-goal",`${Xn(t.cash)} / ${Xn(_i)} zł`),Yi("hud-goal-bar",t.cash/_i*100);const n=t.rank,s=t.nextRank;at("hud-rank",n.name),s?(at("hud-rep",`${t.rep} / ${s.min} pkt`),Yi("hud-rep-bar",(t.rep-n.min)/Math.max(1,s.min-n.min)*100),at("hud-rep-hint",`Do rangi „${s.name}”: ${Math.max(0,s.min-t.rep)} pkt reputacji.`)):(at("hud-rep",`${t.rep} pkt • MAX`),Yi("hud-rep-bar",100),at("hud-rep-hint","Najwyższa ranga — jesteś legendą Zielonego Rynku."));const a=t.suspicion;let r="SPOKÓJ",o="low",l="Trzymaj czysty interes albo miej jeansy USA na łapówkę.";a>=85?(r="GORĄCO",o="max",l="Milicja niemal na pewno Cię sprawdzi. Przygotuj jeansy albo gotówkę."):a>=70?(r="WYSOKIE",o="high",l="Szykuje się kontrola. Przygotuj jeansy na łapówkę albo utarg do oddania."):a>=40&&(r="UWAGA",o="mid",l="Kapitan zaczyna się przyglądać. Kolejne zachodnie sztuki zwiększą ryzyko.");const c=Ae("hud-risk-label"),d=Ae("hud-risk-fill");c&&(c.textContent!==r&&(c.textContent=r),c.dataset.level!==o&&(c.dataset.level=o)),d&&(d.dataset.level!==o&&(d.dataset.level=o),Yi(d,a)),at("hud-risk-hint",l),this._renderStock();const u=Ae("btn-close-day");if(u){const h=t.phase==="play"&&t.time>=pi;u.classList.toggle("hidden",!h)}}_renderStock(){const e=this.game,t=e.pendingOrders.map(r=>`${r.itemId}:${r.qty}`).join(","),n=`${Cn.map(r=>e.inventory[r.id]||0).join(",")}|${t}|${e.capacity}`;if(n===this._stockSig)return;this._stockSig=n;const s=[];for(const r of Cn){const o=e.inventory[r.id]||0;o>0&&s.push(`<div class="stock-item"><span class="si-ico">${Mo(r)}</span><span class="si-name">${r.short}</span><span class="si-qty">${o}</span></div>`)}for(const r of e.pendingOrders){const o=kn[r.itemId];o&&s.push(`<div class="stock-item pending"><span class="si-ico">📦</span><span class="si-name">${o.short} (w drodze)</span><span class="si-qty">+${r.qty}</span></div>`)}s.length||s.push('<div class="stock-empty">Magazynek pusty — zamów towar w komputerze (K).</div>');const a=Ae("stock-list");a&&(a.innerHTML=s.join("")),at("stock-count",`${e.stockTotal} / ${e.capacity}`),Yi("stock-bar",e.stockTotal/e.capacity*100),at("stock-pending",e.pendingTotal>0?`W drodze na jutro: ${e.pendingTotal} szt.`:"")}updateCustomerCard(){const e=this.game,t=e.activeCustomer,n=Ae("cust-idle"),s=Ae("cust-active");if(!n||!s)return;if(!t){(this._cardMode!=="idle"||this._custId!==null)&&(this._cardMode="idle",this._custId=null,s.classList.add("hidden"),n.classList.remove("hidden"),this._idleKey="");const h=e.queue[0];let _,m,x=!1;h?(_="Klient idzie do straganu…",m=`${h.name} już zmierza do lady. Przygotuj towar.`):e.time>=pi?(_="Czas zamykać stragan",m="Kliknij „Zamknij dzień” w prawym górnym rogu, żeby policzyć utarg.",x=!0):(_="Kolejka pusta",m="Klienci zaraz podejdą. Możesz zamówić towar w komputerze (K).");const f=`${_}|${m}|${x}`;f!==this._idleKey&&(this._idleKey=f,at("cust-idle-title",_),at("cust-idle-sub",m),n.classList.toggle("alert",x),this._syncCardHeight());return}const a=kn[t.itemId];if(!a)return;const r=e.inventory[t.itemId]||0,o=r<t.qty,l=!!(e.pendingInspection||e.inspection),c=`${t.id}|${r}|${t.qty}|${e.queue.length}|${l?1:0}|${e.upgrades.calc}|${e.rankIndex}`;if(this._cardMode!=="active"||this._custId!==t.id||this._custStatic!==c){this._cardMode="active",this._custId=t.id,this._custStatic=c,n.classList.add("hidden"),s.classList.remove("hidden"),at("cust-avatar",p_(t)),at("cust-name",t.name),at("cust-quote",t.quote),at("cust-queue",`${e.queue.length} os.`),at("cust-item",a.name);const h=Ae("cust-icon");h&&(h.textContent=Mo(a),h.classList.toggle("west",a.tier==="west"));const _=s.querySelector(".want-price-label");_&&(_.textContent=t.qty>1?"Oferta / szt.":"Oferta"),at("cust-price",Ye(t.offer));const m=Ae("cust-meta");m&&(m.textContent=`${t.qty} szt. • na stanie: ${r}`,m.classList.toggle("missing",o));const x=Ae("cust-warning");x&&(x.classList.toggle("hidden",!o),x.textContent=`Brak towaru: potrzebujesz ${t.qty} szt. „${a.name}”. Przeproś klienta lub zamów dostawę w komputerze.`);const f=Ae("btn-sell");f&&(f.disabled=o||l,f.innerHTML=`Sprzedaj <b>${Ye(t.offer*t.qty)}</b>`);const g=Ae("btn-haggle");if(g){g.disabled=o||l;const w=Math.round(e.haggleChance(t)*100);g.innerHTML=`Targuj się <small>${w}%</small>`}const v=Ae("btn-refuse");v&&(v.disabled=l),this._patienceLevel="",this._syncCardHeight()}const d=Od(t.patience/t.patienceMax,0,1);Yi("cust-patience",d*100);const u=d>.55?"high":d>.25?"mid":"low";if(u!==this._patienceLevel){this._patienceLevel=u;const h=Ae("cust-patience");h&&(h.dataset.level=u)}}_placeBubble(e,t,n,s,a){if(!e)return;if(!a){e.classList.contains("hidden")||e.classList.add("hidden");return}const r=this.world.project(t,n,s,this._proj);if(!r.visible){e.classList.contains("hidden")||e.classList.add("hidden");return}e.classList.remove("hidden"),e.style.transform=`translate(${Math.round(r.x)}px, ${Math.round(r.y)}px) translate(-50%, -100%)`}updateBubbles(){const e=this.game,t=Ae("customer-bubble"),n=Ae("officer-bubble");if(this.overlay||e.phase!=="play"){this._placeBubble(t,0,0,0,!1),this._placeBubble(n,0,0,0,!1);return}const s=e.activeCustomer;s&&s.mesh?(this._bubbleCustId!==s.id&&(this._bubbleCustId=s.id,t&&(t.textContent=s.quote)),this._placeBubble(t,s.mesh.position.x,2.12,s.mesh.position.z,!0)):this._placeBubble(t,0,0,0,!1);const a=this.world.officerState,r=a.mode==="approach"||a.mode==="wait";this._placeBubble(n,a.x,2.25,a.z,r)}updatePrompt(){const e=this.game,t=Ae("hud-prompt");if(!t)return;let n="";if(!this.overlay&&e.phase==="play"&&!e.pendingInspection&&!e.inspection)if(this.nearComputer())n="Otwórz Unitrę Merkury 80";else{const s=e.activeCustomer;if(s){const a=kn[s.itemId],r=e.inventory[s.itemId]||0;a&&r>=s.qty?n=`Sprzedaj: ${a.name} ×${s.qty} za ${Ye(s.offer*s.qty)}`:a&&(n=`Brak towaru: ${a.name} — otwórz komputer (K)`)}}if(n!==this._promptSig){this._promptSig=n;const s=Ae("hud-prompt-text");s&&(s.textContent=n),t.classList.toggle("hidden",!n)}}}const A_=document.getElementById("scene");let Ct;try{Ct=new Kg(A_)}catch(i){console.error("Nie udało się uruchomić sceny 3D:",i);const e=document.querySelector(".title-lead"),t=document.querySelector(".title-actions");throw e&&(e.innerHTML="<b>Nie udało się uruchomić grafiki 3D w tej przeglądarce.</b> Włącz WebGL lub akcelerację sprzętową i odśwież stronę. Gra potrzebuje WebGL 2, żeby narysować targowisko."),t&&(t.style.display="none"),i}const Ot=new o_,kd=new d_,An=new T_({game:Ot,audio:kd,world:Ct}),es=new Set;Ot.on("customer:spawn",i=>{es.add(i),Ct.spawnCustomer(i)});function Fd(){for(const i of es)Ct.removeCustomer(i);es.clear()}Ot.on("game:start",()=>{Fd(),Ct.resetOfficer(),Ct.player.x=.35,Ct.player.z=1.32,Ct.player.yaw=0,Ct.player.mesh.position.set(Ct.player.x,0,Ct.player.z)});Ot.on("day:start",()=>Ct.resetOfficer());Ot.on("day:next",()=>Fd());const qa=new Set,R_=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"]);window.addEventListener("keydown",i=>{if(!(An.isBlocking()||Ot.phase!=="play")){if(i.code==="KeyK"){i.preventDefault(),i.repeat||An.openComputer();return}if(i.code==="KeyE"){i.preventDefault(),i.repeat||An.interact();return}if(i.code==="KeyP"){i.preventDefault(),i.repeat||An.togglePause();return}R_.has(i.code)&&i.preventDefault(),qa.add(i.code)}});window.addEventListener("keyup",i=>{qa.delete(i.code)});window.addEventListener("blur",()=>{qa.clear(),An.resetJoystick()});document.addEventListener("visibilitychange",()=>{document.hidden&&qa.clear()});let Rc=performance.now(),Bd=0;function Gd(i){requestAnimationFrame(Gd);const e=Math.min(.1,Math.max(0,(i-Rc)/1e3));Rc=i,Bd+=1;const t=An.isBlocking();Ot.phase==="play"&&!Ot.paused&&!t&&Ot.update(e),Ot.pendingInspection&&Ct.isOfficerAtStall()&&!Ot.inspection&&!t&&Ot.openInspection();const a=t&&(An.overlay.type==="inspection"||An.overlay.type==="inspectionResult")||!!Ot.inspection||!!Ot.pendingInspection&&Ct.isOfficerAtStall(),r=Ot.phase==="title"?"title":a?"inspect":"play",o={x:0,z:0,run:!1};Ct.update(e,{mode:r,move:o,customers:Array.from(es)});for(const l of Array.from(es))l.leaving&&l.arrivedExit&&(Ct.removeCustomer(l),es.delete(l));An.tick(e)}requestAnimationFrame(Gd);window.__targowisko={game:Ot,world:Ct,ui:An,audio:kd,get frames(){return Bd}};
