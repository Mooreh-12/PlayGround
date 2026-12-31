(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const Ao="188",Qd=0,ol=1,eu=2,wa=1,Nc=2,As=3,nn=0,Vt=1,mi=2,Yn=0,Is=1,ll=2,cl=3,dl=4,tu=5,Zn=100,iu=101,nu=102,su=103,au=104,ru=200,ou=201,lu=202,cu=203,Uc=204,Oc=205,du=206,uu=207,hu=208,fu=209,pu=210,mu=211,gu=212,_u=213,xu=214,kr=0,Nr=1,Ur=2,Ds=3,Or=4,Fr=5,Br=6,Gr=7,Fc=0,yu=1,vu=2,Vi=0,Bc=1,Gc=2,Hc=3,Ro=4,Vc=5,Wc=6,$c=7,Xc=300,sn=301,xn=302,Ea=303,Ta=304,gn=1e3,Gi=1001,Hr=1002,gt=1003,Ja=1004,ul=1005,$t=1006,bu=1007,is=1008,Zt=1009,qc=1010,jc=1011,ks=1012,Co=1013,Ci=1014,Yt=1015,zi=1016,zo=1017,Po=1018,ns=1020,Kc=35902,Zc=35899,Yc=1021,Jc=1022,wi=1023,Xi=1026,Fi=1027,Io=1028,Lo=1029,yn=1030,Do=1031,ko=1033,Aa=33776,Ra=33777,Ca=33778,za=33779,Vr=35840,Wr=35841,$r=35842,Xr=35843,qr=36196,jr=37492,Kr=37496,Zr=37488,Yr=37489,Ia=37490,Jr=37491,Qr=37808,eo=37809,to=37810,io=37811,no=37812,so=37813,ao=37814,ro=37815,oo=37816,lo=37817,co=37818,uo=37819,ho=37820,fo=37821,po=36492,mo=36494,go=36495,_o=36283,xo=36284,La=36285,yo=36286,Su=3200,vo=0,Mu=1,tn="",Wt="srgb",Da="srgb-linear",ka="linear",nt="srgb",Qa=7680,wu=519,Eu=512,Tu=513,Au=514,Qc=515,Ru=516,Cu=517,ed=518,td=519,id=35044,hl="300 es",gi=2e3,Ns=2001;function zu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pu(){const n=Na("canvas");return n.style.display="block",n}const fl={};function Ua(...n){const e="THREE."+n.shift();console.log(e,...n)}function nd(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ne(...n){n=nd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=nd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Hi(...n){const e=n.join(" ");e in fl||(fl[e]=!0,Ne(...n))}function Iu(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const Lu={[kr]:kr,[Ur]:Br,[Or]:Or,[Ds]:Fr,[Nr]:Nr,[Br]:Ur,[Gr]:Gr,[Fr]:Ds};class vn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],er=Math.PI/180,bo=180/Math.PI;function bn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function Du(n,e){return(n%e+e)%e}function tr(n,e,t){return(1-t)*n+t*e}function So(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Xa(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Xa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ad(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Xa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Xo=class Xo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xo.prototype.isVector2=!0;let De=Xo;class Sn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],d=i[s+2],u=i[s+3],h=a[r+0],_=a[r+1],f=a[r+2],x=a[r+3];if(u!==x||l!==h||c!==_||d!==f){let p=l*h+c*_+d*f+u*x;p<0&&(h=-h,_=-_,f=-f,x=-x,p=-p);let g=1-o;if(p<.9995){const y=Math.acos(p),E=Math.sin(y);g=Math.sin(g*y)/E,o=Math.sin(o*y)/E,l=l*g+h*o,c=c*g+_*o,d=d*g+f*o,u=u*g+x*o}else{l=l*g+h*o,c=c*g+_*o,d=d*g+f*o,u=u*g+x*o;const y=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=y,c*=y,d*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,a,r){const o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],u=a[r],h=a[r+1],_=a[r+2],f=a[r+3];return e[t]=o*f+d*u+l*_-c*h,e[t+1]=l*f+d*h+c*u-o*_,e[t+2]=c*f+d*_+o*h-l*u,e[t+3]=d*f-o*u-l*h-c*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),u=o(a/2),h=l(i/2),_=l(s/2),f=l(a/2);switch(r){case"XYZ":this._x=h*d*u+c*_*f,this._y=c*_*u-h*d*f,this._z=c*d*f+h*_*u,this._w=c*d*u-h*_*f;break;case"YXZ":this._x=h*d*u+c*_*f,this._y=c*_*u-h*d*f,this._z=c*d*f-h*_*u,this._w=c*d*u+h*_*f;break;case"ZXY":this._x=h*d*u-c*_*f,this._y=c*_*u+h*d*f,this._z=c*d*f+h*_*u,this._w=c*d*u-h*_*f;break;case"ZYX":this._x=h*d*u-c*_*f,this._y=c*_*u+h*d*f,this._z=c*d*f-h*_*u,this._w=c*d*u+h*_*f;break;case"YZX":this._x=h*d*u+c*_*f,this._y=c*_*u+h*d*f,this._z=c*d*f-h*_*u,this._w=c*d*u-h*_*f;break;case"XZY":this._x=h*d*u-c*_*f,this._y=c*_*u-h*d*f,this._z=c*d*f+h*_*u,this._w=c*d*u+h*_*f;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=i+o+u;if(h>0){const _=.5/Math.sqrt(h+1);this._w=.25/_,this._x=(d-l)*_,this._y=(a-c)*_,this._z=(r-s)*_}else if(i>o&&i>u){const _=2*Math.sqrt(1+i-o-u);this._w=(d-l)/_,this._x=.25*_,this._y=(s+r)/_,this._z=(a+c)/_}else if(o>u){const _=2*Math.sqrt(1+o-i-u);this._w=(a-c)/_,this._x=(s+r)/_,this._y=.25*_,this._z=(l+d)/_}else{const _=2*Math.sqrt(1+u-i-o);this._w=(r-s)/_,this._x=(a+c)/_,this._y=(l+d)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+r*o+s*c-a*l,this._y=s*d+r*l+a*o-i*c,this._z=a*d+r*c+i*l-s*o,this._w=r*d-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const qo=class qo{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),d=2*(o*t-a*s),u=2*(a*i-r*t);return this.x=t+l*c+r*u-o*d,this.y=i+l*d+o*c-a*u,this.z=s+l*u+a*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ir.copy(this).projectOnVector(e),this.sub(ir)}reflect(e){return this.sub(ir.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qo.prototype.isVector3=!0;let N=qo;const ir=new N,pl=new Sn,jo=class jo{constructor(e,t,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=a,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],_=i[5],f=i[8],x=s[0],p=s[3],g=s[6],y=s[1],E=s[4],b=s[7],T=s[2],S=s[5],m=s[8];return a[0]=r*x+o*y+l*T,a[3]=r*p+o*E+l*S,a[6]=r*g+o*b+l*m,a[1]=c*x+d*y+u*T,a[4]=c*p+d*E+u*S,a[7]=c*g+d*b+u*m,a[2]=h*x+_*y+f*T,a[5]=h*p+_*E+f*S,a[8]=h*g+_*b+f*m,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*r*d-t*o*c-i*a*d+i*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*r-o*c,h=o*l-d*a,_=c*a-r*l,f=t*u+i*h+s*_;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/f;return e[0]=u*x,e[1]=(s*c-d*i)*x,e[2]=(o*i-s*r)*x,e[3]=h*x,e[4]=(d*t-s*l)*x,e[5]=(s*a-o*t)*x,e[6]=_*x,e[7]=(i*l-c*t)*x,e[8]=(r*t-i*a)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nr.makeScale(e,t)),this}rotate(e){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nr.makeRotation(-e)),this}translate(e,t){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};jo.prototype.isMatrix3=!0;let Oe=jo;const nr=new Oe,ml=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gl=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ku(){const n={enabled:!0,workingColorSpace:Da,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===nt&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===nt&&(s.r=Jn(s.r),s.g=Jn(s.g),s.b=Jn(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===tn?ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Da]:{primaries:e,whitePoint:i,transfer:ka,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:i,transfer:nt,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),n}const Ze=ku();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Jn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let An;class Nu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{An===void 0&&(An=Na("canvas")),An.width=e.width,An.height=e.height;const s=An.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=An}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Na("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Wi(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wi(t[i]/255)*255):t[i]=Wi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Uu=0;class No{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=bn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(sr(s[r].image)):a.push(sr(s[r]))}else a=sr(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function sr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}let Ou=0;const ar=new N;class Ot extends vn{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,i=Gi,s=Gi,a=$t,r=is,o=wi,l=Zt,c=Ot.DEFAULT_ANISOTROPY,d=tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=bn(),this.name="",this.source=new No(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gn:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case Hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gn:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case Hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Xc;Ot.DEFAULT_ANISOTROPY=1;const Ko=class Ko{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ke(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],_=l[5],f=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(f-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(f+p)<.1&&Math.abs(c+_+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,b=(_+1)/2,T=(g+1)/2,S=(d+h)/4,m=(u+x)/4,v=(f+p)/4;return E>b&&E>T?E<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(E),s=S/i,a=m/i):b>T?b<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(b),i=S/s,a=v/s):T<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(T),i=m/a,s=v/a),this.set(i,s,a,t),this}let y=Math.sqrt((p-f)*(p-f)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(y)<.001&&(y=1),this.x=(p-f)/y,this.y=(u-x)/y,this.z=(h-d)/y,this.w=Math.acos((c+_+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ko.prototype.isVector4=!0;let lt=Ko;class Fu extends vn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Ot({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new No(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends Fu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class rd extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gt,this.minFilter=gt,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bu extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gt,this.minFilter=gt,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const $a=class $a{constructor(e,t,i,s,a,r,o,l,c,d,u,h,_,f,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,d,u,h,_,f,x,p)}set(e,t,i,s,a,r,o,l,c,d,u,h,_,f,x,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=l,g[2]=c,g[6]=d,g[10]=u,g[14]=h,g[3]=_,g[7]=f,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $a().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Rn.setFromMatrixColumn(e,0).length(),a=1/Rn.setFromMatrixColumn(e,1).length(),r=1/Rn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const h=r*d,_=r*u,f=o*d,x=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=_+f*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=f+_*c,t[10]=r*l}else if(e.order==="YXZ"){const h=l*d,_=l*u,f=c*d,x=c*u;t[0]=h+x*o,t[4]=f*o-_,t[8]=r*c,t[1]=r*u,t[5]=r*d,t[9]=-o,t[2]=_*o-f,t[6]=x+h*o,t[10]=r*l}else if(e.order==="ZXY"){const h=l*d,_=l*u,f=c*d,x=c*u;t[0]=h-x*o,t[4]=-r*u,t[8]=f+_*o,t[1]=_+f*o,t[5]=r*d,t[9]=x-h*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const h=r*d,_=r*u,f=o*d,x=o*u;t[0]=l*d,t[4]=f*c-_,t[8]=h*c+x,t[1]=l*u,t[5]=x*c+h,t[9]=_*c-f,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const h=r*l,_=r*c,f=o*l,x=o*c;t[0]=l*d,t[4]=x-h*u,t[8]=f*u+_,t[1]=u,t[5]=r*d,t[9]=-o*d,t[2]=-c*d,t[6]=_*u+f,t[10]=h-x*u}else if(e.order==="XZY"){const h=r*l,_=r*c,f=o*l,x=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+x,t[5]=r*d,t[9]=_*u-f,t[2]=f*u-_,t[6]=o*d,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gu,e,Hu)}lookAt(e,t,i){const s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),Ki.crossVectors(i,jt),Ki.lengthSq()===0&&(Math.abs(i.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),Ki.crossVectors(i,jt)),Ki.normalize(),Vs.crossVectors(jt,Ki),s[0]=Ki.x,s[4]=Vs.x,s[8]=jt.x,s[1]=Ki.y,s[5]=Vs.y,s[9]=jt.y,s[2]=Ki.z,s[6]=Vs.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],_=i[13],f=i[2],x=i[6],p=i[10],g=i[14],y=i[3],E=i[7],b=i[11],T=i[15],S=s[0],m=s[4],v=s[8],C=s[12],R=s[1],D=s[5],I=s[9],P=s[13],H=s[2],V=s[6],J=s[10],B=s[14],Q=s[3],$=s[7],X=s[11],re=s[15];return a[0]=r*S+o*R+l*H+c*Q,a[4]=r*m+o*D+l*V+c*$,a[8]=r*v+o*I+l*J+c*X,a[12]=r*C+o*P+l*B+c*re,a[1]=d*S+u*R+h*H+_*Q,a[5]=d*m+u*D+h*V+_*$,a[9]=d*v+u*I+h*J+_*X,a[13]=d*C+u*P+h*B+_*re,a[2]=f*S+x*R+p*H+g*Q,a[6]=f*m+x*D+p*V+g*$,a[10]=f*v+x*I+p*J+g*X,a[14]=f*C+x*P+p*B+g*re,a[3]=y*S+E*R+b*H+T*Q,a[7]=y*m+E*D+b*V+T*$,a[11]=y*v+E*I+b*J+T*X,a[15]=y*C+E*P+b*B+T*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],_=e[14],f=e[3],x=e[7],p=e[11],g=e[15],y=l*_-c*h,E=o*_-c*u,b=o*h-l*u,T=r*_-c*d,S=r*h-l*d,m=r*u-o*d;return t*(x*y-p*E+g*b)-i*(f*y-p*T+g*S)+s*(f*E-x*T+g*m)-a*(f*b-x*S+p*m)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(r*d-o*c)-i*(a*d-o*l)+s*(a*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],_=e[11],f=e[12],x=e[13],p=e[14],g=e[15],y=t*o-i*r,E=t*l-s*r,b=t*c-a*r,T=i*l-s*o,S=i*c-a*o,m=s*c-a*l,v=d*x-u*f,C=d*p-h*f,R=d*g-_*f,D=u*p-h*x,I=u*g-_*x,P=h*g-_*p,H=y*P-E*I+b*D+T*R-S*C+m*v;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/H;return e[0]=(o*P-l*I+c*D)*V,e[1]=(s*I-i*P-a*D)*V,e[2]=(x*m-p*S+g*T)*V,e[3]=(h*S-u*m-_*T)*V,e[4]=(l*R-r*P-c*C)*V,e[5]=(t*P-s*R+a*C)*V,e[6]=(p*b-f*m-g*E)*V,e[7]=(d*m-h*b+_*E)*V,e[8]=(r*I-o*R+c*v)*V,e[9]=(i*R-t*I-a*v)*V,e[10]=(f*S-x*b+g*y)*V,e[11]=(u*b-d*S-_*y)*V,e[12]=(o*C-r*D-l*v)*V,e[13]=(t*D-i*C+s*v)*V,e[14]=(x*E-f*T-p*y)*V,e[15]=(d*T-u*E+h*y)*V,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,d=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*r,0,c*l-s*o,d*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,d=r+r,u=o+o,h=a*c,_=a*d,f=a*u,x=r*d,p=r*u,g=o*u,y=l*c,E=l*d,b=l*u,T=i.x,S=i.y,m=i.z;return s[0]=(1-(x+g))*T,s[1]=(_+b)*T,s[2]=(f-E)*T,s[3]=0,s[4]=(_-b)*S,s[5]=(1-(h+g))*S,s[6]=(p+y)*S,s[7]=0,s[8]=(f+E)*m,s[9]=(p-y)*m,s[10]=(1-(h+x))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=Rn.set(s[0],s[1],s[2]).length();const o=Rn.set(s[4],s[5],s[6]).length(),l=Rn.set(s[8],s[9],s[10]).length();a<0&&(r=-r),di.copy(this);const c=1/r,d=1/o,u=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=d,di.elements[5]*=d,di.elements[6]*=d,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,r,o=gi,l=!1){const c=this.elements,d=2*a/(t-e),u=2*a/(i-s),h=(t+e)/(t-e),_=(i+s)/(i-s);let f,x;if(l)f=a/(r-a),x=r*a/(r-a);else if(o===gi)f=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===Ns)f=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=gi,l=!1){const c=this.elements,d=2/(t-e),u=2/(i-s),h=-(t+e)/(t-e),_=-(i+s)/(i-s);let f,x;if(l)f=1/(r-a),x=r/(r-a);else if(o===gi)f=-2/(r-a),x=-(r+a)/(r-a);else if(o===Ns)f=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=_,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};$a.prototype.isMatrix4=!0;let tt=$a;const Rn=new N,di=new tt,Gu=new N(0,0,0),Hu=new N(1,1,1),Ki=new N,Vs=new N,jt=new N,_l=new tt,xl=new Sn;class qi{constructor(e=0,t=0,i=0,s=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,_),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,_),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,_),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-Ke(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,_),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _l.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_l,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xl.setFromEuler(this),this.setFromQuaternion(xl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class od{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vu=0;const yl=new N,Cn=new Sn,Ii=new tt,Ws=new N,us=new N,Wu=new N,$u=new Sn,vl=new N(1,0,0),bl=new N(0,1,0),Sl=new N(0,0,1),Ml={type:"added"},Xu={type:"removed"},zn={type:"childadded",child:null},rr={type:"childremoved",child:null};let or=!0,lr=!0;class Pt extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new N,t=new qi,i=new Sn,s=new N(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new Oe}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=or,this.matrixWorldAutoUpdate=lr,this.matrixWorldNeedsUpdate=!1,this.layers=new od,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cn.setFromAxisAngle(e,t),this.quaternion.multiply(Cn),this}rotateOnWorldAxis(e,t){return Cn.setFromAxisAngle(e,t),this.quaternion.premultiply(Cn),this}rotateX(e){return this.rotateOnAxis(vl,e)}rotateY(e){return this.rotateOnAxis(bl,e)}rotateZ(e){return this.rotateOnAxis(Sl,e)}translateOnAxis(e,t){return yl.copy(e).applyQuaternion(this.quaternion),this.position.add(yl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vl,e)}translateY(e){return this.translateOnAxis(bl,e)}translateZ(e){return this.translateOnAxis(Sl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ws.copy(e):Ws.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(us,Ws,this.up):Ii.lookAt(Ws,us,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),Cn.setFromRotationMatrix(Ii),this.quaternion.premultiply(Cn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ml),zn.child=e,this.dispatchEvent(zn),zn.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xu),rr.child=e,this.dispatchEvent(rr),rr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ml),zn.child=e,this.dispatchEvent(zn),zn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,Wu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,$u,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),d=r(e.images),u=r(e.shapes),h=r(e.skeletons),_=r(e.animations),f=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),_.length>0&&(i.animations=_),f.length>0&&(i.nodes=f)}return i.object=s,i;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),or}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),or=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lr}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lr=e}}Pt.DEFAULT_UP=new N(0,1,0);class zt extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qu={type:"move"};class cr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),_=.02,f=.005;c.inputState.pinching&&h>_+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=_-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new zt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},dn={h:0,s:0,l:0};function dr(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Be{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ze.workingColorSpace){if(e=Du(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=dr(r,a,e+1/3),this.g=dr(r,a,e),this.b=dr(r,a,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function i(a){a!==void 0&&parseFloat(a)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const i=ld[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return Ze.workingToColorSpace(Nt.copy(this),e),Math.round(Ke(Nt.r*255,0,255))*65536+Math.round(Ke(Nt.g*255,0,255))*256+Math.round(Ke(Nt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Nt.copy(this),t);const i=Nt.r,s=Nt.g,a=Nt.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=d<=.5?u/(r+o):u/(2-r-o),r){case i:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-i)/u+2;break;case a:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=Wt){Ze.workingToColorSpace(Nt.copy(this),e);const t=Nt.r,i=Nt.g,s=Nt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(dn),ui.s===0&&(ui.h=dn.h),dn.s===0&&(dn.h=ui.h);const i=tr(ui.h,dn.h,t),s=tr(ui.s,dn.s,t),a=tr(ui.l,dn.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nt=new Be;Be.NAMES=ld;class Uo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new Uo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ju extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const hi=new N,Li=new N,ur=new N,Di=new N,Pn=new N,In=new N,wl=new N,hr=new N,fr=new N,pr=new N,mr=new lt,gr=new lt,_r=new lt;class Bi{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),hi.subVectors(e,t),s.cross(hi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){hi.subVectors(s,t),Li.subVectors(i,t),ur.subVectors(e,t);const r=hi.dot(hi),o=hi.dot(Li),l=hi.dot(ur),c=Li.dot(Li),d=Li.dot(ur),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const h=1/u,_=(c*l-o*d)*h,f=(r*d-o*l)*h;return a.set(1-_-f,f,_)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Di.x),l.addScaledVector(r,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return mr.setScalar(0),gr.setScalar(0),_r.setScalar(0),mr.fromBufferAttribute(e,t),gr.fromBufferAttribute(e,i),_r.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(mr,a.x),r.addScaledVector(gr,a.y),r.addScaledVector(_r,a.z),r}static isFrontFacing(e,t,i,s){return hi.subVectors(i,t),Li.subVectors(e,t),hi.cross(Li).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),hi.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return Bi.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return Bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let r,o;Pn.subVectors(s,i),In.subVectors(a,i),hr.subVectors(e,i);const l=Pn.dot(hr),c=In.dot(hr);if(l<=0&&c<=0)return t.copy(i);fr.subVectors(e,s);const d=Pn.dot(fr),u=In.dot(fr);if(d>=0&&u<=d)return t.copy(s);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return r=l/(l-d),t.copy(i).addScaledVector(Pn,r);pr.subVectors(e,a);const _=Pn.dot(pr),f=In.dot(pr);if(f>=0&&_<=f)return t.copy(a);const x=_*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(In,o);const p=d*f-_*u;if(p<=0&&u-d>=0&&_-f>=0)return wl.subVectors(a,s),o=(u-d)/(u-d+(_-f)),t.copy(s).addScaledVector(wl,o);const g=1/(p+x+h);return r=x*g,o=h*g,t.copy(i).addScaledVector(Pn,r).addScaledVector(In,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Mn{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,fi):fi.fromBufferAttribute(a,r),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$s.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$s.copy(i.boundingBox)),$s.applyMatrix4(e.matrixWorld),this.union($s)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(hs),Xs.subVectors(this.max,hs),Ln.subVectors(e.a,hs),Dn.subVectors(e.b,hs),kn.subVectors(e.c,hs),!xr(Ku,Ln,Dn,kn,Xs)))return!1;Zi.subVectors(Dn,Ln),Yi.subVectors(kn,Dn),un.subVectors(Ln,kn);let t=[0,-Zi.z,Zi.y,0,-Yi.z,Yi.y,0,-un.z,un.y,Zi.z,0,-Zi.x,Yi.z,0,-Yi.x,un.z,0,-un.x,-Zi.y,Zi.x,0,-Yi.y,Yi.x,0,-un.y,un.x,0];return xr(t,Ln,Dn,kn,Xs)?(qs.crossVectors(Zi,Yi),t=[qs.x,qs.y,qs.z],xr(t,Ln,Dn,kn,Xs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ki=[new N,new N,new N,new N,new N,new N,new N,new N],fi=new N,$s=new Mn,Ln=new N,Dn=new N,kn=new N,Zi=new N,Yi=new N,un=new N,hs=new N,Xs=new N,qs=new N,hn=new N,Ku=[1,0,0,0,1,0,0,0,1];function xr(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){hn.fromArray(n,a);const o=s.x*Math.abs(hn.x)+s.y*Math.abs(hn.y)+s.z*Math.abs(hn.z),l=e.dot(hn),c=t.dot(hn),d=i.dot(hn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const bt=new N,js=new De;let Zu=0;class _i extends vn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=id,this.updateRanges=[],this.gpuType=Yt,this.version=0,this._normalizationScale=e!==void 0?Xa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)js.fromBufferAttribute(this,t),js.applyMatrix3(e),this.setXY(t,js.x,js.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sd(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ad(e,this.array)}}class cd extends _i{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class dd extends _i{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class xt extends _i{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Yu=new Mn,fs=new N,yr=new N;class wn{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Yu.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);const t=fs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(yr)),this.expandByPoint(fs.copy(e.center).sub(yr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ju=0;const si=new tt,vr=new Pt,Nn=new N,Kt=new Mn,ps=new Mn,yi=new N,Ks=new N,Zs=new N;class It extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zu(e)?dd:cd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Oe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,i){return si.makeTranslation(e,t,i),this.applyMatrix4(si),this}scale(e,t,i){return si.makeScale(e,t,i),this.applyMatrix4(si),this}lookAt(e){return vr.lookAt(e),vr.updateMatrix(),this.applyMatrix4(vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nn).negate(),this.translate(Nn.x,Nn.y,Nn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new xt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];Kt.setFromBufferAttribute(a),this.morphTargetsRelative?(Ks.addVectors(this.boundingBox.min,Kt.min),Zs.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Ks),this.boundingBox.expandByPoint(Zs)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Ks.addVectors(Kt.min,ps.min),Zs.addVectors(Kt.max,ps.max),Kt.expandByPoint(Ks),Kt.expandByPoint(Zs)):(Kt.expandByPoint(ps.min),Kt.expandByPoint(ps.max))}Kt.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)yi.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(yi));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)yi.fromBufferAttribute(o,c),l&&(Nn.fromBufferAttribute(e,c),yi.add(Nn)),s=Math.max(s,i.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new _i(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new N,l[C]=new N;const d=new N,u=new N,h=new N,_=new De,f=new De,x=new De,p=new N,g=new N;function y(C,R,D){c[C]=c[R]=c[D]=1,d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,D),_.fromBufferAttribute(a,C),f.fromBufferAttribute(a,R),x.fromBufferAttribute(a,D),u.sub(d),h.sub(d),f.sub(_),x.sub(_);const I=1/(f.x*x.y-x.x*f.y);isFinite(I)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(I),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(I),o[C].add(p),o[R].add(p),o[D].add(p),l[C].add(g),l[R].add(g),l[D].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,R=E.length;C<R;++C){const D=E[C],I=D.start,P=D.count;for(let H=I,V=Math.min(e.count,I+P);H<V;H+=3)y(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const b=new N,T=new N,S=new N,m=new N;function v(C){S.fromBufferAttribute(s,C),m.copy(S);const R=o[C];b.copy(R),b.sub(S.multiplyScalar(S.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(m.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(m,b).normalize()),T.crossVectors(m,R);const I=T.dot(l[C])<0?-1:1;r.setXYZW(C,b.x,b.y,b.z,I)}for(let C=0,R=i.count;C<R;++C)c[C]&&v(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new _i(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,_=i.count;h<_;h++)i.setXYZ(h,0,0,0);const s=new N,a=new N,r=new N,o=new N,l=new N,c=new N,d=new N,u=new N;if(e)for(let h=0,_=e.count;h<_;h+=3){const f=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,f),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,p),d.subVectors(r,a),u.subVectors(s,a),d.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(d),l.add(d),c.add(d),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,_=t.count;h<_;h+=3)s.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),d.subVectors(r,a),u.subVectors(s,a),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yi.fromBufferAttribute(e,t),yi.normalize(),e.setXYZ(t,yi.x,yi.y,yi.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let _=0,f=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?_=l[x]*o.data.stride+o.offset:_=l[x]*d;for(let g=0;g<d;g++)h[f++]=c[_++]}return new _i(h,d,u)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],_=e(h,i);l.push(_)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const _=c[u];d.push(_.toJSON(e.data))}d.length>0&&(s[l]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const a=e.morphAttributes;for(const c in a){const d=[],u=a[c];for(let h=0,_=u.length;h<_;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,d=r.length;c<d;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=id,this.updateRanges=[],this.version=0,this.uuid=bn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=El(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=El(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function El(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=bn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Bt=new N;class Oa{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Xa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new _i(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Oa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sd(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ad(e,this.data.array)}}const br=new N,eh=new N,th=new Oe;class en{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=br.subVectors(i,t).cross(eh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(br),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||th.getNormalMatrix(e),s=this.coplanarPoint(br).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ih=0;class rn extends vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=bn(),this.name="",this.type="Material",this.blending=Is,this.side=nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Oc,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new en().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new De().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ud extends rn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Un;const ms=new N,On=new N,Fn=new N,Bn=new De,gs=new De,hd=new tt,Ys=new N,_s=new N,Js=new N,Tl=new De,Sr=new De,Al=new De;class nh extends Pt{constructor(e=new ud){if(super(),this.isSprite=!0,this.type="Sprite",Un===void 0){Un=new It;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Qu(t,5);Un.setIndex([0,1,2,0,2,3]),Un.setAttribute("position",new Oa(i,3,0,!1)),Un.setAttribute("uv",new Oa(i,2,3,!1))}this.geometry=Un,this.material=e,this.center=new De(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),On.setFromMatrixScale(this.matrixWorld),hd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&On.multiplyScalar(-Fn.z);const i=this.material.rotation;let s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));const r=this.center;Qs(Ys.set(-.5,-.5,0),Fn,r,On,s,a),Qs(_s.set(.5,-.5,0),Fn,r,On,s,a),Qs(Js.set(.5,.5,0),Fn,r,On,s,a),Tl.set(0,0),Sr.set(1,0),Al.set(1,1);let o=e.ray.intersectTriangle(Ys,_s,Js,!1,ms);if(o===null&&(Qs(_s.set(-.5,.5,0),Fn,r,On,s,a),Sr.set(0,1),o=e.ray.intersectTriangle(Ys,Js,_s,!1,ms),o===null))return;const l=e.ray.origin.distanceTo(ms);l<e.near||l>e.far||t.push({distance:l,point:ms.clone(),uv:Bi.getInterpolation(ms,Ys,_s,Js,Tl,Sr,Al,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Qs(n,e,t,i,s,a){Bn.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(gs.x=a*Bn.x-s*Bn.y,gs.y=s*Bn.x+a*Bn.y):gs.copy(Bn),n.copy(e),n.x+=gs.x,n.y+=gs.y,n.applyMatrix4(hd)}const Ni=new N,Mr=new N,ea=new N,ta=new N;class Oo{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Mr.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),ta.copy(this.origin).sub(Mr);const a=e.distanceTo(t)*.5,r=-this.direction.dot(ea),o=ta.dot(this.direction),l=-ta.dot(ea),c=ta.lengthSq(),d=Math.abs(1-r*r);let u,h,_,f;if(d>0)if(u=r*l-o,h=r*o-l,f=a*d,u>=0)if(h>=-f)if(h<=f){const x=1/d;u*=x,h*=x,_=u*(u+r*h+2*o)+h*(r*u+h+2*l)+c}else h=a,u=Math.max(0,-(r*h+o)),_=-u*u+h*(h+2*l)+c;else h=-a,u=Math.max(0,-(r*h+o)),_=-u*u+h*(h+2*l)+c;else h<=-f?(u=Math.max(0,-(-r*a+o)),h=u>0?-a:Math.min(Math.max(-a,-l),a),_=-u*u+h*(h+2*l)+c):h<=f?(u=0,h=Math.min(Math.max(-a,-l),a),_=h*(h+2*l)+c):(u=Math.max(0,-(r*a+o)),h=u>0?a:Math.min(Math.max(-a,-l),a),_=-u*u+h*(h+2*l)+c);else h=r>0?-a:a,u=Math.max(0,-(r*h+o)),_=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mr).addScaledVector(ea,h),_}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);const i=Ni.dot(this.direction),s=Ni.dot(Ni)-i*i,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(a=(e.min.y-h.y)*d,r=(e.max.y-h.y)*d):(a=(e.max.y-h.y)*d,r=(e.min.y-h.y)*d),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,i,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-r.x,h=e.y-r.y,_=e.z-r.z,f=t.x-r.x,x=t.y-r.y,p=t.z-r.z,g=i.x-r.x,y=i.y-r.y,E=i.z-r.z,b=Math.abs(l),T=Math.abs(c),S=Math.abs(d);let m,v,C,R,D,I,P,H,V,J,B,Q;if(b>=T&&b>=S?(C=l,I=u,V=f,Q=g,l>=0?(m=c,v=d,R=h,D=_,P=x,H=p,J=y,B=E):(m=d,v=c,R=_,D=h,P=p,H=x,J=E,B=y)):T>=S?(C=c,I=h,V=x,Q=y,c>=0?(m=d,v=l,R=_,D=u,P=p,H=f,J=E,B=g):(m=l,v=d,R=u,D=_,P=f,H=p,J=g,B=E)):(C=d,I=_,V=p,Q=E,d>=0?(m=l,v=c,R=u,D=h,P=f,H=x,J=g,B=y):(m=c,v=l,R=h,D=u,P=x,H=f,J=y,B=g)),C===0)return null;const $=m/C,X=v/C,re=1/C,ye=R-$*I,ke=D-X*I,Z=P-$*V,me=H-X*V,Se=J-$*Q,Ce=B-X*Q,ge=Se*me-Ce*Z,Fe=ye*Ce-ke*Se,yt=Z*ke-me*ye;if(s){if(ge<0||Fe<0||yt<0)return null}else if((ge<0||Fe<0||yt<0)&&(ge>0||Fe>0||yt>0))return null;const ze=ge+Fe+yt;if(ze===0)return null;const it=re*(ge*I+Fe*V+yt*Q);return(ze>0?it<0:it>0)?null:this.at(it/ze,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fs extends rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rl=new tt,fn=new Oo,ia=new wn,Cl=new N,na=new N,sa=new N,aa=new N,zl=new N,Pl=new N,Il=new N,ra=new De,oa=new De,la=new De,wr=new lt,ca=new lt,Ll=new N,da=new N;class _t extends Pt{constructor(e=new It,t=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(a,t);const l=this.morphTargetInfluences;if(r&&l){ca.setScalar(0);for(let c=0,d=r.length;c<d;c++){const u=l[c];u!==0&&(wr.fromBufferAttribute(r[c],t),o?ca.addScaledVector(wr,u):ca.addScaledVector(wr.sub(i),u))}i.add(ca)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(a),fn.copy(e.ray).recast(e.near),!(ia.containsPoint(fn.origin)===!1&&(fn.intersectSphere(ia,Cl)===null||fn.origin.distanceToSquared(Cl)>(e.far-e.near)**2))&&(Rl.copy(a).invert(),fn.copy(e.ray).applyMatrix4(Rl),!(i.boundingBox!==null&&fn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fn)))}_computeIntersections(e,t,i){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,u=a.attributes.normal,h=a.groups,_=a.drawRange;if(o!==null)if(Array.isArray(r))for(let f=0,x=h.length;f<x;f++){const p=h[f],g=r[p.materialIndex],y=Math.max(p.start,_.start),E=Math.min(o.count,Math.min(p.start+p.count,_.start+_.count));for(let b=y,T=E;b<T;b+=3){const S=o.getX(b),m=o.getX(b+1),v=o.getX(b+2);s=ua(this,g,e,i,c,d,u,S,m,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const f=Math.max(0,_.start),x=Math.min(o.count,_.start+_.count);for(let p=f,g=x;p<g;p+=3){const y=o.getX(p),E=o.getX(p+1),b=o.getX(p+2);s=ua(this,r,e,i,c,d,u,y,E,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let f=0,x=h.length;f<x;f++){const p=h[f],g=r[p.materialIndex],y=Math.max(p.start,_.start),E=Math.min(l.count,Math.min(p.start+p.count,_.start+_.count));for(let b=y,T=E;b<T;b+=3){const S=b,m=b+1,v=b+2;s=ua(this,g,e,i,c,d,u,S,m,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const f=Math.max(0,_.start),x=Math.min(l.count,_.start+_.count);for(let p=f,g=x;p<g;p+=3){const y=p,E=p+1,b=p+2;s=ua(this,r,e,i,c,d,u,y,E,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function sh(n,e,t,i,s,a,r,o){let l;if(e.side===Vt?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===nn,o),l===null)return null;da.copy(o),da.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(da);return c<t.near||c>t.far?null:{distance:c,point:da.clone(),object:n}}function ua(n,e,t,i,s,a,r,o,l,c){n.getVertexAttribute("position",o,na),n.getVertexAttribute("position",l,sa),n.getVertexAttribute("position",c,aa);const d=sh(n,e,t,i,na,sa,aa,Ll);if(d){const u=new N;Bi.getBarycoord(Ll,na,sa,aa,u),s&&(n.getVertexAttribute("uv",o,ra),n.getVertexAttribute("uv",l,oa),n.getVertexAttribute("uv",c,la),d.uv=new De().addScaledVector(ra,u.x).addScaledVector(oa,u.y).addScaledVector(la,u.z)),a&&(n.getVertexAttribute("uv1",o,ra),n.getVertexAttribute("uv1",l,oa),n.getVertexAttribute("uv1",c,la),d.uv1=new De().addScaledVector(ra,u.x).addScaledVector(oa,u.y).addScaledVector(la,u.z)),r&&(n.getVertexAttribute("normal",o,zl),n.getVertexAttribute("normal",l,Pl),n.getVertexAttribute("normal",c,Il),d.normal=new N().addScaledVector(zl,u.x).addScaledVector(Pl,u.y).addScaledVector(Il,u.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new N,materialIndex:0};Bi.getNormal(na,sa,aa,h.normal),d.face=h,d.barycoord=u}return d}class fd extends Ot{constructor(e=null,t=1,i=1,s,a,r,o,l,c=gt,d=gt,u,h){super(null,r,o,l,c,d,s,a,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dl extends _i{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gn=new tt,kl=new tt,ha=[],Nl=new Mn,ah=new tt,xs=new _t,ys=new wn;class rh extends _t{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ah)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gn),Nl.copy(e.boundingBox).applyMatrix4(Gn),this.boundingBox.union(Nl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gn),ys.copy(e.boundingSphere).applyMatrix4(Gn),this.boundingSphere.union(ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(i),e.ray.intersectsSphere(ys)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Gn),kl.multiplyMatrices(i,Gn),xs.matrixWorld=kl,xs.raycast(e,ha);for(let r=0,o=ha.length;r<o;r++){const l=ha[r];l.instanceId=a,l.object=this,t.push(l)}ha.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Dl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fd(new Float32Array(s*this.count),s,this.count,Io,Yt));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const pn=new wn,oh=new De(.5,.5),fa=new N;class Us{constructor(e=new en,t=new en,i=new en,s=new en,a=new en,r=new en){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gi,i=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],d=a[4],u=a[5],h=a[6],_=a[7],f=a[8],x=a[9],p=a[10],g=a[11],y=a[12],E=a[13],b=a[14],T=a[15];if(s[0].setComponents(c-r,_-d,g-f,T-y).normalize(),s[1].setComponents(c+r,_+d,g+f,T+y).normalize(),s[2].setComponents(c+o,_+u,g+x,T+E).normalize(),s[3].setComponents(c-o,_-u,g-x,T-E).normalize(),i)s[4].setComponents(l,h,p,b).normalize(),s[5].setComponents(c-l,_-h,g-p,T-b).normalize();else if(s[4].setComponents(c-l,_-h,g-p,T-b).normalize(),t===gi)s[5].setComponents(c+l,_+h,g+p,T+b).normalize();else if(t===Ns)s[5].setComponents(l,h,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pn)}intersectsSprite(e){pn.center.set(0,0,0);const t=oh.distanceTo(e.center);return pn.radius=.7071067811865476+t,pn.applyMatrix4(e.matrixWorld),this.intersectsSphere(pn)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(fa.x=s.normal.x>0?e.max.x:e.min.x,fa.y=s.normal.y>0?e.max.y:e.min.y,fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ul=new tt;class Fo{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];Ul.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Us),i[s].setFromProjectionMatrix(Ul,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Us),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Fo().copy(this)}}class pd extends rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fa=new N,Ba=new N,Ol=new tt,vs=new Oo,pa=new wn,Er=new N,Fl=new N;class lh extends Pt{constructor(e=new It,t=new pd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)Fa.fromBufferAttribute(t,s-1),Ba.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Fa.distanceTo(Ba);e.setAttribute("lineDistance",new xt(i,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(s),pa.radius+=a,e.ray.intersectsSphere(pa)===!1)return;Ol.copy(s).invert(),vs.copy(e.ray).applyMatrix4(Ol);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){const _=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let x=_,p=f-1;x<p;x+=c){const g=d.getX(x),y=d.getX(x+1),E=ma(this,e,vs,l,g,y,x);E&&t.push(E)}if(this.isLineLoop){const x=d.getX(f-1),p=d.getX(_),g=ma(this,e,vs,l,x,p,f-1);g&&t.push(g)}}else{const _=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let x=_,p=f-1;x<p;x+=c){const g=ma(this,e,vs,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){const x=ma(this,e,vs,l,f-1,_,f-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function ma(n,e,t,i,s,a,r){const o=n.geometry.attributes.position;if(Fa.fromBufferAttribute(o,s),Ba.fromBufferAttribute(o,a),t.distanceSqToSegment(Fa,Ba,Er,Fl)>i)return;Er.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Er);if(!(c<e.near||c>e.far))return{distance:c,point:Fl.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}class md extends rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Bl=new tt,Mo=new Oo,ga=new wn,_a=new N;class ch extends Pt{constructor(e=new It,t=new md){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(s),ga.radius+=a,e.ray.intersectsSphere(ga)===!1)return;Bl.copy(s).invert(),Mo.copy(e.ray).applyMatrix4(Bl);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const h=Math.max(0,r.start),_=Math.min(c.count,r.start+r.count);for(let f=h,x=_;f<x;f++){const p=c.getX(f);_a.fromBufferAttribute(u,p),Gl(_a,p,l,s,e,t,this)}}else{const h=Math.max(0,r.start),_=Math.min(u.count,r.start+r.count);for(let f=h,x=_;f<x;f++)_a.fromBufferAttribute(u,f),Gl(_a,f,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Gl(n,e,t,i,s,a,r){const o=Mo.distanceSqToPoint(n);if(o<t){const l=new N;Mo.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class gd extends Ot{constructor(e=[],t=sn,i,s,a,r,o,l,c,d){super(e,t,i,s,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dh extends Ot{constructor(e,t,i,s,a,r,o,l,c){super(e,t,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ss extends Ot{constructor(e,t,i=Ci,s,a,r,o=gt,l=gt,c,d=Xi,u=1){if(d!==Xi&&d!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,s,a,r,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new No(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class _d extends ss{constructor(e,t=Ci,i=sn,s,a,r=gt,o=gt,l,c=Xi){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,i,s,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class xd extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class En extends It{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],u=[];let h=0,_=0;f("z","y","x",-1,-1,i,t,e,r,a,0),f("z","y","x",1,-1,i,t,-e,r,a,1),f("x","z","y",1,1,e,i,t,s,r,2),f("x","z","y",1,-1,e,i,-t,s,r,3),f("x","y","z",1,-1,e,t,i,s,a,4),f("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(u,2));function f(x,p,g,y,E,b,T,S,m,v,C){const R=b/m,D=T/v,I=b/2,P=T/2,H=S/2,V=m+1,J=v+1;let B=0,Q=0;const $=new N;for(let X=0;X<J;X++){const re=X*D-P;for(let ye=0;ye<V;ye++){const ke=ye*R-I;$[x]=ke*y,$[p]=re*E,$[g]=H,c.push($.x,$.y,$.z),$[x]=0,$[p]=0,$[g]=S>0?1:-1,d.push($.x,$.y,$.z),u.push(ye/m),u.push(1-X/v),B+=1}}for(let X=0;X<v;X++)for(let re=0;re<m;re++){const ye=h+re+V*X,ke=h+re+V*(X+1),Z=h+(re+1)+V*(X+1),me=h+(re+1)+V*X;l.push(ye,ke,me),l.push(ke,Z,me),Q+=6}o.addGroup(_,Q,C),_+=Q,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new En(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class os extends It{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const d=[],u=[],h=[],_=[];let f=0;const x=[],p=i/2;let g=0;y(),r===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(_,2));function y(){const b=new N,T=new N;let S=0;const m=(t-e)/i;for(let v=0;v<=a;v++){const C=[],R=v/a,D=R*(t-e)+e;for(let I=0;I<=s;I++){const P=I/s,H=P*l+o,V=Math.sin(H),J=Math.cos(H);T.x=D*V,T.y=-R*i+p,T.z=D*J,u.push(T.x,T.y,T.z),b.set(V,m,J).normalize(),h.push(b.x,b.y,b.z),_.push(P,1-R),C.push(f++)}x.push(C)}for(let v=0;v<s;v++)for(let C=0;C<a;C++){const R=x[C][v],D=x[C+1][v],I=x[C+1][v+1],P=x[C][v+1];(e>0||C!==0)&&(d.push(R,D,P),S+=3),(t>0||C!==a-1)&&(d.push(D,I,P),S+=3)}c.addGroup(g,S,0),g+=S}function E(b){const T=f,S=new De,m=new N;let v=0;const C=b===!0?e:t,R=b===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*R,0),h.push(0,R,0),_.push(.5,.5),f++;const D=f;for(let I=0;I<=s;I++){const H=I/s*l+o,V=Math.cos(H),J=Math.sin(H);m.x=C*J,m.y=p*R,m.z=C*V,u.push(m.x,m.y,m.z),h.push(0,R,0),S.x=V*.5+.5,S.y=J*.5*R+.5,_.push(S.x,S.y),f++}for(let I=0;I<s;I++){const P=T+I,H=D+I;b===!0?d.push(H,H+1,P):d.push(H+1,H,P),v+=3}c.addGroup(g,v,b===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new os(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bo extends It{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const a=[],r=[];o(s),c(i),d(),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(a.slice(),3)),this.setAttribute("uv",new xt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const E=new N,b=new N,T=new N;for(let S=0;S<t.length;S+=3)_(t[S+0],E),_(t[S+1],b),_(t[S+2],T),l(E,b,T,y)}function l(y,E,b,T){const S=T+1,m=[];for(let v=0;v<=S;v++){m[v]=[];const C=y.clone().lerp(b,v/S),R=E.clone().lerp(b,v/S),D=S-v;for(let I=0;I<=D;I++)I===0&&v===S?m[v][I]=C:m[v][I]=C.clone().lerp(R,I/D)}for(let v=0;v<S;v++)for(let C=0;C<2*(S-v)-1;C++){const R=Math.floor(C/2);C%2===0?(h(m[v][R+1]),h(m[v+1][R]),h(m[v][R])):(h(m[v][R+1]),h(m[v+1][R+1]),h(m[v+1][R]))}}function c(y){const E=new N;for(let b=0;b<a.length;b+=3)E.x=a[b+0],E.y=a[b+1],E.z=a[b+2],E.normalize().multiplyScalar(y),a[b+0]=E.x,a[b+1]=E.y,a[b+2]=E.z}function d(){const y=new N;for(let E=0;E<a.length;E+=3){y.x=a[E+0],y.y=a[E+1],y.z=a[E+2];const b=p(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;r.push(b,1-T)}f(),u()}function u(){for(let y=0;y<r.length;y+=6){const E=r[y+0],b=r[y+2],T=r[y+4],S=Math.max(E,b,T),m=Math.min(E,b,T);S>.9&&m<.1&&(E<.2&&(r[y+0]+=1),b<.2&&(r[y+2]+=1),T<.2&&(r[y+4]+=1))}}function h(y){a.push(y.x,y.y,y.z)}function _(y,E){const b=y*3;E.x=e[b+0],E.y=e[b+1],E.z=e[b+2]}function f(){const y=new N,E=new N,b=new N,T=new N,S=new De,m=new De,v=new De;for(let C=0,R=0;C<a.length;C+=9,R+=6){y.set(a[C+0],a[C+1],a[C+2]),E.set(a[C+3],a[C+4],a[C+5]),b.set(a[C+6],a[C+7],a[C+8]),S.set(r[R+0],r[R+1]),m.set(r[R+2],r[R+3]),v.set(r[R+4],r[R+5]),T.copy(y).add(E).add(b).divideScalar(3);const D=p(T);x(S,R+0,y,D),x(m,R+2,E,D),x(v,R+4,b,D)}}function x(y,E,b,T){T<0&&y.x===1&&(r[E]=y.x-1),b.x===0&&b.z===0&&(r[E]=T/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bo(e.vertices,e.indices,e.radius,e.detail)}}class Tn extends Bo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Tn(e.radius,e.detail)}}class Ei extends It{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,u=e/o,h=t/l,_=[],f=[],x=[],p=[];for(let g=0;g<d;g++){const y=g*h-r;for(let E=0;E<c;E++){const b=E*u-a;f.push(b,-y,0),x.push(0,0,1),p.push(E/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){const E=y+c*g,b=y+c*(g+1),T=y+1+c*(g+1),S=y+1+c*g;_.push(E,b,S),_.push(b,T,S)}this.setIndex(_),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.width,e.height,e.widthSegments,e.heightSegments)}}class Bs extends It{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const d=[],u=new N,h=new N,_=[],f=[],x=[],p=[];for(let g=0;g<=i;g++){const y=[],E=g/i,b=r+E*o,T=e*Math.cos(b),S=Math.sqrt(e*e-T*T);let m=0;g===0&&r===0?m=.5/t:g===i&&l===Math.PI&&(m=-.5/t);for(let v=0;v<=t;v++){const C=v/t,R=s+C*a;u.x=-S*Math.cos(R),u.y=T,u.z=S*Math.sin(R),f.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),p.push(C+m,1-E),y.push(c++)}d.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){const E=d[g][y+1],b=d[g][y],T=d[g+1][y],S=d[g+1][y+1];(g!==0||r>0)&&_.push(E,b,S),(g!==i-1||l<Math.PI)&&_.push(b,T,S)}this.setIndex(_),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function as(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Hl(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Hl(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Gt(n){const e={};for(let t=0;t<n.length;t++){const i=as(n[t]);for(const s in i)e[s]=i[s]}return e}function Hl(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function uh(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const hh={clone:as,merge:Gt};var fh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ph=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fh,this.fragmentShader=ph,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=uh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(s.value);break;case"v2":this.uniforms[i].value=new De().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new lt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new tt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class mh extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Os extends rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gh extends rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _h extends rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Go extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class xh extends Go{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Tr=new tt,Vl=new N,Wl=new N;class vd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Vl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vl),Wl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Tr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Tr,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===Ns||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Tr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const xa=new N,ya=new Sn,vi=new N;class bd extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xa,ya,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,ya,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(xa,ya,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,ya,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Ji=new N,$l=new De,Xl=new De;class ri extends bd{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,$l,Xl),t.subVectors(Xl,$l)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(er*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class yh extends vd{constructor(){super(new ri(90,1,.5,500)),this.isPointLightShadow=!0}}class vh extends Go{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new yh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Sd extends bd{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bh extends vd{constructor(){super(new Sd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ql extends Go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new bh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Hn=-90,Vn=1;class Ho extends Pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ri(Hn,Vn,e,t);s.layers=this.layers,this.add(s);const a=new ri(Hn,Vn,e,t);a.layers=this.layers,this.add(a);const r=new ri(Hn,Vn,e,t);r.layers=this.layers,this.add(r);const o=new ri(Hn,Vn,e,t);o.layers=this.layers,this.add(o);const l=new ri(Hn,Vn,e,t);l.layers=this.layers,this.add(l);const c=new ri(Hn,Vn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ns)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,_),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}}class Sh extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function jl(n,e,t,i){const s=Mh(i);switch(t){case Yc:return n*e;case Io:return n*e/s.components*s.byteLength;case Lo:return n*e/s.components*s.byteLength;case yn:return n*e*2/s.components*s.byteLength;case Do:return n*e*2/s.components*s.byteLength;case Jc:return n*e*3/s.components*s.byteLength;case wi:return n*e*4/s.components*s.byteLength;case ko:return n*e*4/s.components*s.byteLength;case Aa:case Ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ca:case za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wr:case Xr:return Math.max(n,16)*Math.max(e,8)/4;case Vr:case $r:return Math.max(n,8)*Math.max(e,8)/2;case qr:case jr:case Zr:case Yr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kr:case Ia:case Jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case to:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case io:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case no:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case so:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ao:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ro:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case oo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case lo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case co:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case uo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ho:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case po:case mo:case go:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _o:case xo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case La:case yo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mh(n){switch(n){case Zt:case qc:return{byteLength:1,components:1};case ks:case jc:case zi:return{byteLength:2,components:1};case zo:case Po:return{byteLength:2,components:4};case Ci:case Co:case Yt:return{byteLength:4,components:1};case Kc:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ao}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ao);function Md(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function wh(n){const e=new WeakMap;function t(l,c){const d=l.array,u=l.usage,h=d.byteLength,_=n.createBuffer();n.bindBuffer(c,_),n.bufferData(c,d,u),l.onUploadCallback();let f;if(d instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)f=n.HALF_FLOAT;else if(d instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=n.SHORT;else if(d instanceof Uint32Array)f=n.UNSIGNED_INT;else if(d instanceof Int32Array)f=n.INT;else if(d instanceof Int8Array)f=n.BYTE;else if(d instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,d){const u=c.array,h=c.updateRanges;if(n.bindBuffer(d,l),h.length===0)n.bufferSubData(d,0,u);else{h.sort(s);let _=0;for(let f=1;f<h.length;f++){const x=h[_],p=h[f];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++_,h[_]=p)}h.length=_+1;for(let f=0,x=h.length;f<x;f++){const p=h[f];n.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:a,remove:r,update:o}}var Eh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Th=`#ifdef USE_ALPHAHASH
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
#endif`,Ah=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ch=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ph=`#ifdef USE_AOMAP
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
#endif`,Ih=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lh=`#ifdef USE_BATCHING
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
#endif`,Dh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Oh=`#ifdef USE_IRIDESCENCE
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
#endif`,Fh=`#ifdef USE_BUMPMAP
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
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$h=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jh=`#define PI 3.141592653589793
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
} // validated`,Kh=`vec3 transformedNormal = objectNormal;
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
#endif`,Zh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hf=`#ifdef USE_GRADIENTMAP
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
}`,ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_f=`#ifdef USE_ANISOTROPY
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
#endif`,xf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sf=`PhysicalMaterial material;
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
#endif`,Mf=`uniform sampler2D dfgLUT;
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
}`,wf=`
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Af=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,If=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kf=`#if defined( USE_POINTS_UV )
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
#endif`,Nf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ff=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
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
#endif`,Hf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jf=`#ifdef USE_NORMALMAP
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
#endif`,Kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dp=`float getShadowMask() {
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
}`,up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hp=`#ifdef USE_SKINNING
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
#endif`,fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,vp=`#ifdef USE_TRANSMISSION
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tp=`uniform sampler2D t2D;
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`uniform float backgroundBlurriness;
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`#include <common>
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
}`,Ip=`#if DEPTH_PACKING == 3200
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
}`,Lp=`#define DISTANCE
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
}`,Dp=`#define DISTANCE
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Np=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`uniform float scale;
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
}`,Op=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,Bp=`uniform vec3 diffuse;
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
}`,Gp=`#define LAMBERT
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
}`,Hp=`#define LAMBERT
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
}`,Vp=`#define MATCAP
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
}`,Wp=`#define MATCAP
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
}`,$p=`#define NORMAL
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
}`,Xp=`#define NORMAL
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
}`,qp=`#define PHONG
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
}`,jp=`#define PHONG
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
}`,Kp=`#define STANDARD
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
}`,Zp=`#define STANDARD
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
}`,Yp=`#define TOON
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
}`,Jp=`#define TOON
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
}`,Qp=`uniform float size;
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,im=`uniform vec3 color;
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
}`,nm=`uniform float rotation;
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
}`,sm=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:Eh,alphahash_pars_fragment:Th,alphamap_fragment:Ah,alphamap_pars_fragment:Rh,alphatest_fragment:Ch,alphatest_pars_fragment:zh,aomap_fragment:Ph,aomap_pars_fragment:Ih,batching_pars_vertex:Lh,batching_vertex:Dh,begin_vertex:kh,beginnormal_vertex:Nh,bsdfs:Uh,iridescence_fragment:Oh,bumpmap_pars_fragment:Fh,clipping_planes_fragment:Bh,clipping_planes_pars_fragment:Gh,clipping_planes_pars_vertex:Hh,clipping_planes_vertex:Vh,color_fragment:Wh,color_pars_fragment:$h,color_pars_vertex:Xh,color_vertex:qh,common:jh,defaultnormal_vertex:Kh,displacementmap_pars_vertex:Zh,displacementmap_vertex:Yh,emissivemap_fragment:Jh,emissivemap_pars_fragment:Qh,colorspace_fragment:ef,colorspace_pars_fragment:tf,envmap_fragment:nf,envmap_common_pars_fragment:sf,envmap_pars_fragment:af,envmap_pars_vertex:rf,envmap_physical_pars_fragment:_f,envmap_vertex:of,fog_vertex:lf,fog_pars_vertex:cf,fog_fragment:df,fog_pars_fragment:uf,gradientmap_pars_fragment:hf,lightmap_pars_fragment:ff,lights_lambert_fragment:pf,lights_lambert_pars_fragment:mf,lights_pars_begin:gf,lights_toon_fragment:xf,lights_toon_pars_fragment:yf,lights_phong_fragment:vf,lights_phong_pars_fragment:bf,lights_physical_fragment:Sf,lights_physical_pars_fragment:Mf,lights_fragment_begin:wf,lights_fragment_maps:Ef,lights_fragment_end:Tf,lightprobes_pars_fragment:Af,logdepthbuf_fragment:Rf,logdepthbuf_pars_fragment:Cf,logdepthbuf_pars_vertex:zf,logdepthbuf_vertex:Pf,map_fragment:If,map_pars_fragment:Lf,map_particle_fragment:Df,map_particle_pars_fragment:kf,metalnessmap_fragment:Nf,metalnessmap_pars_fragment:Uf,morphinstance_vertex:Of,morphcolor_vertex:Ff,morphnormal_vertex:Bf,morphtarget_pars_vertex:Gf,morphtarget_vertex:Hf,normal_fragment_begin:Vf,normal_fragment_maps:Wf,normal_pars_fragment:$f,normal_pars_vertex:Xf,normal_vertex:qf,normalmap_pars_fragment:jf,clearcoat_normal_fragment_begin:Kf,clearcoat_normal_fragment_maps:Zf,clearcoat_pars_fragment:Yf,iridescence_pars_fragment:Jf,opaque_fragment:Qf,packing:ep,premultiplied_alpha_fragment:tp,project_vertex:ip,dithering_fragment:np,dithering_pars_fragment:sp,roughnessmap_fragment:ap,roughnessmap_pars_fragment:rp,shadowmap_pars_fragment:op,shadowmap_pars_vertex:lp,shadowmap_vertex:cp,shadowmask_pars_fragment:dp,skinbase_vertex:up,skinning_pars_vertex:hp,skinning_vertex:fp,skinnormal_vertex:pp,specularmap_fragment:mp,specularmap_pars_fragment:gp,tonemapping_fragment:_p,tonemapping_pars_fragment:xp,transmission_fragment:yp,transmission_pars_fragment:vp,uv_pars_fragment:bp,uv_pars_vertex:Sp,uv_vertex:Mp,worldpos_vertex:wp,background_vert:Ep,background_frag:Tp,backgroundCube_vert:Ap,backgroundCube_frag:Rp,cube_vert:Cp,cube_frag:zp,depth_vert:Pp,depth_frag:Ip,distance_vert:Lp,distance_frag:Dp,equirect_vert:kp,equirect_frag:Np,linedashed_vert:Up,linedashed_frag:Op,meshbasic_vert:Fp,meshbasic_frag:Bp,meshlambert_vert:Gp,meshlambert_frag:Hp,meshmatcap_vert:Vp,meshmatcap_frag:Wp,meshnormal_vert:$p,meshnormal_frag:Xp,meshphong_vert:qp,meshphong_frag:jp,meshphysical_vert:Kp,meshphysical_frag:Zp,meshtoon_vert:Yp,meshtoon_frag:Jp,points_vert:Qp,points_frag:em,shadow_vert:tm,shadow_frag:im,sprite_vert:nm,sprite_frag:sm};class Vo extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new gd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),a=new an({name:"CubemapFromEquirect",uniforms:as(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:Yn});a.uniforms.tEquirect.value=t;const r=new _t(s,a),o=t.minFilter;return t.minFilter===is&&(t.minFilter=$t),new Ho(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}}class wd{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ho(1,10,null),this._boxMesh=new _t(new En(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===sn||e.mapping===xn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zl(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kl(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ga(n,e,t){return new Vo(n,{minFilter:is,generateMipmaps:e,type:zi,colorSpace:Da,depthBuffer:t})}function ls(n,e,t){return new an({name:n,uniforms:e,vertexShader:Ve.cube_vert,fragmentShader:t,side:Vt,blending:Yn,depthTest:!1,depthWrite:!1})}function Kl(n){return ls(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zl(n){return ls(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const am=256,Yl=256,rm=512;class om{constructor(e){this._cubeMapGenerator=new wd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(So(6/a),16),am),o=Math.min(2*r,Yl),l=2/o,c=2/r,d=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=Ga(r,!1,!1),i.texture.minFilter=$t);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=lm());const h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=r>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===sn||e.mapping===xn?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(So(s),Yl),rm);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ga(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function lm(){return ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const pe={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Mi={basic:{uniforms:Gt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Gt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Gt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Gt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Gt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Gt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Gt([pe.points,pe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Gt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Gt([pe.common,pe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Gt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Gt([pe.sprite,pe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Gt([pe.common,pe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Gt([pe.lights,pe.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Mi.physical={uniforms:Gt([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const va={r:0,b:0,g:0},cm=new tt,Ed=new Oe;Ed.set(-1,0,0,0,1,0,0,0,1);function dm(n,e,t,i,s,a){const r=new Be(0);let o=s===!0?0:1,l,c,d=null,u=0,h=null,_=new WeakMap,f=null;function x(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){const m=S.mapping;(m===sn||m===xn||m===Ea||m===Ta)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(T):S=e.get(S)}return S}function p(T){const S=T.background;let m=_.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},_.set(T,m));const v=T.backgroundBlurriness;if(m.texture!==S||m.version!==S.pmremVersion||m.blurriness!==v){const C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;f===null&&(f=new om(n)),m.renderTarget=f.fromTexture(S,v,m.renderTarget),m.texture!==S&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),S.addEventListener("dispose",m.onTextureDispose),m.texture=S),m.version=S.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function g(T){let S=!1;const m=x(T);m===null?E(r,o):m&&m.isColor&&(E(m,1),S=!0);const v=n.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(T,S){const m=x(S);m&&m.isCubeTexture?(c===void 0&&(c=new _t(new En(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:as(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cm.makeRotationFromEuler(S.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ed),c.material.toneMapped=Ze.getTransfer(m.colorSpace)!==nt,(d!==m||u!==m.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=m,u=m.version,h=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new _t(new Ei(2,2),new an({name:"BackgroundMaterial",uniforms:as(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(m.colorSpace)!==nt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(d!==m||u!==m.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=m,u=m.version,h=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,S){T.getRGB(va,yd(n)),t.buffers.color.setClear(va.r,va.g,va.b,S,a)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),_=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return r},setClearColor:function(T,S=1){r.set(T),o=S,E(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(r,o)},render:g,addToRenderList:y,dispose:b}}function um(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let a=s,r=!1;function o(D,I,P,H,V){let J=!1;const B=u(D,H,P,I);a!==B&&(a=B,c(a.object)),J=_(D,H,P,V),J&&f(D,H,P,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,b(D,I,P,H),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function d(D){return n.deleteVertexArray(D)}function u(D,I,P,H){const V=H.wireframe===!0;let J=i[I.id];J===void 0&&(J={},i[I.id]=J);const B=D.isInstancedMesh===!0?D.id:0;let Q=J[B];Q===void 0&&(Q={},J[B]=Q);let $=Q[P.id];$===void 0&&($={},Q[P.id]=$);let X=$[V];return X===void 0&&(X=h(l()),$[V]=X),X}function h(D){const I=[],P=[],H=[];for(let V=0;V<t;V++)I[V]=0,P[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:H,object:D,attributes:{},index:null}}function _(D,I,P,H){const V=a.attributes,J=I.attributes;let B=0;const Q=P.getAttributes();for(const $ in Q)if(Q[$].location>=0){const re=V[$];let ye=J[$];if(ye===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(ye=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(ye=D.instanceColor)),re===void 0||re.attribute!==ye||ye&&re.data!==ye.data)return!0;B++}return a.attributesNum!==B||a.index!==H}function f(D,I,P,H){const V={},J=I.attributes;let B=0;const Q=P.getAttributes();for(const $ in Q)if(Q[$].location>=0){let re=J[$];re===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(re=D.instanceColor));const ye={};ye.attribute=re,re&&re.data&&(ye.data=re.data),V[$]=ye,B++}a.attributes=V,a.attributesNum=B,a.index=H}function x(){const D=a.newAttributes;for(let I=0,P=D.length;I<P;I++)D[I]=0}function p(D){g(D,0)}function g(D,I){const P=a.newAttributes,H=a.enabledAttributes,V=a.attributeDivisors;P[D]=1,H[D]===0&&(n.enableVertexAttribArray(D),H[D]=1),V[D]!==I&&(n.vertexAttribDivisor(D,I),V[D]=I)}function y(){const D=a.newAttributes,I=a.enabledAttributes;for(let P=0,H=I.length;P<H;P++)I[P]!==D[P]&&(n.disableVertexAttribArray(P),I[P]=0)}function E(D,I,P,H,V,J,B){B===!0?n.vertexAttribIPointer(D,I,P,V,J):n.vertexAttribPointer(D,I,P,H,V,J)}function b(D,I,P,H){x();const V=H.attributes,J=P.getAttributes(),B=I.defaultAttributeValues;for(const Q in J){const $=J[Q];if($.location>=0){let X=V[Q];if(X===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(X=D.instanceColor)),X!==void 0){const re=X.normalized,ye=X.itemSize,ke=e.get(X);if(ke===void 0)continue;const Z=ke.buffer,me=ke.type,Se=ke.bytesPerElement,Ce=me===n.INT||me===n.UNSIGNED_INT||X.gpuType===Co;if(X.isInterleavedBufferAttribute){const ge=X.data,Fe=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,yt=X.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let ze=0;ze<$.locationSize;ze++)g($.location+ze,ge.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ze=0;ze<$.locationSize;ze++)p($.location+ze);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ze=0;ze<$.locationSize;ze++)E($.location+ze,ye/$.locationSize,me,re,Fe*Se,(yt+ye/$.locationSize*ze)*Se,Ce)}else{if(X.isInstancedBufferAttribute){for(let ge=0;ge<$.locationSize;ge++)g($.location+ge,X.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ge=0;ge<$.locationSize;ge++)p($.location+ge);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ge=0;ge<$.locationSize;ge++)E($.location+ge,ye/$.locationSize,me,re,ye*Se,ye/$.locationSize*ge*Se,Ce)}}else if(B!==void 0){const re=B[Q];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv($.location,re);break;case 3:n.vertexAttrib3fv($.location,re);break;case 4:n.vertexAttrib4fv($.location,re);break;default:n.vertexAttrib1fv($.location,re)}}}}y()}function T(){C();for(const D in i){const I=i[D];for(const P in I){const H=I[P];for(const V in H){const J=H[V];for(const B in J)d(J[B].object),delete J[B];delete H[V]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;const I=i[D.id];for(const P in I){const H=I[P];for(const V in H){const J=H[V];for(const B in J)d(J[B].object),delete J[B];delete H[V]}}delete i[D.id]}function m(D){for(const I in i){const P=i[I];for(const H in P){const V=P[H];if(V[D.id]===void 0)continue;const J=V[D.id];for(const B in J)d(J[B].object),delete J[B];delete V[D.id]}}}function v(D){for(const I in i){const P=i[I],H=D.isInstancedMesh===!0?D.id:0,V=P[H];if(V!==void 0){for(const J in V){const B=V[J];for(const Q in B)d(B[Q].object),delete B[Q];delete V[J]}delete P[H],Object.keys(P).length===0&&delete i[I]}}}function C(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function hm(n,e,t){let i;function s(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let h=0;for(let _=0;_<d;_++)h+=c[_];t.update(h,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function fm(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(m){return!(m!==wi&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){const v=m===zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Zt&&m!==Yt&&!v&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(Ne("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:_,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:b,maxSamples:T,samples:S}}function pm(n){const e=this;let t=null,i=0,s=!1,a=!1;const r=new en,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const _=u.length!==0||h||i!==0||s;return s=h,i=u.length,_},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,_){const f=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||f===null||f.length===0||a&&!p)a?d(null):c();else{const y=a?0:i,E=y*4;let b=g.clippingState||null;l.value=b,b=d(f,h,E,_);for(let T=0;T!==E;++T)b[T]=t[T];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,_,f){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=l.value,f!==!0||p===null){const g=_+x*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,b=_;E!==x;++E,b+=4)r.copy(u[E]).applyMatrix4(y,o),r.normal.toArray(p,b),p[b+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}const Jl=256,mm=3,gm=20,Td=256,Ad=16,_m=3,xm=new N,ym=new Be;class Ha{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){const{size:r=256,position:o=xm}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,h=l.autoClearColor,_=l.autoClearDepth,f=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(ym));const p=new Ho(i,s,d);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=_,l.autoClearStencil=f,e.background=x,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jl,So(e))}_fromTexture(e,t){e.mapping===sn||e.mapping===xn?this._setSize(e.image.length===0?Jl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Ga(e,!1,!1),i=Math.log2(e)-mm;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ga(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=vm(),this._integrationMaterial=bm());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Ad);for(let r=0;r<=i;r++){const o=Ha.lodToRoughness(r,i);if(r>i-_m)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Td*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sm());const i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}}function vm(){return ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Td}u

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
	`)}function bm(){return ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ad}},`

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
	`)}function Sm(){return ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gm}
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
	`)}function Mm(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,_=!1){return h==null?null:_?r(h):a(h)}function a(h){if(h&&h.isTexture){const _=h.mapping;if(_===Ea||_===Ta)if(e.has(h)){const f=e.get(h).texture;return o(f,h.mapping)}else{const f=h.image;if(f&&f.height>0){const x=new Vo(f.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const _=h.mapping,f=_===Ea||_===Ta,x=_===sn||_===xn;if(f||x){let p=t.get(h);const g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Ha(n)),p=f?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const y=h.image;return f&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Ha(n)),p=f?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",d),p.texture):null}}}return h}function o(h,_){return _===Ea?h.mapping=sn:_===Ta&&(h.mapping=xn),h}function l(h){let _=0;const f=6;for(let x=0;x<f;x++)h[x]!==void 0&&_++;return _===f}function c(h){const _=h.target;_.removeEventListener("dispose",c);const f=e.get(_);f!==void 0&&(e.delete(_),f.dispose())}function d(h){const _=h.target;_.removeEventListener("dispose",d);const f=t.get(_);f!==void 0&&(t.delete(_),f.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function wm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Hi("WebGLRenderer: "+i+" extension not supported."),s}}}function Em(n,e,t,i){const s={},a=new WeakMap,r=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id],r.unregister(f);const x=a.get(f);x&&(e.remove(x),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),t.memory.geometries++),x}function d(f){const x=f.attributes;for(const p in x)e.update(x[p],n.ARRAY_BUFFER)}function u(f){const x=f.index,p=f.attributes.position;let g=0;if(p===void 0)return;const y=x!==null?x.count:p.count-1,E=p.count>=65535?dd:cd,b=new E(Math.ceil(y/3)*6,1),T=b.array;if(x!==null){const m=x.array;g=x.version;for(let v=0,C=0;v<y;v+=3){const R=m[v+0],D=m[v+1],I=m[v+2];T[C++]=R,T[C++]=D,T[C++]=D,T[C++]=I,T[C++]=I,T[C++]=R}}else{g=p.version;for(let m=0,v=0;m<y;m+=3){const C=m+0,R=m+1,D=m+2;T[v++]=C,T[v++]=R,T[v++]=R,T[v++]=D,T[v++]=D,T[v++]=C}}b.version=g;const S=a.get(f);S&&e.remove(S),a.set(f,b)}function h(f){const x=a.get(f);if(x){const p=f.index;p!==null&&x.version<p.version&&u(f)}else u(f);return a.get(f)}function _(){for(const f in s){const x=s[f].deref();x!==void 0&&l(x)}}return{get:c,update:d,getWireframeAttribute:h,dispose:_}}function Tm(n,e,t){let i;function s(u){i=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,h){n.drawElements(i,h,a,u*r),t.update(h,i,1)}function c(u,h,_){_!==0&&(n.drawElementsInstanced(i,h,a,u*r,_),t.update(h,i,_))}function d(u,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,u,0,_);let x=0;for(let p=0;p<_;p++)x+=h[p];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Am(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Qe("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Rm(n,e,t){const i=new WeakMap,s=new lt;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let R=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var _=R;h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let b=0;f===!0&&(b=1),x===!0&&(b=2),p===!0&&(b=3);let T=o.attributes.position.count*b,S=1;T>e.maxTextureSize&&(S=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const m=new Float32Array(T*S*4*u),v=new rd(m,T,S,u);v.type=Yt,v.needsUpdate=!0;const C=b*4;for(let D=0;D<u;D++){const I=g[D],P=y[D],H=E[D],V=T*S*4*D;for(let J=0;J<I.count;J++){const B=J*C;f===!0&&(s.fromBufferAttribute(I,J),m[V+B+0]=s.x,m[V+B+1]=s.y,m[V+B+2]=s.z,m[V+B+3]=0),x===!0&&(s.fromBufferAttribute(P,J),m[V+B+4]=s.x,m[V+B+5]=s.y,m[V+B+6]=s.z,m[V+B+7]=0),p===!0&&(s.fromBufferAttribute(H,J),m[V+B+8]=s.x,m[V+B+9]=s.y,m[V+B+10]=s.z,m[V+B+11]=H.itemSize===4?s.w:1)}}h={count:u,texture:v,size:new De(T,S)},i.set(o,h),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let p=0;p<c.length;p++)f+=c[p];const x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:a}}function Cm(n,e,t,i,s){let a=new WeakMap;function r(c){const d=s.render.frame,u=c.geometry,h=e.get(c,u);if(a.get(h)!==d&&(e.update(h),a.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){const _=c.skeleton;a.get(_)!==d&&(_.update(),a.set(_,d))}return h}function o(){a=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}const zm={[Bc]:"LINEAR_TONE_MAPPING",[Gc]:"REINHARD_TONE_MAPPING",[Hc]:"CINEON_TONE_MAPPING",[Ro]:"ACES_FILMIC_TONE_MAPPING",[Wc]:"AGX_TONE_MAPPING",[$c]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function Pm(n,e,t,i,s,a){const r=new Ai(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new It;d.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new xt([0,2,0,0,2,0],2));const u=new mh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new _t(d,u),_=new Sd(-1,1,1,-1,0,1);let f=null,x=null,p=!1,g,y=null,E=[],b=!1,T=performance.now();this.setSize=function(S,m){r.setSize(S,m),o!==null&&o.setSize(S,m),l!==null&&l.setSize(S,m);for(let v=0;v<E.length;v++){const C=E[v];C.setSize&&C.setSize(S,m)}},this.setEffects=function(S){E=S,b=E.length>0&&E[0].isRenderPass===!0;const m=r.width,v=r.height;E.length>0&&o===null&&(o=new Ai(m,v,{type:zi,depthBuffer:!1,stencilBuffer:!1}),l=new Ai(m,v,{type:zi,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&E.some(R=>R.needsDepthTexture===!0);C!==(r.depthTexture!==null)&&(C===!0&&c===null&&(c=new ss(m,v),a===!0&&(c.format=Fi,c.type=ns)),r.dispose(),r.depthTexture=C?c:null,r.resolveDepthBuffer=C,r.storeMultisampledDepthBuffer=C);for(let R=0;R<E.length;R++){const D=E[R];D.setSize&&D.setSize(m,v),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,m){if(p||S.toneMapping===Vi&&E.length===0)return!1;if(y=m,m!==null){const v=m.width,C=m.height;(r.width!==v||r.height!==C)&&this.setSize(v,C)}return b===!1&&S.setRenderTarget(r),g=S.toneMapping,S.toneMapping=Vi,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=g,p=!0;const m=performance.now(),v=(m-T)/1e3;T=m;let C=r,R=o;for(let D=0;D<E.length;D++){const I=E[D];I.enabled!==!1&&(I.render(S,R,C,v),I.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(f!==S.outputColorSpace||x!==S.toneMapping){f=S.outputColorSpace,x=S.toneMapping,u.defines={},Ze.getTransfer(f)===nt&&(u.defines.SRGB_TRANSFER="");const D=zm[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(y),S.render(h,_),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}const Rd=new Ot,Cd=new ss(1,1),zd=new _d(1),Pd=new rd,Id=new Bu,Ld=new gd,Ql=[],ec=[],tc=new Float32Array(16),ic=new Float32Array(9),nc=new Float32Array(4);function cs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=Ql[s];if(a===void 0&&(a=new Float32Array(s),Ql[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Et(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qa(n,e){let t=ec[e];t===void 0&&(t=new Int32Array(e),ec[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Im(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Lm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2fv(this.addr,e),Et(t,e)}}function Dm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;n.uniform3fv(this.addr,e),Et(t,e)}}function km(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4fv(this.addr,e),Et(t,e)}}function Nm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,i))return;nc.set(i),n.uniformMatrix2fv(this.addr,!1,nc),Et(t,i)}}function Um(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,i))return;ic.set(i),n.uniformMatrix3fv(this.addr,!1,ic),Et(t,i)}}function Om(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,i))return;tc.set(i),n.uniformMatrix4fv(this.addr,!1,tc),Et(t,i)}}function Fm(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Bm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2iv(this.addr,e),Et(t,e)}}function Gm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3iv(this.addr,e),Et(t,e)}}function Hm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4iv(this.addr,e),Et(t,e)}}function Vm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Wm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2uiv(this.addr,e),Et(t,e)}}function $m(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3uiv(this.addr,e),Et(t,e)}}function Xm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4uiv(this.addr,e),Et(t,e)}}function ja(n){return n.version===0&&(n.compareFunction=td,n.needsUpdate=!0),n}function qm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=ja(Cd):a=Rd,t.setTexture2D(e||a,s)}function jm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Id,s)}function Km(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ja(zd):a=Ld,t.setTextureCube(e||a,s)}function Zm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Pd,s)}function Ym(n){switch(n){case 5126:return Im;case 35664:return Lm;case 35665:return Dm;case 35666:return km;case 35674:return Nm;case 35675:return Um;case 35676:return Om;case 5124:case 35670:return Fm;case 35667:case 35671:return Bm;case 35668:case 35672:return Gm;case 35669:case 35673:return Hm;case 5125:return Vm;case 36294:return Wm;case 36295:return $m;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Zm}}function Jm(n,e){n.uniform1fv(this.addr,e)}function Qm(n,e){const t=cs(e,this.size,2);n.uniform2fv(this.addr,t)}function e0(n,e){const t=cs(e,this.size,3);n.uniform3fv(this.addr,t)}function t0(n,e){const t=cs(e,this.size,4);n.uniform4fv(this.addr,t)}function i0(n,e){const t=cs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function n0(n,e){const t=cs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function s0(n,e){const t=cs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function a0(n,e){n.uniform1iv(this.addr,e)}function r0(n,e){n.uniform2iv(this.addr,e)}function o0(n,e){n.uniform3iv(this.addr,e)}function l0(n,e){n.uniform4iv(this.addr,e)}function c0(n,e){n.uniform1uiv(this.addr,e)}function d0(n,e){n.uniform2uiv(this.addr,e)}function u0(n,e){n.uniform3uiv(this.addr,e)}function h0(n,e){n.uniform4uiv(this.addr,e)}function f0(n,e,t){const i=this.cache,s=e.length,a=qa(t,s);wt(i,a)||(n.uniform1iv(this.addr,a),Et(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=ja(Cd):r=Rd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function p0(n,e,t){const i=this.cache,s=e.length,a=qa(t,s);wt(i,a)||(n.uniform1iv(this.addr,a),Et(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Id,a[r])}function m0(n,e,t){const i=this.cache,s=e.length,a=qa(t,s);wt(i,a)||(n.uniform1iv(this.addr,a),Et(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ja(zd):r=Ld;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function g0(n,e,t){const i=this.cache,s=e.length,a=qa(t,s);wt(i,a)||(n.uniform1iv(this.addr,a),Et(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Pd,a[r])}function _0(n){switch(n){case 5126:return Jm;case 35664:return Qm;case 35665:return e0;case 35666:return t0;case 35674:return i0;case 35675:return n0;case 35676:return s0;case 5124:case 35670:return a0;case 35667:case 35671:return r0;case 35668:case 35672:return o0;case 35669:case 35673:return l0;case 5125:return c0;case 36294:return d0;case 36295:return u0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}class x0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ym(t.type)}}class y0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_0(t.type)}}class v0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],i)}}}const Ar=/(\w+)(\])?(\[|\.)?/g;function sc(n,e){n.seq.push(e),n.map[e.id]=e}function b0(n,e,t){const i=n.name,s=i.length;for(Ar.lastIndex=0;;){const a=Ar.exec(i),r=Ar.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){sc(t,c===void 0?new x0(o,n,e):new y0(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new v0(o),sc(t,u)),t=u}}}class Pa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);b0(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function ac(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const S0=37297;let M0=0;function w0(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const rc=new Oe;function E0(n){Ze._getMatrix(rc,Ze.workingColorSpace,n);const e=`mat3( ${rc.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case ka:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function oc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+w0(n.getShaderSource(e),o)}else return a}function T0(n,e){const t=E0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const A0={[Bc]:"Linear",[Gc]:"Reinhard",[Hc]:"Cineon",[Ro]:"ACESFilmic",[Wc]:"AgX",[$c]:"Neutral",[Vc]:"Custom"};function R0(n,e){const t=A0[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ba=new N;function C0(){Ze.getLuminanceCoefficients(ba);const n=ba.x.toFixed(4),e=ba.y.toFixed(4),t=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function P0(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function I0(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Rs(n){return n!==""}function lc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const L0=/^[ \t]*#include +<([\w\d./]+)>/gm;function wo(n){return n.replace(L0,D0)}function D0(n,e){const t=Ve[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wo(t)}const k0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dc(n){return n.replace(k0,N0)}function N0(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function uc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const U0={[wa]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function O0(n){return U0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const F0={[xn]:"ENVMAP_MODE_REFRACTION"};function B0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":F0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const G0={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[yu]:"ENVMAP_BLENDING_MIX",[vu]:"ENVMAP_BLENDING_ADD"};function H0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":G0[n.combine]||"ENVMAP_BLENDING_NONE"}function V0(n,e,t,i){const s=n.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=O0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=B0(t),u=H0(t),h=z0(t),_=P0(a),f=s.createProgram();let x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Rs).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Rs).join(`
`),p.length>0&&(p+=`
`)):(x=[uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),p=[uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Vi?R0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,T0("linearToOutputTexel",t.outputColorSpace),C0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rs).join(`
`)),r=wo(r),r=lc(r,t),r=cc(r,t),o=wo(o),o=lc(o,t),o=cc(o,t),r=dc(r),o=dc(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=g+x+r,E=g+p+o,b=ac(s,s.VERTEX_SHADER,y),T=ac(s,s.FRAGMENT_SHADER,E);s.attachShader(f,b),s.attachShader(f,T),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function S(R){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(f)||"",I=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(T)||"",H=D.trim(),V=I.trim(),J=P.trim();let B=!0,Q=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,b,T);else{const $=oc(s,b,"vertex"),X=oc(s,T,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+$+`
`+X)}else H!==""?Ne("WebGLProgram: Program Info Log:",H):(V===""||J==="")&&(Q=!1);Q&&(R.diagnostics={runnable:B,programLog:H,vertexShader:{log:V,prefix:x},fragmentShader:{log:J,prefix:p}})}s.deleteShader(b),s.deleteShader(T),m=new Pa(s,f),v=I0(s,f)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(f,S0)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M0++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=T,this}let W0=0;class $0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new X0(e),t.set(e,i)),i}}class X0{constructor(e){this.id=W0++,this.code=e,this.usedTimes=0}}function q0(n){return n===yn||n===Ia||n===La}function j0(n,e,t,i,s,a){const r=new od,o=new $0,l=new Set,c=[],d=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){return l.add(m),m===0?"uv":`uv${m}`}function f(m,v,C,R,D,I){const P=R.fog,H=D.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,J=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=e.get(m.envMap||V,J),Q=h[m.type];let $=i.precision;m.precision!==null&&($=i.getMaxPrecision(m.precision),$!==m.precision&&Ne("WebGLProgram.getParameters:",m.precision,"not supported, using",$,"instead."));const X=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,re=X!==void 0?X.length:0;let ye=0;H.morphAttributes.position!==void 0&&(ye=1),H.morphAttributes.normal!==void 0&&(ye=2),H.morphAttributes.color!==void 0&&(ye=3);let ke,Z,me,Se;if(Q){const fe=Mi[Q];ke=fe.vertexShader,Z=fe.fragmentShader}else{ke=m.vertexShader,Z=m.fragmentShader;const fe=o.getVertexShaderStage(m),He=o.getFragmentShaderStage(m);o.update(m,fe,He),me=fe.id,Se=He.id}const Ce=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Fe=D.isInstancedMesh===!0,yt=D.isBatchedMesh===!0,ze=!!m.map,it=!!m.matcap,ct=!!B,Xe=ct&&B.isPMREMTexture===!0,At=!!m.aoMap,pt=!!m.lightMap,ei=!!m.bumpMap&&m.wireframe===!1,dt=!!m.normalMap,oi=!!m.displacementMap,Rt=!!m.emissiveMap,qt=!!m.metalnessMap,ti=!!m.roughnessMap,ii=m.anisotropy>0,k=m.clearcoat>0,ni=m.diffuseRoughness>0,ut=m.dispersion>0,ht=m.retroreflectivity>0,oe=m.iridescence>0,St=m.sheen>0,Pe=m.transmission>0,Ue=ii&&!!m.anisotropyMap,A=k&&!!m.clearcoatMap,M=k&&!!m.clearcoatNormalMap,O=k&&!!m.clearcoatRoughnessMap,ee=ni&&!!m.diffuseRoughnessMap,Y=oe&&!!m.iridescenceMap,se=oe&&!!m.iridescenceThicknessMap,le=St&&!!m.sheenColorMap,j=St&&!!m.sheenRoughnessMap,K=!!m.specularMap,ae=!!m.specularColorMap,be=!!m.specularIntensityMap,z=Pe&&!!m.transmissionMap,q=Pe&&!!m.thicknessMap,te=!!m.gradientMap,ne=!!m.alphaMap,ue=m.alphaTest>0,he=!!m.alphaHash,Ie=!!m.extensions;let ie=Vi;m.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ie=n.toneMapping);const Ge=Xe?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Te={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:ke,fragmentShader:Z,defines:m.defines,customVertexShaderID:me,customFragmentShaderID:Se,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:$,batching:yt,batchingColor:yt&&D._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&D.instanceColor!==null,instancingMorph:Fe&&D.morphTexture!==null,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ze,matcap:it,envMap:ct,envMapMode:ct&&B.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Ge.length-1:null,envMapSize:Xe?Ge[0].width:null,aoMap:At,lightMap:pt,bumpMap:ei,normalMap:dt,displacementMap:oi,emissiveMap:Rt,normalMapObjectSpace:dt&&m.normalMapType===Mu,normalMapTangentSpace:dt&&m.normalMapType===vo,packedNormalMap:dt&&m.normalMapType===vo&&q0(m.normalMap.format),metalnessMap:qt,roughnessMap:ti,anisotropy:ii,anisotropyMap:Ue,clearcoat:k,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:O,diffuseRoughness:ni,diffuseRoughnessMap:ee,dispersion:ut,retroreflection:ht,iridescence:oe,iridescenceMap:Y,iridescenceThicknessMap:se,sheen:St,sheenColorMap:le,sheenRoughnessMap:j,specularMap:K,specularColorMap:ae,specularIntensityMap:be,transmission:Pe,transmissionMap:z,thicknessMap:q,gradientMap:te,opaque:m.transparent===!1&&m.blending===Is&&m.alphaToCoverage===!1,alphaMap:ne,alphaTest:ue,alphaHash:he,combine:m.combine,mapUv:ze&&_(m.map.channel),aoMapUv:At&&_(m.aoMap.channel),lightMapUv:pt&&_(m.lightMap.channel),bumpMapUv:ei&&_(m.bumpMap.channel),normalMapUv:dt&&_(m.normalMap.channel),displacementMapUv:oi&&_(m.displacementMap.channel),emissiveMapUv:Rt&&_(m.emissiveMap.channel),metalnessMapUv:qt&&_(m.metalnessMap.channel),roughnessMapUv:ti&&_(m.roughnessMap.channel),anisotropyMapUv:Ue&&_(m.anisotropyMap.channel),clearcoatMapUv:A&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&_(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&_(m.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:se&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:le&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:j&&_(m.sheenRoughnessMap.channel),specularMapUv:K&&_(m.specularMap.channel),specularColorMapUv:ae&&_(m.specularColorMap.channel),specularIntensityMapUv:be&&_(m.specularIntensityMap.channel),transmissionMapUv:z&&_(m.transmissionMap.channel),thicknessMapUv:q&&_(m.thicknessMap.channel),alphaMapUv:ne&&_(m.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(dt||ii),vertexNormals:!!H.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(ze||ne),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||H.attributes.normal===void 0&&dt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ye,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(fe=>fe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:ze&&m.map.isVideoTexture===!0&&Ze.getTransfer(m.map.colorSpace)===nt,decodeVideoTextureEmissive:Rt&&m.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(m.emissiveMap.colorSpace)===nt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===mi,flipSided:m.side===Vt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ie&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&m.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function x(m){const v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(const C in m.defines)v.push(C),v.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(p(v,m),g(v,m)),v.push(m.customProgramCacheKey),v.join()}function p(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function g(m,v){r.disableAll(),v.instancing&&r.enable(0),v.instancingColor&&r.enable(1),v.instancingMorph&&r.enable(2),v.matcap&&r.enable(3),v.envMap&&r.enable(4),v.normalMapObjectSpace&&r.enable(5),v.normalMapTangentSpace&&r.enable(6),v.clearcoat&&r.enable(7),v.iridescence&&r.enable(8),v.alphaTest&&r.enable(9),v.vertexColors&&r.enable(10),v.vertexAlphas&&r.enable(11),v.vertexUv1s&&r.enable(12),v.vertexUv2s&&r.enable(13),v.vertexUv3s&&r.enable(14),v.vertexTangents&&r.enable(15),v.anisotropy&&r.enable(16),v.alphaHash&&r.enable(17),v.batching&&r.enable(18),v.dispersion&&r.enable(19),v.retroreflection&&r.enable(24),v.diffuseRoughness&&r.enable(25),v.batchingColor&&r.enable(20),v.gradientMap&&r.enable(21),v.packedNormalMap&&r.enable(22),v.vertexNormals&&r.enable(23),m.push(r.mask),r.disableAll(),v.fog&&r.enable(0),v.useFog&&r.enable(1),v.flatShading&&r.enable(2),v.logarithmicDepthBuffer&&r.enable(3),v.reversedDepthBuffer&&r.enable(4),v.skinning&&r.enable(5),v.morphTargets&&r.enable(6),v.morphNormals&&r.enable(7),v.morphColors&&r.enable(8),v.premultipliedAlpha&&r.enable(9),v.shadowMapEnabled&&r.enable(10),v.doubleSided&&r.enable(11),v.flipSided&&r.enable(12),v.useDepthPacking&&r.enable(13),v.dithering&&r.enable(14),v.transmission&&r.enable(15),v.sheen&&r.enable(16),v.opaque&&r.enable(17),v.pointsUvs&&r.enable(18),v.decodeVideoTexture&&r.enable(19),v.decodeVideoTextureEmissive&&r.enable(20),v.alphaToCoverage&&r.enable(21),v.numLightProbeGrids>0&&r.enable(22),v.hasPositionAttribute&&r.enable(23),m.push(r.mask)}function y(m){const v=h[m.type];let C;if(v){const R=Mi[v];C=hh.clone(R.uniforms)}else C=m.uniforms;return C}function E(m,v){let C=d.get(v);return C!==void 0?++C.usedTimes:(C=new V0(n,v,m,s),c.push(C),d.set(v,C)),C}function b(m){if(--m.usedTimes===0){const v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),d.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function S(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:y,acquireProgram:E,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:S}}function K0(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function Z0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function hc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function fc(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(h){let _=0;return h.isInstancedMesh&&(_+=2),h.isSkinnedMesh&&(_+=1),_}function o(h,_,f,x,p,g){let y=n[e];return y===void 0?(y={id:h.id,object:h,geometry:_,material:f,materialVariant:r(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:g},n[e]=y):(y.id=h.id,y.object=h,y.geometry=_,y.material=f,y.materialVariant=r(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=p,y.group=g),e++,y}function l(h,_,f,x,p,g,y){y.reversedDepth===!0&&(p=-p);const E=o(h,_,f,x,p,g);f.transmission>0?i.push(E):f.transparent===!0?s.push(E):t.push(E)}function c(h,_,f,x,p,g){const y=o(h,_,f,x,p,g);f.transmission>0?i.unshift(y):f.transparent===!0?s.unshift(y):t.unshift(y)}function d(h,_){t.length>1&&t.sort(h||Z0),i.length>1&&i.sort(_||hc),s.length>1&&s.sort(_||hc)}function u(){for(let h=e,_=n.length;h<_;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:u,sort:d}}function Y0(){let n=new WeakMap;function e(i,s){const a=n.get(i);let r;return a===void 0?(r=new fc,n.set(i,[r])):s>=a.length?(r=new fc,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function J0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Be};break;case"SpotLight":t={position:new N,direction:new N,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function Q0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let eg=0;function tg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ig(n){const e=new J0,t=Q0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,a=new tt,r=new tt;function o(c){let d=0,u=0,h=0,_=0,f=0,x=0,p=0,g=0,y=0,E=0,b=0,T=0,S=0,m=0,v=0,C=0;c.sort(tg);for(let D=0,I=c.length;D<I;D++){const P=c[D],H=P.color,V=P.intensity,J=P.distance;let B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===yn?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=H.r*V,u+=H.g*V,h+=H.b*V;else if(P.isSunLight){const Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,X=t.get(P);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[f]=X,i.sunShadowMap[f]=B;const re=$.getViewportCount();for(let ye=0;ye<re;ye++)i.sunShadowMatrix[x+ye]=$.getMatrix(ye),i.sunShadowCascade[x+ye]=$._cascadeData[ye];x+=re,f++}i.sun[_]=Q,_++}else if(P.isDirectionalLight){const Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,X=t.get(P);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=P.shadow.matrix,T++}i.directional[p]=Q,p++}else if(P.isSpotLight){const Q=e.get(P);Q.position.setFromMatrixPosition(P.matrixWorld),Q.color.copy(H).multiplyScalar(V),Q.distance=J,Q.coneCos=Math.cos(P.angle),Q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Q.decay=P.decay,i.spot[y]=Q;const $=P.shadow;if(P.map&&(i.spotLightMap[v]=P.map,v++,$.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[y]=$.matrix,P.castShadow){const X=t.get(P);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,i.spotShadow[y]=X,i.spotShadowMap[y]=B,m++}y++}else if(P.isRectAreaLight){const Q=e.get(P);Q.color.copy(H).multiplyScalar(V),Q.halfWidth.set(P.width*.5,0,0),Q.halfHeight.set(0,P.height*.5,0),i.rectArea[E]=Q,E++}else if(P.isPointLight){const Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),Q.distance=P.distance,Q.decay=P.decay,P.castShadow){const $=P.shadow,X=t.get(P);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,X.shadowCameraNear=$.camera.near,X.shadowCameraFar=$.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=P.shadow.matrix,S++}i.point[g]=Q,g++}else if(P.isHemisphereLight){const Q=e.get(P);Q.skyColor.copy(P.color).multiplyScalar(V),Q.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[b]=Q,b++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;const R=i.hash;(R.sunLength!==_||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==E||R.hemiLength!==b||R.numSunShadows!==f||R.numDirectionalShadows!==T||R.numPointShadows!==S||R.numSpotShadows!==m||R.numSpotMaps!==v)&&(i.sun.length=_,i.directional.length=p,i.spot.length=y,i.rectArea.length=E,i.point.length=g,i.hemi.length=b,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+v-C,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=C,R.sunLength=_,R.directionalLength=p,R.pointLength=g,R.spotLength=y,R.rectAreaLength=E,R.hemiLength=b,R.numSunShadows=f,R.numDirectionalShadows=T,R.numPointShadows=S,R.numSpotShadows=m,R.numSpotMaps=v,i.version=eg++)}function l(c,d){let u=0,h=0,_=0,f=0,x=0,p=0;const g=d.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){const b=c[y];if(b.isSunLight){const T=i.sun[u];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),u++}else if(b.isDirectionalLight){const T=i.directional[h];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),h++}else if(b.isSpotLight){const T=i.spot[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(b.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),r.identity(),a.copy(b.matrixWorld),a.premultiply(g),r.extractRotation(a),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),x++}else if(b.isPointLight){const T=i.point[_];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),_++}else if(b.isHemisphereLight){const T=i.hemi[p];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function pc(n){const e=new ig(n),t=[],i=[],s=[];function a(u){d.camera=u,t.length=0,i.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function ng(n){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new pc(n),e.set(s,[o])):a>=r.length?(o=new pc(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ag=`uniform sampler2D shadow_pass;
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
}`,rg=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],og=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],mc=new tt,bs=new N,Rr=new N;function lg(n,e,t){let i=new Us;const s=new De,a=new De,r=new lt,o=new gh,l=new _h,c={},d=t.maxTextureSize,u={[nn]:Vt,[Vt]:nn,[mi]:mi},h=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:sg,fragmentShader:ag}),_=h.clone();_.defines.HORIZONTAL_PASS=1;const f=new It;f.setAttribute("position",new _i(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new _t(f,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let g=this.type;this.render=function(S,m,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Nc&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wa);const C=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Yn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const P=g!==this.type;P&&m.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(V=>V.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,V=S.length;H<V;H++){const J=S[H],B=J.shadow;if(B===void 0){Ne("WebGLShadowMap:",J,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const Q=B.getFrameExtents();s.multiply(Q),a.copy(B.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/Q.x),s.x=a.x*Q.x,B.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/Q.y),s.y=a.y*Q.y,B.mapSize.y=a.y));const $=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=$,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===As){if(J.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ai(s.x,s.y,{format:yn,type:zi,minFilter:$t,magFilter:$t,generateMipmaps:!1}),B.map.texture.name=J.name+".shadowMap",B.map.depthTexture=new ss(s.x,s.y,Yt),B.map.depthTexture.name=J.name+".shadowMapDepth",B.map.depthTexture.format=Xi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=gt,B.map.depthTexture.magFilter=gt}else J.isPointLight?(B.map=new Vo(s.x),B.map.depthTexture=new _d(s.x,Ci)):(B.map=new Ai(s.x,s.y),B.map.depthTexture=new ss(s.x,s.y,Ci)),B.map.depthTexture.name=J.name+".shadowMap",B.map.depthTexture.format=Xi,this.type===wa?(B.map.depthTexture.compareFunction=$?ed:Qc,B.map.depthTexture.minFilter=$t,B.map.depthTexture.magFilter=$t):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=gt,B.map.depthTexture.magFilter=gt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const X=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();J.isPointLight!==!0&&B.updateMatrices(J,v);const re=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:v.layers;for(let ye=0;ye<X;ye++){const ke=B.getCamera(ye);if(J.isPointLight){const Z=B.camera,me=B.matrix,Se=J.distance||Z.far;Se!==Z.far&&(Z.far=Se,Z.updateProjectionMatrix()),bs.setFromMatrixPosition(J.matrixWorld),Z.position.copy(bs),Rr.copy(Z.position),Rr.add(rg[ye]),Z.up.copy(og[ye]),Z.lookAt(Rr),Z.updateMatrixWorld(),me.makeTranslation(-bs.x,-bs.y,-bs.z),mc.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(mc,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ye),n.clear();else{ye===0&&(n.setRenderTarget(B.map),n.clear());const Z=B.getViewport(ye);r.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),I.viewport(r)}i=B.getFrustum(ye),b(m,v,ke,J,re,this.type)}B.isPointLightShadow!==!0&&this.type===As&&y(B,v),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(C,R,D)};function y(S,m){const v=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,_.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,_.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ai(s.x,s.y,{format:yn,type:zi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(m,null,v,h,x,null),_.uniforms.shadow_pass.value=S.mapPass.texture,_.uniforms.resolution.value.set(S.map.width,S.map.height),_.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(m,null,v,_,x,null)}function E(S,m,v,C){let R=null;const D=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=v.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const I=R.uuid,P=m.uuid;let H=c[I];H===void 0&&(H={},c[I]=H);let V=H[P];V===void 0&&(V=R.clone(),H[P]=V,m.addEventListener("dispose",T)),R=V}if(R.visible=m.visible,R.wireframe=m.wireframe,C===As?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:u[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const I=n.properties.get(R);I.light=v}return R}function b(S,m,v,C,R,D){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===As)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);const H=e.update(S),V=S.material;if(Array.isArray(V)){const J=H.groups;for(let B=0,Q=J.length;B<Q;B++){const $=J[B],X=V[$.materialIndex];if(X&&X.visible){const re=E(S,X,C,D);S.onBeforeShadow(n,S,m,v,H,re,$),n.renderBufferDirect(v,null,H,re,S,$),S.onAfterShadow(n,S,m,v,H,re,$)}}}else if(V.visible){const J=E(S,V,C,D);S.onBeforeShadow(n,S,m,v,H,J,null),n.renderBufferDirect(v,null,H,J,S,null),S.onAfterShadow(n,S,m,v,H,J,null)}}const P=S.children;for(let H=0,V=P.length;H<V;H++)b(P[H],m,v,C,R,D)}function T(S){S.target.removeEventListener("dispose",T);for(const v in c){const C=c[v],R=S.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function cg(n,e){function t(){let z=!1;const q=new lt;let te=null;const ne=new lt(0,0,0,0);return{setMask:function(ue){te!==ue&&!z&&(n.colorMask(ue,ue,ue,ue),te=ue)},setLocked:function(ue){z=ue},setClear:function(ue,he,Ie,ie,Ge){Ge===!0&&(ue*=ie,he*=ie,Ie*=ie),q.set(ue,he,Ie,ie),ne.equals(q)===!1&&(n.clearColor(ue,he,Ie,ie),ne.copy(q))},reset:function(){z=!1,te=null,ne.set(-1,0,0,0)}}}function i(){let z=!1,q=!1,te=null,ne=null,ue=null;return{setReversed:function(he){if(q!==he){const Ie=e.get("EXT_clip_control");he?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),q=he;const ie=ue;ue=null,this.setClear(ie)}},getReversed:function(){return q},setTest:function(he){he?ge(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(he){te!==he&&!z&&(n.depthMask(he),te=he)},setFunc:function(he){if(q&&(he=Lu[he]),ne!==he){switch(he){case kr:n.depthFunc(n.NEVER);break;case Nr:n.depthFunc(n.ALWAYS);break;case Ur:n.depthFunc(n.LESS);break;case Ds:n.depthFunc(n.LEQUAL);break;case Or:n.depthFunc(n.EQUAL);break;case Fr:n.depthFunc(n.GEQUAL);break;case Br:n.depthFunc(n.GREATER);break;case Gr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ne=he}},setLocked:function(he){z=he},setClear:function(he){ue!==he&&(ue=he,q&&(he=1-he),n.clearDepth(he))},reset:function(){z=!1,te=null,ne=null,ue=null,q=!1}}}function s(){let z=!1,q=null,te=null,ne=null,ue=null,he=null,Ie=null,ie=null,Ge=null;return{setTest:function(Te){z||(Te?ge(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(Te){q!==Te&&!z&&(n.stencilMask(Te),q=Te)},setFunc:function(Te,fe,He){(te!==Te||ne!==fe||ue!==He)&&(n.stencilFunc(Te,fe,He),te=Te,ne=fe,ue=He)},setOp:function(Te,fe,He){(he!==Te||Ie!==fe||ie!==He)&&(n.stencilOp(Te,fe,He),he=Te,Ie=fe,ie=He)},setLocked:function(Te){z=Te},setClear:function(Te){Ge!==Te&&(n.clearStencil(Te),Ge=Te)},reset:function(){z=!1,q=null,te=null,ne=null,ue=null,he=null,Ie=null,ie=null,Ge=null}}}const a=new t,r=new i,o=new s;let l={};const c=new WeakMap;let d={},u={},h={},_=new WeakMap,f=[],x=null,p=!1,g=null,y=null,E=null,b=null,T=null,S=null,m=null,v=new Be(0,0,0),C=0,R=!1,D=null,I=null,P=null,H=null,V=null;const J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Q=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec($)[1]),B=Q>=1):$.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),B=Q>=2);let X=null,re={};const ye=n.getParameter(n.SCISSOR_BOX),ke=n.getParameter(n.VIEWPORT),Z=new lt().fromArray(ye),me=new lt().fromArray(ke);function Se(z,q,te,ne){const ue=new Uint8Array(4),he=n.createTexture();n.bindTexture(z,he),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<te;Ie++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(q,0,n.RGBA,1,1,ne,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(q+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return he}const Ce={};Ce[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ge(n.DEPTH_TEST),r.setFunc(Ds),dt(!1),oi(ol),ge(n.CULL_FACE),pt(Yn);function ge(z){d[z]!==!0&&(n.enable(z),d[z]=!0)}function Fe(z){d[z]!==!1&&(n.disable(z),d[z]=!1)}function yt(z,q){return z===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===q&&h[n.READ_FRAMEBUFFER]===q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,q),h[n.DRAW_FRAMEBUFFER]=q,h[n.READ_FRAMEBUFFER]=q,!0):h[z]===q?!1:(n.bindFramebuffer(z,q),h[z]=q,!0)}function ze(z){return z===n.FRAMEBUFFER&&(z=n.DRAW_FRAMEBUFFER),h[z]||null}function it(z,q){let te=f,ne=!1;if(z){te=_.get(q),te===void 0&&(te=[],_.set(q,te));const ue=z.textures;if(te.length!==ue.length||te[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Ie=ue.length;he<Ie;he++)te[he]=n.COLOR_ATTACHMENT0+he;te.length=ue.length,ne=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ne=!0);ne&&n.drawBuffers(te)}function ct(z){return x!==z?(n.useProgram(z),x=z,!0):!1}const Xe={[Zn]:n.FUNC_ADD,[iu]:n.FUNC_SUBTRACT,[nu]:n.FUNC_REVERSE_SUBTRACT};Xe[su]=n.MIN,Xe[au]=n.MAX;const At={[ru]:n.ZERO,[ou]:n.ONE,[lu]:n.SRC_COLOR,[Uc]:n.SRC_ALPHA,[pu]:n.SRC_ALPHA_SATURATE,[hu]:n.DST_COLOR,[du]:n.DST_ALPHA,[cu]:n.ONE_MINUS_SRC_COLOR,[Oc]:n.ONE_MINUS_SRC_ALPHA,[fu]:n.ONE_MINUS_DST_COLOR,[uu]:n.ONE_MINUS_DST_ALPHA,[mu]:n.CONSTANT_COLOR,[gu]:n.ONE_MINUS_CONSTANT_COLOR,[_u]:n.CONSTANT_ALPHA,[xu]:n.ONE_MINUS_CONSTANT_ALPHA};function pt(z,q,te,ne,ue,he,Ie,ie,Ge,Te){if(z===Yn){p===!0&&(Fe(n.BLEND),p=!1);return}if(p===!1&&(ge(n.BLEND),p=!0),z!==tu){if(z!==g||Te!==R){if((y!==Zn||T!==Zn)&&(n.blendEquation(n.FUNC_ADD),y=Zn,T=Zn),Te)switch(z){case Is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ll:n.blendFunc(n.ONE,n.ONE);break;case cl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",z);break}else switch(z){case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ll:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cl:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dl:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",z);break}E=null,b=null,S=null,m=null,v.set(0,0,0),C=0,g=z,R=Te}return}ue=ue||q,he=he||te,Ie=Ie||ne,(q!==y||ue!==T)&&(n.blendEquationSeparate(Xe[q],Xe[ue]),y=q,T=ue),(te!==E||ne!==b||he!==S||Ie!==m)&&(n.blendFuncSeparate(At[te],At[ne],At[he],At[Ie]),E=te,b=ne,S=he,m=Ie),(ie.equals(v)===!1||Ge!==C)&&(n.blendColor(ie.r,ie.g,ie.b,Ge),v.copy(ie),C=Ge),g=z,R=!1}function ei(z,q){z.side===mi?Fe(n.CULL_FACE):ge(n.CULL_FACE);let te=z.side===Vt;q&&(te=!te),dt(te),z.blending===Is&&z.transparent===!1?pt(Yn):pt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),a.setMask(z.colorWrite);const ne=z.stencilWrite;o.setTest(ne),ne&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),qt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(z){D!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),D=z)}function oi(z){z!==Qd?(ge(n.CULL_FACE),z!==I&&(z===ol?n.cullFace(n.BACK):z===eu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),I=z}function Rt(z){z!==P&&(B&&n.lineWidth(z),P=z)}function qt(z,q,te){z?(ge(n.POLYGON_OFFSET_FILL),(H!==q||V!==te)&&(H=q,V=te,r.getReversed()&&(q=-q,te=-te),n.polygonOffset(q,te))):Fe(n.POLYGON_OFFSET_FILL)}function ti(z){z?ge(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function ii(z){z===void 0&&(z=n.TEXTURE0+J-1),X!==z&&(n.activeTexture(z),X=z)}function k(z,q,te){te===void 0&&(X===null?te=n.TEXTURE0+J-1:te=X);let ne=re[te];ne===void 0&&(ne={type:void 0,texture:void 0},re[te]=ne),(ne.type!==z||ne.texture!==q)&&(X!==te&&(n.activeTexture(te),X=te),n.bindTexture(z,q||Ce[z]),ne.type=z,ne.texture=q)}function ni(){const z=re[X];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ut(){try{n.compressedTexImage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function ht(){try{n.compressedTexImage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function oe(){try{n.texSubImage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function St(){try{n.texSubImage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function Pe(){try{n.compressedTexSubImage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function A(){try{n.texStorage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function M(){try{n.texStorage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function O(){try{n.texImage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function ee(){try{n.texImage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function Y(z){return u[z]!==void 0?u[z]:n.getParameter(z)}function se(z,q){u[z]!==q&&(n.pixelStorei(z,q),u[z]=q)}function le(z){Z.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Z.copy(z))}function j(z){me.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),me.copy(z))}function K(z,q){let te=c.get(q);te===void 0&&(te=new WeakMap,c.set(q,te));let ne=te.get(z);ne===void 0&&(ne=n.getUniformBlockIndex(q,z.name),n.uniformBlockBinding(q,ne,ne),te.set(z,ne))}function ae(z,q,te){const ue=c.get(q).get(z);l[ue]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,te),l[ue]=te)}function be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},u={},X=null,re={},h={},l={},_=new WeakMap,f=[],x=null,p=!1,g=null,y=null,E=null,b=null,T=null,S=null,m=null,v=new Be(0,0,0),C=0,R=!1,D=null,I=null,P=null,H=null,V=null,Z.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ge,disable:Fe,bindFramebuffer:yt,getBoundFramebuffer:ze,drawBuffers:it,useProgram:ct,setBlending:pt,setMaterial:ei,setFlipSided:dt,setCullFace:oi,setLineWidth:Rt,setPolygonOffset:qt,setScissorTest:ti,activeTexture:ii,bindTexture:k,unbindTexture:ni,compressedTexImage2D:ut,compressedTexImage3D:ht,texImage2D:O,texImage3D:ee,pixelStorei:se,getParameter:Y,updateUBOMapping:K,uniformBlockBinding:ae,texStorage2D:A,texStorage3D:M,texSubImage2D:oe,texSubImage3D:St,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Ue,scissor:le,viewport:j,reset:be}}function dg(n,e,t,i,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,d=new WeakMap,u=new Set;let h;const _=new WeakMap,f=new Set,x=new FinalizationRegistry(A=>f.delete(A));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return p?new OffscreenCanvas(A,M):Na("canvas")}function y(A,M,O){let ee=1;const Y=Ue(A);if((Y.width>O||Y.height>O)&&(ee=O/Math.max(Y.width,Y.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const se=Math.floor(ee*Y.width),le=Math.floor(ee*Y.height);h===void 0&&(h=g(se,le));const j=M?g(se,le):h;return j.width=se,j.height=le,j.getContext("2d").drawImage(A,0,0,se,le),Ne("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+se+"x"+le+")."),j}else return"data"in A&&Ne("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),A;return A}function E(A){return A.type===Yt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function b(A){n.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(A,M,O,ee,Y,se=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let le;ee&&(le=e.get("EXT_texture_norm16"),le||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===n.RED&&(O===n.FLOAT&&(j=n.R32F),O===n.HALF_FLOAT&&(j=n.R16F),O===n.UNSIGNED_BYTE&&(j=n.R8),O===n.UNSIGNED_SHORT&&le&&(j=le.R16_EXT),O===n.SHORT&&le&&(j=le.R16_SNORM_EXT)),M===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.R8UI),O===n.UNSIGNED_SHORT&&(j=n.R16UI),O===n.UNSIGNED_INT&&(j=n.R32UI),O===n.BYTE&&(j=n.R8I),O===n.SHORT&&(j=n.R16I),O===n.INT&&(j=n.R32I)),M===n.RG&&(O===n.FLOAT&&(j=n.RG32F),O===n.HALF_FLOAT&&(j=n.RG16F),O===n.UNSIGNED_BYTE&&(j=n.RG8),O===n.UNSIGNED_SHORT&&le&&(j=le.RG16_EXT),O===n.SHORT&&le&&(j=le.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RG8UI),O===n.UNSIGNED_SHORT&&(j=n.RG16UI),O===n.UNSIGNED_INT&&(j=n.RG32UI),O===n.BYTE&&(j=n.RG8I),O===n.SHORT&&(j=n.RG16I),O===n.INT&&(j=n.RG32I)),M===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGB8UI),O===n.UNSIGNED_SHORT&&(j=n.RGB16UI),O===n.UNSIGNED_INT&&(j=n.RGB32UI),O===n.BYTE&&(j=n.RGB8I),O===n.SHORT&&(j=n.RGB16I),O===n.INT&&(j=n.RGB32I)),M===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),O===n.UNSIGNED_INT&&(j=n.RGBA32UI),O===n.BYTE&&(j=n.RGBA8I),O===n.SHORT&&(j=n.RGBA16I),O===n.INT&&(j=n.RGBA32I)),M===n.RGB&&(O===n.UNSIGNED_SHORT&&le&&(j=le.RGB16_EXT),O===n.SHORT&&le&&(j=le.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),M===n.RGBA){const K=se?ka:Ze.getTransfer(Y);O===n.FLOAT&&(j=n.RGBA32F),O===n.HALF_FLOAT&&(j=n.RGBA16F),O===n.UNSIGNED_BYTE&&(j=K===nt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&le&&(j=le.RGBA16_EXT),O===n.SHORT&&le&&(j=le.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function m(A,M){let O;return A?M===null||M===Ci||M===ns?O=n.DEPTH24_STENCIL8:M===Yt?O=n.DEPTH32F_STENCIL8:M===ks&&(O=n.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ci||M===ns?O=n.DEPTH_COMPONENT24:M===Yt?O=n.DEPTH_COMPONENT32F:M===ks&&(O=n.DEPTH_COMPONENT16),O}function v(A,M){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==gt&&A.minFilter!==$t?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function C(A){const M=new WeakRef(A);i.get(A).__ref=M,f.add(M),x.register(A,M,M)}function R(A){const M=i.get(A).__ref;M!==void 0&&(f.delete(M),x.unregister(M))}function D(A){P(A.target)}function I(A){H(A.target)}function P(A){A.removeEventListener("dispose",D),R(A),J(A),A.isVideoTexture&&d.delete(A),A.isHTMLTexture&&u.delete(A)}function H(A){A.removeEventListener("dispose",I),R(A),Q(A)}function V(){for(const A of f){const M=A.deref();M!==void 0&&(M.isRenderTarget===!0?H(M):P(M))}f.clear(),u.clear()}function J(A){const M=i.get(A);if(M.__webglInit===void 0)return;const O=A.source,ee=_.get(O);if(ee){const Y=ee[M.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&B(A),Object.keys(ee).length===0&&_.delete(O)}i.remove(A)}function B(A){const M=i.get(A);n.deleteTexture(M.__webglTexture);const O=A.source,ee=_.get(O);delete ee[M.__cacheKey],r.memory.textures--}function Q(A){const M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();const O=A.depthTexture;if(O&&O.renderTarget===A&&P(O),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let se=0;se<M.__webglFramebuffer[Y].length;se++)n.deleteFramebuffer(M.__webglFramebuffer[Y][se]);else n.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)n.deleteFramebuffer(M.__webglFramebuffer[Y]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const ee=A.textures;for(let Y=0,se=ee.length;Y<se;Y++){const le=i.get(ee[Y]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),r.memory.textures--),i.remove(ee[Y])}i.remove(A)}let $=0;function X(){$=0}function re(){return $}function ye(A){$=A}function ke(){const A=$;return A>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,A}function Z(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function me(A,M){const O=i.get(A);if(A.isVideoTexture&&St(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){const ee=A.image;if(ee===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(O,A,M);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+M)}function Se(A,M){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){pt(O,A,M);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+M)}function Ce(A,M){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){pt(O,A,M);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+M)}function ge(A,M){const O=i.get(A);if(A.version>0&&O.__version!==A.version){ei(O,A,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+M)}const Fe={[gn]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[Hr]:n.MIRRORED_REPEAT},yt={[gt]:n.NEAREST,[Ja]:n.NEAREST_MIPMAP_NEAREST,[ul]:n.NEAREST_MIPMAP_LINEAR,[$t]:n.LINEAR,[bu]:n.LINEAR_MIPMAP_NEAREST,[is]:n.LINEAR_MIPMAP_LINEAR},ze={[Eu]:n.NEVER,[td]:n.ALWAYS,[Tu]:n.LESS,[Qc]:n.LEQUAL,[Au]:n.EQUAL,[ed]:n.GEQUAL,[Ru]:n.GREATER,[Cu]:n.NOTEQUAL};function it(A,M){let O=M.magFilter,ee=M.minFilter;if(M.type===Yt&&M.format!==Xi&&M.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((O!==gt||ee!==gt&&ee!==Ja)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=gt,ee=ee!==gt&&ee!==$t&&M.mipmaps.length>0?Ja:gt),n.texParameteri(A,n.TEXTURE_WRAP_S,Fe[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Fe[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Fe[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,yt[O]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,yt[ee]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ze[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===gt||M.minFilter!==ul&&M.minFilter!==is||M.type===Yt&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ct(A,M){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",D),C(M));const ee=M.source;let Y=_.get(ee);Y===void 0&&(Y={},_.set(ee,Y));const se=Z(M);if(se!==A.__cacheKey){Y[se]===void 0&&(Y[se]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,O=!0),Y[se].usedTimes++;const le=Y[A.__cacheKey];le!==void 0&&(Y[A.__cacheKey].usedTimes--,le.usedTimes===0&&B(M)),A.__cacheKey=se,A.__webglTexture=Y[se].texture}return O}function Xe(A,M,O){return Math.floor(Math.floor(A/O)/M)}function At(A,M,O,ee){const se=A.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,O,ee,M.data);else{se.sort((be,z)=>be.start-z.start);let le=0;for(let be=1;be<se.length;be++){const z=se[le],q=se[be],te=z.start+z.count,ne=Xe(q.start,M.width,4),ue=Xe(z.start,M.width,4);q.start<=te+1&&ne===ue&&Xe(q.start+q.count-1,M.width,4)===ne?z.count=Math.max(z.count,q.start+q.count-z.start):(++le,se[le]=q)}se.length=le+1;const j=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),ae=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let be=0,z=se.length;be<z;be++){const q=se[be],te=Math.floor(q.start/4),ne=Math.ceil(q.count/4),ue=te%M.width,he=Math.floor(te/M.width),Ie=ne,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,he),t.texSubImage2D(n.TEXTURE_2D,0,ue,he,Ie,ie,O,ee,M.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,ae)}}function pt(A,M,O){let ee=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ee=n.TEXTURE_3D);const Y=ct(A,M),se=M.source;t.bindTexture(ee,A.__webglTexture,n.TEXTURE0+O);const le=i.get(se);if(se.version!==le.__version||Y===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const ie=Ze.getPrimaries(Ze.workingColorSpace),Ge=M.colorSpace===tn?null:Ze.getPrimaries(M.colorSpace),Te=M.colorSpace===tn||ie===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let K=y(M.image,!1,s.maxTextureSize);K=Pe(M,K);const ae=a.convert(M.format,M.colorSpace),be=a.convert(M.type);let z=S(M.internalFormat,ae,be,M.normalized,M.colorSpace,M.isVideoTexture);it(ee,M);let q;const te=M.mipmaps,ne=M.isVideoTexture!==!0,ue=le.__version===void 0||Y===!0,he=se.dataReady,Ie=v(M,K);if(M.isDepthTexture)z=m(M.format===Fi,M.type),ue&&(ne?t.texStorage2D(n.TEXTURE_2D,1,z,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,z,K.width,K.height,0,ae,be,null));else if(M.isDataTexture)if(te.length>0){ne&&ue&&t.texStorage2D(n.TEXTURE_2D,Ie,z,te[0].width,te[0].height);for(let ie=0,Ge=te.length;ie<Ge;ie++)q=te[ie],ne?he&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,q.width,q.height,ae,be,q.data):t.texImage2D(n.TEXTURE_2D,ie,z,q.width,q.height,0,ae,be,q.data);M.generateMipmaps=!1}else ne?(ue&&t.texStorage2D(n.TEXTURE_2D,Ie,z,K.width,K.height),he&&At(M,K,ae,be)):t.texImage2D(n.TEXTURE_2D,0,z,K.width,K.height,0,ae,be,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ne&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,z,te[0].width,te[0].height,K.depth);for(let ie=0,Ge=te.length;ie<Ge;ie++)if(q=te[ie],M.format!==wi)if(ae!==null)if(ne){if(he)if(M.layerUpdates.size>0){const Te=jl(q.width,q.height,M.format,M.type);for(const fe of M.layerUpdates){const He=q.data.subarray(fe*Te/q.data.BYTES_PER_ELEMENT,(fe+1)*Te/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,fe,q.width,q.height,1,ae,He)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,K.depth,ae,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,z,q.width,q.height,K.depth,0,q.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,K.depth,ae,be,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,z,q.width,q.height,K.depth,0,ae,be,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ne&&ue&&t.texStorage2D(n.TEXTURE_2D,Ie,z,te[0].width,te[0].height);for(let ie=0,Ge=te.length;ie<Ge;ie++)q=te[ie],M.format!==wi?ae!==null?ne?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,q.width,q.height,ae,q.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,z,q.width,q.height,0,q.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?he&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,q.width,q.height,ae,be,q.data):t.texImage2D(n.TEXTURE_2D,ie,z,q.width,q.height,0,ae,be,q.data)}else if(M.isDataArrayTexture)if(ne){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,z,K.width,K.height,K.depth),he)if(M.layerUpdates.size>0){const ie=jl(K.width,K.height,M.format,M.type);for(const Ge of M.layerUpdates){const Te=K.data.subarray(Ge*ie/K.data.BYTES_PER_ELEMENT,(Ge+1)*ie/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,K.width,K.height,1,ae,be,Te)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ae,be,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,z,K.width,K.height,K.depth,0,ae,be,K.data);else if(M.isData3DTexture)ne?(ue&&t.texStorage3D(n.TEXTURE_3D,Ie,z,K.width,K.height,K.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ae,be,K.data)):t.texImage3D(n.TEXTURE_3D,0,z,K.width,K.height,K.depth,0,ae,be,K.data);else if(M.isFramebufferTexture){if(ue)if(ne)t.texStorage2D(n.TEXTURE_2D,Ie,z,K.width,K.height);else{let ie=K.width,Ge=K.height;for(let Te=0;Te<Ie;Te++)t.texImage2D(n.TEXTURE_2D,Te,z,ie,Ge,0,ae,be,null),ie>>=1,Ge>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const ie=n.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ie){ie.appendChild(K),u.add(M),ie.onpaint=He=>{const vt=He.changedElements;for(const li of u)vt.includes(li.image)&&(li.needsUpdate=!0)},ie.requestPaint();return}let Ge;try{Ge=ie.getElementImageDefaultSize(K)}catch(He){if(He.name!=="InvalidStateError")throw He;ie.requestPaint();return}const Te=Math.ceil(Ge.width),fe=Math.ceil(Ge.height);if(Te===0||fe===0)return;(ue||A.__width!==Te||A.__height!==fe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Te,fe,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=Te,A.__height=fe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Te,height:fe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(ne&&ue){const ie=Ue(te[0]);t.texStorage2D(n.TEXTURE_2D,Ie,z,ie.width,ie.height)}for(let ie=0,Ge=te.length;ie<Ge;ie++)q=te[ie],ne?he&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,ae,be,q):t.texImage2D(n.TEXTURE_2D,ie,z,ae,be,q);M.generateMipmaps=!1}else if(ne){if(ue){const ie=Ue(K);t.texStorage2D(n.TEXTURE_2D,Ie,z,ie.width,ie.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae,be,K)}else t.texImage2D(n.TEXTURE_2D,0,z,ae,be,K);E(M)&&M.mipmapsAutoUpdate===!0&&b(ee),le.__version=se.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ei(A,M,O){if(M.image.length!==6)return;const ee=ct(A,M),Y=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+O);const se=i.get(Y);if(Y.version!==se.__version||ee===!0){t.activeTexture(n.TEXTURE0+O);const le=Ze.getPrimaries(Ze.workingColorSpace),j=M.colorSpace===tn?null:Ze.getPrimaries(M.colorSpace),K=M.colorSpace===tn||le===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const ae=M.isCompressedTexture||M.image[0].isCompressedTexture,be=M.image[0]&&M.image[0].isDataTexture,z=[];for(let fe=0;fe<6;fe++)!ae&&!be?z[fe]=y(M.image[fe],!0,s.maxCubemapSize):z[fe]=be?M.image[fe].image:M.image[fe],z[fe]=Pe(M,z[fe]);const q=z[0],te=a.convert(M.format,M.colorSpace),ne=a.convert(M.type);let ue=S(M.internalFormat,te,ne,M.normalized,M.colorSpace);const he=M.isVideoTexture!==!0,Ie=se.__version===void 0||ee===!0,ie=Y.dataReady;let Ge=v(M,q);it(n.TEXTURE_CUBE_MAP,M);let Te;if(M.isDepthTexture){if(ue=m(M.format===Fi,M.type),Ie)if(he)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ue,q.width,q.height);else for(let fe=0;fe<6;fe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ue,q.width,q.height,0,te,ne,null)}else if(ae){he&&Ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,ue,q.width,q.height);for(let fe=0;fe<6;fe++){Te=z[fe].mipmaps;for(let He=0;He<Te.length;He++){const vt=Te[He];M.format!==wi?te!==null?he?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,0,0,vt.width,vt.height,te,vt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,ue,vt.width,vt.height,0,vt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,0,0,vt.width,vt.height,te,ne,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,ue,vt.width,vt.height,0,te,ne,vt.data)}}}else{if(Te=M.mipmaps,he&&Ie){Te.length>0&&Ge++;const fe=Ue(z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,ue,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(be){he?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,z[fe].width,z[fe].height,te,ne,z[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ue,z[fe].width,z[fe].height,0,te,ne,z[fe].data);for(let He=0;He<Te.length;He++){const li=Te[He].image[fe].image;he?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,0,0,li.width,li.height,te,ne,li.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,ue,li.width,li.height,0,te,ne,li.data)}}else{he?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,te,ne,z[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ue,te,ne,z[fe]);for(let He=0;He<Te.length;He++){const vt=Te[He];he?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,0,0,te,ne,vt.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,ue,te,ne,vt.image[fe])}}}E(M)&&M.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),se.__version=Y.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function dt(A,M,O,ee,Y,se){const le=a.convert(O.format,O.colorSpace),j=a.convert(O.type),K=S(O.internalFormat,le,j,O.normalized,O.colorSpace),ae=i.get(M),be=i.get(O);if(be.__renderTarget=M,!ae.__hasExternalTextures){const z=Math.max(1,M.width>>se),q=Math.max(1,M.height>>se);Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?t.texImage3D(Y,se,K,z,q,M.depth,0,le,j,null):t.texImage2D(Y,se,K,z,q,0,le,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),oe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,Y,be.__webglTexture,0,ht(M)):(Y===n.TEXTURE_2D||Y>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,Y,be.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oi(A,M,O){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){const ee=M.depthTexture,Y=ee&&ee.isDepthTexture?ee.type:null,se=m(M.stencilBuffer,Y),le=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;oe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(M),se,M.width,M.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(M),se,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,se,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,A)}else{const ee=M.textures;for(let Y=0;Y<ee.length;Y++){const se=ee[Y],le=a.convert(se.format,se.colorSpace),j=a.convert(se.type),K=S(se.internalFormat,le,j,se.normalized,se.colorSpace);oe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(M),K,M.width,M.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(M),K,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,K,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(A,M,O){const ee=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Y=i.get(M.depthTexture);Y.__renderTarget=M;const se=ee?M.depthTexture.image[0]:M.depthTexture.image;(!Y.__webglTexture||se.width!==M.width||se.height!==M.height)&&(se.width=M.width,se.height=M.height,M.depthTexture.needsUpdate=!0),ee?ge(M.depthTexture,0):me(M.depthTexture,0);const le=Y.__webglTexture,j=ht(M),K=ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,ae=M.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Xi)oe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,K,le,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ae,K,le,0);else if(M.depthTexture.format===Fi)oe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,K,le,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ae,K,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(A){const M=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const ee=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ee){const Y=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ee.removeEventListener("dispose",Y)};ee.addEventListener("dispose",Y),M.__depthDisposeCallback=Y}M.__boundDepthTexture=ee}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(O)for(let ee=0;ee<6;ee++)Rt(M.__webglFramebuffer[ee],A,ee);else A.texture.mipmaps.length>0?Rt(M.__webglFramebuffer[0],A,0):Rt(M.__webglFramebuffer,A,0);else if(O){M.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ee]),M.__webglDepthbuffer[ee]===void 0)M.__webglDepthbuffer[ee]=n.createRenderbuffer(),oi(M.__webglDepthbuffer[ee],A,!1);else{const Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,se)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),oi(M.__webglDepthbuffer,A,!1);else{const Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ti(A,M,O){const ee=i.get(A);M!==void 0&&dt(ee.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&qt(A)}function ii(A){const M=A.texture,O=i.get(A),ee=i.get(M);A.addEventListener("dispose",I),C(A);const Y=A.textures,se=A.isWebGLCubeRenderTarget===!0,le=Y.length>1;if(le||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=M.version,r.memory.textures++),se){O.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){O.__webglFramebuffer[j]=[];for(let K=0;K<M.mipmaps.length;K++)O.__webglFramebuffer[j][K]=n.createFramebuffer()}else O.__webglFramebuffer[j]=n.createFramebuffer()}else{if(M.mipmaps.length>0){O.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)O.__webglFramebuffer[j]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(le)for(let j=0,K=Y.length;j<K;j++){const ae=i.get(Y[j]);ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture(),r.memory.textures++)}if(A.samples>0&&oe(A)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let j=0;j<Y.length;j++){const K=Y[j];O.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[j]);const ae=a.convert(K.format,K.colorSpace),be=a.convert(K.type),z=S(K.internalFormat,ae,be,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),q=ht(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,z,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,O.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),oi(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),it(n.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)dt(O.__webglFramebuffer[j][K],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,K);else dt(O.__webglFramebuffer[j],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(M)?b(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(le){for(let j=0,K=Y.length;j<K;j++){const ae=Y[j],be=i.get(ae);let z=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(z=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(z,be.__webglTexture),it(z,ae),dt(O.__webglFramebuffer,A,ae,n.COLOR_ATTACHMENT0+j,z,0),E(ae)&&b(z)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,ee.__webglTexture),it(j,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)dt(O.__webglFramebuffer[K],A,M,n.COLOR_ATTACHMENT0,j,K);else dt(O.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,j,0);E(M)?b(j):M.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&qt(A)}function k(A){const M=A.textures;for(let O=0,ee=M.length;O<ee;O++){const Y=M[O];if(E(Y)&&Y.mipmapsAutoUpdate===!0){const se=T(A),le=i.get(Y).__webglTexture;t.bindTexture(se,le),b(se),t.unbindTexture()}}}const ni=[];function ut(A){if(A.samples>0){if(oe(A)===!1){const M=A.textures,O=A.width,ee=A.height;let Y=n.COLOR_BUFFER_BIT;const se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=i.get(A),j=M.length>1;if(j)for(let ae=0;ae<M.length;ae++)t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ae=0;ae<M.length;ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Y|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Y|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,le.__webglColorRenderbuffer[ae]);const be=i.get(M[ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,be,0)}n.blitFramebuffer(0,0,O,ee,0,0,O,ee,Y,n.NEAREST),l===!0&&(ni.length=0,ni.push(n.COLOR_ATTACHMENT0+ae),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ni.push(se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ni))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ae=0;ae<M.length;ae++){t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,le.__webglColorRenderbuffer[ae]);const be=i.get(M[ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ht(A){return Math.min(s.maxSamples,A.samples)}function oe(A){const M=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function St(A){const M=r.render.frame;d.get(A)!==M&&(d.set(A,M),A.update())}function Pe(A,M){const O=A.colorSpace,ee=A.format,Y=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Da&&O!==tn&&(Ze.getTransfer(O)===nt?(ee!==wi||Y!==Zt)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",O)),M}function Ue(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=X,this.getTextureUnits=re,this.setTextureUnits=ye,this.setTexture2D=me,this.setTexture2DArray=Se,this.setTexture3D=Ce,this.setTextureCube=ge,this.rebindTextures=ti,this.setupRenderTarget=ii,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=oe,this.dispose=V}function ug(n,e){function t(i,s=tn){let a;const r=Ze.getTransfer(s);if(i===Zt)return n.UNSIGNED_BYTE;if(i===zo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Po)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qc)return n.BYTE;if(i===jc)return n.SHORT;if(i===ks)return n.UNSIGNED_SHORT;if(i===Co)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===Yt)return n.FLOAT;if(i===zi)return n.HALF_FLOAT;if(i===Yc)return n.ALPHA;if(i===Jc)return n.RGB;if(i===wi)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===Io)return n.RED;if(i===Lo)return n.RED_INTEGER;if(i===yn)return n.RG;if(i===Do)return n.RG_INTEGER;if(i===ko)return n.RGBA_INTEGER;if(i===Aa||i===Ra||i===Ca||i===za)if(r===nt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Aa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===za)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Aa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ra)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ca)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===za)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vr||i===Wr||i===$r||i===Xr)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Vr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$r)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qr||i===jr||i===Kr||i===Zr||i===Yr||i===Ia||i===Jr)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===qr||i===jr)return r===nt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Kr)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zr)return a.COMPRESSED_R11_EAC;if(i===Yr)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Ia)return a.COMPRESSED_RG11_EAC;if(i===Jr)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qr||i===eo||i===to||i===io||i===no||i===so||i===ao||i===ro||i===oo||i===lo||i===co||i===uo||i===ho||i===fo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Qr)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===eo)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===to)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===io)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===no)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===so)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ao)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ro)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oo)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lo)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===co)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uo)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ho)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fo)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===po||i===mo||i===go)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===po)return r===nt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===go)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_o||i===xo||i===La||i===yo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===_o)return a.COMPRESSED_RED_RGTC1_EXT;if(i===xo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===La)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fg=`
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

}`;class pg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new xd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new an({vertexShader:hg,fragmentShader:fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new Ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mg extends vn{constructor(e,t){super();const i=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,_=null,f=null;const x=typeof XRWebGLBinding<"u",p=new pg,g={},y=t.getContextAttributes();let E=null,b=null;const T=[],S=[],m=new De;let v=null,C=null;const R=new ri;R.viewport=new lt;const D=new ri;D.viewport=new lt;const I=[R,D],P=new Sh;let H=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let me=T[Z];return me===void 0&&(me=new cr,T[Z]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Z){let me=T[Z];return me===void 0&&(me=new cr,T[Z]=me),me.getGripSpace()},this.getHand=function(Z){let me=T[Z];return me===void 0&&(me=new cr,T[Z]=me),me.getHandSpace()};function J(Z){const me=S.indexOf(Z.inputSource);if(me===-1)return;const Se=T[me];Se!==void 0&&(Se.update(Z.inputSource,Z.frame,c||r),Se.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<T.length;Z++){const me=S[Z];me!==null&&(S[Z]=null,T[Z].disconnect(me))}H=null,V=null,p.reset();for(const Z in g)delete g[Z];if(e.setRenderTarget(E),_=null,h=null,u=null,s=null,b=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(m.width,m.height,!1),C!==null){const Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:_},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ce=null,ge=null;y.depth&&(ge=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=y.stencil?Fi:Xi,Ce=y.stencil?ns:Ci);const Fe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:a};u=this.getBinding(),h=u.createProjectionLayer(Fe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Ai(h.textureWidth,h.textureHeight,{format:wi,type:Zt,depthTexture:new ss(h.textureWidth,h.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),b=new Ai(_.framebufferWidth,_.framebufferHeight,{format:wi,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(Z){for(let me=0;me<Z.removed.length;me++){const Se=Z.removed[me],Ce=S.indexOf(Se);Ce>=0&&(S[Ce]=null,T[Ce].disconnect(Se))}for(let me=0;me<Z.added.length;me++){const Se=Z.added[me];let Ce=S.indexOf(Se);if(Ce===-1){for(let Fe=0;Fe<T.length;Fe++)if(Fe>=S.length){S.push(Se),Ce=Fe;break}else if(S[Fe]===null){S[Fe]=Se,Ce=Fe;break}if(Ce===-1)break}const ge=T[Ce];ge&&ge.connect(Se)}}function $(Z,me){me===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(me.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let me=Z.near,Se=Z.far;p.texture!==null&&(p.depthNear>0&&(me=p.depthNear),p.depthFar>0&&(Se=p.depthFar)),P.near=D.near=R.near=me,P.far=D.far=R.far=Se,(H!==P.near||V!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),H=P.near,V=P.far),P.layers.mask=Z.layers.mask|6,R.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;const Ce=Z.parent,ge=P.cameras;$(P,Ce);for(let Fe=0;Fe<ge.length;Fe++)$(ge[Fe],Ce);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),X(Z,P,Ce)};function X(Z,me,Se){Se===null?Z.matrix.copy(me.matrixWorld):(Z.matrix.copy(Se.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(me.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(me.projectionMatrix),Z.projectionMatrixInverse.copy(me.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=bo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&_===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(Z){return g[Z]};let re=null;function ye(Z,me){if(d=me.getViewerPose(c||r),f=me,d!==null){const Se=d.views;_!==null&&(e.setRenderTargetFramebuffer(b,_.framebuffer),e.setRenderTarget(b));let Ce=!1;Se.length!==P.cameras.length&&(P.cameras.length=0,Ce=!0);for(let ze=0;ze<Se.length;ze++){const it=Se[ze];let ct=null;if(_!==null)ct=_.getViewport(it);else{const At=u.getViewSubImage(h,it);ct=At.viewport,ze===0&&(e.setRenderTargetTextures(b,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(b))}let Xe=I[ze];Xe===void 0&&(Xe=new ri,Xe.layers.enable(ze),Xe.viewport=new lt,I[ze]=Xe),Xe.matrix.fromArray(it.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(it.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(ct.x,ct.y,ct.width,ct.height),ze===0&&(P.matrix.copy(Xe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ce===!0&&P.cameras.push(Xe)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const ze=u.getDepthInformation(Se[0]);ze&&ze.isValid&&ze.texture&&p.init(ze,s.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let ze=0;ze<Se.length;ze++){const it=Se[ze].camera;if(it){let ct=g[it];ct||(ct=new xd,g[it]=ct);const Xe=u.getCameraImage(it);ct.sourceTexture=Xe}}}}for(let Se=0;Se<T.length;Se++){const Ce=S[Se],ge=T[Se];Ce!==null&&ge!==void 0&&ge.update(Ce,me,c||r)}re&&re(Z,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),f=null}const ke=new Md;ke.setAnimationLoop(ye),this.setAnimationLoop=function(Z){re=Z},this.dispose=function(){}}}const gg=new tt,Dd=new Oe;Dd.set(-1,0,0,0,1,0,0,0,1);function _g(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,yd(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,E,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(p,g):g.isMeshLambertMaterial?(a(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(p,g),u(p,g)):g.isMeshPhongMaterial?(a(p,g),d(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(p,g),h(p,g),g.isMeshPhysicalMaterial&&_(p,g,b)):g.isMeshMatcapMaterial?(a(p,g),f(p,g)):g.isMeshDepthMaterial?a(p,g):g.isMeshDistanceMaterial?(a(p,g),x(p,g)):g.isMeshNormalMaterial?a(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,E):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Vt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Vt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const y=e.get(g),E=y.envMap,b=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(gg.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Dd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=E*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function d(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function _(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Vt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function xg(n,e,t,i){let s={},a={};function r(y,E){const b=E.program;i.uniformBlockBinding(y,b,s[y.id])}function o(y,E){let b=s[y.id];b===void 0&&(f(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",p));const T=E.program;i.updateUBOMapping(y,T);const S=e.render.frame;a[y.id]!==S&&(c(y),a[y.id]=S)}function l(y){const E=n.createBuffer(),b=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(y){const E=s[y.id],b=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let S=0,m=b.length;S<m;S++){const v=b[S];if(Array.isArray(v))for(let C=0,R=v.length;C<R;C++)d(v[C],S,C,T);else d(v,S,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,E,b,T){if(h(y,E,b,T)===!0){const S=y.__offset,m=y.value;if(Array.isArray(m)){let v=0;for(let C=0;C<m.length;C++){const R=m[C],D=x(R,!0);u(R,y.__data,v),v+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function u(y,E,b){typeof y=="number"||typeof y=="boolean"?E[b]=y:y.isMatrix3?(E[b]=y.elements[0],E[b+1]=y.elements[1],E[b+2]=y.elements[2],E[b+3]=0,E[b+4]=y.elements[3],E[b+5]=y.elements[4],E[b+6]=y.elements[5],E[b+7]=0,E[b+8]=y.elements[6],E[b+9]=y.elements[7],E[b+10]=y.elements[8],E[b+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-b),b):y.toArray(E,b)}function h(y,E,b,T){const S=y.value,m=E+"_"+b;if(Array.isArray(S)){T[m]===void 0&&(T[m]=[]);const v=T[m];let C=!1;for(let R=0;R<S.length;R++)_(S[R],v,R)===!0&&(C=!0);return C}return _(S,T,m)}function _(y,E,b){if(E[b]===void 0)return typeof y=="number"||typeof y=="boolean"?E[b]=y:ArrayBuffer.isView(y)?E[b]=y.slice():E[b]=y.clone(),!0;{const T=E[b];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return E[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function f(y){const E=y.uniforms;let b=0;const T=16;for(let m=0,v=E.length;m<v;m++){const C=Array.isArray(E[m])?E[m]:[E[m]];for(let R=0,D=C.length;R<D;R++){const I=C[R],P=Array.isArray(I.value)?I.value:[I.value],H=Array.isArray(E[m])||Array.isArray(I.value);let V=b;for(let B=0,Q=P.length;B<Q;B++){const $=P[B],X=x($,H),re=b%T,ye=re%X.boundary,ke=re+ye;b+=ye,ke!==0&&T-ke<X.storage&&(b+=T-ke),B===0&&(V=b),b+=X.storage}const J=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new J((b-V)/Float32Array.BYTES_PER_ELEMENT),I.__offset=V}}const S=b%T;return S>0&&(b+=T-S),y.__size=b,y.__cache={},this}function x(y,E){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(y){const E=y.target;E.removeEventListener("dispose",p),n.deleteBuffer(s[E.id]),delete s[E.id],delete a[E.id]}function g(){for(const y in s)n.deleteBuffer(s[y]);s={},a={}}return{bind:r,update:o,dispose:g}}const yg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let bi=null;function vg(){return bi===null&&(bi=new fd(yg,16,16,yn,zi),bi.name="DFG_LUT",bi.minFilter=$t,bi.magFilter=$t,bi.wrapS=Gi,bi.wrapT=Gi,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}class bg{constructor(e={}){const{canvas:t=Pu(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:_=Zt}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const x=_,p=new Set([ko,Do,Lo]),g=new Set([Zt,Ci,ks,ns,zo,Po]),y=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,S=null;const m=[],v=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let D=!1,I=null,P=null,H=null,V=null;this._outputColorSpace=Wt;let J=0,B=0,Q=null,$=-1,X=null;const re=new lt,ye=new lt;let ke=null;const Z=new Be(0);let me=0,Se=t.width,Ce=t.height,ge=1,Fe=null,yt=null;const ze=new lt(0,0,Se,Ce),it=new lt(0,0,Se,Ce);let ct=!1;const Xe=new Us,At=new Fo;let pt=!1,ei=!1;const dt=new tt,oi=new N,Rt=new lt,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ti=!1;function ii(){return Q===null?ge:1}let k=i;function ni(w,L){return t.getContext(w,L)}let ut,ht,oe,St,Pe,Ue,A,M,O,ee,Y,se,le,j,K,ae,be,z,q,te,ne,ue,he;try{const w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ao}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",fe,!1),k===null){const L="webgl2";if(k=ni(L,w),k===null)throw ni(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(w){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Qe("WebGLRenderer: "+w.message),w}function Ie(){ut=new wm(k),ut.init(),ne=new ug(k,ut),ht=new fm(k,ut,e,ne),oe=new cg(k,ut),ht.reversedDepthBuffer&&h&&oe.buffers.depth.setReversed(!0),P=k.createFramebuffer(),H=k.createFramebuffer(),V=k.createFramebuffer(),St=new Am(k),Pe=new K0,Ue=new dg(k,ut,oe,Pe,ht,ne,St),A=new Mm(R),M=new wh(k),ue=new um(k,M),O=new Em(k,M,St,ue),ee=new Cm(k,O,M,ue,St),z=new Rm(k,ht,Ue),K=new pm(Pe),Y=new j0(R,A,ut,ht,ue,K),se=new _g(R,Pe),le=new Y0,j=new ng(ut),be=new dm(R,A,oe,ee,f,l),ae=new lg(R,ee,ht),he=new xg(k,St,ht,oe),q=new hm(k,ut,St),te=new Tm(k,ut,St),St.programs=Y.programs,R.capabilities=ht,R.extensions=ut,R.properties=Pe,R.renderLists=le,R.shadowMap=ae,R.state=oe,R.info=St}x!==Zt&&(C=new Pm(x,t.width,t.height,o,s,a));const ie=new mg(R,k);this.xr=ie,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const w=ut.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ut.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(w){w===void 0||w===ge||(ge=w,this.setSize(Se,Ce,!1))},this.getSize=function(w){return w.set(Se,Ce)},this.setSize=function(w,L,W=!0){if(ie.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=w,Ce=L,t.width=Math.floor(w*ge),t.height=Math.floor(L*ge),W===!0&&(t.style.width=w+"px",t.style.height=L+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,L)},this.getDrawingBufferSize=function(w){return w.set(Se*ge,Ce*ge).floor()},this.setDrawingBufferSize=function(w,L,W){Se=w,Ce=L,ge=W,t.width=Math.floor(w*W),t.height=Math.floor(L*W),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,L)},this.setEffects=function(w){if(x===Zt){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let L=0;L<w.length;L++)if(w[L].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(re)},this.getViewport=function(w){return w.copy(ze)},this.setViewport=function(w,L,W,F){w.isVector4?ze.set(w.x,w.y,w.z,w.w):ze.set(w,L,W,F),oe.viewport(re.copy(ze).multiplyScalar(ii()).round())},this.getScissor=function(w){return w.copy(it)},this.setScissor=function(w,L,W,F){w.isVector4?it.set(w.x,w.y,w.z,w.w):it.set(w,L,W,F),oe.scissor(ye.copy(it).multiplyScalar(ii()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(w){oe.setScissorTest(ct=w)},this.setOpaqueSort=function(w){Fe=w},this.setTransparentSort=function(w){yt=w},this.getClearColor=function(w){return w.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(w=!0,L=!0,W=!0){let F=0;if(w){let G=!1;if(Q!==null){const ce=Q.texture.format;G=p.has(ce)}if(G){const ce=Q.texture.type,Me=g.has(ce),de=be.getClearColor(),_e=be.getClearAlpha(),Ae=de.r,Le=de.g,qe=de.b;Me?(y[0]=Ae,y[1]=Le,y[2]=qe,y[3]=_e,k.clearBufferuiv(k.COLOR,0,y)):(E[0]=Ae,E[1]=Le,E[2]=qe,E[3]=_e,k.clearBufferiv(k.COLOR,0,E))}else F|=k.COLOR_BUFFER_BIT}L&&(F|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(F|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&k.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),I=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),C!==null&&C.dispose(),be.dispose(),le.dispose(),j.dispose(),Ue.dispose(),Pe.dispose(),A.dispose(),ee.dispose(),O.dispose(),ue.dispose(),he.dispose(),Y.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Yo),ie.removeEventListener("sessionend",Jo),on.stop()};function Ge(w){w.preventDefault(),Ua("WebGLRenderer: Context Lost."),D=!0}function Te(){Ua("WebGLRenderer: Context Restored."),D=!1;const w=St.autoReset,L=ae.enabled,W=ae.autoUpdate,F=ae.needsUpdate,G=ae.type;Ie(),St.autoReset=w,ae.enabled=L,ae.autoUpdate=W,ae.needsUpdate=F,ae.type=G}function fe(w){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function He(w){const L=w.target;L.removeEventListener("dispose",He),vt(L)}function vt(w){li(w),Pe.remove(w)}function li(w){const L=Pe.get(w).programs;L!==void 0&&(L.forEach(function(W){Y.releaseProgram(W)}),(w.isShaderMaterial||w.isNodeMaterial)&&Y.releaseShaderCache(w))}this.renderBufferDirect=function(w,L,W,F,G,ce){L===null&&(L=qt);const Me=G.isMesh&&G.matrixWorld.determinantAffine()<0,de=Zd(w,L,W,F,G);oe.setMaterial(F,Me);let _e=W.index,Ae=1;if(F.wireframe===!0){if(_e=O.getWireframeAttribute(W),_e===void 0)return;Ae=2}const Le=W.drawRange,qe=W.attributes.position;let Ee=Le.start*Ae,We=(Le.start+Le.count)*Ae;ce!==null&&(Ee=Math.max(Ee,ce.start*Ae),We=Math.min(We,(ce.start+ce.count)*Ae)),_e!==null?(Ee=Math.max(Ee,0),We=Math.min(We,_e.count)):qe!=null&&(Ee=Math.max(Ee,0),We=Math.min(We,qe.count));const mt=We-Ee;if(mt<0||mt===1/0)return;ue.setup(G,F,de,W,_e);let at,st=q;if(_e!==null&&(at=M.get(_e),st=te,st.setIndex(at)),G.isMesh)F.wireframe===!0?(oe.setLineWidth(F.wireframeLinewidth*ii()),st.setMode(k.LINES)):st.setMode(k.TRIANGLES);else if(G.isLine){let Lt=F.linewidth;Lt===void 0&&(Lt=1),oe.setLineWidth(Lt*ii()),G.isLineSegments?st.setMode(k.LINES):G.isLineLoop?st.setMode(k.LINE_LOOP):st.setMode(k.LINE_STRIP)}else G.isPoints?st.setMode(k.POINTS):G.isSprite&&st.setMode(k.TRIANGLES);if(G.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))st.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Lt=G._multiDrawStarts,we=G._multiDrawCounts,Ft=G._multiDrawCount,et=_e?M.get(_e).bytesPerElement:1,ln=Pe.get(F).currentProgram.getUniforms();for(let Dt=0;Dt<Ft;Dt++)ln.setValue(k,"_gl_DrawID",Dt),st.render(Lt[Dt]/et,we[Dt])}else if(G.isInstancedMesh)st.renderInstances(Ee,mt,G.count);else if(W.isInstancedBufferGeometry){const Lt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,we=Math.min(W.instanceCount,Lt);st.renderInstances(Ee,mt,we)}else st.render(Ee,mt)};function Zo(w,L,W,F){I!==null&&w.isNodeMaterial&&I.setObject(F,w),pt===!0&&K.setState(w,W,!1),w.transparent===!0&&w.side===mi&&w.forceSinglePass===!1?(w.side=Vt,w.needsUpdate=!0,ds(w,L,F),w.side=nn,w.needsUpdate=!0,ds(w,L,F),w.side=mi):ds(w,L,F)}this.compile=function(w,L,W=null){W===null&&(W=w),I!==null&&I.renderStart(w,L,W),S=j.get(W),S.init(L),v.push(S),W.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),w!==W&&w.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),ei=this.localClippingEnabled,pt=K.init(this.clippingPlanes,ei),pt===!0&&K.setGlobalState(this.clippingPlanes,L),I!==null&&ae.render(S.state.shadowsArray,W,L);const F=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ce=G.material;if(ce)if(Array.isArray(ce))for(let Me=0;Me<ce.length;Me++){const de=ce[Me];Zo(de,W,L,G),F.add(de)}else Zo(ce,W,L,G),F.add(ce)}),S=v.pop(),I!==null&&I.renderEnd(),F},this.compileAsync=function(w,L,W=null){const F=this.compile(w,L,W);return new Promise(G=>{function ce(){if(F.forEach(function(Me){const _e=Pe.get(Me).currentProgram;(_e===void 0||_e.isReady())&&F.delete(Me)}),F.size===0){G(w);return}setTimeout(ce,10)}ut.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Za=null;function jd(w){Za&&Za(w)}function Yo(){on.stop()}function Jo(){on.start()}const on=new Md;on.setAnimationLoop(jd),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(w){Za=w,ie.setAnimationLoop(w),w===null?on.stop():on.start()},ie.addEventListener("sessionstart",Yo),ie.addEventListener("sessionend",Jo),this.render=function(w,L){if(L!==void 0&&L.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(w,L);const W=ie.enabled===!0&&ie.isPresenting===!0,F=C!==null&&(Q===null||W)&&C.begin(R,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(L),L=ie.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,L,Q),S=j.get(w,v.length),S.init(L),S.state.textureUnits=Ue.getTextureUnits(),v.push(S),dt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?At.setFromArrayCamera(L):Xe.setFromProjectionMatrix(dt,gi,L.reversedDepth),ei=this.localClippingEnabled,pt=K.init(this.clippingPlanes,ei),T=le.get(w,m.length),T.init(),m.push(T),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){const Me=R.xr.getDepthSensingMesh();Me!==null&&Ya(Me,L,-1/0,R.sortObjects)}Ya(w,L,0,R.sortObjects),T.finish(),I!==null&&I.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(Fe,yt),ti=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ti&&be.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),pt===!0&&K.beginShadows();const G=S.state.shadowsArray;if(ae.render(G,w,L),pt===!0&&K.endShadows(),(F&&C.hasRenderPass())===!1){const Me=T.opaque,de=T.transmissive;if(S.setupLights(),L.isArrayCamera){const _e=L.cameras;if(de.length>0)for(let Ae=0,Le=_e.length;Ae<Le;Ae++){const qe=_e[Ae];el(Me,de,w,qe)}ti&&be.render(w);for(let Ae=0,Le=_e.length;Ae<Le;Ae++){const qe=_e[Ae];Qo(T,w,qe,qe.viewport)}}else de.length>0&&el(Me,de,w,L),ti&&be.render(w),Qo(T,w,L)}Q!==null&&B===0&&(Ue.updateMultisampleRenderTarget(Q),Ue.updateRenderTargetMipmap(Q)),F&&C.end(R),w.isScene===!0&&w.onAfterRender(R,w,L),ue.resetDefaultState(),$=-1,X=null,v.pop(),v.length>0?(S=v[v.length-1],Ue.setTextureUnits(S.state.textureUnits),pt===!0&&K.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,I!==null&&I.renderEnd()};function Ya(w,L,W,F){if(w.visible===!1)return;if(w.layers.test(L.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(L);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){const Me=L.isArrayCamera?At:Xe;if(!w.frustumCulled||w.intersectsFrustum(Me)){F&&Rt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(dt);const de=ee.update(w),_e=w.material;_e.visible&&T.push(w,de,_e,W,Rt.z,null,L)}}else if(w.isMesh||w.isLine||w.isPoints){const Me=L.isArrayCamera?At:Xe;if(!w.frustumCulled||w.intersectsFrustum(Me)){const de=ee.update(w),_e=w.material;if(F&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Rt.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Rt.copy(de.boundingSphere.center)),Rt.applyMatrix4(w.matrixWorld).applyMatrix4(dt)),Array.isArray(_e)){const Ae=de.groups;for(let Le=0,qe=Ae.length;Le<qe;Le++){const Ee=Ae[Le],We=_e[Ee.materialIndex];We&&We.visible&&T.push(w,de,We,W,Rt.z,Ee,L)}}else _e.visible&&T.push(w,de,_e,W,Rt.z,null,L)}}}const ce=w.children;for(let Me=0,de=ce.length;Me<de;Me++)Ya(ce[Me],L,W,F)}function Qo(w,L,W,F){const{opaque:G,transmissive:ce,transparent:Me}=w;S.setupLightsView(W),pt===!0&&K.setGlobalState(R.clippingPlanes,W),F&&oe.viewport(re.copy(F)),G.length>0&&Gs(G,L,W),ce.length>0&&Gs(ce,L,W),Me.length>0&&Gs(Me,L,W),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function el(w,L,W,F){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[F.id]===void 0){const Ee=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[F.id]=new Ai(1,1,{generateMipmaps:!0,type:Ee?zi:Zt,minFilter:is,samples:Math.max(4,ht.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}const ce=S.state.transmissionRenderTarget[F.id],Me=F.viewport||re;ce.setSize(Me.z*R.transmissionResolutionScale,Me.w*R.transmissionResolutionScale);const de=R.getRenderTarget(),_e=R.getActiveCubeFace(),Ae=R.getActiveMipmapLevel();R.setRenderTarget(ce),R.getClearColor(Z),me=R.getClearAlpha(),me<1&&R.setClearColor(16777215,.5),R.clear(),ti&&be.render(W);const Le=R.toneMapping;R.toneMapping=Vi;const qe=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),S.setupLightsView(F),pt===!0&&K.setGlobalState(R.clippingPlanes,F),Gs(w,W,F),Ue.updateMultisampleRenderTarget(ce),Ue.updateRenderTargetMipmap(ce),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let We=0,mt=L.length;We<mt;We++){const at=L[We],{object:st,geometry:Lt,material:we,group:Ft}=at;if(we.side===mi&&st.layers.test(F.layers)){const et=we.side;we.side=Vt,we.needsUpdate=!0,tl(st,W,F,Lt,we,Ft),we.side=et,we.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ue.updateMultisampleRenderTarget(ce),Ue.updateRenderTargetMipmap(ce))}R.setRenderTarget(de,_e,Ae),R.setClearColor(Z,me),qe!==void 0&&(F.viewport=qe),R.toneMapping=Le}function Gs(w,L,W){const F=L.isScene===!0?L.overrideMaterial:null;for(let G=0,ce=w.length;G<ce;G++){const Me=w[G],{object:de,geometry:_e,group:Ae}=Me;let Le=Me.material;Le.allowOverride===!0&&F!==null&&(Le=F),de.layers.test(W.layers)&&tl(de,L,W,_e,Le,Ae)}}function tl(w,L,W,F,G,ce){I!==null&&G.isNodeMaterial&&I.setObject(w,G),w.onBeforeRender(R,L,W,F,G,ce),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(R,L,W,F,w,ce),G.transparent===!0&&G.side===mi&&G.forceSinglePass===!1?(G.side=Vt,G.needsUpdate=!0,R.renderBufferDirect(W,L,F,G,w,ce),G.side=nn,G.needsUpdate=!0,R.renderBufferDirect(W,L,F,G,w,ce),G.side=mi):R.renderBufferDirect(W,L,F,G,w,ce),w.onAfterRender(R,L,W,F,G,ce)}function il(w){let L=0;for(const W of w)W.texture!==null&&L++;return L}function ds(w,L,W){L.isScene!==!0&&(L=qt);const F=Pe.get(w),G=S.state.lights,ce=S.state.shadowsArray,Me=G.state.version,de=Y.getParameters(w,G.state,ce,L,W,S.state.lightProbeGridArray),_e=Y.getProgramCacheKey(de);let Ae=F.programs;F.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?L.environment:null,F.fog=L.fog;const Le=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;F.envMap=A.get(w.envMap||F.environment,Le),F.envMapRotation=F.environment!==null&&w.envMap===null?L.environmentRotation:w.envMapRotation,Ae===void 0&&(w.addEventListener("dispose",He),Ae=new Map,F.programs=Ae,F.programVariants=new Map);let qe=Ae.get(_e);if(qe!==void 0){if(F.currentProgram===qe&&F.lightsStateVersion===Me)return sl(w,de),qe}else de.uniforms=Y.getUniforms(w),I!==null&&w.isNodeMaterial&&I.build(w,W,de),w.onBeforeCompile(de,R),qe=Y.acquireProgram(de,_e),Ae.set(_e,qe),F.uniforms=de.uniforms;const Ee=F.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ee.clippingPlanes=K.uniform),sl(w,de),F.needsLights=Jd(w),F.lightsStateVersion=Me,F.needsLights&&(Ee.ambientLightColor.value=G.state.ambient,Ee.sunLights.value=G.state.sun,Ee.sunLightShadows.value=G.state.sunShadow,Ee.directionalLights.value=G.state.directional,Ee.directionalLightShadows.value=G.state.directionalShadow,Ee.spotLights.value=G.state.spot,Ee.spotLightShadows.value=G.state.spotShadow,Ee.rectAreaLights.value=G.state.rectArea,Ee.ltc_1.value=G.state.rectAreaLTC1,Ee.ltc_2.value=G.state.rectAreaLTC2,Ee.pointLights.value=G.state.point,Ee.pointLightShadows.value=G.state.pointShadow,Ee.hemisphereLights.value=G.state.hemi,Ee.sunShadowMatrix.value=G.state.sunShadowMatrix,Ee.sunShadowCascade.value=G.state.sunShadowCascade,Ee.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ee.spotLightMatrix.value=G.state.spotLightMatrix,Ee.spotLightMap.value=G.state.spotLightMap,Ee.pointShadowMatrix.value=G.state.pointShadowMatrix),F.numLightProbeGrids=il(S.state.lightProbeGridArray),F.currentProgram=qe,F.uniformsList=null,qe}function Kd(w,L,W,F,G){const ce=Pe.get(w),Me=ce.currentProgram.id+","+F+","+G;let de=ce.programVariants.get(Me);return de===void 0?(de=ds(w,L,W),ce.programVariants.set(Me,de)):(ce.currentProgram=de,ce.uniformsList=null,ce.outputColorSpace=F,ce.toneMapping=G),de}function nl(w){if(w.uniformsList===null){const L=w.currentProgram.getUniforms();w.uniformsList=Pa.seqWithValue(L.seq,w.uniforms)}return w.uniformsList}function sl(w,L){const W=Pe.get(w);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function Zd(w,L,W,F,G){L.isScene!==!0&&(L=qt),Ue.resetTextureUnits();const ce=L.fog,Me=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?L.environment:null,de=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ze.workingColorSpace,_e=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Ae=A.get(F.envMap||Me,_e),Le=F.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qe=!!W.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ee=!!W.morphAttributes.position,We=!!W.morphAttributes.normal,mt=!!W.morphAttributes.color;let at=Vi;F.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(at=R.toneMapping);const st=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Lt=st!==void 0?st.length:0,we=Pe.get(F),Ft=S.state.lights;if(pt===!0&&(ei===!0||w!==X)){const ot=w===X&&F.id===$;K.setState(F,w,ot)}let et=!1,ln=!1;F.version===we.__version?we.needsLights&&we.lightsStateVersion!==Ft.state.version||G.isBatchedMesh&&we.batching===!1||!G.isBatchedMesh&&we.batching===!0||G.isBatchedMesh&&we.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&we.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&we.instancing===!1||!G.isInstancedMesh&&we.instancing===!0||G.isSkinnedMesh&&we.skinning===!1||!G.isSkinnedMesh&&we.skinning===!0||G.isInstancedMesh&&we.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&we.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&we.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&we.instancingMorph===!1&&G.morphTexture!==null||we.envMap!==Ae||F.fog===!0&&we.fog!==ce||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==K.numPlanes||we.numIntersection!==K.numIntersection)||we.vertexAlphas!==Le||we.vertexTangents!==qe||we.morphTargets!==Ee||we.morphNormals!==We||we.morphColors!==mt||we.morphTargetsCount!==Lt||we.numLightProbeGrids!==il(S.state.lightProbeGridArray)?et=!0:(we.outputColorSpace!==de||we.toneMapping!==at)&&(ln=!0):(et=!0,we.__version=F.version);let Dt=we.currentProgram;(et===!0||ln===!0)&&(Dt=ln===!0?Kd(F,L,G,de,at):ds(F,L,G),I&&F.isNodeMaterial&&I.onUpdateProgram(F,Dt,we));let Hs=!1,ji=!1,cn=!1;const Ye=Dt.getUniforms(),Tt=we.uniforms;if(oe.useProgram(Dt.program)&&(Hs=!0,ji=!0,cn=!0),F.id!==$&&($=F.id,ji=!0),Hs||X!==w){oe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ye.setValue(k,"projectionMatrix",w.projectionMatrix),Ye.setValue(k,"viewMatrix",w.matrixWorldInverse);const Mt=Ye.map.cameraPosition;Mt!==void 0&&Mt.setValue(k,oi.setFromMatrixPosition(w.matrixWorld)),ht.logarithmicDepthBuffer&&Ye.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Ye.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),X!==w&&(X=w,ji=!0,cn=!0)}if(we.needsLights&&(Ft.state.sunShadowMap.length>0&&Ye.setValue(k,"sunShadowMap",Ft.state.sunShadowMap,Ue),Ft.state.directionalShadowMap.length>0&&Ye.setValue(k,"directionalShadowMap",Ft.state.directionalShadowMap,Ue),Ft.state.spotShadowMap.length>0&&Ye.setValue(k,"spotShadowMap",Ft.state.spotShadowMap,Ue),Ft.state.pointShadowMap.length>0&&Ye.setValue(k,"pointShadowMap",Ft.state.pointShadowMap,Ue)),G.isSkinnedMesh){Ye.setOptional(k,G,"bindMatrix"),Ye.setOptional(k,G,"bindMatrixInverse");const ot=G.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),Ye.setValue(k,"boneTexture",ot.boneTexture,Ue))}G.isBatchedMesh&&(Ye.setOptional(k,G,"batchingTexture"),Ye.setValue(k,"batchingTexture",G._matricesTexture,Ue),Ye.setOptional(k,G,"batchingIdTexture"),Ye.setValue(k,"batchingIdTexture",G._indirectTexture,Ue),Ye.setOptional(k,G,"batchingColorTexture"),G._colorsTexture!==null&&Ye.setValue(k,"batchingColorTexture",G._colorsTexture,Ue));const ci=W.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&z.update(G,W,Dt),(ji||we.receiveShadow!==G.receiveShadow)&&(we.receiveShadow=G.receiveShadow,Ye.setValue(k,"receiveShadow",G.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&L.environment!==null&&(Tt.envMapIntensity.value=L.environmentIntensity),Tt.dfgLUT!==void 0&&(Tt.dfgLUT.value=vg()),ji){if(Ye.setValue(k,"toneMappingExposure",R.toneMappingExposure),we.needsLights&&Yd(Tt,cn),ce&&F.fog===!0&&se.refreshFogUniforms(Tt,ce),se.refreshMaterialUniforms(Tt,F,ge,Ce,S.state.transmissionRenderTarget[w.id]),we.needsLights&&we.numLightProbeGrids>0){const ot=b;let Mt=0;for(const xi of S.state.lightProbeGridArray)xi.texture!==null&&(ot.textures[Mt]=xi.texture,ot.min[Mt]=xi.boundingBox.min,ot.max[Mt]=xi.boundingBox.max,ot.resolution[Mt]=xi.resolution,ot.intensity[Mt]=xi.intensity,Mt++);for(const xi in ot)ot[xi].length=Mt;Tt.probesSH.value=ot.textures,Tt.probesMin.value=ot.min,Tt.probesMax.value=ot.max,Tt.probesResolution.value=ot.resolution,Tt.probesIntensity.value=ot.intensity}Pa.upload(k,nl(we),Tt,Ue)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Pa.upload(k,nl(we),Tt,Ue),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Ye.setValue(k,"center",G.center),Ye.setValue(k,"modelViewMatrix",G.modelViewMatrix),Ye.setValue(k,"normalMatrix",G.normalMatrix),Ye.setValue(k,"modelMatrix",G.matrixWorld),F.uniformsGroups!==void 0){const ot=F.uniformsGroups;for(let Mt=0,xi=ot.length;Mt<xi;Mt++){const rl=ot[Mt];he.update(rl,Dt),he.bind(rl,Dt)}}return Dt}function Yd(w,L){w.ambientLightColor.needsUpdate=L,w.sunLights.needsUpdate=L,w.sunLightShadows.needsUpdate=L,w.directionalLights.needsUpdate=L,w.directionalLightShadows.needsUpdate=L,w.pointLights.needsUpdate=L,w.pointLightShadows.needsUpdate=L,w.spotLights.needsUpdate=L,w.spotLightShadows.needsUpdate=L,w.rectAreaLights.needsUpdate=L,w.hemisphereLights.needsUpdate=L}function Jd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,L,W){const F=Pe.get(w);F.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Pe.get(w.texture).__webglTexture=L,Pe.get(w.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:W,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,L){const W=Pe.get(w);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(w,L=0,W=0){Q=w,J=L,B=W;let F=null,G=!1,ce=!1;if(w){const de=Pe.get(w);if(de.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(k.FRAMEBUFFER,de.__webglFramebuffer),re.copy(w.viewport),ye.copy(w.scissor),ke=w.scissorTest,oe.viewport(re),oe.scissor(ye),oe.setScissorTest(ke),$=-1;return}else if(de.__webglFramebuffer===void 0)Ue.setupRenderTarget(w);else if(de.__hasExternalTextures)Ue.rebindTextures(w,Pe.get(w.texture).__webglTexture,Pe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Le=w.depthTexture;if(de.__boundDepthTexture!==Le){if(Le!==null&&Pe.has(Le)&&(w.width!==Le.image.width||w.height!==Le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(w)}}const _e=w.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ce=!0);const Ae=Pe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ae[L])?F=Ae[L][W]:F=Ae[L],G=!0):w.samples>0&&Ue.useMultisampledRTT(w)===!1?F=Pe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ae)?F=Ae[W]:F=Ae,re.copy(w.viewport),ye.copy(w.scissor),ke=w.scissorTest}else re.copy(ze).multiplyScalar(ge).round(),ye.copy(it).multiplyScalar(ge).round(),ke=ct;if(W!==0&&(F=P),oe.bindFramebuffer(k.FRAMEBUFFER,F)&&oe.drawBuffers(w,F),oe.viewport(re),oe.scissor(ye),oe.setScissorTest(ke),G){const de=Pe.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+L,de.__webglTexture,W)}else if(ce){const de=L;for(let _e=0;_e<w.textures.length;_e++){const Ae=Pe.get(w.textures[_e]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+_e,Ae.__webglTexture,W,de)}}else if(w!==null&&W!==0){const de=Pe.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,de.__webglTexture,W)}$=-1};function al(w){const L=Pe.get(w);return(L.__readFormat!==w.format||L.__readType!==w.type)&&(L.__readFormat=w.format,L.__readType=w.type,L.__formatReadable=ht.textureFormatReadable(w.format),L.__typeReadable=ht.textureTypeReadable(w.type)),L}this.readRenderTargetPixels=function(w,L,W,F,G,ce,Me,de=0){if(!(w&&w.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me]),Array.isArray(_e)&&(_e=_e[0]),_e){const Ae=oe.getBoundFramebuffer(k.READ_FRAMEBUFFER);oe.bindFramebuffer(k.READ_FRAMEBUFFER,_e);try{const Le=w.textures[de],qe=Le.format,Ee=Le.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+de);const We=al(Le);if(We.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=w.width-F&&W>=0&&W<=w.height-G&&k.readPixels(L,W,F,G,ne.convert(qe),ne.convert(Ee),ce)}finally{oe.bindFramebuffer(k.READ_FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(w,L,W,F,G,ce,Me,de=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me]),Array.isArray(_e)&&(_e=_e[0]),_e)if(L>=0&&L<=w.width-F&&W>=0&&W<=w.height-G){const Ae=oe.getBoundFramebuffer(k.READ_FRAMEBUFFER);oe.bindFramebuffer(k.READ_FRAMEBUFFER,_e);const Le=w.textures[de],qe=Le.format,Ee=Le.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+de);const We=al(Le);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,mt),k.bufferData(k.PIXEL_PACK_BUFFER,ce.byteLength,k.STREAM_READ),k.readPixels(L,W,F,G,ne.convert(qe),ne.convert(Ee),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(k.READ_FRAMEBUFFER,Ae);const at=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Iu(k,at,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,mt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ce),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(mt),k.deleteSync(at),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,L=null,W=0){const F=Math.pow(2,-W),G=Math.floor(w.image.width*F),ce=Math.floor(w.image.height*F),Me=L!==null?L.x:0,de=L!==null?L.y:0;Ue.setTexture2D(w,0),oe.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,Me,de,G,ce),oe.unbindTexture()},this.copyTextureToTexture=function(w,L,W=null,F=null,G=0,ce=0){let Me,de,_e,Ae,Le,qe,Ee,We,mt;const at=w.isCompressedTexture?w.mipmaps[ce]:w.image;if(W!==null)Me=W.max.x-W.min.x,de=W.max.y-W.min.y,_e=W.isBox3?W.max.z-W.min.z:1,Ae=W.min.x,Le=W.min.y,qe=W.isBox3?W.min.z:0;else{const Ye=Math.pow(2,-G);Me=Math.floor(w.width*Ye),de=Math.floor(w.height*Ye),w.isDataArrayTexture?_e=at.depth:w.isData3DTexture?_e=Math.floor(at.depth*Ye):_e=1,Ae=0,Le=0,qe=0}F!==null?(Ee=F.x,We=F.y,mt=F.z):(Ee=0,We=0,mt=0);const st=ne.convert(L.format),Lt=ne.convert(L.type);let we;L.isData3DTexture?(Ue.setTexture3D(L,0),we=k.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ue.setTexture2DArray(L,0),we=k.TEXTURE_2D_ARRAY):(Ue.setTexture2D(L,0),we=k.TEXTURE_2D),oe.activeTexture(k.TEXTURE0),oe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,L.flipY),oe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),oe.pixelStorei(k.UNPACK_ALIGNMENT,L.unpackAlignment);const Ft=oe.getParameter(k.UNPACK_ROW_LENGTH),et=oe.getParameter(k.UNPACK_IMAGE_HEIGHT),ln=oe.getParameter(k.UNPACK_SKIP_PIXELS),Dt=oe.getParameter(k.UNPACK_SKIP_ROWS),Hs=oe.getParameter(k.UNPACK_SKIP_IMAGES);oe.pixelStorei(k.UNPACK_ROW_LENGTH,at.width),oe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,at.height),oe.pixelStorei(k.UNPACK_SKIP_PIXELS,Ae),oe.pixelStorei(k.UNPACK_SKIP_ROWS,Le),oe.pixelStorei(k.UNPACK_SKIP_IMAGES,qe);const ji=w.isDataArrayTexture||w.isData3DTexture,cn=L.isDataArrayTexture||L.isData3DTexture;if(w.isDepthTexture){const Ye=Pe.get(w),Tt=Pe.get(L),ci=Pe.get(Ye.__renderTarget),ot=Pe.get(Tt.__renderTarget);oe.bindFramebuffer(k.READ_FRAMEBUFFER,ci.__webglFramebuffer),oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let Mt=0;Mt<_e;Mt++)ji&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pe.get(w).__webglTexture,G,qe+Mt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pe.get(L).__webglTexture,ce,mt+Mt)),k.blitFramebuffer(Ae,Le,Ae+Me,Le+de,Ee,We,Ee+Me,We+de,k.DEPTH_BUFFER_BIT,k.NEAREST);oe.bindFramebuffer(k.READ_FRAMEBUFFER,null),oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||Pe.has(w)){const Ye=Pe.get(w),Tt=Pe.get(L);oe.bindFramebuffer(k.READ_FRAMEBUFFER,H),oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,V);for(let ci=0;ci<_e;ci++)ji?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ye.__webglTexture,G,qe+ci):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ye.__webglTexture,G),cn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Tt.__webglTexture,ce,mt+ci):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Tt.__webglTexture,ce),G!==0?k.blitFramebuffer(Ae,Le,Ae+Me,Le+de,Ee,We,Ee+Me,We+de,k.COLOR_BUFFER_BIT,k.NEAREST):cn?k.copyTexSubImage3D(we,ce,Ee,We,mt+ci,Ae,Le,Me,de):k.copyTexSubImage2D(we,ce,Ee,We,Ae,Le,Me,de);oe.bindFramebuffer(k.READ_FRAMEBUFFER,null),oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else cn?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(we,ce,Ee,We,mt,Me,de,_e,st,Lt,at.data):L.isCompressedArrayTexture?k.compressedTexSubImage3D(we,ce,Ee,We,mt,at.width,at.height,_e,st,at.data):k.texSubImage3D(we,ce,Ee,We,mt,Me,de,_e,st,Lt,at):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ce,Ee,We,Me,de,st,Lt,at.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ce,Ee,We,at.width,at.height,st,at.data):k.texSubImage2D(k.TEXTURE_2D,ce,Ee,We,Me,de,st,Lt,at);oe.pixelStorei(k.UNPACK_ROW_LENGTH,Ft),oe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,et),oe.pixelStorei(k.UNPACK_SKIP_PIXELS,ln),oe.pixelStorei(k.UNPACK_SKIP_ROWS,Dt),oe.pixelStorei(k.UNPACK_SKIP_IMAGES,Hs),ce===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&k.generateMipmap(we),oe.unbindTexture()},this.initRenderTarget=function(w){Pe.get(w).__webglFramebuffer===void 0&&Ue.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ue.setTextureCube(w,0):w.isData3DTexture?Ue.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ue.setTexture2DArray(w,0):Ue.setTexture2D(w,0),oe.unbindTexture()},this.resetState=function(){J=0,B=0,Q=null,oe.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}function Sg(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),a={},r={},o=n[0].morphTargetsRelative,l=new It;l.morphTargetsRelative=o;let c=0;for(let d=0;d<n.length;++d){const u=n[d];let h=0,_=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.attributes[f]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==n[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f]),_++}if(_!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,d),c+=f}}if(t){let d=0;const u=[];for(let h=0;h<n.length;++h){const _=n[h].index;for(let f=0;f<_.count;++f)u.push(_.getX(f)+d);d+=n[h].attributes.position.count}l.setIndex(u)}for(const d in a){const u=gc(a[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(const d in r){const u=r[d][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<u;++h){const _=[];for(let x=0;x<r[d].length;++x)_.push(r[d][x][h]);const f=gc(_);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(f)}}}return l}function gc(n){let e,t,i,s=-1,a=0;for(let c=0;c<n.length;++c){const d=n[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=d.isInterleavedBufferAttribute?Yt:d.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=d.count*t}const r=new e(a),o=new _i(r,t,i);let l=0;for(let c=0;c<n.length;++c){const d=n[c];if(d.isInterleavedBufferAttribute){const u=l/t;for(let h=0,_=d.count;h<_;h++)for(let f=0;f<t;f++){const x=d.getComponent(h,f);o.setComponent(h+u,f,x)}}else r.set(d.array,l);l+=d.count*t}return s!==void 0&&(o.gpuType=s),o}const Mg=new Float64Array(1);new Int32Array(Mg.buffer);const wg=new En(1,1,1),Eg=new Ei(1,1);new os(1,1,1,10);new Tn(1,0);new Tn(1,1);const Tg=(()=>{const n=new It;return n.setAttribute("position",new xt([-.16,0,0,.16,0,0,0,-.42,0],3)),n.setAttribute("uv",new xt([0,1,1,1,.5,0],2)),n.computeVertexNormals(),n})();function ai(n,e=0,t=0){const i=new Be(n);return i.offsetHSL(0,t,e),"#"+i.getHexString()}function Pi(n=1){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}const Ag=(n,e,t)=>Math.max(e,Math.min(t,n)),Qn=new Map;function U(n,e={}){const t=n+JSON.stringify(e);return Qn.has(t)||Qn.set(t,new Os({color:n,roughness:.88,metalness:0,flatShading:!0,...e})),Qn.get(t)}function rs(n,e={}){const t="basic:"+n+JSON.stringify(e);return Qn.has(t)||Qn.set(t,new Fs({color:n,...e})),Qn.get(t)}function es(n,e={}){return new Os({map:n,roughness:.92,metalness:0,...e})}function Rg(n,e={}){return new Fs({map:n,toneMapped:!1,transparent:!!e.transparent,alphaTest:e.alphaTest||0,side:e.doubleSide?mi:nn,depthWrite:e.depthWrite!==!1,...e})}class Qt{constructor(){this.buckets=new Map}addGeometry(e,t,i,s=!1){let a=e.index?e.toNonIndexed():e.clone();a.applyMatrix4(i),a.hasAttribute("uv2")&&a.deleteAttribute("uv2"),a.clearGroups();const r=t.uuid+(s?"|c":"|n");this.buckets.has(r)||this.buckets.set(r,{material:t,cast:s,geos:[]}),this.buckets.get(r).geos.push(a)}_matrix(e,t,i,s=0,a=0,r=0,o=1,l=1,c=1){const d=new Sn().setFromEuler(new qi(s,a,r,"YXZ"));return new tt().compose(new N(e,t,i),d,new N(o,l,c))}box(e,t,i,s,a,r,o,l={}){return this.addGeometry(wg,e,this._matrix(a,r,o,l.rx,l.ry,l.rz,t,i,s),!!l.cast),this}cyl(e,t,i,s,a,r,o,l,c={}){const d=new os(t,i,s,a);return this.addGeometry(d,e,this._matrix(r,o,l,c.rx,c.ry,c.rz),!!c.cast),this}ico(e,t,i,s,a,r,o={}){const l=new Tn(t,i);return this.addGeometry(l,e,this._matrix(s,a,r,o.rx,o.ry,o.rz,o.sx||1,o.sy||1,o.sz||1),!!o.cast),this}sphere(e,t,i,s,a,r={}){const o=new Bs(t,r.ws||10,r.hs||7);return this.addGeometry(o,e,this._matrix(i,s,a,r.rx,r.ry,r.rz,r.sx||1,r.sy||1,r.sz||1),!!r.cast),this}build(e){for(const t of this.buckets.values()){if(!t.geos.length)continue;const i=Sg(t.geos,!1);for(const a of t.geos)a.dispose();if(!i)continue;const s=new _t(i,t.material);s.castShadow=t.cast,s.receiveShadow=!0,e.add(s)}return this.buckets.clear(),e}}function Xt(n,e,t,{repeat:i=null,anisotropy:s=4}={}){const a=document.createElement("canvas");a.width=n,a.height=e;const r=a.getContext("2d");t(r,n,e);const o=new dh(a);return o.colorSpace=Wt,o.anisotropy=s,i&&(o.wrapS=o.wrapT=gn,o.repeat.set(i[0],i[1])),o}function _c(n,e,t,i,s,a=400){let r=Math.floor(i);do{if(n.font=`${a} ${r}px "${s}", sans-serif`,n.measureText(e).width<=t)break;r-=2}while(r>10);return r}function Jt(n,e={}){const{w:t=512,h:i=128,bg:s="#efe2c4",fg:a="#2c2118",border:r=8,borderColor:o=null,stripe:l=null,stripePos:c="both",font:d="Russo One",weight:u=400,size:h=null,sub:_=null,subColor:f=null,subSize:x=.3,subFont:p="PT Sans",padding:g=26,grain:y=.08,seed:E=7,autoCase:b=!1}=e,T=b?n.toUpperCase():n;return Xt(t,i,S=>{S.fillStyle=s,S.fillRect(0,0,t,i);const m=S.createLinearGradient(0,0,0,i);m.addColorStop(0,"rgba(255,255,255,0.12)"),m.addColorStop(.55,"rgba(255,255,255,0)"),m.addColorStop(1,"rgba(0,0,0,0.10)"),S.fillStyle=m,S.fillRect(0,0,t,i);const v=o||a;if(r>0&&(S.strokeStyle=v,S.lineWidth=r,S.strokeRect(r/2+2,r/2+2,t-r-4,i-r-4)),l){S.fillStyle=l;const I=Math.max(5,i*.06);c!=="bottom"&&S.fillRect(r+2,r+2,t-r*2-4,I),c!=="top"&&S.fillRect(r+2,i-r-2-I,t-r*2-4,I)}if(y>0){const I=Pi(E+t),P=Math.floor(t*i/700*y*8);for(let H=0;H<P;H++)S.fillStyle=I()>.5?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.07)",S.fillRect(I()*t,I()*i,1+I()*3,1+I()*2)}const C=t-g*2,R=_?i*(1-x-.1):i;let D=h||Math.floor(R*.62);if(D=_c(S,T,C,D,d,u),S.fillStyle=a,S.textAlign="center",S.textBaseline="middle",S.font=`${u} ${D}px "${d}", sans-serif`,S.fillText(T,t/2,_?i*(.5-x/2-.02):i*.5+2),_){let I=Math.min(i*x,t*.85/Math.max(8,_.length)*1.75);I=_c(S,_,C,I,p,700),S.fillStyle=f||a,S.font=`700 ${I}px "${p}", sans-serif`,S.fillText(_,t/2,i*(.5+(1-x)/2-.01))}})}function Cg({title:n,sub:e,top:t="PRL • 1980",bg:i="#efe1c2",fg:s="#a62e28",accent:a="#2f4f7a",w:r=1024,h:o=320}){return Xt(r,o,l=>{l.fillStyle=i,l.fillRect(0,0,r,o),l.save(),l.translate(105,o/2);for(let d=0;d<12;d++)l.rotate(Math.PI/6),l.fillStyle=d%2?a:s,l.globalAlpha=.9,l.beginPath(),l.moveTo(0,0),l.lineTo(260,-24),l.lineTo(260,24),l.closePath(),l.fill();l.restore(),l.fillStyle=i,l.beginPath(),l.arc(105,o/2,62,0,Math.PI*2),l.fill(),l.strokeStyle=s,l.lineWidth=8,l.stroke(),l.fillStyle=s,l.font='400 28px "Russo One", sans-serif',l.textAlign="center",l.fillText("★",105,o/2+11),l.textAlign="center",l.fillStyle=a,l.font='700 26px "PT Mono", monospace',l.fillText(t,r/2+70,48),l.fillStyle=s;let c=168;do l.font=`400 ${c}px "Russo One", sans-serif`,c-=4;while(l.measureText(n).width>r-360&&c>40);if(l.fillText(n,r/2+70,o*.53),e){l.fillStyle=a;let d=32;do l.font=`700 ${d}px "PT Sans", sans-serif`,d-=2;while(l.measureText(e).width>r-360&&d>15);l.fillText(e,r/2+70,o-40)}l.strokeStyle=a,l.lineWidth=8,l.strokeRect(14,14,r-28,o-28)})}function kd(n,e="#efe2c4",t=8){return Xt(256,128,(i,s,a)=>{const r=s/t;for(let o=0;o<t;o++)i.fillStyle=o%2?e:n,i.fillRect(o*r,0,r+1,a),i.fillStyle="rgba(0,0,0,0.07)",i.fillRect(o*r+r-2,0,2,a);i.fillStyle="rgba(0,0,0,0.08)",i.fillRect(0,a-8,s,8),i.fillStyle="rgba(255,255,255,0.07)",i.fillRect(0,0,s,10)})}function Nd(n,e="#efe2c4",t=12){return Xt(768,84,(i,s,a)=>{const r=s/t;for(let o=0;o<t;o++){const l=o*r,c=l+r/2;i.fillStyle=o%2?e:n,i.beginPath(),i.moveTo(l,0),i.lineTo(l,24),i.arc(c,24,r/2,Math.PI,0,!0),i.lineTo(l+r,0),i.closePath(),i.fill(),i.strokeStyle="rgba(0,0,0,0.14)",i.lineWidth=2,i.stroke(),i.fillStyle="rgba(0,0,0,0.07)",i.fillRect(l,0,2,24)}i.fillStyle="rgba(0,0,0,0.12)",i.fillRect(0,0,s,6)})}function xc(n=3,e=["#b4a58f","#a69680","#b9ab95","#9a8c79","#c0af96","#8f8373"]){return Xt(512,512,(t,i,s)=>{const a=Pi(n);t.fillStyle="#7e7364",t.fillRect(0,0,i,s);const r=10,o=6,l=s/r,c=i/o;for(let d=0;d<r;d++){const u=d%2*c*.5;for(let h=-1;h<=o;h++){const _=h*c+u+2.5,f=d*l+2.5,x=c-5,p=l-5;t.fillStyle=e[Math.floor(a()*e.length)],t.beginPath(),t.roundRect(_,f,x,p,6),t.fill(),t.fillStyle="rgba(255,255,255,0.10)",t.fillRect(_+5,f+4,x-10,3),t.fillStyle="rgba(0,0,0,0.10)",t.fillRect(_+5,f+p-7,x-10,3),a()<.35&&(t.fillStyle="rgba(60,50,40,0.10)",t.beginPath(),t.arc(_+x*a(),f+p*a(),8+a()*16,0,Math.PI*2),t.fill())}}for(let d=0;d<900;d++)t.fillStyle=a()>.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",t.fillRect(a()*i,a()*s,2,2)})}function zg(){return Xt(256,256,(n,e,t)=>{const i=Pi(91);n.fillStyle="#6c6964",n.fillRect(0,0,e,t);for(let s=0;s<2600;s++)n.fillStyle=i()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.10)",n.fillRect(i()*e,i()*t,1+i()*2,1+i()*2)})}function Pg(){return Xt(512,256,(n,e,t)=>{n.fillStyle="#7c3329",n.fillRect(0,0,e,t),n.strokeStyle="#d4b277",n.lineWidth=10,n.strokeRect(12,12,e-24,t-24),n.strokeStyle="#3f2c24",n.lineWidth=4,n.strokeRect(28,28,e-56,t-56),n.save(),n.translate(e/2,t/2),n.rotate(Math.PI/4),n.fillStyle="#3c3f48",n.fillRect(-58,-58,116,116),n.strokeStyle="#d4b277",n.lineWidth=7,n.strokeRect(-58,-58,116,116),n.fillStyle="#d4b277",n.fillRect(-22,-22,44,44),n.restore(),n.fillStyle="#d4b277";for(const i of[90,e-90])for(const s of[70,t-70])n.save(),n.translate(i,s),n.rotate(Math.PI/4),n.fillRect(-15,-15,30,30),n.restore();n.fillStyle="#d4b277";for(let i=8;i<t;i+=12)n.fillRect(0,i,12,5),n.fillRect(e-12,i,12,5)})}function Ig(){return Xt(512,384,(n,e,t)=>{n.fillStyle="#071a0c",n.fillRect(0,0,e,t);for(let i=0;i<t;i+=4)n.fillStyle="rgba(0,0,0,0.22)",n.fillRect(0,i,e,2);n.fillStyle="#8dff92",n.shadowColor="#5dff70",n.shadowBlur=12,n.font='400 46px "Russo One", sans-serif',n.fillText("UNITRA",30,62),n.font='700 24px "PT Mono", monospace',n.fillText("MERKURY 80",32,94),n.fillStyle="#b6ffba",n.font='400 22px "PT Mono", monospace',n.fillText("> SYSTEM ZAOPATRZENIA",32,160),n.fillText("> TARGOWISKO v1.980",32,192),n.fillText("> KATALOG: 12 POZYCJI",32,224),n.fillStyle="#e1ffe2",n.fillText("GOTOWY _",32,290),n.fillStyle="#8dff92",n.fillRect(32,318,448,4),n.font='400 16px "PT Mono", monospace',n.fillText("NACISNIJ [K] ABY ROZPOCZĄĆ",32,352),n.shadowBlur=0})}function Lg(){return Xt(384,448,(n,e,t)=>{n.fillStyle="#243a32",n.fillRect(0,0,e,t),n.strokeStyle="#c9a76c",n.lineWidth=16,n.strokeRect(10,10,e-20,t-20),n.fillStyle="#f3ead7",n.textAlign="center",n.font='400 62px "Russo One", sans-serif',n.fillText("CENNIK",e/2,102),n.strokeStyle="rgba(243,234,215,0.7)",n.lineWidth=4,n.beginPath(),n.moveTo(50,126),n.lineTo(e-50,128),n.stroke(),n.font='700 44px "PT Sans", sans-serif',n.fillStyle="#ffd27a",n.fillText("od 25 zł",e/2,194),n.fillStyle="#f3ead7",n.font='700 34px "PT Sans", sans-serif',n.fillText("TARGOWANIE",e/2,286),n.fillText("WSKAZANE!",e/2,330),n.font='700 27px "PT Mono", monospace',n.fillStyle="#b8d8c1",n.fillText("JEANSY USA",e/2,392)})}function Dg(n,{fg:e="#9a2f27",bg:t="#f4ead2"}={}){return Xt(256,128,(i,s,a)=>{i.fillStyle=t,i.fillRect(0,0,s,a),i.strokeStyle=e,i.lineWidth=7,i.strokeRect(6,6,s-12,a-12),i.fillStyle=e,i.textAlign="center",i.textBaseline="middle";let r=62;do i.font=`400 ${r}px "Russo One", sans-serif`,r-=2;while(i.measureText(n).width>s-40&&r>20);i.fillText(n,s/2,a/2+3)})}function kg(){return Xt(512,256,(n,e,t)=>{n.fillStyle="#d5c7aa",n.fillRect(0,0,e,t);const i=[["TYGODNIK","#b63a2f","#f5e6c8"],["KRONIKA","#2e4f7c","#f5e6c8"],["MALUCH","#d7a534","#2c241c"],["MODA","#e7d7b8","#8e2f66"],["SPORT","#3c6b4a","#f5e6c8"],["FILM","#6a3f76","#ffd77a"],["GIEŁDA","#e8dcc3","#2c5a6a"],["DZIAŁKOWIEC","#4c7a3d","#f5e6c8"]],s=e/4,a=t/2;for(let r=0;r<8;r++){const o=r%4*s,l=Math.floor(r/4)*a,[c,d,u]=i[r];n.fillStyle=d,n.fillRect(o+6,l+6,s-12,a-12),n.fillStyle="rgba(0,0,0,0.15)",n.fillRect(o+s-11,l+6,5,a-12),n.fillStyle=u,n.textAlign="center";let h=29;do n.font=`400 ${h}px "Russo One", sans-serif`,h-=2;while(n.measureText(c).width>s-24&&h>12);n.fillText(c,o+s/2,l+46),n.globalAlpha=.5,n.fillRect(o+24,l+64,s-48,a-88),n.globalAlpha=1,n.fillStyle=d,n.beginPath(),n.arc(o+s/2,l+64+(a-88)/2,16,0,Math.PI*2),n.fill()}})}function Cr({top:n="TARGOWISKO MIEJSKIE",title:e="KUPUJ TANIO",sub:t="I SMACZNIE!",bg:i="#efe1c2",fg:s="#25201c",accent:a="#b1372e",motif:r="sun"}){return Xt(384,512,(o,l,c)=>{if(o.fillStyle=i,o.fillRect(0,0,l,c),o.fillStyle=a,r==="sun"){o.beginPath(),o.arc(l/2,200,118,Math.PI,0),o.fill();for(let h=0;h<7;h++)o.save(),o.translate(l/2,200),o.rotate(-Math.PI+(h+.5)*Math.PI/7),o.fillRect(-5,-170,10,52),o.restore()}else if(r==="bars")for(let h=0;h<5;h++)o.fillStyle=h%2?s:a,o.fillRect(0,70+h*42,l,30);else r==="diamond"&&(o.save(),o.translate(l/2,200),o.rotate(Math.PI/4),o.fillRect(-105,-105,210,210),o.fillStyle=i,o.fillRect(-60,-60,120,120),o.fillStyle=a,o.fillRect(-26,-26,52,52),o.restore());o.fillStyle=s,o.textAlign="center",o.font='700 23px "PT Mono", monospace',o.fillText(n.toUpperCase(),l/2,42),o.font='400 52px "Russo One", sans-serif';let d=54;do o.font=`400 ${d}px "Russo One", sans-serif`,d-=2;while(o.measureText(e).width>l-40&&d>24);o.fillText(e,l/2,374),o.fillStyle=a,o.font='700 37px "PT Sans", sans-serif';let u=38;do o.font=`700 ${u}px "PT Sans", sans-serif`,u-=2;while(o.measureText(t).width>l-40&&u>18);o.fillText(t,l/2,426),o.strokeStyle=s,o.lineWidth=8,o.strokeRect(12,12,l-24,c-24),o.fillStyle=s,o.fillRect(40,456,l-80,5),o.font='700 19px "PT Mono", monospace',o.fillText("PRL • HANDEL • 1980",l/2,490)})}function rt(n,e,t,i,s,a,r,o={}){const l=Rg(e,o),c=new _t(Eg,l);return c.scale.set(t,i,1),c.position.set(s,a,r),c.rotation.set(o.rx||0,o.ry||0,o.rz||0,"YXZ"),c.renderOrder=o.renderOrder||0,n.add(c),c}function Ng(n){const e=new an({side:Vt,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new Be("#4779a8")},midColor:{value:new Be("#e9c293")},bottomColor:{value:new Be("#d7b48e")}},vertexShader:`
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
    `}),t=new _t(new Bs(120,24,14),e);t.renderOrder=-10,n.add(t);const i=Xt(256,256,(l,c,d)=>{const u=l.createRadialGradient(c/2,d/2,4,c/2,d/2,c/2);u.addColorStop(0,"rgba(255,244,214,1)"),u.addColorStop(.18,"rgba(255,224,160,0.95)"),u.addColorStop(.45,"rgba(255,196,120,0.35)"),u.addColorStop(1,"rgba(255,180,100,0)"),l.fillStyle=u,l.fillRect(0,0,c,d)}),s=new nh(new ud({map:i,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1,opacity:.95}));s.position.set(-34,25,-62),s.scale.set(34,34,1),n.add(s);const a=new Fs({color:"#f8e5cb",transparent:!0,opacity:.55,depthWrite:!1,fog:!1,toneMapped:!1}),r=new Qt,o=[[-26,30,-54,1.5],[-6,34,-62,2],[18,29,-50,1.6],[36,33,-58,1.8],[-42,26,-44,1.2]];for(const[l,c,d,u]of o)r.ico(a,2.6,1,l,c,d,{sx:1.8*u,sy:.55*u,sz:.8*u}),r.ico(a,2.2,1,l+2.8*u,c-.2,d,{sx:1.5*u,sy:.48*u,sz:.75*u}),r.ico(a,2,1,l-2.7*u,c-.25,d+.2,{sx:1.4*u,sy:.42*u,sz:.7*u});r.build(n)}function Ug(n,e){const t=Math.min(8,e.capabilities.getMaxAnisotropy?.()||4),i=new _t(new Ei(160,160),U("#918673",{roughness:1}));i.rotation.x=-Math.PI/2,i.position.y=-.05,i.receiveShadow=!0,n.add(i);const s=xc(11);s.anisotropy=t,s.wrapS=s.wrapT=gn,s.repeat.set(11,6.6);const a=new _t(new Ei(48,28.2),es(s,{roughness:.97}));a.rotation.x=-Math.PI/2,a.position.set(0,0,2.7),a.receiveShadow=!0,n.add(a);const r=xc(29,["#c9bba3","#b9aa92","#d1c3aa","#b1a28c"]);r.anisotropy=t,r.wrapS=r.wrapT=gn,r.repeat.set(4.2,3.4);const o=new _t(new Ei(13.6,11.2),es(r,{roughness:.95}));o.rotation.x=-Math.PI/2,o.position.set(0,.008,2.9),o.receiveShadow=!0,n.add(o);const l=new Qt,c=zg();c.wrapS=c.wrapT=gn,c.repeat.set(10,1);const d=new _t(new Ei(64,3.5),es(c,{roughness:.96}));d.rotation.x=-Math.PI/2,d.position.set(0,.015,14.2),d.receiveShadow=!0,n.add(d),l.box(U("#b6ad9e"),66,.12,1.2,0,0,12.05),l.box(U("#a79d8c"),66,.14,.5,0,.02,12.5),l.box(U("#a79d8c"),66,.14,.5,0,.02,15.85),l.box(U("#d3cbb8"),66,.035,.055,0,.12,11),l.box(U("#d3cbb8"),66,.035,.055,0,.12,16.9);for(let h=-28;h<=28;h+=4.1)l.box(U("#c2b9a7"),.035,.018,1.25,h,.065,15.95);for(const h of[-20.5,-6.5,6.5,20.5])l.cyl(U("#555752"),.09,.12,4.6,8,h,2.3,16.15),l.box(U("#555752"),.2,.16,.75,h,4.55,15.75),l.box(U("#e8d69c"),.58,.08,.48,h,4.42,15.55);l.box(U("#d1c7ad"),.06,5.8,.06,-22,2.9,19.5),l.box(U("#d1c7ad"),.06,5.8,.06,22,2.9,19.5),l.box(U("#77766f"),44.5,.08,.08,0,5.55,19.5),l.box(U("#77766f"),44.5,.08,.08,0,5.18,20.7),l.box(U("#b9b0a0"),48.4,.16,.34,0,.02,11.05),l.box(U("#b9b0a0"),.34,.16,28.2,-24.1,.02,2.7),l.box(U("#b9b0a0"),.34,.16,28.2,24.1,.02,2.7);const u=U("#d9cfb8",{roughness:.9});for(let h=-27;h<=27;h+=3.6)Math.abs(h)<2.4||l.box(u,1.7,.02,.13,h,.033,14.2);for(let h=0;h<7;h++)l.box(u,.48,.02,3,-2.1+h*.7,.034,14.2);l.cyl(U("#5f5a52"),.42,.42,.025,12,-6.2,.02,10.6),l.cyl(U("#5f5a52"),.35,.35,.025,12,7,.02,10.2),l.build(n)}function yc(n,e,t=1){const i=Math.sin(n*127.1+e*311.7+t*74.7)*43758.5453;return i-Math.floor(i)}function Ss(n,e){const t=new zt;t.position.set(e.x,0,e.z),t.rotation.y=e.ry||0,n.add(t);const i=new Qt,s=Pi(e.seed||1),a=3.2+e.floors*2.8+.45,r=e.color,o=U(r),l=U(ai(r,-.07)),c=U("#4d4b47"),d=U("#2c3d48",{roughness:.3,metalness:.15}),u=U("#ffd78c",{emissive:"#ffbb55",emissiveIntensity:.75,roughness:.5}),h=U(ai(r,.12)),_=U("#b6afa2");i.box(o,e.w,a,e.d,0,a/2,0),i.box(l,e.w,.5,e.d+.12,0,.25,0),i.box(l,e.w+.16,.24,e.d+.16,0,3.15,0),i.box(c,e.w+.5,.38,e.d+.5,0,a+.19,0),i.box(c,e.w+.24,.5,.26,0,a+.5,e.d/2+.12),i.box(l,e.w,.34,.2,0,a+.56,e.d/2-.05);const f=1.15,x=e.w-2*f,p=b=>-e.w/2+f+(b+.5)*x/e.cols;if(e.stairCol!=null){const b=p(e.stairCol);i.box(l,x/e.cols*1.02,a-3.3,.09,b,3.2+(a-3.2)/2,e.d/2+.05)}for(let b=0;b<e.floors;b++)for(let T=0;T<e.cols;T++){if(e.mural&&b===e.mural.floor&&e.mural.skipCols.includes(T))continue;const m=p(T),v=3.2+b*2.8+1.5,C=yc(T,b,e.seed)<.16;i.box(C?u:d,.88,1.16,.12,m,v,e.d/2+.04),i.box(h,1.02,.085,.2,m,v-.62,e.d/2+.1),i.box(h,.055,1.16,.04,m,v,e.d/2+.115)}const g=e.balconyCols||[],y=["#f0e2c8","#b83c33","#3c5f88","#d6ad4a","#d5c1b0","#5f7f65"];for(let b=0;b<e.floors;b++)for(const T of g){if(e.mural&&b===e.mural.floor&&e.mural.skipCols.includes(T))continue;const S=p(T)+.15,m=3.2+b*2.8+.34,v=e.d/2+.5;if(i.box(_,2.15,.13,1.05,S,m,v),i.box(U("#98948b"),2.1,.84,.07,S,m+.48,v+.49),i.box(U("#c8c1b4"),2.18,.065,.12,S,m+.93,v+.49),i.box(_,.1,.86,1.02,S-1.03,m+.47,v),i.box(_,.1,.86,1.02,S+1.03,m+.47,v),yc(T+9,b,e.seed)<.42){const C=y[Math.floor(s()*y.length)];i.box(U(C),.34,.62,.035,S-.55,m+.62,v+.55,{rz:.02}),i.box(U(y[Math.floor(s()*y.length)]),.3,.52,.035,S-.18,m+.56,v+.56,{rz:-.03})}}const E=e.groundSigns?.length||0;if(E>0){i.box(l,e.w,2.72,.14,0,1.6,e.d/2+.02);const b=e.w/E;e.groundSigns.forEach((T,S)=>{const m=-e.w/2+(S+.5)*b,v=e.d/2+.13;i.box(d,b*.58,1.72,.1,m-b*.09,1.58,v);const C=S%2===0?U("#ffd38a",{emissive:"#ffc266",emissiveIntensity:.5,roughness:.6}):U("#e8b878",{emissive:"#d99b55",emissiveIntensity:.35,roughness:.6});i.box(C,b*.26,1.05,.05,m-b*.2,1.62,v+.065),i.box(d,.055,1.72,.08,m-b*.09,1.58,v+.09),i.box(U("#4b3324"),.64,2.1,.12,m+b*.32,1.2,v+.02),i.box(U("#2d3d48",{roughness:.35}),.42,.72,.06,m+b*.32,1.65,v+.09);const R=T.awning?U(T.awning):null;R&&i.box(R,b*.84,.09,.9,m,2.56,v+.42,{rx:.2});const D=Jt(T.text,{w:640,h:140,bg:T.bg||"#efe2c4",fg:T.fg||"#2b2118",sub:T.sub||null,subColor:T.subColor||null,stripe:T.stripe||null,border:8,size:T.size||62,subSize:.3,padding:30,grain:.08,seed:(e.seed||1)+S*7}),I=b*.84,P=.64;i.box(U(T.board||"#332b24"),I+.14,P+.14,.12,m,2.98,v+.08),rt(t,D,I,P,m,2.98,v+.15),T.neon&&i.box(rs(T.neon),I*.86,.045,.03,m,2.62,v+.18)})}if(e.mural){const b=e.mural,T=b.skipCols,S=T[0],m=T[T.length-1],v=(p(S)+p(m))/2,C=Math.abs(p(m)-p(S))+x/e.cols+.5,R=3.2+b.floor*2.8+1.45;i.box(U(ai(r,.02)),C+.3,2.45,.08,v,R,e.d/2+.06);const D=Jt(b.text,{w:1200,h:240,bg:ai(r,.02),fg:b.fg,sub:b.sub||null,subColor:b.fg,border:0,font:"Russo One",size:124,subSize:.28,padding:26,grain:.22,seed:(e.seed||3)+50});rt(t,D,C,2.3,v,R,e.d/2+.105)}if(e.billboard){const b=e.billboard,T=b.w||8.4,S=b.h||2.6,m=a+1.9,v=e.d/2-1.2;i.box(U("#4a4642"),.18,2.6,.18,-T*.32,a+.9,v-.08),i.box(U("#4a4642"),.18,2.6,.18,T*.32,a+.9,v-.08),i.box(U("#3e3a36"),.12,1.9,.12,0,a+1,v-.06,{rz:.7}),i.box(U("#5a554f"),T+.3,S+.3,.16,0,m,v);const C=Cg({title:b.title,sub:b.sub,top:b.top});rt(t,C,T,S,0,m,v+.1)}for(let b=0;b<3;b++){const T=-e.w*.36+b*e.w*.34+s()*.8,S=1.5+s()*1.5;i.box(U("#4c4b4a"),.055,S,.055,T,a+.55+S/2,-e.d*.18+s()*1.2),i.box(U("#4c4b4a"),.9,.045,.045,T,a+.55+S*.82,-e.d*.18),i.box(U("#4c4b4a"),.6,.04,.04,T,a+.55+S*.62,-e.d*.18)}return i.box(l,1.6,.9,1.3,e.w*.28,a+.82,-e.d*.15),i.box(U("#6b6761"),1.8,.1,1.5,e.w*.28,a+1.3,-e.d*.15),i.build(t),t}function Og(n){Ss(n,{x:-8.3,z:20.5,w:14.6,d:8.6,floors:4,cols:7,seed:11,ry:Math.PI,color:"#a8a49b",stairCol:2,balconyCols:[1,4],groundSigns:[{text:"BAR MLECZNY",sub:"ZUPA • PLACEK • NABIAŁ",bg:"#f0e3c8",fg:"#9e2f29",stripe:"#9e2f29",board:"#d9caad",awning:"#b33a2f",neon:"#f3d9a0"}]}),Ss(n,{x:8.3,z:20.5,w:17.6,d:8.6,floors:5,cols:9,seed:23,ry:Math.PI,color:"#b9aa8d",stairCol:4,balconyCols:[2,5,7],groundSigns:[{text:"PEWEX",sub:"TOWARY Z IMPORTU",bg:"#204f8c",fg:"#f8eed9",subColor:"#ffd766",stripe:"#e0b33f",board:"#1d3b63",awning:"#234f8a",neon:"#ffd766"}],billboard:{title:"POKÓJ",sub:"NIECH ŻYJE POKÓJ NA ŚWIECIE",top:"PRL • LIPIEC 1980",w:8.8,h:2.75}}),Ss(n,{x:20.3,z:20.5,w:11.8,d:7.8,floors:4,cols:5,seed:37,ry:Math.PI,color:"#9fa19c",stairCol:1,balconyCols:[0,3],groundSigns:[{text:"KSIĄŻKI • PRASA",sub:"RUCH • PISMA • KSIĄŻKI",bg:"#e8d9b9",fg:"#293d4d",stripe:"#b33a2f",board:"#cbbda0",awning:"#33556f"}]}),Ss(n,{x:-23.6,z:-4.8,w:16,d:8,floors:5,cols:7,seed:41,ry:Math.PI/2,color:"#9c9992",stairCol:2,balconyCols:[0,3,6],groundSigns:[{text:"SKLEP SPOŻYWCZY",sub:"ARTYKUŁY ŻYWNOŚCIOWE",bg:"#e9dcc2",fg:"#3e5f3e",stripe:"#3e5f3e",board:"#d2c4a7",awning:"#4c6e4a"},{text:"MIĘSO I WĘDLINY",sub:"ŚWIEŻE • CODZIENNIE",bg:"#f0e0c3",fg:"#9e2f29",stripe:"#9e2f29",board:"#ddcaad",awning:"#a43a2f"}],mural:{text:"Czyn społeczny",sub:"BUDUJE NASZĄ WSPÓLNĄ PRZYSZŁOŚĆ",floor:4,skipCols:[2,3,4,5],bg:"#9c9992",fg:"#efe0c2"}}),Ss(n,{x:23.6,z:-5,w:16,d:8,floors:5,cols:7,seed:53,ry:-Math.PI/2,color:"#b2a588",stairCol:5,balconyCols:[0,3,6],groundSigns:[{text:"KINO POKÓJ",sub:"FILM RADZIECKI • BILETY 15 zł",bg:"#2d2b4a",fg:"#ffd77a",subColor:"#f2ece0",stripe:"#c94a4a",board:"#201e38",awning:"#3c3a66",neon:"#ffcf5a"},{text:"KWIACIARNIA",sub:"KWIATY CIĘTE I DONICZKOWE",bg:"#f2e5ca",fg:"#a1352d",stripe:"#4f7c4a",board:"#dccdb0",awning:"#b33a2f"}],mural:{text:"PRZODUJEMY W PRACY",sub:"BRYGADA SOCJALISTYCZNEJ PRACY",floor:4,skipCols:[1,2,3,4,5],bg:"#b2a588",fg:"#8e2d27"}});const e=new Qt,t=U("#a94438"),i=U("#31536b");e.box(U("#c9b99b"),8.4,.14,1.25,-20.5,.12,17.1),e.box(U("#5e5b54"),.16,2.25,.16,-24.35,1.12,17.05),e.box(U("#e2d7bc"),3.2,.58,.12,-22.8,2.18,17.05),e.box(i,2.7,.42,.1,-22.8,2.05,17.15),e.box(U("#efe6cd"),1.35,.25,.06,-22.8,2.02,17.22),e.box(t,1,.12,.1,-22.8,1.85,17.22),e.box(U("#6b6b64"),.12,2,.12,17.4,1,17.1),e.box(U("#31536b"),2.65,.95,.12,17.4,2.12,17.1),e.box(U("#f5e8c8"),2.35,.12,.14,17.4,2.3,17.18),e.box(U("#f5e8c8"),.18,.44,.14,16.65,1.97,17.18),e.box(U("#f5e8c8"),.18,.44,.14,18.15,1.97,17.18),e.box(U("#4d6d58"),1.8,1.35,1.2,-25.8,.68,17.15),e.cyl(U("#efddb3"),.58,.58,1.15,12,-28.2,.58,17.1),e.box(U("#efddb3"),.95,.12,.7,-28.2,1.18,17.1),e.box(t,1.25,.25,.62,-28.2,.78,17.1),e.build(n);const s=new Qt,a=U("#9d9b96"),r=U("#aaa298"),o=U("#6f7780",{roughness:.5}),l=[[-24,-35,10,26,9,r],[-10,-38,11,31,10,a],[6,-36,9,24,9,r],[20,-39,12,29,10,a],[33,-35,9,21,9,r]];for(const[_,f,x,p,g,y]of l){s.box(y,x,p,g,_,p/2,f),s.box(U("#74716c"),x+.4,.45,g+.4,_,p+.2,f);const E=Pi(Math.floor(_*7+99));for(let b=0;b<Math.floor((p-4)/3);b++)for(let T=0;T<4;T++)E()<.25||s.box(E()<.15?U("#e9c17a"):o,.95,1.25,.12,_-x/2+1.3+T*(x-2.6)/3,4.2+b*3,f+g/2+.05);s.box(U("#55524e"),.08,3.2,.08,_+x*.2,p+1.6,f-1)}s.cyl(U("#a7a29a"),1.1,1.9,34,10,-36,17,-52),s.cyl(U("#b84a3e"),1.14,1.14,3,10,-36,32,-52);const c=new Qt,d=U("#5f5d58"),u=U("#343936"),h=U("#725a42");c.box(d,12,5.2,7,-31,2.6,-58),c.box(h,13.4,.45,8.4,-31,5.65,-58,{rx:.03}),c.box(u,5.2,3.6,.25,-31,2.2,-54.32),c.box(h,6.2,.35,.55,-31,4.25,-54.05);for(const _ of[-35.5,-26.5])c.box(u,.22,11.5,.22,_,5.75,-56.5);c.box(u,9.2,.35,.35,-31,11.2,-56.5),c.box(u,.45,9.5,.45,-31,7,-56.5),c.box(U("#b8a37f"),1.8,1,.35,-31,7.9,-56.2),c.cyl(U("#7d7b73"),1.15,1.15,1.8,12,-31,10.2,-56.5),c.box(h,1.8,.22,2.2,-31,11.35,-56.5),c.box(U("#d3bd82"),.32,.32,.12,-31,7.9,-55.95),c.build(n),s.build(n)}const Fg=new En(1,1,1),Ms=new Tn(1,1),vc=new Bs(1,10,6,0,Math.PI*2,0,Math.PI*.56),Bg=new os(.78,1.15,1,8),pi=new os(1,1,1,10),zr=new Map;function je(n,e={}){const t=n+JSON.stringify(e);return zr.has(t)||zr.set(t,new Os({color:n,roughness:.88,metalness:0,flatShading:!0,...e})),zr.get(t)}function xe(n,e,t,i,s,a,r,o,l,c={}){const d=new _t(e,t);return d.scale.set(i,s,a),d.position.set(r,o,l),c.rx&&(d.rotation.x=c.rx),c.ry&&(d.rotation.y=c.ry),c.rz&&(d.rotation.z=c.rz),d.castShadow=c.cast!==!1,d.receiveShadow=!1,n.add(d),d}const Ud=["#e3b08b","#d9a37c","#c98f68","#efc09c","#c58c61","#e8b895"],Od=["#2c211a","#4a3323","#6a4a2f","#8a6a45","#3a2a20","#5a3a26","#9a8b7a","#241d19"],Fd=["#8a4b32","#c78b3a","#5a6b3c","#3f5d73","#7b3b45","#b56a4a","#9c8b6b","#4a4a63","#8f5b3d","#3f6f66","#b9a37a","#6b3f5a","#a84e2c","#4b6e56","#d2b56b","#6d4c3d","#2f5166","#9a3f3a"],Bd=["#3a3a42","#4a3f34","#2f3f55","#4c4c4c","#5c4a3a","#36454f","#6a5d4f","#2c3340"],Gd=["#2a1c14","#1e1a18","#3a2a20","#4a3526","#171717"],Wo=["#b23a30","#2f5a86","#c6a03c","#3f6b4a","#8b4a6a","#d9c9a8","#6b3f2a","#3e5c68"];let Ls=1;function Si(){return Ls=Ls*1664525+1013904223>>>0,Ls/4294967296}function Ht(n){return n[Math.floor(Si()*n.length)]}function Eo(n="",e=0){Ls=7919+e*131+17;const t=/Pani|Babcia|Studentka|Dorotka|Kasia|Wanda|Koleżanka|Narzeczona|Krystyna|Genowefa|Halina|Ania|Basia|Bożenka|księgowości/i.test(n)||!n&&Si()<.5,i=Si();let s="pants";t&&(s=i<.42?"dress":i<.78?"skirt":"pants");const a=Si();let r=null;t?r=a<.28?"scarf":a<.52?"hat":a<.64?"bun":null:r=a<.24?"cap":a<.38?"beret":a<.5?"hat":a<.57?"bald":null;const o=Ht(Fd),l=Ht(Wo),c=Si(),d=c<.3?"net":c<.55?"bag":c<.68?"briefcase":null;return{skin:Ht(Ud),hair:Ht(Od),top:o,bottom:s==="dress"?o:Ht(Bd),accent:l,shoes:Ht(Gd),style:s,hat:r,female:t,shirtStrip:Si()<.65?Ht(["#e8dcc3","#2c2c2c","#f1e6d0","#6c8ea6"]):null,mustache:!t&&Si()<.42,glasses:Si()<.25,bag:d,apron:null,scale:.88+Si()*.1}}const Gg={skin:"#dcab84",hair:"#3a281c",top:"#6d4a31",bottom:"#3b5c84",accent:"#e9dcc0",shoes:"#2a1c14",style:"pants",hat:null,female:!1,shirtStrip:"#eadfc8",mustache:!0,glasses:!1,bag:null,apron:null,scale:.95},Hg={skin:"#d8a27c",hair:"#3d2c20",top:"#253550",bottom:"#1c2940",accent:"#b4372e",shoes:"#121212",style:"pants",hat:"milicja",female:!1,shirtStrip:"#e8e2d2",mustache:!0,glasses:!1,bag:null,apron:null,scale:.98};function Vg(n=0){return Ls=4231+n*97,{skin:Ht(Ud),hair:Ht(Od),top:Ht(Fd),bottom:Ht(Bd),accent:Ht(Wo),shoes:Ht(Gd),style:"pants",hat:n%2?"scarf":"cap",female:n%2===1,shirtStrip:"#e8dcc3",mustache:n%2===0,glasses:n%3===0,bag:null,apron:Ht(["#e7dfcc","#d9cdb3","#c9d3d8"]),scale:.94}}function Cs(n){const e=n,t=new zt;t.name="person";const i=new zt;t.add(i);const s=e.scale??.94;t.scale.setScalar(s);const a=je(e.skin),r=je(e.top),o=je(e.bottom);je(e.accent);const l=je(e.shoes),c=je(e.hair),d=je("#1e1a17"),u=Fg,h={body:i,legL:null,legR:null,armL:null,armR:null,head:null,phase:Si()*6},_=E=>{const b=new zt;b.position.set(E*.145,.86,0);const T=e.style==="dress"?a:o;return xe(b,u,T,.185,.68,.2,0,-.34,0),e.style!=="dress"&&xe(b,u,T,.19,.26,.21,0,-.64,0),xe(b,u,l,.21,.115,.34,0,-.795,.075),i.add(b),b};if(h.legL=_(-1),h.legR=_(1),e.style==="skirt"||e.style==="dress"){const E=e.style==="dress"?r:o,b=xe(i,Bg,E,.285,.5,.265,0,.72,0);b.castShadow=!0}const f=e.female?.48:.54;xe(i,u,r,f,.64,.31,0,1.2,0),xe(i,u,d,f+.015,.07,.325,0,.91,0),xe(i,u,je("#b79a5a"),.09,.075,.03,0,.91,.162),e.shirtStrip&&xe(i,u,je(e.shirtStrip),.105,.5,.02,0,1.25,.16),e.style!=="dress"&&(xe(i,u,r,.12,.33,.035,-.115,1.39,.17,{rz:-.2,rx:.05}),xe(i,u,r,.12,.33,.035,.115,1.39,.17,{rz:.2,rx:.05})),e.apron&&(xe(i,u,je(e.apron),.39,.7,.035,0,1.03,.175),xe(i,u,je(e.apron),.24,.12,.045,0,1.08,.195));const x=E=>{const b=new zt;return b.position.set(E*(f/2+.065),1.46,0),xe(b,u,r,.155,.6,.18,0,-.28,0),xe(b,pi,je(e.female&&e.style==="dress"?e.skin:e.top),.08,.08,.085,0,-.59,0),xe(b,Ms,a,.086,.095,.086,0,-.65,0),b.rotation.z=E*.06,i.add(b),b};if(h.armL=x(-1),h.armR=x(1),e.bag==="net"){const E=je("#e6dfcf",{roughness:.95});xe(h.armR,Ms,E,.15,.19,.12,.02,-.9,.02),xe(h.armR,u,je("#8a8378"),.02,.14,.02,0,-.73,.02)}else e.bag==="bag"?(xe(h.armR,u,je(Ht(Wo)),.26,.25,.13,.03,-.86,.02),xe(h.armR,u,je("#3a2a20"),.045,.2,.03,.03,-.69,.02)):e.bag==="briefcase"&&(xe(h.armR,u,je("#5a3c27"),.36,.29,.11,.03,-.88,.02),xe(h.armR,u,je("#3a2618"),.1,.05,.12,.03,-.74,.02),xe(h.armR,u,je("#c7a85c"),.05,.05,.14,.03,-.87,.04));xe(i,pi,a,.085,.14,.085,0,1.55,0);const p=new zt;if(p.position.set(0,1.76,0),i.add(p),h.head=p,xe(p,Ms,a,.21,.235,.205,0,0,0),xe(p,u,a,.065,.075,.075,0,-.015,.205),xe(p,u,a,.055,.1,.07,-.21,0,0),xe(p,u,a,.055,.1,.07,.21,0,0),e.hat!=="bald"){const E=xe(p,vc,c,.222,.235,.22,0,.035,-.015,{rx:-.08});E.castShadow=!1}else xe(p,u,c,.055,.13,.16,-.205,.02,-.02),xe(p,u,c,.055,.13,.16,.205,.02,-.02);e.female&&(xe(p,u,c,.37,.34,.14,0,-.06,-.12),xe(p,u,c,.085,.32,.15,-.2,-.07,-.05),xe(p,u,c,.085,.32,.15,.2,-.07,-.05));const g=je("#221a15");if(xe(p,u,g,.042,.048,.02,-.075,.04,.197),xe(p,u,g,.042,.048,.02,.075,.04,.197),xe(p,u,c,.075,.022,.02,-.078,.105,.19,{rz:e.female?.08:-.08}),xe(p,u,c,.075,.022,.02,.078,.105,.19,{rz:e.female?-.08:.08}),xe(p,u,je("#7a3f36"),.09,.025,.02,0,-.105,.195),e.mustache&&(xe(p,u,c,.17,.052,.035,0,-.058,.208),xe(p,u,c,.07,.036,.03,-.1,-.068,.2,{rz:-.3}),xe(p,u,c,.07,.036,.03,.1,-.068,.2,{rz:.3})),e.glasses){const E=je("#1a1612",{roughness:.5});xe(p,u,E,.115,.03,.025,-.075,.045,.216),xe(p,u,E,.115,.03,.025,.075,.045,.216),xe(p,u,E,.03,.025,.025,0,.045,.216),xe(p,u,E,.03,.025,.2,-.13,.045,.11),xe(p,u,E,.03,.025,.2,.13,.045,.11)}const y=.15;if(e.hat==="cap"){const E=je(e.accent==="#d9c9a8"?"#5c5142":e.accent);xe(p,pi,E,.235,.13,.235,0,y+.12,0),xe(p,u,E,.36,.055,.32,0,y+.19,0),xe(p,u,E,.27,.035,.19,0,y+.075,.225,{rx:.12})}else if(e.hat==="beret"){const E=je(e.accent==="#d9c9a8"?"#6f563c":e.accent);xe(p,Ms,E,.28,.115,.255,.035,y+.18,-.015,{rz:.2}),xe(p,pi,E,.025,.06,.025,.04,y+.3,0)}else if(e.hat==="scarf"){const E=je(e.accent);xe(p,vc,E,.25,.25,.245,0,.025,-.025,{rx:-.1}),xe(p,u,E,.16,.16,.12,0,-.13,-.13),xe(p,u,E,.13,.1,.08,0,-.17,.15,{rx:.25})}else if(e.hat==="bun")xe(p,Ms,c,.125,.125,.125,0,.17,-.24),xe(p,pi,c,.09,.04,.09,0,.22,-.2,{rx:.5});else if(e.hat==="hat"){const E=je(e.accent==="#d9c9a8"?"#c9b383":"#b39a6a");xe(p,pi,E,.33,.03,.31,0,y+.105,0),xe(p,pi,E,.2,.17,.19,0,y+.2,0),xe(p,pi,je("#5b3a2a"),.207,.055,.197,0,y+.155,0)}else if(e.hat==="milicja"){const E=je("#22314c"),b=je("#a82d2b");xe(p,pi,E,.215,.08,.215,0,y+.06,0),xe(p,pi,E,.26,.15,.25,0,y+.16,.015),xe(p,pi,b,.222,.028,.222,0,y+.1,0),xe(p,u,je("#121722"),.34,.04,.22,0,y+.035,.215,{rx:.12}),xe(p,u,je("#d7b34e"),.075,.075,.025,0,y+.17,.272),xe(p,u,je("#d7b34e"),.045,.045,.02,0,y+.17,.286)}return e.hat==="milicja"&&(xe(h.armL,u,je("#b4372e"),.17,.065,.19,0,-.06,0),xe(i,u,je("#d7b34e"),.055,.07,.02,-.12,1.42,.165),xe(i,u,je("#9c8f7c"),.52,.055,.335,0,.955,0),xe(i,u,je("#9c8f7c"),.07,.07,.03,0,.955,.17)),t.userData.rig=h,t.userData.look=e,t}function ws(n,e,t,i){const s=n.userData.rig;if(!s)return;if(t>.12){s.phase+=e*(4.6+t*1.5);const r=Math.min(1,t/2.2)*.62,o=Math.sin(s.phase);s.legL.rotation.x=o*r,s.legR.rotation.x=-o*r,s.armL.rotation.x=-o*r*.72,s.armR.rotation.x=o*r*.72,s.armL.rotation.z=-.06,s.armR.rotation.z=.06,s.body.position.y=Math.abs(Math.cos(s.phase))*.035,s.body.rotation.z=o*.025}else{const r=1-Math.exp(-e*8);s.legL.rotation.x+=(0-s.legL.rotation.x)*r,s.legR.rotation.x+=(0-s.legR.rotation.x)*r;const o=Math.sin(i*1.25+s.phase)*.035;s.armL.rotation.x+=(o-s.armL.rotation.x)*r,s.armR.rotation.x+=(-o-s.armR.rotation.x)*r,s.body.position.y=Math.sin(i*1.5+s.phase)*.012,s.body.rotation.z*=.9,s.head&&(s.head.rotation.y=Math.sin(i*.65+s.phase)*.12)}}function Wn(n,e,t){let i=(e-n+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),n+i*t}const $n=["#b3392f","#c94b30","#4f7a3b","#5d3a72","#d98f35","#7f9a5e","#d97a2e","#c7a53d"],Pr=["#d94b5a","#f0c24a","#e9dcc8","#b45a9a","#e67a3c","#d7d0e8","#c43a4a","#f2e3a0"];function Wg(n,e,t,i,s=1){const a=U("#746c62"),r=U("#57534d");n.box(a,.065,2.55,.065,-t*.4,1.275,e),n.box(a,.065,2.55,.065,t*.4,1.275,e),n.box(r,t*.82,.065,.065,0,2.55,e);const o=6,l=Pi(s*13+5);for(let c=0;c<o;c++){const d=-t*.32+c*(t*.64/(o-1)),u=U(i[Math.floor(l()*i.length)]),h=2.05+(l()-.5)*.05;n.box(U("#4a4037"),.035,.24,.035,d,2.44,e+.01),n.box(u,.45,.68+l()*.1,.085,d,h,e+.03,{rz:(l()-.5)*.08}),n.box(u,.15,.5,.09,d-.295,h-.06,e+.03,{rz:-.16}),n.box(u,.15,.5,.09,d+.295,h-.06,e+.03,{rz:.16}),n.box(U("#efe2c8"),.13,.15,.03,d,h+.26,e+.08)}}function $g(n,e,t,i,s,a=1){const r=Pi(a*7+3),o=["#c9783b","#b84a3c","#3f6f66","#355f96","#c9b383","#6b4f2d","#7b3b45","#e2d5b8"];for(const l of[-.3,.05,.34]){const c=i*l,d=2+Math.floor(r()*2);for(let u=0;u<d;u++)n.box(U(o[Math.floor(r()*o.length)]),.44-u*.015,.075,.34,c+(r()-.5)*.03,t+.04+u*.075,e+.04,{ry:(r()-.5)*.18})}n.box(U(s),.34,.03,.2,0,t+.035,e-.1,{ry:.15})}function Xg(n,e,t,i,s,a,r,o){Wg(e,o,i,t.clothes||["#b84a3c","#d7c4a0","#386a66","#c9783b","#355f96","#d2b56b"],t.seed),$g(e,a,r,i,t.accent,t.seed),e.box(U("#8b623d"),.85,.5,.55,i*.42,.25,s/2+.2),e.box(U("#6d4a2d"),.9,.07,.6,i*.42,.52,s/2+.2)}function qg(n,e,t,i,s,a,r,o,l){const c=Pi(l*19+1);for(let d=0;d<4;d++){e.box(U("#a97c4f"),.48,.32,.36,-i*.33+d*.5,.16,o);for(let u=0;u<3;u++)e.ico(U($n[Math.floor(c()*$n.length)]),.09,0,-i*.33+d*.5+(u-1)*.11,.38,o+(c()-.5)*.12)}for(let d=0;d<4;d++){const u=-i*.33+d*i*.22;e.box(U("#b08a5a"),.68,.11,.44,u,r+.07,a),e.box(U("#8d6b44"),.68,.04,.46,u,r+.16,a);const h=$n[d%$n.length],_=$n[(d+3)%$n.length];for(let f=0;f<9;f++)e.ico(U(f%4===0?_:h),.105,0,u+(f%3-1)*.19+(c()-.5)*.04,r+.23+(f>5?.1:0),a+(Math.floor(f/3)-1)*.13);e.box(U("#efe2c4"),.34,.16,.03,u,r+.02,a+.27,{rx:-.25}),e.box(U("#9f322b"),.2,.035,.04,u,r+.03,a+.29,{rx:-.25})}e.box(U("#8d8a84"),.12,.42,.12,i*.37,r+.25,a-.02),e.box(U("#6f6d68"),.85,.06,.08,i*.37,r+.46,a-.02),e.cyl(U("#8b8882"),.2,.15,.08,10,i*.37-.42,r+.52,a-.02),e.cyl(U("#8b8882"),.2,.15,.08,10,i*.37+.42,r+.52,a-.02)}function jg(n,e,t,i,s,a,r,o,l){const c=Pi(l*23+7),d=[[-i*.34,0,a+.04,.62],[-i*.12,0,a+.04,.66],[i*.12,0,a-.04,.6],[i*.33,0,a+.02,.64],[-i*.42,1,s/2+.25,.72],[-i*.14,1,s/2+.3,.78],[i*.2,1,s/2+.25,.7]];for(const[u,h,_,f]of d){const x=h?0:r,p=U(c()>.5?"#6e7f8d":"#8e9aa3",{metalness:.25,roughness:.5});e.cyl(p,.19,.15,.32,10,u,x+.16,_);const g=6;for(let y=0;y<g;y++){const E=u+(c()-.5)*.34,b=_+(c()-.5)*.26,T=f+(c()-.5)*.18;e.box(U("#4c7040"),.025,T,.025,E,x+.32+T/2-.05,b,{rz:(c()-.5)*.16}),e.ico(U(Pr[Math.floor(c()*Pr.length)]),.105,0,E,x+.34+T-.04,b),e.ico(U("#e8c24f"),.045,0,E,x+.38+T-.04,b+.07)}}for(const u of[-.3,.28])e.box(U("#5b4a38"),.03,.35,.03,i*u,2.55,o+.02),e.ico(U(Pr[u>0?1:0]),.22,0,i*u,2.36,o+.04,{sy:1.15})}function Sa(n,e,t){const i=new zt;i.position.set(e.x,0,e.z),i.rotation.y=e.ry||0,n.add(i);const s=new Qt,a=e.width||4.6,r=e.depth||3.2,o=e.accent,l=e.cream||"#efe2c4",c=a*.92,d=r/2-.36,u=.92,h=u+.075,_=-r/2+.38;s.box(U(ai(o,-.32)),a+.7,.02,r+.55,0,.012,.08),s.box(U("#c9b17d"),a+.4,.023,r+.25,0,.013,.08),s.box(U(ai(o,-.32)),a+.26,.025,r+.11,0,.014,.08);const f=U("#6b462c");s.box(f,c,u,.62,0,u/2,d),s.box(U("#c79a60"),c+.22,.09,.8,0,u+.045,d),s.box(U(ai("#6b462c",-.07)),c,.36,.06,0,.27,d+.34),s.box(U(ai(o,-.12)),c*.94,.075,.08,0,.55,d+.345);const x=Jt(e.name,{w:900,h:170,bg:o,fg:"#f7ecd5",sub:e.sub||null,subColor:"#ffe1a3",border:6,size:86,subSize:.27,padding:34,grain:.05,seed:e.seed+2});rt(i,x,c*.82,.48,0,.38,d+.385),e.type==="produce"?qg(i,s,e,c,r,d,h,_,e.seed):e.type==="flowers"?jg(i,s,e,c,r,d,h,_,e.seed):Xg(i,s,e,c,r,d,h,_);const p=a+.65,g=r+.95,y=3.08,E=.1,b=es(kd(o,l,8),{roughness:.95});s.box(b,p,.11,g,0,y,E,{cast:!0});const T=Nd(o,l,12);rt(i,T,p,.46,0,y-.05-.23,E+g/2+.006,{transparent:!0,alphaTest:.45,doubleSide:!0}),rt(i,T,p,.4,0,y-.05-.2,E-g/2-.006,{transparent:!0,alphaTest:.45,doubleSide:!0,ry:Math.PI});const S=U("#6f675d");for(const P of[-1,1])s.box(S,.085,y,.085,P*(p/2-.12),y/2,E+g/2-.16,{cast:!0}),s.box(S,.085,y,.085,P*(p/2-.12),y/2,E-g/2+.16,{cast:!0}),s.box(S,.05,.05,.8,P*(p/2-.12),2.92,E+g/2-.45,{rx:.65});const m=a*.82,v=.68,C=y+.62,R=E+g/2-.2;s.box(U(ai(o,-.3)),m+.18,v+.18,.1,0,C,R-.06),s.box(S,.06,.55,.06,-m*.36,C-v/2-.22,R-.07),s.box(S,.06,.55,.06,m*.36,C-v/2-.22,R-.07);const D=Jt(e.name,{w:900,h:150,bg:l,fg:ai(o,-.25),sub:e.sub||null,subColor:ai(o,-.15),stripe:o,border:7,size:82,subSize:.28,padding:34,grain:.09,seed:e.seed+5});rt(i,D,m,v,0,C,R+.01),s.box(U("#98754d"),.62,.42,.5,-c*.46,.21,d+.48,{ry:.16}),s.box(U("#805f3d"),.5,.3,.4,c*.45,.15,d+.5,{ry:-.2,cast:!0}),s.build(i);const I=Cs(Vg(e.seed));return I.position.set(e.type==="clothes"?.15:-.3,0,-.02),I.rotation.y=.05,i.add(I),t.push(I),i}function Kg(n,e){const t=new zt;t.position.set(e.x,0,e.z),t.rotation.y=e.ry||0,n.add(t);const i=new Qt,s=e.w,a=e.d,r=e.h,o=U(e.color);i.box(o,s,r,a,0,r/2,0),i.box(U(ai(e.color,-.12)),s+.2,.45,a+.2,0,.225,0),i.box(U("#524e49"),s+.5,.26,a+.5,0,r+.13,0),i.box(U("#3f3c38"),s+.2,.3,.2,0,r+.4,a/2+.02);const l=s*.62,c=-s*.12,d=a/2+.1;i.box(U("#2a3b44",{roughness:.3,metalness:.15}),l+.16,2.12,.12,c,1.78,d),e.windowTexture?rt(t,e.windowTexture,l,1.92,c,1.78,d+.075):i.box(U("#f2d391",{emissive:"#f0b660",emissiveIntensity:.55,roughness:.6}),l-.12,1.9,.05,c,1.78,d+.07),i.box(U("#4a3325"),.78,2.15,.12,s*.36,1.22,a/2+.08),i.box(U("#2b3b44",{roughness:.3}),.5,1,.06,s*.36,1.68,a/2+.15);const u=Jt(e.name,{w:900,h:160,bg:e.signBg||"#efe2c4",fg:e.signFg||"#2c2118",sub:e.sub||null,subColor:e.subColor||null,stripe:e.stripe||null,border:8,size:88,subSize:.28,padding:36,grain:.08,seed:e.seed||3}),h=s*.88;return i.box(U(e.board||"#302a25"),h+.18,.92,.12,0,r-.2,a/2+.02),rt(t,u,h,.78,0,r-.2,a/2+.09),i.build(t),t}function Zg(n){const e=[];return Sa(n,{x:-8.3,z:1.45,ry:.24,width:4.6,depth:3.2,type:"clothes",seed:3,accent:"#3a6a5c",name:"MODA MĘSKA",sub:"U ZBYSZKA • OD 30 ZŁ",clothes:["#6b5b45","#3a5b70","#9c5a3a","#b9aa8d","#4e5f3b","#7b3b45"]},e),Sa(n,{x:8.35,z:1.5,ry:-.24,width:4.7,depth:3.2,type:"clothes",seed:8,accent:"#2d4f7c",name:"TEKSAS & DŻINSY",sub:"TOWAR Z IMPORTU",clothes:["#355f96","#3f6f9a","#56789b","#b84a3c","#d9c9a8","#2c3e59"]},e),Sa(n,{x:-8.6,z:8.45,ry:.36,width:4.5,depth:3,type:"produce",seed:14,accent:"#4f7a3f",name:"WARZYWA I OWOCE",sub:"ŚWIEŻE • CODZIENNIE"},e),Sa(n,{x:8.6,z:8.4,ry:-.36,width:4.4,depth:3,type:"flowers",seed:21,accent:"#b3423a",name:"KWIATY",sub:"CIĘTE I DONICZKOWE"},e),Kg(n,{x:-12.55,z:-8,w:2.1,d:1.8,h:2.65,color:"#d4c5a6",board:"#5a2a24",name:"RUCH",sub:"PISMA • KSIĄŻKI",signBg:"#b3362c",signFg:"#f7ecd5",stripe:"#f7ecd5",windowTexture:kg(),seed:43}),{vendors:e}}function Yg(){return Xt(256,96,(n,e,t)=>{n.fillStyle="#b7a688",n.fillRect(0,0,e,t),n.fillStyle="#4a4136";for(let i=0;i<4;i++)for(let s=0;s<12;s++)i===3&&s>2&&s<9||n.fillRect(8+s*20.2,8+i*21,16,15);n.fillRect(68,71,120,15)})}function Jg(n,e,t,i,s,a="shirt",r=1){const o=U(s),l=U("#4a4037");if(n.box(l,.035,.23,.035,e,t+.43,i+.02),a==="jeans")n.box(o,.48,.2,.085,e,t+.3,i+.03,{rz:.015}),n.box(o,.2,.68,.085,e-.125,t-.08,i+.035,{rz:.03}),n.box(o,.2,.68,.085,e+.125,t-.08,i+.035,{rz:-.03}),n.box(U("#d8b56a"),.07,.11,.03,e-.125,t-.34,i+.085),n.box(U("#d8b56a"),.07,.11,.03,e+.125,t-.34,i+.085);else{const c=a==="jacket"?.03:0;n.box(o,.47,.68,.1+c,e,t,i+.035,{rz:(r%3-1)*.03}),n.box(o,.155,.52,.105+c,e-.3,t-.06,i+.035,{rz:-.15}),n.box(o,.155,.52,.105+c,e+.3,t-.06,i+.035,{rz:.15}),n.box(U("#efe2c8"),.14,.16,.035,e,t+.27,i+.1),a==="shirt"&&n.box(U("#2d2a26"),.035,.6,.03,e,t,i+.095)}}function Qg(n){const e=new Qt,t=U("#6b452b"),i=U("#553621"),s=U("#c8995f"),a=U("#6f675d"),r="#b33a2e",o="#efe2c4",l=Pg(),c=new _t(new Ei(7.1,3.55),es(l,{roughness:1}));c.rotation.x=-Math.PI/2,c.position.set(0,.02,1.15),c.receiveShadow=!0,n.add(c);const d=3.62,u=7.7,h=4.4,_=1.13,f=es(kd(r,o,10),{roughness:.95});e.box(f,u,.1,h,0,d,_,{cast:!0});const x=Nd(r,o,14);rt(n,x,u,.46,0,d-.05-.23,_+h/2+.008,{transparent:!0,alphaTest:.45,doubleSide:!0}),rt(n,x,h,.42,u/2+.005,d-.05-.21,_,{transparent:!0,alphaTest:.45,doubleSide:!0,ry:Math.PI/2}),rt(n,x,h,.42,-u/2-.005,d-.05-.21,_,{transparent:!0,alphaTest:.45,doubleSide:!0,ry:-Math.PI/2});for(const X of[-1,1])e.box(a,.095,d,.095,X*3.66,d/2,3.05,{cast:!0}),e.box(a,.095,d,.095,X*3.66,d/2,-.82,{cast:!0}),e.box(a,.055,.055,.85,X*3.66,3.38,2.6,{rx:.6});const p=rs("#ffd58f");for(let X=0;X<5;X++){const re=-2.8+X*1.4;e.box(U("#4a4037"),.025,.14,.025,re,d-.12,2.92),e.ico(p,.075,0,re,d-.23,2.92)}const g=5.8,y=1.04,E=4.64,b=-.7;e.box(U("#55211c"),g+.24,y+.24,.13,0,E,b-.06,{cast:!0}),e.box(a,.07,.62,.07,-g*.33,E-y/2-.27,b-.07),e.box(a,.07,.62,.07,g*.33,E-y/2-.27,b-.07);const T=Jt("U ZDZISIA",{w:1152,h:200,bg:"#f1e3c6",fg:"#5b241e",sub:"UBRANIA • MODA • CIUCHY • OD 1980",subColor:"#8f2f27",stripe:r,border:9,size:116,subSize:.3,padding:46,grain:.1,seed:17});rt(n,T,g,y,0,E,b+.015);const S=2.6;e.box(t,6.4,.92,.7,0,.46,S,{cast:!0}),e.box(s,6.74,.09,.86,0,.955,S,{cast:!0}),e.box(i,6.1,.36,.07,0,.24,S+.375);for(const X of[-1,1])e.box(i,.16,.95,.82,X*3.19,.475,S);e.box(U("#a9794a"),6.3,.07,.08,0,.56,S+.39);const m=Jt("CIUCHY • MODA • TARGOWANIE",{w:1152,h:150,bg:"#8f2f27",fg:"#f4e6ca",sub:"TARGOWANIE WSKAZANE • CENY PRZYSTĘPNE",subColor:"#f2d28e",stripe:"#d9b15c",border:6,size:68,subSize:.3,padding:38,grain:.07,seed:23});rt(n,m,4.85,.47,0,.62,S+.416);const v=-2,C=2.62;e.box(U("#6a4630"),.62,.35,.23,v,1.185,C,{cast:!0}),e.box(U("#d4c4a6"),.065,.35,.235,v+.1,1.185,C+.002),e.cyl(U("#2c2b2a"),.115,.115,.035,12,v-.13,1.19,C+.115,{rx:Math.PI/2}),e.cyl(U("#bd9f6b"),.055,.055,.04,10,v-.13,1.19,C+.12,{rx:Math.PI/2}),e.box(U("#2c2b2a"),.035,.015,.02,v+.1,1.25,C+.125),e.box(U("#c8b89a"),.022,.6,.022,v+.22,1.62,C-.05,{rz:-.35});const R=[{x:-1.28,cols:["#d08a48","#c9783b","#e0a05a"],tag:"34 zł"},{x:-.52,cols:["#b84a3c","#a84236","#c85a48"],tag:"58 zł"},{x:.26,cols:["#386a66","#2f5a58","#4a7c76"],tag:"86 zł"},{x:1.04,cols:["#355f96","#2c527f","#416ea6"],tag:"295 zł"}];for(const X of R){X.cols.forEach((ye,ke)=>{e.box(U(ye),.46-ke*.012,.078,.35-ke*.008,X.x+(ke%2?.012:-.012),1.045+ke*.079,2.57,{ry:(ke-1)*.06,cast:ke===2})});const re=Dg(X.tag,{fg:X.tag==="295 zł"?"#254e82":"#9a2f27"});rt(n,re,.3,.15,X.x,.9,S+.3+.13,{rx:-.08}),e.box(U("#e7d9bc"),.32,.035,.18,X.x,1.065,2.36,{rx:-.25})}const D=Jt("JEANSY USA",{w:512,h:240,bg:"#f4ead2",fg:"#254e82",sub:"295 zł",subColor:"#9a2f27",border:7,size:68,subSize:.32,padding:28,grain:.06,seed:5});rt(n,D,.68,.32,1.04,1.43,2.35,{rx:-.2,ry:-.04}),e.box(U("#7a5a3c"),.05,.42,.05,1.04,1.21,2.42),rt(n,Lg(),.56,.66,2.8,1.53,2.28,{rx:-.16,ry:-.24}),e.box(U("#3a2a1e"),.62,.72,.05,2.8,1.52,2.25,{rx:-.16,ry:-.24});const I=-2.58,P=.6;e.box(s,1.62,.075,.84,I,.92,P,{cast:!0});for(const[X,re]of[[-.72,-.32],[.72,-.32],[-.72,.32],[.72,.32]])e.box(i,.085,.9,.085,I+X,.45,P+re);e.box(t,1.4,.22,.06,I,.76,P+.36),e.box(U("#cdbc9c"),.84,.62,.62,I-.02,1.3,P-.1,{cast:!0}),e.box(U("#dbc9a8"),.9,.7,.07,I-.02,1.3,P+.23,{cast:!0}),e.box(U("#3c352c"),.66,.5,.04,I-.02,1.35,P+.25),rt(n,Ig(),.64,.48,I-.02,1.36,P+.285);for(let X=0;X<4;X++)e.box(U("#9e8f76"),.36,.025,.02,I-.02,1.63,P-.41);e.box(rs("#ff5c4a"),.055,.035,.025,I+.32,.985,P+.265),e.box(U("#5a5142"),.15,.03,.025,I+.16,.985,P+.265),e.box(U("#c4b392"),.84,.06,.3,I+.03,.985,P+.48,{rx:.06,cast:!0}),rt(n,Yg(),.76,.245,I+.03,1.02,P+.48,{rx:-Math.PI/2+.06}),e.box(U("#efe4cc"),.22,.015,.3,I+.62,.97,P-.18,{ry:.3}),e.box(U("#2e3a52"),.17,.025,.17,I-.68,.975,P+.25,{ry:-.25}),e.box(U("#d7d0c2"),.1,.03,.05,I-.68,.985,P+.3,{ry:-.25});const H=new vh("#79ff86",1.6,3.2,2);H.position.set(I-.02,1.45,P+.78),n.add(H);const V=-.45;e.box(a,.07,2.72,.07,-.82,1.36,V),e.box(a,.07,2.72,.07,3.28,1.36,V),e.box(U("#55514b"),4.18,.07,.07,1.23,2.7,V),[[-.4,"#b84a3c","shirt"],[.14,"#d2b073","shirt"],[.68,"#355f96","jacket"],[1.22,"#3e6c62","shirt"],[1.76,"#c9783b","jacket"],[2.3,"#d8c7a5","shirt"],[2.84,"#355f96","jeans"]].forEach(([X,re,ye],ke)=>Jg(e,X,2.06,V+.02,re,ye,ke));const B=U("#b28a5a");e.box(B,.78,.6,.68,2.92,.3,.58,{ry:-.08,cast:!0}),e.box(U("#c9a675"),.5,.34,.46,2.78,.78,.58,{ry:.16,cast:!0}),e.box(U("#8f6b44"),.08,.01,.7,2.92,.605,.58,{ry:-.08});const Q=Jt("PEWEX",{w:360,h:128,bg:"#204f8c",fg:"#f8eed9",stripe:"#e0b33f",border:6,size:64,padding:22,grain:.05});rt(n,Q,.46,.2,2.9,.34,.925,{ry:-.08}),e.box(B,.72,.56,.6,-1.3,.28,.05,{ry:.12,cast:!0}),e.box(U("#c19b69"),.6,.42,.52,-1.22,.77,.06,{ry:-.08,cast:!0});const $=Jt("OD 1980",{w:256,h:96,bg:"#f1e3c6",fg:"#8f2f27",border:5,size:46,padding:16,grain:.07});return rt(n,$,.7,.25,-3.66,2.6,3.12),rt(n,$,.7,.25,3.66,2.6,3.12),e.build(n),{glow:H}}const Ir=["#b33a2f","#f0e2c6","#d7a53a","#3f6b4a","#315a86","#c8683a"];function bc(n,e,t,i=.8,s=22,a=1){const r=new zt;n.add(r);const o=x=>{const p=e[0]+(t[0]-e[0])*x,g=e[2]+(t[2]-e[2])*x,y=e[1]+(t[1]-e[1])*x-i*4*x*(1-x);return new N(p,y,g)},l=[];for(let x=0;x<=40;x++)l.push(o(x/40));const c=new lh(new It().setFromPoints(l),new pd({color:"#3d3731"}));r.add(c);const d=new Pt,u=Ir.map(()=>[]),h=Pi(a*31+9);for(let x=0;x<s;x++){const p=(x+.5)/s,g=o(p);u[(x+Math.floor(h()*2))%Ir.length].push({pos:g,tilt:(h()-.5)*.35,s:.86+h()*.26})}const _=new N(t[0]-e[0],0,t[2]-e[2]).normalize(),f=Math.atan2(_.x,_.z)+Math.PI/2;return u.forEach((x,p)=>{if(!x.length)return;const g=new rh(Tg,U(Ir[p],{side:mi,roughness:.9}),x.length);x.forEach((y,E)=>{d.position.copy(y.pos),d.rotation.set(0,f,y.tilt),d.scale.setScalar(y.s),d.updateMatrix(),g.setMatrixAt(E,d.matrix)}),g.instanceMatrix.needsUpdate=!0,g.frustumCulled=!1,r.add(g)}),r}function Sc(n,e,t,i=5.3){const s=new zt;s.position.set(e,0,t),n.add(s);const a=new Qt,r=U("#3e4b43",{roughness:.6,metalness:.25});a.cyl(r,.3,.38,.26,10,0,.13,0),a.cyl(r,.2,.28,.34,10,0,.42,0),a.cyl(r,.065,.1,i,8,0,i/2+.2,0,{cast:!0}),a.ico(r,.105,0,0,i+.26,0);const o=i-.22;a.box(r,1.65,.07,.07,0,o,0,{cast:!0});for(const c of[-1,1])a.box(r,.055,.34,.055,c*.72,o-.16,0),a.cyl(r,.07,.27,.2,10,c*.72,o-.38,0,{cast:!0}),a.ico(rs("#ffe2a4"),.12,0,c*.72,o-.48,0,{cast:!1});const l=Jt("TARG 1980",{w:360,h:110,bg:"#e9dcc1",fg:"#2c3f36",border:7,size:52,padding:22,grain:.1,seed:Math.floor(e*7+30)});return a.box(U("#39463f"),.66,.24,.05,0,2.35,.09),rt(s,l,.6,.19,0,2.35,.12),a.build(s),s}function Mc(n,{x:e,z:t,ry:i=0,color:s="#e2cf8c",kind:a="maluch",roofSign:r=null,stripe:o=null,sideText:l=null}){const c=new zt;c.position.set(e,0,t),c.rotation.y=i,n.add(c);const d=new Qt,u=U(s,{roughness:.55,metalness:.15}),h=U("#2b3d47",{roughness:.22,metalness:.25}),_=U("#b6b9b7",{roughness:.35,metalness:.55}),f=U("#1b1b1c",{roughness:.9}),x=rs("#ffe7a8"),p=rs("#b9322a"),g=a==="duzy",y=g?1.58:1.38,E=g?3.9:2.85,b=g?1.24:.86;for(const v of[-1,1])for(const C of[-1,1])d.cyl(f,.32,.32,.2,12,v*(y/2-.02),.32,C*b,{rz:Math.PI/2,cast:!0}),d.cyl(_,.15,.15,.215,10,v*(y/2-.01),.32,C*b,{rz:Math.PI/2});d.box(u,y,.52,E,0,.62,0,{cast:!0}),d.box(u,y*.94,.22,E*.24,0,.91,E*.36,{cast:!0}),g&&d.box(u,y*.94,.22,E*.2,0,.91,-E*.39,{cast:!0});const T=g?1.72:1.42,S=g?-.1:-.22,m=g?.64:.6;d.box(u,y*.88,m,T,0,.9+m/2,S,{cast:!0}),d.box(h,y*.74,m*.66,.06,0,.93+m/2,S+T/2+.035,{rx:-.05}),d.box(h,y*.72,m*.62,.06,0,.93+m/2,S-T/2-.035);for(const v of[-1,1])d.box(h,.06,m*.56,T*.38,v*(y*.44+.03),.95+m/2,S+T*.24),d.box(h,.06,m*.56,T*.34,v*(y*.44+.03),.95+m/2,S-T*.22),d.box(f,.11,.075,.05,v*(y/2+.08),1.08,S+T/2-.18),d.box(_,.3,.1,.12,v*(y/2-.25),.5,E/2+.05),d.box(_,.3,.1,.12,v*(y/2-.25),.5,-E/2-.05);for(const v of[-1,1])d.cyl(x,.115,.115,.06,10,v*y*.31,.72,E/2+.015,{rx:Math.PI/2}),d.box(p,.2,.11,.05,v*y*.32,.72,-E/2-.015);if(d.box(U("#efe8d8"),.44,.13,.04,0,.48,E/2+.12),d.box(U("#1d1d1d"),.3,.035,.045,0,.49,E/2+.14),o&&d.box(U(o),y+.015,.16,E*.72,0,.7,.08),l){const v=Jt(l,{w:512,h:110,bg:"#e7ecec",fg:"#1f3f74",border:4,size:68,padding:20,grain:.06,seed:12});for(const C of[-1,1])rt(c,v,1.25,.27,C*(y/2+.02),.76,.2,{ry:C*Math.PI/2})}if(r){const v=Jt(r,{w:512,h:130,bg:"#1f3f74",fg:"#fff4df",border:6,size:70,padding:22,grain:.05,seed:8});d.box(U("#1b2c47"),.96,.3,.24,0,.9+m+.16,S+.1),rt(c,v,.88,.23,0,.9+m+.16,S+.225)}return d.box(U("#3a3a3a"),.025,.9,.025,y*.3,.9+m+.4,S-T*.35,{rx:-.3}),d.build(c),c}function Lr(n,{x:e,z:t,ry:i=0,poster:s,w:a=1.15,h:r=1.52,stand:o=.45,seed:l=1,legs:c=!0}){const d=new zt;d.position.set(e,0,t),d.rotation.y=i,n.add(d);const u=new Qt,h=U("#60452e"),_=o+r/2;return c?(u.box(h,.09,_+r/2+.1,.09,-a/2-.06,(_+r/2)/2,0,{cast:!0}),u.box(h,.09,_+r/2+.1,.09,a/2+.06,(_+r/2)/2,0,{cast:!0}),u.box(h,a+.3,.09,.12,0,_+.3,-.02),u.box(h,.07,.07,.9,0,_-r/2-.27,-.26,{rx:.65})):u.box(h,a+.22,r+.22,.14,0,_,-.07),u.box(h,a+.18,.1,.14,0,_+r/2+.05,-.04),u.box(h,a+.18,.1,.14,0,_-r/2-.05,-.04),u.build(d),rt(d,s,a,r,0,_,.015),d}function e_(n){Sc(n,-5.45,6.3,5.35),Sc(n,5.5,6.3,5.35),bc(n,[-9.55,3.95,-6.75],[10.05,3.95,-6.82],.8,28,4),bc(n,[-5.45,5.12,6.3],[5.5,5.12,6.3],.72,22,9),Mc(n,{x:-12.45,z:-3.1,ry:.15,color:"#e3d08c",kind:"maluch"}),Mc(n,{x:12.55,z:-3.45,ry:-.13,color:"#c7d7de",kind:"duzy",roofSign:"MILICJA",stripe:"#2b4e85"});const e=Cr({top:"TARGOWISKO MIEJSKIE",title:"KUPUJ TANIO",sub:"I SMACZNIE!",bg:"#efe1c2",fg:"#25201c",accent:"#b1372e",motif:"sun"}),t=Cr({top:"PEWEX ZAPRASZA",title:"MODA Z ZACHODU",sub:"DOSTĘPNA OD RĘKI",bg:"#1e4a82",fg:"#f5ead3",accent:"#e0b33f",motif:"diamond"}),i=Cr({top:"KAMPANIA SPOŁECZNA",title:"CZYSTE TARGOWISKO",sub:"TO NASZA WSPÓLNA SPRAWA",bg:"#e7d8b8",fg:"#2b342c",accent:"#3f6b4a",motif:"bars"});Lr(n,{x:-4.35,z:-5.35,ry:.14,poster:e,w:1.12,h:1.5,stand:.55,seed:1}),Lr(n,{x:4.45,z:-5.5,ry:-.16,poster:t,w:1.1,h:1.46,stand:.55,seed:2}),Lr(n,{x:-4.2,z:4.5,ry:.35,poster:i,w:.92,h:1.22,stand:.42,seed:3,legs:!0});const s=new Qt,a=U("#8f6c45");s.box(a,.8,.55,.62,-11.4,.275,4.1,{ry:.2,cast:!0}),s.box(U("#a17c53"),.7,.48,.55,-11.5,.8,4.15,{ry:-.1,cast:!0}),s.box(a,.78,.5,.6,11.5,.25,4.4,{ry:-.25,cast:!0}),s.cyl(U("#4e5d50"),.26,.21,.62,10,-12.1,.31,6.2),s.cyl(U("#3c4940"),.28,.28,.05,10,-12.1,.63,6.2),s.cyl(U("#4e5d50"),.26,.21,.62,10,12.15,.31,6.1),s.cyl(U("#3c4940"),.28,.28,.05,10,12.15,.63,6.1),s.build(n)}const Ma=[{x:.8,z:4.05},{x:2.2,z:4.28},{x:3.55,z:4.58},{x:4.8,z:4.95},{x:5.95,z:5.35},{x:4.75,z:5.68},{x:3.3,z:5.8}],Xn=[{x:-10.4,z:12.6},{x:10.4,z:12.6}],qn={x:-3.6,z:4.62},wc={x:-2.58,z:.6},Qi=[{x:4.8,z:11.6},{x:4.8,z:6.2},{x:3.9,z:5.25},{x:-3.9,z:5.25},{x:-4.8,z:6.2},{x:-4.8,z:11.6},{x:0,z:11.85}];class t_{constructor(e){this.canvas=e,this.isCoarse=window.matchMedia?.("(pointer: coarse)").matches||!1,this.renderer=new bg({canvas:e,antialias:!this.isCoarse,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.isCoarse?1.25:1.6)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Nc,this.renderer.toneMapping=Ro,this.renderer.toneMappingExposure=1.1,this.renderer.outputColorSpace=Wt,this.scene=new ju,this.scene.background=new Be("#d9b690"),this.scene.fog=new Uo("#e2c09a",.0082),this.camera=new ri(42,1,.1,240),this.time=0,this.elapsed=0,this.viewW=1,this.viewH=1,this.camInit=!1,this.camPos=new N,this.camLook=new N,this._tmp=new N,this._desPos=new N,this._desLook=new N,this.cameraYaw=0,this.cameraPitch=0,this._cameraDragging=!1,this._cameraPointerId=null,this._cameraLastX=0,this._cameraLastY=0,this._bindCameraControls(),this.player={x:.35,z:1.32,yaw:0,phase:0},this.officerState={mode:"patrol",pathIndex:0,returnIndex:3,x:Qi[0].x,z:Qi[0].z,yaw:0},this.strollers=[],this.vendors=[],this.pigeons=[],this.emptyCount=0,this.obstacles=[{x1:-3.36,x2:3.36,z1:2.08,z2:3.03},{x1:-3.38,x2:-1.8,z1:.14,z2:1.08},{x1:-.92,x2:3.38,z1:-.78,z2:-.08},{x1:2.45,x2:3.4,z1:.12,z2:1.04},{x1:-1.75,x2:-.86,z1:-.3,z2:.42},{x1:-10.95,x2:-5.7,z1:-.6,z2:3.55},{x1:5.7,x2:11,z1:-.55,z2:3.55},{x1:-11.25,x2:-6,z1:6.25,z2:10.55},{x1:6,x2:11.25,z1:6.2,z2:10.55},{x1:-4.85,x2:-3.55,z1:4,z2:5},{x1:-6.05,x2:-4.85,z1:5.9,z2:7},{x1:4.9,x2:6.1,z1:5.9,z2:7}],this.bounds={minX:-11.6,maxX:11.6,minZ:-4.35,maxZ:11.8},this._build(),this._onResize=()=>this.resize(),window.addEventListener("resize",this._onResize),this.resize()}_bindCameraControls(){const e=this.canvas,t=(s,a,r)=>Math.max(a,Math.min(r,s)),i=s=>s instanceof Element?!!s.closest("#hud, #overlay, .screen, .joystick, button, input, select, textarea"):!1;this._cameraPointerDown=s=>{if(!(s.pointerType==="mouse"&&s.button!==0)&&!i(s.target)&&!(this._cameraMode==="title"||this._cameraMode==="inspect")){this._cameraDragging=!0,this._cameraPointerId=s.pointerId,this._cameraLastX=s.clientX,this._cameraLastY=s.clientY;try{e.setPointerCapture(s.pointerId)}catch{}e.style.cursor="grabbing"}},this._cameraPointerMove=s=>{if(!this._cameraDragging||this._cameraPointerId!==s.pointerId||i(s.target))return;const a=s.clientX-this._cameraLastX,r=s.clientY-this._cameraLastY;this._cameraLastX=s.clientX,this._cameraLastY=s.clientY;const o=s.pointerType==="touch"?.0042:.0032;this.cameraYaw=t(this.cameraYaw-a*o,-.62,.62),this.cameraPitch=t(this.cameraPitch-r*o,-.22,.16)},this._cameraPointerUp=s=>{this._cameraPointerId===s.pointerId&&(this._cameraDragging=!1,this._cameraPointerId=null,e.style.cursor="")},e.addEventListener("pointerdown",this._cameraPointerDown),e.addEventListener("pointermove",this._cameraPointerMove),e.addEventListener("pointerup",this._cameraPointerUp),e.addEventListener("pointercancel",this._cameraPointerUp),e.addEventListener("lostpointercapture",this._cameraPointerUp)}_build(){const e=this.scene;this.hemi=new xh("#d3e4ff","#7d644b",1.25),e.add(this.hemi),this.sun=new ql("#ffd3a4",2.9),this.sun.position.set(-14,21,11),this.sun.target.position.set(0,0,1.5),this.sun.castShadow=!0;const t=this.isCoarse?1024:2048;this.sun.shadow.mapSize.set(t,t),this.sun.shadow.camera.left=-15,this.sun.shadow.camera.right=15,this.sun.shadow.camera.top=15,this.sun.shadow.camera.bottom=-12,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=58,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.035,e.add(this.sun),e.add(this.sun.target);const i=new ql("#9fbcdc",.42);i.position.set(11,8,14),e.add(i),Ng(e),Ug(e,this.renderer),Og(e);const{vendors:s}=Zg(e);this.vendors=s,Qg(e),e_(e),this.player.mesh=Cs(Gg),this.player.mesh.position.set(this.player.x,0,this.player.z),this.player.mesh.rotation.y=0,e.add(this.player.mesh),this.officer=Cs(Hg),this.officer.position.set(this.officerState.x,0,this.officerState.z),e.add(this.officer);const a=[[[-12.15,5],[-12.15,11],[-9,11.7]],[[12.2,11.4],[12.2,5.3],[10.3,4.2]],[[-5.8,10.8],[5.8,10.8],[8,7.8]],[[-4.3,-3.6],[4.3,-3.6]],[[-6.8,6.2],[-2.8,6.2],[2.2,7],[6.8,6]],[[7.4,3.2],[7.4,8.4],[4.7,10.1]],[[-7,3.4],[-7,8],[-3.8,9.8]]];for(let f=0;f<a.length;f++){const x=Cs(Eo("",f+40)),p=a[f].map(([g,y])=>new N(g,0,y));x.position.copy(p[f%p.length]),this.scene.add(x),this.strollers.push({mesh:x,pts:p,idx:(f+1)%p.length,dir:1,speed:.72+f*.09})}const r=new Tn(1,0),o=new Os({color:"#8a8d91",roughness:.9,flatShading:!0}),l=new Os({color:"#4c4f55",roughness:.9,flatShading:!0}),c=new Fs({color:"#d8a24a"}),d=[[4.4,7.45],[-3.3,7.7],[5.6,8.6],[-5.6,4.6],[2.2,6.9],[-2.6,9.2]];for(let f=0;f<d.length;f++){const x=new zt,p=new _t(r,o);p.scale.set(.095,.075,.13),p.position.y=.11,x.add(p);const g=new _t(r,l);g.scale.set(.055,.055,.055),g.position.set(0,.17,.1),x.add(g);const y=new _t(r,c);y.scale.set(.018,.018,.04),y.position.set(0,.165,.155),x.add(y);const E=new _t(r,l);E.scale.set(.06,.02,.09),E.position.set(0,.11,-.14),E.rotation.x=-.25,x.add(E),x.position.set(d[f][0],0,d[f][1]),x.rotation.y=f*1.7%6.28,e.add(x),this.pigeons.push({g:x,body:p,baseY:.11,phase:f*1.9,speed:.7+f*.13})}const u=110,h=new Float32Array(u*3);this.dustBase=new Float32Array(u*3);for(let f=0;f<u;f++){const x=(Math.random()-.5)*26,p=.4+Math.random()*8,g=-8+Math.random()*21;h[f*3]=this.dustBase[f*3]=x,h[f*3+1]=this.dustBase[f*3+1]=p,h[f*3+2]=this.dustBase[f*3+2]=g}const _=new It;_.setAttribute("position",new _i(h,3)),this.dust=new ch(_,new md({color:"#ffe1ab",size:.07,transparent:!0,opacity:.55,depthWrite:!1,sizeAttenuation:!0,fog:!1})),e.add(this.dust)}resize(){this.viewW=window.innerWidth,this.viewH=window.innerHeight,this.renderer.setSize(this.viewW,this.viewH,!1),this.camera.aspect=this.viewW/this.viewH,this.camera.updateProjectionMatrix()}onResize(){this._onResize?.()}spawnCustomer(e){if(e.mesh)return;const t=Cs(e.look);t.position.set(e.spawn.x,0,e.spawn.z),t.rotation.y=Math.atan2(e.target.x-e.spawn.x,e.target.z-e.spawn.z),this.scene.add(t),e.mesh=t,e.arrivedExit=!1}removeCustomer(e){e.mesh&&(this.scene.remove(e.mesh),e.mesh=null)}callOfficer(){const e=this.officerState;(e.mode==="patrol"||e.mode==="return")&&(e.mode="approach")}releaseOfficer(){const e=this.officerState;(e.mode==="approach"||e.mode==="wait")&&(e.mode="return",e.returnIndex=3)}isOfficerAtStall(){return this.officerState.mode==="wait"}get officerMode(){return this.officerState.mode}resetOfficer(){const e=this.officerState;e.mode="patrol",e.pathIndex=0,e.x=Qi[0].x,e.z=Qi[0].z,e.yaw=0,this.officer&&this.officer.position.set(e.x,0,e.z)}update(e,t){this.elapsed+=e;const i=t.mode||"title";this._cameraMode=i,(i==="title"||i==="inspect")&&(this.cameraYaw*=Math.exp(-e*8),this.cameraPitch*=Math.exp(-e*8));const s=i==="play",a=s||i==="title";a&&(this.time+=e),this._updatePlayer(e,t.move||{x:0,z:0},s),this._updateCustomers(e,t.customers||[],s),this._updateOfficer(e,a,s),this._updateAmbient(e,a),this._updateCamera(e,i),this.renderer.render(this.scene,this.camera)}_canStand(e,t){if(e<this.bounds.minX||e>this.bounds.maxX||t<this.bounds.minZ||t>this.bounds.maxZ)return!1;for(const s of this.obstacles)if(e>s.x1-.33&&e<s.x2+.33&&t>s.z1-.33&&t<s.z2+.33)return!1;return!0}_updatePlayer(e,t,i){const s=this.player;let a=t.x||0,r=t.z||0;const o=Math.hypot(a,r);if(i&&o>.05){const l=1/Math.max(1,o);a*=l,r*=l;const c=4*(t.run?1.35:1),d=s.x+a*c*e,u=s.z+r*c*e;this._canStand(d,s.z)&&(s.x=d),this._canStand(s.x,u)&&(s.z=u);const h=Math.atan2(a,r);s.yaw=Wn(s.yaw,h,1-Math.exp(-e*12))}s.mesh.position.set(s.x,0,s.z),s.mesh.rotation.y=s.yaw,s.mesh.visible=!1,ws(s.mesh,e,0,this.elapsed)}_updateCustomers(e,t,i){for(const s of t){if(!s.mesh||!s.target)continue;const a=s.mesh,r=s.target.x-a.position.x,o=s.target.z-a.position.z,l=Math.hypot(r,o);let c=!1,d=0;if(i||s.leaving)if(l>.07){s.arrived=!1,d=s.leaving?2.9:2.15;const u=Math.min(l,d*e);a.position.x+=r/l*u,a.position.z+=o/l*u;const h=Math.atan2(r,o);a.rotation.y=Wn(a.rotation.y,h,1-Math.exp(-e*9)),c=!0}else s.leaving?(s.arrived=!1,s.arrivedExit=!0):(s.arrived=!0,s.faceYaw!=null&&(a.rotation.y=Wn(a.rotation.y,s.faceYaw,1-Math.exp(-e*8))));else s.arrived=!s.leaving&&l<=.07;ws(a,e,c?d:0,this.elapsed)}}_updateOfficer(e,t,i){const s=this.officerState,a=this.officer;let r=null,o=null,l=0,c=!1;if(s.mode==="patrol"){if(t){const d=Qi[s.pathIndex];r=d.x,o=d.z,l=1.72,Math.hypot(r-s.x,o-s.z)<.12?s.pathIndex=(s.pathIndex+1)%Qi.length:c=!0}}else if(s.mode==="approach")i&&(r=qn.x,o=qn.z,l=2.55,Math.hypot(r-s.x,o-s.z)<.1?(s.mode="wait",s.x=r,s.z=o):c=!0);else if(s.mode==="wait")i&&Math.hypot(qn.x-s.x,qn.z-s.z)>.05&&(r=qn.x,o=qn.z,l=2.2,c=!0);else if(s.mode==="return"&&i){const d=Qi[s.returnIndex];r=d.x,o=d.z,l=1.95,Math.hypot(r-s.x,o-s.z)<.15?(s.mode="patrol",s.pathIndex=(s.returnIndex+1)%Qi.length):c=!0}if(c&&r!=null){const d=r-s.x,u=o-s.z,h=Math.hypot(d,u),_=Math.min(h,l*e);h>.001&&(s.x+=d/h*_,s.z+=u/h*_,s.yaw=Wn(s.yaw,Math.atan2(d,u),1-Math.exp(-e*9)))}else s.mode==="wait"&&(s.yaw=Wn(s.yaw,Math.PI,1-Math.exp(-e*7)));a.position.set(s.x,0,s.z),a.rotation.y=s.yaw,ws(a,e,c?l:0,this.elapsed)}_updateAmbient(e,t){for(const a of this.vendors)ws(a,e,0,this.elapsed);for(const a of this.strollers){const r=a.mesh;let o=!1;if(t){const l=a.pts[a.idx],c=l.x-r.position.x,d=l.z-r.position.z,u=Math.hypot(c,d);if(u<.15)a.pts.length===2?(a.dir*=-1,a.idx=a.dir>0?1:0):a.idx=(a.idx+1)%a.pts.length;else{const h=Math.min(u,a.speed*e);r.position.x+=c/u*h,r.position.z+=d/u*h,r.rotation.y=Wn(r.rotation.y,Math.atan2(c,d),1-Math.exp(-e*6)),o=!0}}ws(r,e,o?a.speed:0,this.elapsed)}for(const a of this.pigeons){const r=this.time*a.speed+a.phase,o=Math.max(0,Math.sin(r*1.7))**8;a.g.position.y=Math.abs(Math.sin(r*2.2))*.02*(t?1:0),a.body.rotation.x=o*.6,a.g.rotation.y+=(t?e*.12:0)*Math.sin(r*.31)}const i=this.dust.geometry.attributes.position,s=this.elapsed;for(let a=0;a<i.count;a++)i.array[a*3]=this.dustBase[a*3]+Math.sin(s*.25+a)*.5,i.array[a*3+1]=this.dustBase[a*3+1]+Math.sin(s*.4+a*1.7)*.25,i.array[a*3+2]=this.dustBase[a*3+2]+Math.cos(s*.21+a)*.4;i.needsUpdate=!0}_updateCamera(e,t){const s=this.camera.aspect<.82||this.viewW<720,a=this._desPos,r=this._desLook;let o=41,l=1-Math.exp(-e*3.5);if(t==="title"){const c=this.time;if(s){const d=Math.sin(c*.075)*.42-.35;a.set(Math.sin(d)*13.5+1.5,10.2+Math.sin(c*.05)*.5,Math.cos(d)*13.5+11),r.set(0,2.5,2),o=49}else{const d=Math.sin(c*.075)*.55-.38;a.set(Math.sin(d)*13.2-1.8,8.1+Math.sin(c*.06)*.45,Math.cos(d)*13.2+6.8),r.set(-2.5,2.35,1.6),o=44}l=1-Math.exp(-e*1.8)}else if(t==="inspect")s?(a.set(2.2,12.5,19.5),r.set(-1,1.6,3.3),o=45):(a.set(2.3,8.4,12.1),r.set(-.9,1.7,3.4),o=38),l=1-Math.exp(-e*2.6);else{const c=this.player;s?(a.set(c.x,2.55,c.z-.9),r.set(c.x*.35,1.65,c.z+10.8),o=62):(a.set(c.x,2.72,c.z-.75),r.set(c.x*.42,1.55,c.z+11.4),o=54);const d=r.clone().sub(a),u=d.length();d.normalize();const h=Math.atan2(d.x,d.z),_=Math.asin(Ag(d.y,-1,1)),f=h+this.cameraYaw,x=_+this.cameraPitch;r.set(a.x+Math.sin(f)*Math.cos(x)*u,a.y+Math.sin(x)*u,a.z+Math.cos(f)*Math.cos(x)*u)}this.camInit?(this.camPos.lerp(a,l),this.camLook.lerp(r,l),this.camera.fov+=(o-this.camera.fov)*(1-Math.exp(-e*2.5))):(this.camInit=!0,this.camPos.copy(a),this.camLook.copy(r),this.camera.fov=o),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook),this.camera.updateProjectionMatrix()}project(e,t,i,s={}){return this._tmp.set(e,t,i).project(this.camera),s.x=(this._tmp.x*.5+.5)*this.viewW,s.y=(-this._tmp.y*.5+.5)*this.viewH,s.visible=this._tmp.z<1&&this._tmp.z>-1&&s.x>-40&&s.x<this.viewW+40&&s.y>-40&&s.y<this.viewH+40,s}dispose(){window.removeEventListener("resize",this._onResize),this.canvas.removeEventListener("pointerdown",this._cameraPointerDown),this.canvas.removeEventListener("pointermove",this._cameraPointerMove),this.canvas.removeEventListener("pointerup",this._cameraPointerUp),this.canvas.removeEventListener("pointercancel",this._cameraPointerUp),this.canvas.removeEventListener("lostpointercapture",this._cameraPointerUp),this.renderer.dispose()}}const i_=18,_n=7500,n_=250,s_=0,a_=24,zs=480,Hd=1200,r_=3.2,Ui=1080,Ec=7,Es=5,o_=11,l_={koszula:3,sweter:2,dres:1,jeansy:1},Ri=[{id:"koszula",name:"Koszula w kratę",short:"Koszula",tier:"pl",icon:"shirt",color:"#c9783b",cost:18,price:34,risk:0,rep:1,req:{},desc:"Klasyk z Łodzi. W kratę, bo w życiu trzeba mieć plan."},{id:"sweter",name:"Sweter z wełny",short:"Sweter",tier:"pl",icon:"sweater",color:"#b84a3c",cost:30,price:58,risk:0,rep:1,req:{},desc:"Bielsko-Biała. Grzeje i wygląda, jakby kosztował więcej."},{id:"czapka",name:"Czapka uszatka",short:"Uszatka",tier:"pl",icon:"hat",color:"#7b5a43",cost:12,price:26,risk:0,rep:1,req:{},desc:"Na lipiec może i głupia, ale na zimę? Inwestycja."},{id:"dres",name:"Dres „Turysta”",short:"Dres",tier:"pl",icon:"tracksuit",color:"#386a66",cost:44,price:86,risk:1,rep:1,req:{rank:1},desc:"Trzy paski, zero kompleksów. Król parkietu i przystanku."},{id:"kurtka",name:"Kurtka „Deszcz”",short:"Kurtka",tier:"pl",icon:"jacket",color:"#4d5d3a",cost:64,price:122,risk:2,rep:2,req:{rank:2},desc:"Nieprzemakalna podobno. Sprawdzimy w październiku."},{id:"garnitur",name:"Garnitur „Wesele”",short:"Garnitur",tier:"pl",icon:"suit",color:"#3c3a52",cost:130,price:252,risk:3,rep:3,req:{rank:3},desc:"Na wesele, chrzciny i zebranie zakładowe. Wszędzie pasuje."},{id:"jeansy",name:"Jeansy z USA",short:"Jeansy USA",tier:"west",icon:"jeans",color:"#355f96",cost:120,price:295,risk:16,rep:3,req:{},desc:"Prawdziwe USA. Wartość: jak złoto. Rola: towar i łapówka."},{id:"hawajska",name:"Koszula z Hawajów",short:"Hawajska",tier:"west",icon:"hawaiian",color:"#d56a3a",cost:74,price:172,risk:10,rep:2,req:{},desc:"Wzór: zachód słońca nad Wisłą. Import prosto z portu."},{id:"adidasy",name:"Adidasy z RFN",short:"Adidasy",tier:"west",icon:"sneaker",color:"#e2d5b8",cost:155,price:352,risk:15,rep:3,req:{rank:1},desc:"Trzy paski gwarantują szybkie tempo sprzedaży."},{id:"shetland",name:"Sweter shetlandzki",short:"Shetland",tier:"west",icon:"sweater",color:"#6f8a55",cost:104,price:228,risk:12,rep:2,req:{rank:2},desc:"Miękki jak obietnice przedwyborcze. Tylko lepszy."},{id:"bomber",name:"Kurtka bomber",short:"Bomber",tier:"west",icon:"bomber",color:"#6b4f2d",cost:235,price:510,risk:22,rep:4,req:{rank:3},desc:"Lotnicza elegancja z Zachodu. Klienci się o nią biją."},{id:"trencz",name:"Trencz z Londynu",short:"Trencz",tier:"west",icon:"trench",color:"#b39262",cost:390,price:880,risk:30,rep:5,req:{rank:4},desc:"Wyglądasz jak z telewizji. Tej zachodniej."}],Oi=Object.fromEntries(Ri.map(n=>[n.id,n])),$o=[{id:"sign",name:"Szyld i neon",icon:"sign",max:3,costs:[420,1050,2300],desc:"+14% klientów na poziom. Neon przyciąga wzrok i portfele.",effect:n=>`+${n*14}% klientów`},{id:"stand",name:"Lada z gablotą",icon:"stand",max:3,costs:[550,1400,3e3],desc:"+6% cen sprzedaży na poziom. Prestiż kosztuje, ale się zwraca.",effect:n=>`+${n*6}% cen`},{id:"storage",name:"Magazynek pod ladą",icon:"box",max:3,costs:[320,780,1650],desc:"+8 miejsc na towar na poziom. Więcej miejsca, więcej interesu.",effect:n=>`+${n*8} miejsc`},{id:"pewex",name:"Kontakt w Pewexie",icon:"pewex",max:2,costs:[1500,3400],desc:"Import -12% ceny i +1 limit towaru z Zachodu na poziom.",effect:n=>`import -${n*12}%`},{id:"calc",name:"Kalkulator kieszonkowy",icon:"calc",max:3,costs:[280,720,1550],desc:"+10% szansy na targowanie i +3% cen na poziom.",effect:n=>`+${n*10}% targowania, +${n*3}% cen`},{id:"screen",name:"Parawan i zasłonka",icon:"screen",max:2,costs:[750,1800],desc:"-20% podejrzeń milicji na poziom. Ciekawe, co tam stoi...",effect:n=>`-${n*20}% podejrzeń`}],Va=Object.fromEntries($o.map(n=>[n.id,n])),mn=[{name:"Dorabiacz z walizki",min:0,priceBonus:0,trafficBonus:0,desc:"Każdy od czegoś zaczynał. Ty zaczynasz od straganu i siedmiu ciuchów."},{name:"Znawca ciuchów",min:18,priceBonus:.02,trafficBonus:.06,desc:"+2% cen, +6% klientów. Odblokowuje dres, adidasy i większy przydział."},{name:"Handlarz z błyskiem",min:55,priceBonus:.04,trafficBonus:.12,desc:"+4% cen, +12% klientów. Odblokowuje kurtkę, shetlandy i lepszy przydział."},{name:"Postrach Pewexu",min:110,priceBonus:.07,trafficBonus:.2,desc:"+7% cen, +20% klientów, import -8%. Odblokowuje bomberkę."},{name:"Król targowiska",min:185,priceBonus:.12,trafficBonus:.32,desc:"+12% cen, +32% klientów. Odblokowuje trencz z Londynu."}],c_={normal:{key:"normal",label:"Zwykły dzień",headline:"Targ żyje własnym rytmem",deck:"Handel idzie swoim tempem, a kolejka rośnie powoli.",traffic:1,risk:1},slonce:{key:"slonce",label:"Upalne lato",headline:"Słońce praży, tłumy na targu",deck:"Gorący lipiec wygonił wszystkich z mieszkań. Klientów nie zabraknie.",traffic:1.15,risk:1},deszcz:{key:"deszcz",label:"Przelotny deszcz",headline:"Deszcz przegonił klientów",deck:"Parasole zamiast siatek. Dziś sprzedasz mniej, ale nikt nie zmókł.",traffic:.86,risk:.9},wyplata:{key:"wyplata",label:"Dzień wypłaty",headline:"Wypłaty przyszły! Portfele pełne",deck:"Zakłady pracy wypłaciły pensje. Ludzie mają gest i chcą się pokazać.",traffic:1.28,risk:1},festyn:{key:"festyn",label:"Festyn zakładowy",headline:"Festyn przyciągnął spacerowiczów",deck:"Orkiestra, balony i tłum ciekawskich. Dobry dzień na handel.",traffic:1.18,risk:1.05},kontrola:{key:"kontrola",label:"Wzmocnione patrole",headline:"Milicja obywatelska wzmacnia patrole",deck:"Na targu pojawiło się więcej mundurów. Zachowaj spokój i czysty rachunek.",traffic:.96,risk:1.25},przydzial:{key:"przydzial",label:"Dzień przydziału",headline:"Kolejka po przydział",deck:"Plotka o dostawie papieru, cukru i octu ściągnęła na targ połowę miasta. Kolejka rośnie, zanim otworzysz stragan.",traffic:1.24,risk:1}},Tc=["normal","slonce","wyplata","przydzial","deszcz","festyn","kontrola","slonce","wyplata","przydzial","deszcz","festyn","kontrola","wyplata","slonce","przydzial","kontrola","wyplata"],d_=["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","września","października","listopada","grudnia"];function Ac(n){const e=new Date(1980,6,6+n);return`${e.getDate()} ${d_[e.getMonth()]} 1980`}function Rc(n){let e;if(n<=Tc.length)e=Tc[n-1];else{const t=["normal","slonce","deszcz","wyplata","festyn","kontrola"];e=t[Math.floor(Math.random()*t.length)]}return c_[e]}const Cc=[{name:"Pani Halina",quote:"Czy to prawdziwe z USA? Mąż mówił, że drogo, ale co on wie."},{name:"Pan Zdzisiek",quote:"Biorę! Tylko owijcie w gazetę, sąsiad nie może widzieć."},{name:"Krystyna z kadr",quote:"Na wesele jak znalazł. Sąsiadka pęknie z zazdrości."},{name:"Mirek z warsztatu",quote:"Płacę gotówką i bez pytań. Tak jak w........"},{name:"Babcia Genowefa",quote:"Dla wnuka. Albo dla siebie. Zdecyduję przy kasie."},{name:"Studentka Ania",quote:"Mam stypendium. To znaczy: mam połowę stypendium."},{name:"Górnik Bogdan",quote:"Braliśmy wczoraj. Dziś przyszliśmy po resztę."},{name:"Pan Mietek",quote:"W Pewexie drożej, a tu bliżej. I jakoś tak swojsko."},{name:"Dorotka z mięsnego",quote:"Tylko niech nikt nie widzi. Zwłaszcza szwagier."},{name:"Listonosz Henryk",quote:"Przyniosłem pensję i od razu ją wydam. Tak trzeba."},{name:"Pani Basia",quote:"Czy z tego będzie faktura? Żartuję, oczywiście."},{name:"Wujek Rysiek",quote:"Kupuję, zanim rząd zmieni ceny. Znowu."},{name:"Narzeczona Kasia",quote:"Ślub za tydzień, a ja wciąż bez ciuchów. Ratuj."},{name:"Pan Roman z PGR-u",quote:"U nas tego nie ma. U was jest. To biorę."},{name:"Zenek z budowy",quote:"Ekipa się zrzuciła. Mam listę i pełne portki gotówki."},{name:"Pani Wanda",quote:"Wygląda na dobre. A przynajmniej na drogie."},{name:"Chłopak z technikum",quote:"Mama dała na podręczniki. Podręczniki poczekają."},{name:"Kierownik Czesiek",quote:"Oficjalnie: to na cele służbowe. Nieoficjalnie: dla siebie."},{name:"Koleżanka Bożenka",quote:"Wszyscy będą pytać, skąd mam. Powiem: z Pewexu."},{name:"Emeryt Pan Leon",quote:"Emerytura mała, ale gust wielki. Targuję się zawsze."},{name:"Taksówkarz Janusz",quote:"Wiozę pasażera na dworzec, ale najpierw zakupy."},{name:"Pani z księgowości",quote:"Liczę szybko. Jeśli się opłaca, to biorę od razu."},{name:"Baloniarz spod fontanny",quote:"Dzień festynu, dzień cudów. Dziś stać mnie na wszystko!"},{name:"Sąsiad z bloku obok",quote:"Obiecałem żonie coś ładnego. Ty masz ładne. Biorę."}],zc={name:"Bronek „Cinkciarz”",quote:"Teczka? Jaka teczka? Mam tylko drobne na kawę. I trochę dolarów na wymianę."},u_=[{id:"poranek",title:"Pierwszy poranek",text:"Obsłuż 3 klientów.",type:"served",target:3,reward:{cash:80,rep:2}},{id:"lodziarz",title:"Łodzki smak",text:"Sprzedaj 4 koszule.",type:"shirtsSold",target:4,reward:{cash:100,rep:2}},{id:"targowanie",title:"Twarda negocjacja",text:"Wygraj 3 targowania.",type:"haggleWins",target:3,reward:{cash:140,rep:3}},{id:"kolejka-wiek",title:"Król kolejki",text:"Obsłuż 8 klientów bez straty w jednym dniu.",type:"dayCleanServed",target:8,reward:{cash:220,rep:4}}],h_=[{id:"pierwsza-sztuka",title:"Pierwsza sztuka",text:"Sprzedaj pierwszy towar.",type:"served",target:1,icon:"👕"},{id:"staly-klient",title:"Stały klient",text:"Obsłuż łącznie 25 klientów.",type:"served",target:25,icon:"🤝"},{id:"targowisko",title:"Duch targowiska",text:"Wygraj 10 targowań.",type:"haggleWins",target:10,icon:"⚖️"},{id:"import",title:"Chcą towaru z Zachodu",text:"Zamów 5 sztuk towaru importowego.",type:"westOrdered",target:5,icon:"📦"},{id:"czysta-kontrola",title:"Czysta skrzynka",text:"Przejdź 3 kontrole bez mandatu lub konfiskaty.",type:"cleanChecks",target:3,icon:"🛡️"}],Pc=[{id:"walizka",day:1,kicker:"ROZDZIAŁ I • SPADEK",title:"Walizka po wuju",lead:"Wujek Zygmunt zostawił Ci stragan „U Zdzisia”, siedem ciuchów i dług wdzięczności u całego Zielonego Rynku. Testament zmieścił się na kartce z zeszytu: „Nie sprzedawaj się tanio, ale sprzedawaj szybko.”",body:["Jest lipiec 1980. Na targu mówią, że kto ma własny sklep, ten ma przyszłość. Na razie masz ladę, komputer Unitra i nazwisko, które budzi mieszane uczucia wśród sąsiadów.","Kapitan Nowak z milicji już się Tobie przygląda. A gdzieś w tłumie kręci się Bronek — człowiek z teczką, który pachnie zachodnią walutą i tanim papierosem."],objective:{type:"served",target:1,label:"Sprzedaj pierwszy towar"},reward:{cash:60,rep:2},outro:"Pierwsze złotówki trafiają do kasy. Handel ruszył, a plotka o nowym „U Zdzisia” zaczyna krążyć po targu."},{id:"teczka",day:2,kicker:"ROZDZIAŁ II • CZŁOWIEK Z TECZKĄ",title:"Człowiek z teczką",lead:"Bronek staje w kolejce z tą samą miną co zawsze: niby przypadkiem, niby po sweter, a jednak z jedną ręką na teczce.",body:["— Wujek Zygmunt mówił, że jesteś swój — szepcze. — Prawdziwe dolary, nie żadne bony. Kupię, sprzedam, nikt nie zauważy. No, prawie nikt.","Oficjalnie wymiana walut jest nielegalna. Nieoficjalnie cały targ wie, że bez dolarów nie kupisz w Pewexie nawet gumy do żucia. Każda wymiana podnosi podejrzenie milicji."],choice:{prompt:"Bronek wyciąga rękę. Co robisz?",options:[{id:"zaufaj",label:"Podaj rękę: „Zaufajmy sobie”",result:"Bronek uśmiecha się szeroko. Od dziś będziesz częściej widywał jego teczkę — i jego kursy.",bonus:{rep:2}},{id:"dystans",label:"Trzymaj dystans: „Tylko interesy”",result:"Bronek wzrusza ramionami. Zrobił się ostrożniejszy, więc i milicja ma mniej powodów, żeby węszyć.",bonus:{suspicion:-4}}]},objective:{type:"served",target:5,label:"Obsłuż 5 klientów na straganie"},reward:{cash:90,rep:2},outro:"Teczka znika pod marynarką, ale przede wszystkim znika kolejka. Ludzie poznali ladę, cenę i nazwisko — dobry początek własnej reputacji."},{id:"kolejka",day:3,kicker:"ROZDZIAŁ III • KOLEJKA",title:"Kolejka",lead:"Plotka o dostawie towaru rozeszła się szybciej niż komunikat zakładowy. Ludzie ustawili się w kolejce, zanim zdążyłeś podnieść markizę.",body:["W PRL-u kolejka to instytucja społeczna. Każdy wie, po co stoi, choć nikt nie mówi tego głośno. Jeden drugiemu donosi, że „u Zdzisia podobno mają”, i tak rodzi się popyt.","Klienci z tyłu kolejki też mają cierpliwość — mniejszą niż ci przy ladzie, ale mają. Jeśli ktoś odejdzie, zanim doczeka się obsługi, stracisz reputację."],objective:{type:"dayServed",target:4,label:"Obsłuż 4 klientów w ciągu jednego dnia"},reward:{cash:120,rep:3},outro:"Kolejka przerzedza się dopiero pod wieczór. Ktoś mruczy, że „tu to przynajmniej obsługują po ludzku”. To najlepsza reklama w mieście."},{id:"cien",day:5,kicker:"ROZDZIAŁ IV • CIEŃ MILICJI",title:"Cień milicji",lead:"Im więcej towaru z Zachodu na straganie, tym częściej ktoś w mundurze przechodzi obok nieco wolniej niż powinien.",body:["Kapitan Nowak nie lubi private initiative, ale jeszcze bardziej nie lubi pustych skrzynek w protokole. Na targu mówią, że złożył już raport o „podejrzanym wzroście konsumpcji”.","Musisz pokazać, że interes się kręci. Utarg to nie tylko pieniądze — to dowód, że Twój stragan jest częścią nowej, prywatnej legendy Zielonego Rynku."],objective:{type:"revenue",target:700,label:"Zarób łącznie 700 zł utargu"},reward:{cash:160,rep:3},outro:"Kasa rośnie, a plotki o Twoim straganie docierają coraz dalej. Milicja notuje. Klienci notują jeszcze skrzętniej."},{id:"pewex",day:7,kicker:"ROZDZIAŁ V • KONTAKT Z PEWEXU",title:"Kontakt z Pewexu",lead:"Bronek ma znajomego w Pewexie. Twierdzi, że dostawy idą „bokiem”, ale towar jest legalny — przynajmniej dopóki nikt nie zapyta o fakturę.",body:["— Zamów trochę z Zachodu — mówi. — Ludzie chcą jeansów, adidasów i wszystkiego, co pachnie wolnością. Ty sprzedasz, oni kupią, a milicja będzie miała co sprawdzać.","W komputerze Unitra możesz zamawiać towar z importu. Każda zachodnia sztuka zwiększa podejrzenie, ale też marżę i reputację. Warto mieć plan awaryjny."],objective:{type:"westOrdered",target:2,label:"Zamów 2 szt. towaru z Zachodu"},reward:{cash:200,rep:4},outro:"Kontakt w Pewexie działa. Dostawa przyjdzie jutro o siódmej, jak zwykle punktualnie — czyli rano."},{id:"kurs",day:9,kicker:"ROZDZIAŁ VI • KURS ROŚNIE",title:"Kurs rośnie",lead:"Bronek wraca do kolejki, tym razem z większą teczką i mniejszym uśmiechem. Mówi, że kursy skaczą, a milicja węszy.",body:["— Kupuj, sprzedawaj, nie pytaj — rzuca. — Prawdziwe pieniądze nie śmierdzą. Ale uważaj: każda wymiana to kolejny wpis w notesie kapitan Nowaka.","Dolary możesz użyć na dwa sposoby: wymienić z powrotem u Bronka albo wręczyć pięć banknotów milicji, gdy znajdzie się zbyt blisko Twoich skrzynek."],objective:{type:"westOrdered",target:5,label:"Zamów łącznie 5 sztuk towaru z Zachodu"},reward:{cash:250,rep:4},outro:"Bronek znika w tłumie, ale w rejestrze zostaje solidna dostawa. Towar z Zachodu buduje markę straganu — i ostrożność milicji."},{id:"plotka",day:11,kicker:"ROZDZIAŁ VII • PLOTKA O SKLEPIE",title:"Plotka o sklepie",lead:"Na targu zaczęli mówić, że „Zdzisio się bogaci”. Jedni zazdroszczą, inni przychodzą zobaczyć, a dzieciaki z podwórka już znają szyld „U Zdzisia”.",body:["Kolejka przed straganem to teraz najlepszy dowód, że jesteś kimś więcej niż dorabiaczem z walizki. Ludzie stoją nie tylko po ciuchy — stoją po to, żeby być częścią historii, która dopiero się pisze.","Obsłuż wszystkich dzisiejszych klientów, zanim kolejka zdąży się obrazić. Plotka o własnym sklepie musi mieć solidne podstawy."],objective:{type:"dayServed",target:6,label:"Obsłuż 6 klientów w ciągu jednego dnia"},reward:{cash:300,rep:5},outro:"Wieczorem ktoś namalował kredą na murze: „TU BĘDZIE SKLEP ZDZISIA”. Milicja jeszcze nie wie, czy to akt wandalizmu, czy zapowiedź sukcesu."},{id:"plan",day:13,kicker:"ROZDZIAŁ VIII • WIELKI PLAN",title:"Wielki plan",lead:"W zeszycie z kalkulacjami zapisałeś trzy słowa: „własny sklep”. Do tej pory brzmiały jak slogan z gazety. Teraz zaczynają wyglądać na plan.",body:["Wujek Zygmunt zawsze mówił, że na targu można wszystko, tylko trzeba wiedzieć, kiedy zejść z lady. Ty jeszcze nie schodzisz. Zbierasz na lokal, szyld i zapas towaru, zanim partia wymyśli nowy podatek od prywatnego szczęścia.","Trzy tysiące w kasie to nie koniec, ale już nie sen. Kapitan Nowak zaczyna Cię traktować poważniej. To chyba niedobry znak."],objective:{type:"cash",target:3e3,label:"Miej w kasie 3000 zł"},reward:{cash:450,rep:6},outro:"Kasa wygląda coraz solidniej. Bronek mówi, że widział już mniejsze fortuny, które kupowały całe kamienice. Ty na razie kupujesz spokój i towar."},{id:"wlasny",day:15,kicker:"ROZDZIAŁ IX • WŁASNY SKLEP",title:"Własny sklep",lead:"Zielony Rynek pamięta jeszcze czasy, gdy handlowało się z łóżka polowego i walizki. Twoja historia zaczęła się dokładnie tam. Teraz trzeba ją domknąć.",body:["Cel jest jeden: 7 500 zł w kasie. Za te pieniądze kupisz lokal, wywiesisz własny szyld i zostawisz za sobą ladę, markizę oraz wieczne pytania, czy przypadkiem nie jesteś z milicji.","Kolejka przed straganem, kurs dolarów i kontakty w Pewexie to już nie przypadki. To Twoja legenda. Dopisz do niej ostatni rozdział."],objective:{type:"cash",target:7500,label:"Uzbieraj 7 500 zł na własny sklep"},reward:{rep:12},outro:"Klucze do własnego sklepu leżą na ladzie. Za oknem wciąż stoi kolejka — ale teraz nikt nie pyta, czy towar jest z Pewexu. Pytają tylko, kiedy otwierasz."}],ft={intro:"Lipiec 1980. Zielony Rynek. W kieszeni dwieście pięćdziesiąt złotych, w głowie plan na milion, a w straganie siedem ciuchów. Zaczynamy.",first_computer:"Unitra Merkury 80. Cud techniki. Podobno mieści się w niej cały plan gospodarczy. Na razie mieści się katalog ciuchów.",first_order_pl:"Zamówienie przyjęte. Dostawa jutro o siódmej. Punktualnie, czyli rano.",first_order_west:"Towar z Zachodu. Drogi, ale klient zapłaci. Milicja też się ucieszy.",first_sale:"Pierwsza sprzedaż! Interes się kręci. Powoli, ale w dobrą stronę.",first_west_sale:"Jeansy z USA! W Ameryce kosztują tyle co nic, u nas tyle co wszystko.",first_bribe:"Kapitan spojrzał na jeansy. Spojrzał na ciebie. Spojrzał w drugą stronę. Profesjonalizm.",first_takings:"Utarg dnia właśnie zmienił właściciela. Podobno na fundusz remontu komisariatu.",clean_check:"Milicja przeszukała stragan. Znalazła dwie skarpetki i gazetę. Przeprosiła i poszła.",high_suspicion:"Kapitan Nowak właśnie przypomniał sobie o twoim straganie. Zbieg okoliczności. Podobno.",haggle_success:"Wytargowane! Klient płaci więcej, a ty rośniesz w oczach sąsiadów.",haggle_fail:"Klient się obraził. Trudno, wróci. Po obniżce.",no_stock:"Klient chce coś, czego nie masz. Klasyka gatunku. Zamów towar w komputerze.",victory:"Udało się! Własny sklep, własny szyld i własna księgowa. Podobno księgowa jest z milicji.",extend:"Sezon się kończy, a sklep wciąż w sferze planów. Możesz dograć pięć dni. Partia w ciebie wierzy. Znaczy się: my w ciebie wierzymy.",rankUp:"Awans! Jeszcze trochę i będą o tobie pisać w gazecie. Na razie w kronice towarzyskiej.",closed:"Stragan zamknięty. Kasa policzona, nogi bolą, jutro znowu otwieramy.",milestone1000:"Tysiąc złotych utargu! To już nie handel, to instytucja.",first_exchange:"Pierwsza nielegalna wymiana za nami. Dolary są prawdziwe, teczka też. Milicja jeszcze o niczym nie wie — podobno.",exchange_done:"Bronek chowa banknoty do teczki. Kurs był „okazyjny”, bo rano wszyscy mówili, że to okazja.",first_usd_bribe:"Pięć dolarów znika w teczce kapitana. Nowak ogląda je pod światło, po czym stwierdza, że to „pamiątka z wczasów”.",cinkciarz_waiting:"Cinkciarz nie lubi czekać. Z teczką pod pachą i kursem w głowie stoi w kolejce, ale nie na długo.",queue_wait_lost:"Klient z tyłu kolejki nie wytrzymał. Westchnął, spojrzał na zegarek i odszedł. Taki los w kolejce."},Ps={bribe_done:"Jeansy zniknęły w teczce. Teczka zrobiła się podejrzanie wypukła.",takings_done:"Utarg dnia przeszedł do historii. I do kieszeni kapitana.",inspection_risk:"Milicjant zagląda do każdej skrzynki. Zapowiada się ciekawie.",order_ok:"Klik. Zamówienie poszło. Klik. Kasa się skurczyła. Klik. Jutro będzie towar."};function f_(n){return`${ft.rankUp} Twoja nowa ranga: ${n}.`}function p_(n,e){return`Dzień ${n} za nami. W kasie ${e} zł. Jutro znowu otwieramy — mam nadzieję, że z czystym sumieniem.`}const Ts=(n,e,t)=>Math.max(e,Math.min(t,n)),m_=()=>Object.fromEntries(Ri.map(n=>[n.id,0])),Ic=()=>({cashStart:0,revenue:0,utarg:0,itemsSold:0,served:0,lost:0,refused:0,haggleWins:0,haggleFails:0,orderSpend:0,upgradeSpend:0,takingsGiven:0,fines:0,bribes:0,usdBribes:0,confiscated:0,cleanChecks:0,warnedHigh:!1,milestone1000:!1,exchanges:0,usdBought:0,usdSold:0,usdSpent:0,usdEarned:0,cinkciarzVisits:0,cinkciarzRefused:0,westOrdered:0,storyRewards:0,storyCompleted:[],closeNarrated:!1,firstCustomerLine:!1,delivered:[],bestSale:null});class g_{constructor(){this.listeners=new Map,this.reset()}on(e,t){return this.listeners.has(e)||this.listeners.set(e,[]),this.listeners.get(e).push(t),()=>{const i=this.listeners.get(e),s=i?i.indexOf(t):-1;s>=0&&i.splice(s,1)}}emit(e,t){const i=this.listeners.get(e);if(i)for(const s of i.slice())try{s(t)}catch(a){console.error(`[game:${e}]`,a)}}narrate(e,t={}){e&&this.emit("narrate",{text:e,...t})}reset(){this.phase="title",this.paused=!1,this.day=1,this.seasonDays=i_,this.time=zs,this.cash=n_,this.usd=s_,this.rep=0,this.rankIndex=0,this.inventory=m_();for(const[e,t]of Object.entries(l_))this.inventory[e]=t;this.upgrades=Object.fromEntries($o.map(e=>[e.id,0])),this.today=Ic(),this.event=Rc(1),this.eventKey=this.event.key,this.queue=[],this.cinkciarzVisit=null,this.pendingOrders=[],this.checks=[],this.nextCustomerAt=zs+8,this.suspicion=0,this.pendingInspection=null,this.inspection=null,this.inspectionCooldownUntil=0,this.nextId=1,this.flags={firstComputer:!1},this.storyIndex=0,this.storyIntroduced={},this.storyChoices={},this.missions=u_.map(e=>({...e,progress:0,completed:!1,claimed:!1})),this.achievements=h_.map(e=>({...e,progress:0,unlocked:!1})),this.totals={itemsSold:0,shirtsSold:0,cleanChecks:0,revenue:0,bribes:0,usdBribes:0,takingsLost:0,fines:0,upgrades:0,days:0,haggleWins:0,haggleFails:0,customersLost:0,bestDay:0,confiscated:0,served:0,exchanges:0,westOrdered:0,usdBought:0,usdSold:0,storyRewards:0,storyChapters:0},this.victoryShown=!1,this.extensions=0}get rank(){return mn[this.rankIndex]}get nextRank(){return mn[this.rankIndex+1]||null}get priceMult(){return(1+this.rank.priceBonus)*(1+.06*this.upgrades.stand+.03*this.upgrades.calc)}get capacity(){return a_+8*this.upgrades.storage}get stockTotal(){return Object.values(this.inventory).reduce((e,t)=>e+t,0)}get pendingTotal(){return this.pendingOrders.reduce((e,t)=>e+t.qty,0)}get westStockUnits(){return Ri.reduce((e,t)=>e+(t.tier==="west"&&this.inventory[t.id]||0),0)}get trafficMult(){return this.event.traffic*(1+this.rank.trafficBonus)*(1+.14*this.upgrades.sign)*(1+Math.min(.24,(this.day-1)*.012))}get importCostMult(){return(1-.12*this.upgrades.pewex)*(this.rankIndex>=3?.92:1)}get activeCustomer(){const e=this.queue[0];return e&&e.arrived&&!e.leaving?e:null}get currentStory(){return Pc[this.storyIndex]||null}dateLabel(){return Ac(this.day)}isUnlocked(e){return(e.req?.rank||0)<=this.rankIndex}itemCost(e){return e.tier==="west"?Math.round(e.cost*this.importCostMult):e.cost}itemMarketPrice(e){return Math.round(e.price*this.priceMult)}itemMargin(e){return this.itemMarketPrice(e)-this.itemCost(e)}orderLimit(e){return e.tier==="west"?2+Math.floor(this.rankIndex/2)+this.upgrades.pewex:4+this.rankIndex*2}haggleChance(e){return Ts(.42+.05*this.rankIndex+.1*this.upgrades.calc+.12*(e.patience/e.patienceMax),.1,.93)}upgradeCost(e){const t=Va[e];if(!t)return null;const i=this.upgrades[e]||0;return i<t.max?t.costs[i]:null}missionMetric(e){switch(e){case"served":return this.totals.served;case"shirtsSold":return this.totals.shirtsSold||0;case"haggleWins":return this.totals.haggleWins;case"dayCleanServed":return this.today.served-this.today.lost;case"westOrdered":return this.totals.westOrdered;case"cleanChecks":return this.totals.cleanChecks||0;default:return 0}}updateProgress(){for(const e of this.missions)e.completed||(e.progress=this.missionMetric(e.type),e.progress>=e.target&&(e.completed=!0));for(const e of this.achievements)e.progress=this.missionMetric(e.type),e.progress>=e.target&&(e.unlocked=!0)}claimMission(e){const t=this.missions.find(i=>i.id===e);return!t?.completed||t.claimed?{ok:!1}:(t.claimed=!0,t.reward.cash&&(this.cash+=t.reward.cash),t.reward.rep&&(this.rep+=t.reward.rep),this.emit("toast",{text:`Misja ukończona: „${t.title}”`,tone:"gold",duration:4200}),this.emit("progress",{mission:t}),{ok:!0,mission:t})}storyMetric(e){switch(e){case"served":return this.totals.served;case"dayServed":return this.today.served;case"exchange":return this.totals.exchanges;case"revenue":return this.totals.revenue;case"westOrdered":return this.totals.westOrdered;case"cash":return this.cash;case"usd":return this.usd;default:return 0}}storyProgressLabel(e=this.currentStory){return e?`${e.objective.label} (${Math.min(e.objective.target,this.storyMetric(e.objective.type))}/${e.objective.target})`:""}_maybeIntroduceStory(){const e=this.currentStory;!e||this.storyIntroduced[e.id]||this.day<e.day||(this.storyIntroduced[e.id]=!0,this.emit("story:open",{chapter:e,index:this.storyIndex}))}chooseStoryOption(e){const t=this.currentStory;if(!t?.choice)return{ok:!1,error:"Brak decyzji fabularnej."};if(this.storyChoices[t.id])return{ok:!1,error:"Decyzja została już podjęta."};const i=t.choice.options.find(a=>a.id===e);if(!i)return{ok:!1,error:"Nie ma takiej odpowiedzi."};this.storyChoices[t.id]=i.id;const s=i.bonus||{};return s.cash&&(this.cash+=s.cash,this.today.storyRewards+=s.cash,this.totals.storyRewards+=s.cash),s.rep&&(this.rep+=s.rep),s.usd&&(this.usd+=s.usd),s.suspicion&&(this.suspicion=Ts(this.suspicion+s.suspicion,0,100)),this.emit("story:choice",{chapter:t,option:i}),this._checkStoryProgress(),{ok:!0,chapter:t,option:i}}_completeStory(e){const t=e.reward||{};t.cash&&(this.cash+=t.cash,this.today.storyRewards+=t.cash,this.totals.storyRewards+=t.cash),t.rep&&(this.rep+=t.rep),t.usd&&(this.usd+=t.usd),this.storyIndex+=1,this.totals.storyChapters+=1,this.today.storyCompleted.push(e.id);const i=this._checkRankUp();return i&&this.emit("rank:up",{rank:i,rankIndex:this.rankIndex}),this.emit("story:complete",{chapter:e,reward:t,next:this.currentStory}),this.emit("toast",{text:`Fabuła: „${e.title}” ukończona.${t.cash?` +${t.cash} zł`:""}${t.rep?` +${t.rep} rep.`:""}`,tone:"gold",duration:5200}),e.outro&&this.narrate(e.outro,{force:!0}),this.emit("suspicion",this.suspicion),i}_checkStoryProgress(){if(this.phase!=="play")return;let e=0;for(;e++<3;){const t=this.currentStory;if(!t||!this.storyIntroduced[t.id]||this.storyMetric(t.objective.type)<t.objective.target)break;this._completeStory(t)}}_planCinkciarzVisit(){const e=this.day===2,t=this.day>=2&&Math.random()<(this.storyIndex>=Pc.length?.28:.2);if(!e&&!t)return null;const i=e?610+Math.random()*80:660+Math.random()*300,s=134+Math.floor(Math.random()*34);return{at:Math.min(i,Ui-40),sellRate:s+12,buyRate:s-8,forced:e,spawned:!1}}startGame(){this.reset(),this.phase="play",this.emit("game:start"),this._beginDay(!0),this.narrate(ft.intro,{force:!0})}_beginDay(e=!1){this.time=zs,this.event=Rc(this.day),this.eventKey=this.event.key;const t=[];for(const a of this.pendingOrders)this.inventory[a.itemId]=(this.inventory[a.itemId]||0)+a.qty,t.push({...a,item:Oi[a.itemId]});this.pendingOrders=[];const i=this.cash;this.today=Ic(),this.today.cashStart=i,this.today.delivered=t,this.queue=[],this.pendingInspection=null,this.inspection=null,this.inspectionCooldownUntil=0,this.nextCustomerAt=zs+6+Math.random()*5,this.cinkciarzVisit=this._planCinkciarzVisit();const s=5+this.westStockUnits*4+(this.day>=4?4:0)+(this.rankIndex>=3?4:0);this.suspicion=Ts(Math.round(s*this.event.risk*(1-.2*this.upgrades.screen)),0,100),this.checks=[{at:760,kind:"routine",done:!1},{at:995,kind:"routine",done:!1}],this.eventKey==="kontrola"&&(this.checks.push({at:615,kind:"raid",done:!1}),this.checks.push({at:890,kind:"raid",done:!1})),this.checks.sort((a,r)=>a.at-r.at),this.emit("day:start",{day:this.day,event:this.event,delivered:t,first:e}),this.suspicion>=70&&(this.today.warnedHigh=!0,this.emit("toast",{text:"Milicja już coś podejrzewa — masz dużo towaru z Zachodu.",tone:"bad"})),this._maybeIntroduceStory()}update(e){if(this.phase!=="play"||this.paused||this.pendingInspection||this.inspection)return;const t=e*r_,i=this.time;if(this.time+=t,!this.today.closeNarrated&&this.time>=Ui&&i<Ui&&(this.today.closeNarrated=!0,this.emit("day:closing"),this.narrate(ft.closed,{soft:!0})),this.time>=this.inspectionCooldownUntil){for(const a of this.checks)if(!a.done&&this.time>=a.at&&(a.done=!0,this._evaluateCheck(a),this.pendingInspection||this.inspection))return}for(const a of this.queue.slice()){const r=this.queue.indexOf(a);if(r<0||!a.arrived||a.leaving)continue;const o=r===0?t:t*(a.kind==="cinkciarz"?.45:.28);a.patience=Math.max(0,a.patience-o),a.patience<=0&&(r===0?this._expireActive(a):this._expireWaiting(a))}const s=this.cinkciarzVisit;if(s&&!s.spawned&&this.time<Ui&&this.time>=s.at&&(this.queue.length<Ec?(s.spawned=!0,this._spawnCinkciarz(s)):s.at=this.time+4),this.time<Ui&&this.time>=this.nextCustomerAt&&(this.queue.length<Ec?this._spawnCustomer():this.nextCustomerAt=this.time+4),this._checkStoryProgress(),this.time>=Hd){this.endDay("auto");return}this.time>=Ui+25&&this.queue.length===0&&this.endDay("auto")}_spawnCustomer(){const e=Cc[Math.floor(Math.random()*Cc.length)],t=Ri.filter(f=>this.isUnlocked(f)),i=t.filter(f=>(this.inventory[f.id]||0)>0);let s;i.length&&Math.random()<.8?s=i[Math.floor(Math.random()*i.length)]:s=t[Math.floor(Math.random()*t.length)];const r=(this.inventory[s.id]||0)>=2&&Math.random()<(s.tier==="west"?.16:.26)?2:1,o=s.price*this.priceMult,l=s.tier==="west"?.94+Math.random()*.2:.86+Math.random()*.28,c=Math.max(1,Math.round(o*l)),d=88+Math.random()*68,u=Xn[Math.floor(Math.random()*Xn.length)],h=this.nextId++,_={id:h,name:e.name,quote:e.quote,look:Eo(e.name,h),itemId:s.id,qty:r,offer:c,patience:d,patienceMax:d,arrived:!1,leaving:!1,state:"walking",spawn:{x:u.x,z:u.z},target:{...Ma[0]},faceYaw:Math.PI};return this.queue.push(_),this._syncQueueTargets(),this.nextCustomerAt=Math.min(Ui,this.time+(38+Math.random()*24)/this.trafficMult),this.emit("customer:spawn",_),this.today.firstCustomerLine||(this.today.firstCustomerLine=!0,this.emit("first-customer",_)),_}_spawnCinkciarz(e){const t=Xn[Math.floor(Math.random()*Xn.length)],i=this.nextId++,s=128+Math.random()*34,a={id:i,kind:"cinkciarz",name:zc.name,quote:zc.quote,look:Eo("Bronek",i),itemId:null,qty:0,offer:0,usdSellRate:e.sellRate,usdBuyRate:e.buyRate,tradeQty:Es,patience:s,patienceMax:s,arrived:!1,leaving:!1,state:"walking",spawn:{x:t.x,z:t.z},target:{...Ma[0]},faceYaw:Math.PI};return this.queue.push(a),this._syncQueueTargets(),this.today.cinkciarzVisits+=1,this.nextCustomerAt=Math.max(this.nextCustomerAt,this.time+10),this.emit("customer:spawn",a),this.emit("toast",{text:e.forced?"Cinkciarz Bronek wszedł do kolejki. Podobno ma dolary na wymianę.":"Rzadki gość: cinkciarz Bronek stanął w kolejce. Kurs długo nie poczeka.",tone:"gold",duration:4600}),this.narrate(ft.cinkciarz_waiting,{soft:!0}),a}_syncQueueTargets(){this.queue.forEach((e,t)=>{if(e.leaving)return;const i=Ma[Math.min(t,Ma.length-1)];e.target={x:i.x,z:i.z},e.faceYaw=Math.PI})}_leaveCustomer(e,t){const i=this.queue.indexOf(e);i>=0&&this.queue.splice(i,1),e.leaving=!0,e.arrived=!1,e.state="leaving";const s=Xn[e.id%Xn.length];e.target={x:s.x+(e.id%5-2)*.35,z:s.z+(e.id%3-1)*.3},this._syncQueueTargets(),this.emit("customer:leave",{cust:e,reason:t})}_expireActive(e){const t=e.kind==="cinkciarz"?1:2;this.rep=Math.max(0,this.rep-t),this.today.lost+=1,this.totals.customersLost+=1,this._leaveCustomer(e,"patience"),this.emit("toast",{text:e.kind==="cinkciarz"?`${e.name} nie doczekał się obsługi i zniknął z teczką. -1 reputacji.`:`${e.name} nie doczekał się obsługi i odszedł. -2 reputacji.`,tone:"bad"})}_expireWaiting(e){this.rep=Math.max(0,this.rep-1),this.today.lost+=1,this.totals.customersLost+=1,this._leaveCustomer(e,"queue-patience"),this.emit("toast",{text:e.kind==="cinkciarz"?"Cinkciarz nie lubi stać w kolejce. Zniknął z teczką. -1 reputacji.":`${e.name} nie doczekał w kolejce i odszedł. -1 reputacji.`,tone:"bad"}),this.narrate(ft.queue_wait_lost,{soft:!0})}acceptSale(){if(this.pendingInspection||this.inspection)return{ok:!1,error:"Trwa kontrola milicji."};const e=this.activeCustomer;if(!e)return{ok:!1,error:"Brak klienta przy ladzie."};if(e.kind==="cinkciarz")return{ok:!1,error:"cinkciarz"};const t=Oi[e.itemId];return(this.inventory[t.id]||0)<e.qty?(this.emit("error",{text:`Brak na stanie: ${t.name} (${e.qty} szt.).`}),{ok:!1,error:"stock"}):this._completeSale(e,e.offer,!1)}haggleSale(){if(this.pendingInspection||this.inspection)return{ok:!1,error:"Trwa kontrola milicji."};const e=this.activeCustomer;if(!e)return{ok:!1,error:"Brak klienta przy ladzie."};if(e.kind==="cinkciarz")return{ok:!1,error:"cinkciarz"};const t=Oi[e.itemId];if((this.inventory[t.id]||0)<e.qty)return this.emit("error",{text:`Brak na stanie: ${t.name} (${e.qty} szt.).`}),{ok:!1,error:"stock"};const i=this.haggleChance(e);if(Math.random()<i){const s=Math.max(e.offer+2,Math.round(e.offer*1.14));this.today.haggleWins+=1,this.totals.haggleWins+=1,this.updateProgress();const a=this._completeSale(e,s,!0);return a.ok&&this.narrate(ft.haggle_success,{soft:!0}),{...a,haggle:!0,success:!0}}return this.today.haggleFails+=1,this.totals.haggleFails+=1,this.rep=Math.max(0,this.rep-2),this._leaveCustomer(e,"haggled"),this.emit("haggle:fail",{cust:e}),this.narrate(ft.haggle_fail,{soft:!0}),{ok:!1,haggle:!0,success:!1,error:"haggle"}}exchangeCurrency(e,t=Es){if(this.pendingInspection||this.inspection)return{ok:!1,error:"Trwa kontrola milicji."};const i=this.activeCustomer;if(!i||i.kind!=="cinkciarz")return{ok:!1,error:"Przy ladzie nie ma cinkciarza."};const s=Math.max(1,Math.floor(t));let a=0;if(e==="buy"){if(a=i.usdSellRate*s,this.cash<a)return{ok:!1,error:`Brakuje ${a-this.cash} zł na zakup ${s} USD.`};this.cash-=a,this.usd+=s,this.today.usdBought+=s,this.today.usdSpent+=a,this.totals.usdBought+=s}else if(e==="sell"){if(this.usd<s)return{ok:!1,error:`Masz tylko ${this.usd} USD — potrzebujesz ${s}.`};a=i.usdBuyRate*s,this.usd-=s,this.cash+=a,this.today.usdSold+=s,this.today.usdEarned+=a,this.totals.usdSold+=s}else return{ok:!1,error:"Nieznany kierunek wymiany."};this.today.exchanges+=1,this.totals.exchanges+=1,this._addSuspicion(o_);const r={side:e,qty:s,rate:e==="buy"?i.usdSellRate:i.usdBuyRate,total:a,cust:i,usdAfter:this.usd,cashAfter:this.cash};return this._leaveCustomer(i,"exchange"),this.flags.firstExchange?this.narrate(ft.exchange_done,{soft:!0}):(this.flags.firstExchange=!0,this.narrate(ft.first_exchange,{force:!0})),this.emit("exchange",r),this._checkStoryProgress(),{ok:!0,...r}}refuseActive(){if(this.pendingInspection||this.inspection)return{ok:!1,error:"Trwa kontrola milicji."};const e=this.activeCustomer;if(!e)return{ok:!1,error:"Brak klienta przy ladzie."};if(e.kind==="cinkciarz")return this.today.cinkciarzRefused+=1,this._leaveCustomer(e,"refused"),this.emit("toast",{text:`${e.name} schował teczkę i odszedł. Może jeszcze wróci.`,tone:"info"}),{ok:!0,refused:!0};const t=(this.inventory[e.itemId]||0)>=e.qty;return t&&(this.rep=Math.max(0,this.rep-1)),this.today.refused+=1,this._leaveCustomer(e,"refused"),this.emit("toast",{text:t?`Odmówiono klientowi (${e.name}). -1 reputacji.`:`${e.name} chciał towar, którego nie masz.`,tone:t?"info":"bad"}),t||this.narrate(ft.no_stock,{soft:!0}),{ok:!0,hadStock:t}}_completeSale(e,t,i){const s=Oi[e.itemId];this.inventory[s.id]-=e.qty;const a=t*e.qty;this.cash+=a,this.today.revenue+=a,this.today.utarg+=a,this.today.itemsSold+=e.qty,this.today.served+=1,this.rep+=s.rep*e.qty+(i?1:0),this.totals.itemsSold+=e.qty,s.id==="koszula"&&(this.totals.shirtsSold+=e.qty),this.totals.revenue+=a,this.totals.served+=1,this.updateProgress(),(!this.today.bestSale||a>this.today.bestSale.total)&&(this.today.bestSale={name:s.name,total:a,qty:e.qty}),s.tier==="west"&&this._addSuspicion(s.risk*e.qty*.55);const r=this._checkRankUp();let o=null,l=!1;r?(o=f_(r.name),l=!0):s.tier==="west"&&!this.flags.firstWestSale?(this.flags.firstWestSale=!0,o=ft.first_west_sale,l=!0):this.flags.firstSale?this.today.revenue>=1e3&&!this.today.milestone1000&&(this.today.milestone1000=!0,o=ft.milestone1000,l=!0):(this.flags.firstSale=!0,o=ft.first_sale,l=!0),this._leaveCustomer(e,"served");const c={cust:e,item:s,qty:e.qty,unitPrice:t,total:a,offer:e.offer,haggled:i,rankUp:r,speech:o};return r&&this.emit("rank:up",{rank:r,rankIndex:this.rankIndex}),this.emit("sale",c),o&&this.narrate(o,{force:l}),this._checkStoryProgress(),{ok:!0,...c}}_checkRankUp(){let e=null;for(;this.rankIndex<mn.length-1&&this.rep>=mn[this.rankIndex+1].min;)this.rankIndex+=1,e=mn[this.rankIndex];return e}_addSuspicion(e){if(e<=0)return;const t=e*this.event.risk*(1-.2*this.upgrades.screen);this.suspicion=Ts(this.suspicion+t,0,100),this.suspicion>=70&&!this.today.warnedHigh&&(this.today.warnedHigh=!0,this.narrate(ft.high_suspicion,{soft:!0}),this.emit("toast",{text:"Podejrzenie milicji jest wysokie!",tone:"bad"})),this.emit("suspicion",this.suspicion)}_evaluateCheck(e){const t=Ts((e.kind==="raid"?.42:.05)+this.suspicion*this.event.risk*.011,.03,.95);Math.random()<t&&(this.pendingInspection={reason:e.kind},this.emit("militia:approach",{reason:e.kind}))}inspectionSnapshot(){return{westStock:this.westStockUnits,jeans:this.inventory.jeansy||0,usd:this.usd,utarg:this.today.utarg,cash:this.cash,fine:Math.min(this.cash,400),reason:this.inspection?.reason||"routine"}}openInspection(){if(!this.pendingInspection||this.inspection)return null;const e=this.pendingInspection.reason;this.pendingInspection=null,this.inspection={reason:e};const t=this.inspectionSnapshot();return this.emit("inspection:open",t),t}resolveInspection(e){if(!this.inspection)return null;const t=this.inspectionSnapshot(),i={choice:e,ok:!0};if(e==="bribe"){if(t.jeans<1)return null;this.inventory.jeansy-=1,this.today.bribes+=1,this.totals.bribes+=1,this.suspicion=0,i.title="Umowa stoi",i.text="Kapitan znika za rogiem, a teczka zrobiła się podejrzanie wypukła.",i.detail="„Nie widziałem niczego, obywatelu. Miłego handlu.”",i.speech=this.flags.firstBribe?Ps.bribe_done:ft.first_bribe,this.flags.firstBribe=!0}else if(e==="usdBribe"){if(t.usd<Es)return null;this.usd-=Es,this.today.usdBribes+=1,this.today.usdSpent+=Es,this.totals.usdBribes+=1,this.suspicion=0,i.title="Drobne na kawę",i.text="Kapitan przyjmuje pięć dolarów, chowa je do teczki i pyta, czy masz może jeszcze jakieś „pamiątki z wczasów”.",i.detail="„Nie widziałem żadnych dolarów, obywatelu. To pewnie bony z Pewexu.”",i.speech=this.flags.firstUsdBribe?Ps.usd_bribe:ft.first_usd_bribe,this.flags.firstUsdBribe=!0}else if(e==="takings"){const a=this.today.utarg;this.cash-=a,this.today.utarg=0,this.today.takingsGiven+=a,this.totals.takingsLost+=a,this.suspicion=0,i.amount=a,i.title="Utarg oddany",i.text=a>0?`Cały dzisiejszy utarg — ${a} zł — znika w kieszeni kapitana.`:"Dziś jeszcze nic nie zarobiłeś. Kapitan wzdycha i odchodzi.",i.detail="„Na fundusz remontu komisariatu. Obywatelska postawa.”",i.speech=this.flags.firstTakings?Ps.takings_done:ft.first_takings,this.flags.firstTakings=!0}else if(e==="bluff")if(t.westStock===0)this.rep+=3,this.today.cleanChecks+=1,this.totals.cleanChecks+=1,this.updateProgress(),this.suspicion=0,i.title="Czysto!",i.text="Milicjant przeszukał skrzynki, znalazł dwie skarpetki i gazetę. Przeprosił.",i.detail="„Nie ma towaru z importu. Kolejny fałszywy donos.” (+3 reputacji)",i.speech=ft.clean_check;else{const a=Math.min(this.cash,400);this.cash-=a;let r=0;for(const o of Ri)o.tier==="west"&&(r+=this.inventory[o.id]||0,this.inventory[o.id]=0);this.rep=Math.max(0,this.rep-8),this.today.fines+=a,this.today.confiscated+=r,this.totals.fines+=a,this.totals.confiscated+=r,this.suspicion=0,i.ok=!1,i.fine=a,i.confiscated=r,i.title="Mandat i konfiskata",i.text=`W skrzynkach znaleziono ${r} szt. towaru z Zachodu. Mandat: ${a} zł, towar przepada.`,i.detail="„Następnym razem lepiej mieć jeansy na łapówkę.”",i.speech="No i po interesie. Mandat, konfiskata i wpis do kroniki. Następnym razem miej jeansy na łapówkę."}else return null;this.today.warnedHigh=!1,this.inspectionCooldownUntil=this.time+110,this.inspection=null;const s={...i,snapshot:t};return this.emit("inspection:resolved",s),s}order(e){if(this.phase!=="play")return{ok:!1,error:"Gra nie jest w toku."};const t=[];let i=0,s=0;const a=[];for(const[h,_]of Object.entries(e||{})){const f=Math.floor(_||0);if(!f)continue;const x=Oi[h];if(!x)continue;if(!this.isUnlocked(x)){a.push(`${x.name}: wymaga wyższej rangi.`);continue}const p=this.orderLimit(x);if(f>p){a.push(`${x.name}: limit ${p} szt.`);continue}const g=this.itemCost(x);t.push({itemId:h,qty:f,unitCost:g,cost:g*f,item:x}),i+=g*f,s+=f}if(!t.length)return{ok:!1,error:a[0]||"Koszyk jest pusty."};if(a.length)return{ok:!1,error:a[0]};const r=this.stockTotal+this.pendingTotal+s;if(r>this.capacity)return{ok:!1,error:`Brak miejsca w magazynku (${r}/${this.capacity}).`};if(i>this.cash)return{ok:!1,error:`Brakuje ${i-this.cash} zł w kasie.`};this.cash-=i,this.today.orderSpend+=i;for(const h of t){const _=this.pendingOrders.find(f=>f.itemId===h.itemId);_?_.qty+=h.qty:this.pendingOrders.push({itemId:h.itemId,qty:h.qty})}const o=t.some(h=>h.item.tier==="west"),l=t.reduce((h,_)=>h+(_.item.tier==="west"?_.qty:0),0);this.today.westOrdered+=l,this.totals.westOrdered+=l;let c,d=!0;o&&!this.flags.orderedWest?(c=ft.first_order_west,d=!1,this.flags.orderedWest=!0,this.flags.orderedPl=!0):this.flags.orderedPl?c=Ps.order_ok:(c=ft.first_order_pl,d=!1,this.flags.orderedPl=!0),this.narrate(c,{soft:d});const u={ok:!0,total:i,qtySum:s,hasWest:o,lines:t.map(({item:h,..._})=>({..._,name:h.name}))};return this.emit("order",u),this._checkStoryProgress(),u}buyUpgrade(e){const t=Va[e];if(!t)return{ok:!1,error:"Nie ma takiej inwestycji."};const i=this.upgrades[e]||0;if(i>=t.max)return{ok:!1,error:"Maksymalny poziom."};const s=t.costs[i];if(this.cash<s)return{ok:!1,error:`Brakuje ${s-this.cash} zł.`};this.cash-=s,this.upgrades[e]=i+1,this.today.upgradeSpend+=s,this.totals.upgrades+=1;const a={ok:!0,id:e,lvl:i+1,cost:s};return this.emit("upgrade",a),a}endDay(e="manual"){if(this.phase!=="play")return null;this.phase="summary",this.pendingInspection=null,this.inspection=null;for(const s of this.queue.slice())this._leaveCustomer(s,"closing");this.queue=[],this.today.closeReason=e,this.totals.days+=1,this.totals.bestDay=Math.max(this.totals.bestDay,this.today.revenue);let t="summary";this.cash>=_n&&!this.victoryShown?(t="victory",this.victoryShown=!0):this.day>=this.seasonDays&&(t="seasonEnd");const i={outcome:t,summary:this.buildSummary(),day:this.day};return this.emit("day:end",i),this.narrate(p_(this.day,this.cash),{soft:!0}),i}buildSummary(){const e=this.today;return{day:this.day,date:Ac(this.day),event:this.event,cash:this.cash,cashStart:e.cashStart,delta:this.cash-e.cashStart,revenue:e.revenue,utarg:e.utarg,itemsSold:e.itemsSold,served:e.served,lost:e.lost,refused:e.refused,haggleWins:e.haggleWins,haggleFails:e.haggleFails,orderSpend:e.orderSpend,upgradeSpend:e.upgradeSpend,takingsGiven:e.takingsGiven,fines:e.fines,bribes:e.bribes,confiscated:e.confiscated,cleanChecks:e.cleanChecks,delivered:e.delivered,pendingOrders:this.pendingOrders.map(t=>({...t,item:Oi[t.itemId]})),bestSale:e.bestSale,goal:_n,goalReached:this.cash>=_n,rep:this.rep,rankIndex:this.rankIndex,rank:this.rank,nextRank:this.nextRank,seasonDays:this.seasonDays,dayOfSeason:this.day,extensions:this.extensions,totals:{...this.totals},upgrades:{...this.upgrades}}}nextDay(){this.day+=1,this.phase="play",this._beginDay(!1),this.emit("day:next",{day:this.day})}extendSeason(){this.seasonDays+=5,this.extensions+=1,this.nextDay(),this.narrate(ft.extend,{force:!0})}}const Lc={intro:"intro.mp3",first_computer:"first_computer.mp3",first_order_pl:"first_order_pl.mp3",first_order_west:"first_order_west.mp3",first_sale:"first_sale.mp3",first_west_sale:"first_west_sale.mp3",first_bribe:"first_bribe.mp3",first_takings:"first_takings.mp3",clean_check:"clean_check.mp3",high_suspicion:"high_suspicion.mp3",haggle_success:"haggle_success.mp3",haggle_fail:"haggle_fail.mp3",no_stock:"no_stock.mp3",stock_empty:"stock_empty.mp3",storage_full:"storage_full.mp3",low_cash:"low_cash.mp3",victory:"victory.mp3",extend:"extend.mp3",rankUp:"rankUp.mp3",closed:"closed.mp3",milestone1000:"milestone1000.mp3",rumor:"rumor.mp3",bribe_done:"bribe_done.mp3",takings_done:"takings_done.mp3",inspection_risk:"inspection_risk.mp3",order_ok:"order_ok.mp3",rankup_1:"rankup_1.mp3",rankup_2:"rankup_2.mp3",rankup_3:"rankup_3.mp3",rankup_4:"rankup_4.mp3",inspection_fail:"inspection_fail.mp3",lektor_ready:"lektor_ready.mp3",day_1:"day_1.mp3",day_2:"day_2.mp3",day_3:"day_3.mp3",day_4:"day_4.mp3",day_5:"day_5.mp3",day_6:"day_6.mp3",day_7:"day_7.mp3",day_8:"day_8.mp3",day_9:"day_9.mp3",day_10:"day_10.mp3",day_11:"day_11.mp3",day_12:"day_12.mp3",day_13:"day_13.mp3",day_14:"day_14.mp3",day_15:"day_15.mp3",day_16:"day_16.mp3",day_17:"day_17.mp3",day_18:"day_18.mp3",day_19:"day_19.mp3",day_20:"day_20.mp3",day_21:"day_21.mp3",day_22:"day_22.mp3",day_23:"day_23.mp3",day_24:"day_24.mp3",day_25:"day_25.mp3",day_26:"day_26.mp3",day_27:"day_27.mp3",day_28:"day_28.mp3",day_29:"day_29.mp3",day_30:"day_30.mp3",cash_prefix:"cash_prefix.mp3",digit_0:"digit_0.mp3",digit_1:"digit_1.mp3",digit_2:"digit_2.mp3",digit_3:"digit_3.mp3",digit_4:"digit_4.mp3",digit_5:"digit_5.mp3",digit_6:"digit_6.mp3",digit_7:"digit_7.mp3",digit_8:"digit_8.mp3",digit_9:"digit_9.mp3",cash_suffix:"cash_suffix.mp3"},__={"Lipiec 1980. Zielony Rynek. W kieszeni dwieście pięćdziesiąt złotych, w głowie plan na milion, a w straganie siedem ciuchów. Zaczynamy.":"intro","Unitra Merkury 80. Cud techniki. Podobno mieści się w niej cały plan gospodarczy. Na razie mieści się katalog ciuchów.":"first_computer","Zamówienie przyjęte. Dostawa jutro o siódmej. Punktualnie, czyli rano.":"first_order_pl","Towar z Zachodu. Drogi, ale klient zapłaci. Milicja też się ucieszy.":"first_order_west","Pierwsza sprzedaż! Interes się kręci. Powoli, ale w dobrą stronę.":"first_sale","Jeansy z USA! W Ameryce kosztują tyle co nic, u nas tyle co wszystko.":"first_west_sale","Kapitan spojrzał na jeansy. Spojrzał na ciebie. Spojrzał w drugą stronę. Profesjonalizm.":"first_bribe","Utarg dnia właśnie zmienił właściciela. Podobno na fundusz remontu komisariatu.":"first_takings","Milicja przeszukała stragan. Znalazła dwie skarpetki i gazetę. Przeprosiła i poszła.":"clean_check","Kapitan Nowak właśnie przypomniał sobie o twoim straganie. Zbieg okoliczności. Podobno.":"high_suspicion","Wytargowane! Klient płaci więcej, a ty rośniesz w oczach sąsiadów.":"haggle_success","Klient się obraził. Trudno, wróci. Po obniżce.":"haggle_fail","Klient chce coś, czego nie masz. Klasyka gatunku. Zamów towar w komputerze.":"no_stock","Półki świecą pustkami. Czas na zakupy w komputerze.":"stock_empty","Magazynek pęka w szwach. Czas na inwestycję albo wyprzedaż.":"storage_full","Kasa świeci pustkami. Na szczęście państwo ma plan. Niestety, nie dla twojej kieszeni.":"low_cash","Udało się! Własny sklep, własny szyld i własna księgowa. Podobno księgowa jest z milicji.":"victory","Sezon się kończy, a sklep wciąż w sferze planów. Możesz dograć pięć dni. Partia w ciebie wierzy. Znaczy się: my w ciebie wierzymy.":"extend","Awans! Jeszcze trochę i będą o tobie pisać w gazecie. Na razie w kronice towarzyskiej.":"rankUp","Stragan zamknięty. Kasa policzona, nogi bolą, jutro znowu otwieramy.":"closed","Tysiąc złotych utargu! To już nie handel, to instytucja.":"milestone1000","Plotka niesie, że na targu można dostać prawdziwe jeansy z USA. Milicja też podobno słyszała.":"rumor","Jeansy zniknęły w teczce. Teczka zrobiła się podejrzanie wypukła.":"bribe_done","Utarg dnia przeszedł do historii. I do kieszeni kapitana.":"takings_done","Milicjant zagląda do każdej skrzynki. Zapowiada się ciekawie.":"inspection_risk","Klik. Zamówienie poszło. Klik. Kasa się skurczyła. Klik. Jutro będzie towar.":"order_ok","Awans! Jeszcze trochę i będą o tobie pisać w gazecie. Na razie w kronice towarzyskiej. Twoja nowa ranga: Znawca ciuchów.":"rankup_1","Awans! Jeszcze trochę i będą o tobie pisać w gazecie. Na razie w kronice towarzyskiej. Twoja nowa ranga: Handlarz z błyskiem.":"rankup_2","Awans! Jeszcze trochę i będą o tobie pisać w gazecie. Na razie w kronice towarzyskiej. Twoja nowa ranga: Postrach Pewexu.":"rankup_3","Awans! Jeszcze trochę i będą o tobie pisać w gazecie. Na razie w kronice towarzyskiej. Twoja nowa ranga: Król targowiska.":"rankup_4","No i po interesie. Mandat, konfiskata i wpis do kroniki. Następnym razem miej jeansy na łapówkę.":"inspection_fail","Lektor gotowy do pracy.":"lektor_ready","Dzień pierwszy za nami.":"day_1","Dzień drugi za nami.":"day_2","Dzień trzeci za nami.":"day_3","Dzień czwarty za nami.":"day_4","Dzień piąty za nami.":"day_5","Dzień szósty za nami.":"day_6","Dzień siódmy za nami.":"day_7","Dzień ósmy za nami.":"day_8","Dzień dziewiąty za nami.":"day_9","Dzień dziesiąty za nami.":"day_10","Dzień jedenasty za nami.":"day_11","Dzień dwunasty za nami.":"day_12","Dzień trzynasty za nami.":"day_13","Dzień czternasty za nami.":"day_14","Dzień piętnasty za nami.":"day_15","Dzień szesnasty za nami.":"day_16","Dzień siedemnasty za nami.":"day_17","Dzień osiemnasty za nami.":"day_18","Dzień dziewiętnasty za nami.":"day_19","Dzień dwudziesty za nami.":"day_20","Dzień dwudziesty pierwszy za nami.":"day_21","Dzień dwudziesty drugi za nami.":"day_22","Dzień dwudziesty trzeci za nami.":"day_23","Dzień dwudziesty czwarty za nami.":"day_24","Dzień dwudziesty piąty za nami.":"day_25","Dzień dwudziesty szósty za nami.":"day_26","Dzień dwudziesty siódmy za nami.":"day_27","Dzień dwudziesty ósmy za nami.":"day_28","Dzień dwudziesty dziewiąty za nami.":"day_29","Dzień trzydziesty za nami.":"day_30","W kasie":"cash_prefix",zero:"digit_0",jeden:"digit_1",dwa:"digit_2",trzy:"digit_3",cztery:"digit_4",pięć:"digit_5",sześć:"digit_6",siedem:"digit_7",osiem:"digit_8",dziewięć:"digit_9","złotych. Jutro znowu otwieramy. Mam nadzieję, że z czystym sumieniem.":"cash_suffix"},jn=n=>440*Math.pow(2,(n-69)/12),x_=[{root:45,chord:[57,60,64],melody:[[0,76,2],[3,72,2],[6,69,2],[8,72,2],[11,74,2],[14,76,2]]},{root:45,chord:[57,60,64],melody:[[0,76,4],[6,79,2],[8,76,2],[11,72,2],[14,74,2]]},{root:41,chord:[53,57,60],melody:[[0,77,2],[3,72,2],[6,69,2],[8,72,2],[11,77,2],[14,76,2]]},{root:43,chord:[55,59,62],melody:[[0,74,2],[3,71,2],[6,67,2],[8,71,2],[11,74,2],[14,79,2]]},{root:45,chord:[57,60,64],melody:[[0,69,2],[3,72,2],[6,76,2],[8,81,2],[11,79,2],[14,76,2]]},{root:45,chord:[57,60,64],melody:[[0,72,2],[3,76,2],[6,74,2],[8,72,2],[11,71,2],[14,69,2]]},{root:38,chord:[50,53,57],melody:[[0,74,2],[3,77,2],[6,81,2],[8,77,2],[11,76,2],[14,74,2]]},{root:40,chord:[52,56,59],melody:[[0,71,2],[3,68,2],[6,64,2],[8,68,2],[11,71,2],[14,74,2]]}];class y_{constructor(){this.ctx=null,this.master=null,this.musicBus=null,this.sfxBus=null,this.noiseBuffer=null,this.schedulerId=null,this.nextNoteTime=0,this.step=0,this.soundOn=!0,this.voiceOn=!0,this.voice=null,this.polishVoiceFound=!1,this.voicesReady=!1,this.currentUtterance=null,this.pendingSpeech=null,this.boundSpeechText="",this.mp3Clip=null,this.mp3Url="",this._loadVoices=this._loadVoices.bind(this)}init(){if(!this.ctx)try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.soundOn?.8:0,this.master.connect(this.ctx.destination),this.musicBus=this.ctx.createGain(),this.musicBus.gain.value=.34,this.musicBus.connect(this.master),this.sfxBus=this.ctx.createGain(),this.sfxBus.gain.value=.7,this.sfxBus.connect(this.master);const t=this.ctx.sampleRate*2;this.noiseBuffer=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const i=this.noiseBuffer.getChannelData(0);let s=0;for(let a=0;a<t;a++){const r=Math.random()*2-1;s=(s+.02*r)/1.02,i[a]=s*3.2}this._startAmbience(),this.nextNoteTime=this.ctx.currentTime+.15,this.schedulerId=setInterval(()=>this._scheduler(),110),"speechSynthesis"in window&&(window.speechSynthesis.addEventListener?.("voiceschanged",this._loadVoices),this._loadVoices())}catch(e){console.warn("Audio niedostępne:",e)}}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})}setSound(e){this.soundOn=e,this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.linearRampToValueAtTime(e?.8:0,this.ctx.currentTime+.15)),e&&this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.08,this.resume())}setVoice(e){this.voiceOn=e,e||this.stopSpeaking()}_loadVoices(){if(!("speechSynthesis"in window))return;const e=window.speechSynthesis.getVoices()||[];if(!e.length)return;const t=e.filter(s=>/^pl\b|^pl[-_]/i.test(s.lang||"")),i=t.find(s=>/male|męski|meski|jacek|jan|marek|krzysztof|adam|zbigniew|piotr/i.test(s.name));if(this.voice=i||t[0]||null,this.polishVoiceFound=!!this.voice,this.voicesReady=!0,this.voice&&this.pendingSpeech&&this.voiceOn){const s=this.pendingSpeech;this.pendingSpeech=null,this.speak(s)}}speak(e){if(!this.voiceOn||!e)return;this.stopSpeaking();const t=__[e];if(t&&Lc[t]){const i=`./voice/${Lc[t]}`;this.pendingSpeech=null,this._playMp3(i,e);return}this._fallbackTts(e)}_playMp3(e,t){try{const i=new Audio(e);this.mp3Clip=i,this.mp3Url=e,i.preload="auto",i.volume=1,i.onerror=()=>{this.mp3Clip===i&&(this.mp3Clip=null),this._fallbackTts(t)},i.onended=()=>{this.mp3Clip===i&&(this.mp3Clip=null)};const s=i.play();s?.catch&&s.catch(()=>{this.mp3Clip===i&&(this.mp3Clip=null),this._fallbackTts(t)})}catch{this._fallbackTts(t)}}_fallbackTts(e){if(!(!this.voiceOn||!("speechSynthesis"in window)))try{if(this.voicesReady||this._loadVoices(),!this.voice){this.pendingSpeech=e;return}this.pendingSpeech=null;const t=new SpeechSynthesisUtterance(e);t.voice=this.voice,t.lang=this.voice.lang||"pl-PL",t.rate=1.06,t.pitch=.82,t.volume=1,t.onerror=()=>{},this.currentUtterance=t,window.speechSynthesis.speak(t)}catch{}}stopSpeaking(){if(this.mp3Clip){try{this.mp3Clip.pause(),this.mp3Clip.currentTime=0}catch{}this.mp3Clip=null}if("speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}this.currentUtterance=null}_tone({freq:e=440,freqEnd:t=null,dur:i=.15,type:s="sine",gain:a=.1,when:r=0,bus:o=null,attack:l=.006,detune:c=0}){if(!this.ctx)return;const d=this.ctx.currentTime+r,u=this.ctx.createOscillator(),h=this.ctx.createGain();u.type=s,u.frequency.setValueAtTime(e,d),c&&(u.detune.value=c),t&&u.frequency.exponentialRampToValueAtTime(Math.max(20,t),d+i),h.gain.setValueAtTime(1e-4,d),h.gain.exponentialRampToValueAtTime(a,d+l),h.gain.exponentialRampToValueAtTime(1e-4,d+i),u.connect(h),h.connect(o||this.sfxBus||this.master),u.start(d),u.stop(d+i+.03)}_noise({dur:e=.1,gain:t=.1,when:i=0,filterFreq:s=2e3,filterType:a="highpass",bus:r=null}){if(!this.ctx||!this.noiseBuffer)return;const o=this.ctx.currentTime+i,l=this.ctx.createBufferSource();l.buffer=this.noiseBuffer;const c=this.ctx.createBiquadFilter();c.type=a,c.frequency.value=s;const d=this.ctx.createGain();d.gain.setValueAtTime(t,o),d.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(d),d.connect(r||this.sfxBus||this.master),l.start(o),l.stop(o+e+.03)}_startAmbience(){if(!this.ctx||!this.noiseBuffer)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.value=420,t.Q.value=.55;const i=this.ctx.createGain();i.gain.value=.055;const s=this.ctx.createOscillator();s.frequency.value=.13;const a=this.ctx.createGain();a.gain.value=.022,s.connect(a),a.connect(i.gain),e.connect(t),t.connect(i),i.connect(this.musicBus),e.start(),s.start()}_scheduler(){if(!this.ctx||!this.soundOn)return;const e=60/104/4;for(this.nextNoteTime<this.ctx.currentTime-.05&&(this.nextNoteTime=this.ctx.currentTime+.05);this.nextNoteTime<this.ctx.currentTime+.22;)this._playStep(this.step,this.nextNoteTime),this.step=(this.step+1)%128,this.nextNoteTime+=e}_playStep(e,t){const i=Math.max(0,t-this.ctx.currentTime),s=Math.floor(e/16),a=e%16,r=x_[s],o=60/104/4,l=this.musicBus;if((a===0||a===8||s%2===1&&a===14)&&this._tone({freq:140,freqEnd:46,dur:.16,type:"sine",gain:.55,when:i,bus:l}),(a===4||a===12)&&(this._noise({dur:.11,gain:.2,when:i,filterFreq:1600,filterType:"bandpass",bus:l}),this._tone({freq:190,freqEnd:150,dur:.07,type:"triangle",gain:.12,when:i,bus:l})),a%2===0&&this._noise({dur:.035,gain:a%4===2?.065:.04,when:i,filterFreq:6500,filterType:"highpass",bus:l}),[0,3,6,8,11,14].includes(a)){const c=r.root+(a===6||a===14?7:a===11?12:0);this._tone({freq:jn(c),dur:o*1.7,type:"triangle",gain:.22,when:i,bus:l}),this._tone({freq:jn(c),dur:o*1.2,type:"sawtooth",gain:.045,when:i,bus:l})}if(a===0||a===6||a===10){const c=a===0?o*4.4:o*2.2;for(const d of r.chord)this._tone({freq:jn(d),dur:c,type:"sawtooth",gain:.034,when:i,bus:l,attack:.03,detune:4}),this._tone({freq:jn(d),dur:c,type:"square",gain:.014,when:i,bus:l,attack:.04,detune:-5})}for(const[c,d,u]of r.melody)if(c===a){const h=o*u*.92;this._tone({freq:jn(d),dur:h,type:"square",gain:.055,when:i,bus:l,attack:.015}),this._tone({freq:jn(d+12),dur:h*.7,type:"triangle",gain:.025,when:i,bus:l,attack:.02})}}click(){this._tone({freq:620,freqEnd:420,dur:.045,type:"square",gain:.05})}key(){this._tone({freq:980+Math.random()*160,dur:.025,type:"square",gain:.035})}beep(){this._tone({freq:880,dur:.08,type:"square",gain:.055})}error(){this._tone({freq:180,freqEnd:110,dur:.22,type:"sawtooth",gain:.085}),this._tone({freq:120,freqEnd:90,dur:.26,type:"square",gain:.045,when:.1})}cash(){this._noise({dur:.06,gain:.12,filterFreq:2500,filterType:"bandpass"}),this._tone({freq:1318,dur:.12,type:"triangle",gain:.1,when:.01}),this._tone({freq:1760,dur:.24,type:"triangle",gain:.11,when:.09}),this._tone({freq:2637,dur:.2,type:"sine",gain:.05,when:.09})}sale(){this._tone({freq:660,dur:.08,type:"square",gain:.05}),this._tone({freq:880,dur:.08,type:"square",gain:.055,when:.07}),this._tone({freq:1320,dur:.16,type:"triangle",gain:.07,when:.14})}computerOn(){this._tone({freq:120,freqEnd:620,dur:.28,type:"sawtooth",gain:.045}),this._tone({freq:990,dur:.09,type:"square",gain:.045,when:.3}),this._tone({freq:1320,dur:.12,type:"square",gain:.04,when:.4})}computerOff(){this._tone({freq:620,freqEnd:90,dur:.22,type:"sawtooth",gain:.04})}order(){for(let e=0;e<5;e++)this._noise({dur:.025,gain:.09,when:e*.055,filterFreq:3e3,filterType:"bandpass"});this._tone({freq:740,dur:.1,type:"square",gain:.05,when:.32}),this._tone({freq:988,dur:.16,type:"square",gain:.055,when:.42}),this._tone({freq:1318,dur:.22,type:"triangle",gain:.06,when:.52})}upgrade(){[523,659,784,1047].forEach((e,t)=>this._tone({freq:e,dur:.2,type:"triangle",gain:.075,when:t*.08}))}rankUp(){[392,523,659,784,1047,1318].forEach((e,t)=>{this._tone({freq:e,dur:.32,type:"triangle",gain:.09,when:t*.1}),this._tone({freq:e*.5,dur:.34,type:"square",gain:.03,when:t*.1})})}alarm(){for(let e=0;e<4;e++)this._tone({freq:e%2?760:560,dur:.22,type:"sawtooth",gain:.06,when:e*.24})}siren(){for(let e=0;e<6;e++)this._tone({freq:e%2?880:640,dur:.26,type:"square",gain:.045,when:e*.27})}whoosh(){this._noise({dur:.25,gain:.06,filterFreq:700,filterType:"bandpass"})}}const v_={shirt:"👔",sweater:"🧶",hat:"🧢",tracksuit:"🏃",jacket:"🧥",suit:"🤵",jeans:"👖",hawaiian:"🌺",sneaker:"👟",bomber:"✈️",trench:"🕵️"},b_={sign:"🪧",stand:"🧾",storage:"📦",pewex:"💵",calc:"🧮",screen:"🪟"},Dc=["🧑","👩","👨","👵","👴","👩‍🦰","👨‍🦰","🧓","👩‍🦳","🧑‍🦱","👨‍🦱","👩‍🦱"];function To(n){return v_[n?.icon]||"👕"}function S_(n){return b_[n?.icon]||"🔧"}function M_(n){const e=Math.abs(Number(n?.id)||0)%Dc.length;return Dc[e]}function $e(n){const e=Math.round(Number(n)||0);return`${String(e).replace(/\B(?=(\d{3})+(?!\d))/g," ")} zł`}function $i(n){return String(Math.round(Number(n)||0)).replace(/\B(?=(\d{3})+(?!\d))/g," ")}const Re=n=>String(n??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Wa=(n,e,t)=>Math.max(e,Math.min(t,n));function w_(n,e){return n.pendingOrders.reduce((t,i)=>t+(i.itemId===e?i.qty:0),0)}function E_(n,e){let t=0,i=0;for(const s of Ri){const a=e[s.id]||0;a>0&&(t+=a,i+=a*n.itemCost(s))}return{count:t,cost:i}}function T_({game:n,tab:e="catalog",cart:t={},message:i=null}){const{count:s,cost:a}=E_(n,t),r=n.stockTotal+n.pendingTotal,o=n.capacity-r-s,l=n.cash-a,c=s>0&&(l<0||o<0),d=`
    <div class="crt-status">
      <span>KASA: <b>${$e(n.cash)}</b></span>
      <span>ZAPAS: <b>${n.stockTotal} / ${n.capacity}</b></span>
      <span>W DRODZE: <b>${n.pendingTotal} szt.</b></span>
      <span>RANGA: <b>${Re(n.rank.name)}</b></span>
      <span>REP: <b>${n.rep} pkt</b></span>
      <span>DZIEŃ: <b>${n.day} / ${n.seasonDays}</b></span>
    </div>`;let u="";e==="missions"?u=`<div class="crt-section-note">MISJE WYMAGAJĄ RĘCZNEGO ODBIORU NAGRODY.</div>${n.missions.map(f=>{const x=Math.min(f.progress??0,f.target),p=f.target>0?x/f.target*100:100,g=f.claimed?"ODEBRANO":f.completed?"GOTOWA":"W TRAKCIE",y=[];return f.reward?.cash&&y.push(`${$e(f.reward.cash)} gotówki`),f.reward?.rep&&y.push(`+${f.reward.rep} rep.`),`
        <div class="crt-mission ${f.completed?"completed":""} ${f.claimed?"claimed":""}">
          <div class="crt-mission-head">
            <div>
              <b>${Re(f.title)}</b>
              <small>${Re(f.text)}</small>
            </div>
            <span class="crt-mission-state">${g}</span>
          </div>
          <div class="crt-progress" role="progressbar" aria-label="${Re(f.title)}" aria-valuemin="0" aria-valuemax="${f.target}" aria-valuenow="${x}">
            <i style="width:${Wa(p,0,100).toFixed(1)}%"></i>
          </div>
          <div class="crt-mission-meta">
            <span>POSTĘP: <b>${x} / ${f.target}</b></span>
            <span>NAGRODA: <b>${Re(y.join(" • ")||"—")}</b></span>
          </div>
          <button type="button" class="crt-btn ${f.completed&&!f.claimed?"primary":"ghost"}" data-act="mission-claim" data-id="${f.id}" ${f.completed&&!f.claimed?"":"disabled"}>
            ${f.claimed?"ODEBRANO":f.completed?"ODBierz NAGRODĘ":"WYMAGA UKOŃCZENIA"}
          </button>
        </div>`}).join("")}`:e==="achievements"?u=`<div class="crt-section-note">OSIĄGNIĘCIA OD BLOKUJĄ SIĘ AUTOMATYCZNIE PO SPEŁNIENIU CELU.</div>${n.achievements.map(f=>{const x=Math.min(f.progress??0,f.target),p=f.target>0?x/f.target*100:100;return`
        <div class="crt-achievement ${f.unlocked?"unlocked":"locked"}">
          <div class="crt-ach-icon" aria-hidden="true">${Re(f.icon||"🏆")}</div>
          <div class="crt-ach-main">
            <div class="crt-ach-head">
              <div>
                <b>${Re(f.title)}</b>
                <small>${Re(f.text)}</small>
              </div>
              <span class="crt-ach-state">${f.unlocked?"ODBLOCKOWANE":"ZABLOKOWANE"}</span>
            </div>
            <div class="crt-progress" role="progressbar" aria-label="${Re(f.title)}" aria-valuemin="0" aria-valuemax="${f.target}" aria-valuenow="${x}">
              <i style="width:${Wa(p,0,100).toFixed(1)}%"></i>
            </div>
            <div class="crt-ach-meta">POSTĘP: <b>${x} / ${f.target}</b></div>
          </div>
        </div>`}).join("")}`:e==="catalog"?u=`${Ri.map(f=>{const x=n.isUnlocked(f),p=f.req?.rank,g=t[f.id]||0,y=n.inventory[f.id]||0,E=w_(n,f.id),b=n.orderLimit(f),T=n.itemCost(f),S=n.itemMarketPrice(f),m=n.itemMargin(f),v=x&&g<b&&r+s+1<=n.capacity&&a+T<=n.cash,C=p!=null?mn[p]?.name:null,R=p!=null?Math.max(0,(mn[p]?.min||0)-n.rep):0;return`
        <div class="crt-item ${x?"":"locked"}">
          <div class="crt-item-top">
            <span class="crt-item-icon">${To(f)}</span>
            <div class="crt-item-name">
              <b>${Re(f.name)}</b>
              <small>${Re(f.desc)}</small>
            </div>
            <span class="crt-badge ${f.tier==="west"?"west":"pl"}">${f.tier==="west"?"ZACHÓD":"KRAJ"}</span>
          </div>
          <div class="crt-item-stats">
            <span>Zakup: <b>${$i(T)} zł</b></span>
            <span>Cena rynkowa: <b>${$i(S)} zł</b></span>
            <span>Marża: <b>+${$i(m)} zł</b></span>
            <span>Reputacja: <b>+${f.rep}/szt.</b></span>
            <span>Ryzyko: <b>${f.risk>0?`+${f.risk}`:"0"}</b></span>
          </div>
          <div class="crt-item-meta">
            <span class="${y>0?"stock-ok":"stock-none"}">Na stanie: ${y} szt.</span>
            <span>W drodze: ${E} szt.</span>
            <span>Limit zamówienia: ${b} szt.</span>
          </div>
          ${x?`
          <div class="crt-item-buy">
            <div class="crt-qty">
              <button type="button" data-act="comp-qty" data-id="${f.id}" data-delta="-1" ${g<=0?"disabled":""} aria-label="Zmniejsz ilość: ${Re(f.name)}">−</button>
              <span aria-label="Ilość w koszyku">${g}</span>
              <button type="button" data-act="comp-qty" data-id="${f.id}" data-delta="1" ${v?"":"disabled"} aria-label="Zwiększ ilość: ${Re(f.name)}">+</button>
              <span class="crt-qty-label">w koszyku</span>
            </div>
            <span class="crt-line-total">${g>0?$e(T*g):"—"}</span>
          </div>`:`
          <div class="crt-locked">🔒 ZABLOKOWANE — wymaga rangi „${Re(C||"wyższa ranga")}”${R>0?` (brakuje ${R} pkt reputacji)`:""}.</div>`}
        </div>`}).join("")}
      <div class="crt-catalog-note">
        ZAMÓWIENIA REALIZOWANE SĄ NASTĘPNEGO DNIA O 7:00. Płatność pobierana od razu z kasy.
        ${n.pendingTotal>0?` Na jutro zamówiono już ${n.pendingTotal} szt.`:""}
      </div>`:u=`<div class="crt-catalog-note">INWESTYCJE DZIAŁAJĄ OD ZARAZ I NIE ZAJMUJĄ MIEJSCA W MAGAZYKU. Zakupy robisz raz — zostają do końca sezonu.</div>${$o.map(f=>{const x=n.upgrades[f.id]||0,p=n.upgradeCost(f.id),g=p==null,y=!g&&n.cash>=p,E=Array.from({length:f.max},(T,S)=>`<i class="${S<x?"on":""}"></i>`).join(""),b=g?"MAKS. POZIOM":y?`KUP ▸ ${$e(p)}`:`BRAKUJE ${$e(p-n.cash)}`;return`
        <div class="crt-upgrade">
          <div class="crt-up-top">
            <span class="up-icon">${S_(f)}</span>
            <div>
              <b>${Re(f.name)}</b>
              <small>${Re(f.desc)}</small>
            </div>
          </div>
          <div class="crt-up-meta">
            <span class="up-pips" aria-label="Poziom ${x} z ${f.max}">${E}</span>
            <span>POZIOM: <b>${x} / ${f.max}</b></span>
            <span class="crt-up-effect">DZIAŁA: <b>${Re(f.effect(x))}</b>${g?"":` → <b>${Re(f.effect(x+1))}</b>`}</span>
          </div>
          <div class="crt-up-buy">
            <button type="button" class="crt-btn ${y?"primary":""}" data-act="comp-upgrade" data-id="${f.id}" ${y?"":"disabled"}>${b}</button>
          </div>
        </div>`}).join("")}`;const h=n.pendingOrders.length?n.pendingOrders.map(_=>`${Ri.find(f=>f.id===_.itemId)?.name||_.itemId} ×${_.qty}`).join(" • "):"";return`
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
              <div class="crt-sub">ZIELONY RYNEK • ${Re(n.dateLabel())} • ${Re(n.event.label.toUpperCase())}</div>
            </div>
            <button type="button" class="crt-close" data-act="comp-close">[ESC] WYŁĄCZ</button>
          </div>
          ${d}
          <div class="crt-tabs" role="tablist" aria-label="Program komputerowy">
            <button type="button" class="crt-tab ${e==="catalog"?"active":""}" data-act="comp-tab" data-tab="catalog" role="tab" aria-selected="${e==="catalog"}">▣ KATALOG TOWARU</button>
            <button type="button" class="crt-tab ${e==="upgrades"?"active":""}" data-act="comp-tab" data-tab="upgrades" role="tab" aria-selected="${e==="upgrades"}">⚙ INWESTYCJE</button>
            <button type="button" class="crt-tab ${e==="missions"?"active":""}" data-act="comp-tab" data-tab="missions" role="tab" aria-selected="${e==="missions"}">★ MISJE</button>
            <button type="button" class="crt-tab ${e==="achievements"?"active":""}" data-act="comp-tab" data-tab="achievements" role="tab" aria-selected="${e==="achievements"}">🏆 OSIĄGNIĘCIA</button>
          </div>
          ${i?`<div class="crt-message ${i.tone==="err"?"err":""}" role="status">${Re(i.text)}</div>`:""}
          <div class="crt-body">${u}</div>
          <div class="crt-footer">
            <div class="crt-cart">
              <div class="crt-cart-info">
                <span>KOSZYK: <b>${s} szt.</b></span>
                <span>KOSZT: <b class="${l<0?"warn":""}">${$e(a)}</b></span>
                <span>WOLNE MIEJSCE: <b class="${o<0?"warn":""}">${o}</b></span>
                <span>KASA PO ZAKUPIE: <b class="${l<0?"warn":""}">${$e(l)}</b></span>
              </div>
              <div class="crt-cart-actions">
                <button type="button" class="crt-btn ghost" data-act="comp-clear" ${s===0?"disabled":""}>WYCZYŚĆ</button>
                <button type="button" class="crt-btn primary" data-act="comp-order" ${s===0||c?"disabled":""}>ZAMÓW ▸</button>
              </div>
            </div>
            <div class="crt-pending">${h?`<b>W DRODZE NA JUTRO:</b> ${Re(h)}`:"BRAK ZAMÓWIEŃ W DRODZE. Dostawa następnego dnia o 7:00."}</div>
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
  </div>`}function A_(n){const e=n.reason==="raid",t=n.jeans>=1,i=n.westStock===0;return`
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
      <div><span>Jeansy USA</span><b>${n.jeans} szt.</b></div>
      <div><span>Towar z Zachodu</span><b>${n.westStock} szt.</b></div>
      <div><span>Dolary w teczce</span><b>${n.usd||0} USD</b></div>
      <div><span>Utarg dnia</span><b>${$e(n.utarg)}</b></div>
      <div><span>Kasa</span><b>${$e(n.cash)}</b></div>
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
      <button type="button" class="insp-opt ${n.usd>=5,""}" data-act="insp-choice" data-choice="usdBribe" ${n.usd>=5?"":"disabled"}>
        <span class="opt-key">4</span>
        <div><b>„Pamiątka z wczasów”: oddaj 5 USD</b><small>${n.usd>=5?"Dolarami można kupić ciszę, ale każdy banknot może wrócić w protokole.":"Potrzebujesz 5 USD z wymiany u cinkciarza."}</small></div>
        <span class="opt-tag">−5 USD</span>
      </button>
      <button type="button" class="insp-opt" data-act="insp-choice" data-choice="takings">
        <span class="opt-key">2</span>
        <div>
          <b>Oddaj cały dzisiejszy utarg</b>
          <small>Kapitan weźmie wszystko, co dziś zarobiłeś, i wróci do patrolu. Podejrzenia spadają do zera, towar zostaje.</small>
        </div>
        <span class="opt-tag">-${$e(n.utarg)}</span>
      </button>
      <button type="button" class="insp-opt ${i?"recommended":"danger"}" data-act="insp-choice" data-choice="bluff">
        <span class="opt-key">3</span>
        <div>
          <b>${i?"Pokaż puste skrzynki":"Nie masz nic do ukrycia"}</b>
          <small>${i?"Na straganie nie ma towaru z Zachodu. Milicjant przeprosi, a ty zyskasz +3 reputacji.":`Milicjant przeszuka skrzynki. Jeśli znajdzie towar z Zachodu: mandat do 400 zł, konfiskata wszystkich ${n.westStock} szt. i -8 reputacji.`}</small>
        </div>
        <span class="opt-tag">${i?"+3 reputacji":"RYZYKO"}</span>
      </button>
    </div>
    <div class="insp-foot">Kontrola wstrzymuje czas. Wybierz świadomie — milicjant nie lubi, gdy każe na siebie czekać.</div>
  </div>`}function Dr(n,e){const t=e.storyMetric(n.objective.type),i=t>=n.objective.target,s=n.choice,a=e.storyChoices[n.id];return`
  <div class="story-modal paper" role="document">
    <div class="modal-stripe" aria-hidden="true"></div>
    <div class="story-head">
      <div class="modal-kicker">${Re(n.kicker)} • ${Re(e.dateLabel())}</div>
      <h2 class="story-title">${Re(n.title)}</h2>
      <p class="story-lead">${Re(n.lead)}</p>
    </div>
    <div class="story-body">
      ${n.body.map((r,o)=>`<p class="story-paragraph ${o===0?"dropcap":""}">${Re(r)}</p>`).join("")}
      ${s?`<section class="story-choice"><h3>${Re(s.prompt)}</h3>${s.options.map(r=>`
        <button class="story-option ${a===r.id?"selected":""}" type="button" data-act="story-choice" data-id="${Re(r.id)}" ${a?"disabled":""}>
          <b>${Re(r.label)}</b><small>${Re(a===r.id?r.result:r.bonus?.rep?`Nagroda: +${r.bonus.rep} reputacji`:r.bonus?.suspicion?"Mniejsza uwaga milicji":"Zobacz, dokąd zaprowadzi ta decyzja")}</small>
        </button>`).join("")}
        ${a?`<p class="story-result">${Re(s.options.find(r=>r.id===a)?.result||"")}</p>`:""}
      </section>`:""}
      <div class="story-objective ${i?"complete":""}">
        <span>${i?"✓ CEL WYKONANY":"ZADANIE FABULARNE"}</span>
        <b>${Re(n.objective.label)}</b>
        <div class="meter"><div class="meter-fill ${i?"rank":"gold"}" style="width:${Wa(t/n.objective.target*100,0,100)}%"></div></div>
        <small>${i?"Rozdział zostanie zamknięty po wznowieniu dnia.":`${Math.min(t,n.objective.target)} / ${n.objective.target}`}</small>
      </div>
    </div>
    <div class="story-actions"><button type="button" class="btn btn-primary btn-lg" data-act="story-close">${s&&!a?"Zdecyduj później":"Wróć do targu →"}</button></div>
  </div>`}function R_(n,e){const t=n.ok!==!1,i=n.choice==="bribe"?"🤝":n.choice==="takings"?"💸":t?"✅":"🚨",s=[];return n.choice==="bribe"&&s.push("−1 jeans USA","podejrzenia: 0"),n.choice==="takings"&&s.push(`−${$e(n.amount||0)} utargu`,"podejrzenia: 0"),n.choice==="bluff"&&C_(n)&&s.push("+3 reputacji","czysta kontrola"),n.choice==="bluff"&&!t&&s.push(`mandat ${$e(n.fine||0)}`,`konfiskata ${n.confiscated||0} szt.`,"−8 reputacji"),s.push(`kasa: ${$e(e.cash)}`,`reputacja: ${e.rep}`),`
  <div class="inspection-modal result" role="document">
    <div class="insp-stripe" aria-hidden="true"></div>
    <div class="insp-result-icon" aria-hidden="true">${i}</div>
    <div class="insp-kicker">KONTROLA ZAKOŃCZONA</div>
    <h2 class="insp-title">${Re(n.title)}</h2>
    <p class="insp-text">${Re(n.text)}</p>
    ${n.detail?`<div class="insp-quote">${Re(n.detail)}</div>`:""}
    <div class="insp-result-stats">${s.map(a=>`<span>${Re(a)}</span>`).join("")}</div>
    <button type="button" class="btn btn-primary btn-lg" data-act="insp-continue">Wracam do handlu</button>
  </div>`}function C_(n){return n.choice==="bluff"&&n.ok!==!1&&!n.fine&&!n.confiscated}function z_(n){const e=n.summary,t=n.outcome,i=Wa(e.cash/e.goal*100,0,100),s=e.delta>=0?"+":"−",a=$e(Math.abs(e.delta)),r=t==="victory"?"Własny sklep!":t==="seasonEnd"?"Sezon minął…":`Dzień ${e.day} za nami`,o=t==="victory"?"CEL OSIĄGNIĘTY • GRATULACJE":t==="seasonEnd"?"KONIEC SEZONU":"PODSUMOWANIE DNIA",l=t==="victory"?ft.victory:t==="seasonEnd"?`Do własnego sklepu zabrakło ${$e(Math.max(0,e.goal-e.cash))}. Sezon się skończył, ale partia w ciebie wierzy — możesz dograć jeszcze pięć dni.`:"Zamknięte, policzone, zapisane w zeszycie. Jutro znowu otwieramy o 8:00.",c=e.bestSale?`${Re(e.bestSale.name)} ×${e.bestSale.qty} — ${$e(e.bestSale.total)}`:"Brak transakcji",d=[];e.bribes&&d.push(`${e.bribes}× łapówka jeansami`),e.takingsGiven&&d.push(`oddany utarg ${$e(e.takingsGiven)}`),e.fines&&d.push(`mandat ${$e(e.fines)}`),e.confiscated&&d.push(`konfiskata ${e.confiscated} szt.`),e.cleanChecks&&d.push(`${e.cleanChecks}× czysta kontrola`);const u=d.length?e.fines||e.confiscated?"Wpadka":"Jakoś poszło":"Spokój",h=d.length?d.join(" • "):"Nikt nie zaglądał do skrzynek.",_=e.delivered.length?e.delivered.map(g=>`${Re(g.item.name)} ×${g.qty}`).join(" • "):null,f=e.pendingOrders.length?e.pendingOrders.map(g=>`${Re(g.item.name)} ×${g.qty}`).join(" • "):null,x=(g,y,E,b="")=>`
    <div class="sum-stat ${b}">
      <span>${Re(g)}</span>
      <b>${y}</b>
      <small>${E}</small>
    </div>`;let p="";return t==="victory"?p=`
      <button type="button" class="btn btn-primary btn-lg" data-act="summary-next">Graj dalej →</button>
      <button type="button" class="btn btn-ghost btn-lg" data-act="summary-new">Nowa gra</button>`:t==="seasonEnd"?p=`
      <button type="button" class="btn btn-primary btn-lg" data-act="summary-extend">Dograj 5 dni →</button>
      <button type="button" class="btn btn-ghost btn-lg" data-act="summary-new">Nowa gra</button>`:p='<button type="button" class="btn btn-primary btn-lg" data-act="summary-next">Następny dzień →</button>',`
  <div class="summary-modal paper ${t}" role="document">
    <div class="sum-top ${t}">
      <div class="sum-kicker">${o}</div>
      <h2 class="sum-title">${Re(r)}</h2>
      <p class="sum-sub">${Re(e.date)} • ${Re(e.event.label)} • ranga: ${Re(e.rank.name)}</p>
    </div>
    <div class="sum-body">
      <p class="sum-story ${t}">${Re(l)}</p>
      <div class="sum-hero">
        <div class="sum-cash">
          <span>KASA</span>
          <b>${$e(e.cash)}</b>
          <em class="${e.delta>=0?"up":"down"}">${s}${a} względem poranka</em>
        </div>
        <div class="sum-goal">
          <div class="sum-goal-row"><span>Cel: własny sklep</span><b>${$i(e.cash)} / ${$i(e.goal)} zł</b></div>
          <div class="meter"><div class="meter-fill gold" style="width:${i}%"></div></div>
          <small>${e.goalReached?"Cel osiągnięty! Możesz grać dalej dla rekordu.":`Brakuje ${$e(Math.max(0,e.goal-e.cash))}. Do końca sezonu: ${Math.max(0,e.seasonDays-e.day)} dni.`}</small>
        </div>
      </div>
      <div class="sum-grid">
        ${x("Utarg dnia",$e(e.revenue),`${e.served} transakcji • ${e.itemsSold} szt.`)}
        ${x("Klienci",`${e.served} obsłużonych`,`straceni: ${e.lost} • odmowy: ${e.refused}`,e.lost>0?"warn":"")}
        ${x("Targowanie",`${e.haggleWins} wygrane`,`${e.haggleFails} przegrane`,e.haggleFails>0?"warn":"")}
        ${x("Zakupy i inwestycje",`−${$e(e.orderSpend+e.upgradeSpend)}`,`towar: ${$e(e.orderSpend)} • inwestycje: ${$e(e.upgradeSpend)}`)}
        ${x("Milicja",Re(u),Re(h),e.fines>0||e.confiscated>0?"bad":"")}
        ${x("Największa transakcja",c,`${e.cleanChecks} czystych kontroli • ${e.bribes} łapówek`)}
      </div>
      <div class="sum-notes">
        ${_?`<div><b>Dostarczono dziś:</b> ${_}</div>`:""}
        ${f?`<div><b>W drodze na jutro:</b> ${f}</div>`:""}
        <div><b>Stan interesu:</b> reputacja ${e.rep} pkt • ranga „${Re(e.rank.name)}”${e.nextRank?` • do rangi „${Re(e.nextRank.name)}”: ${Math.max(0,e.nextRank.min-e.rep)} pkt`:" • najwyższa ranga"}</div>
        <div><b>Cały sezon:</b> ${e.totals.days} dni • ${$e(e.totals.revenue)} przychodu • ${e.totals.customersLost} straconych klientów • ${e.totals.bribes} łapówek • ${e.totals.confiscated} skonfiskowanych szt.</div>
      </div>
    </div>
    <div class="sum-actions">${p}</div>
  </div>`}function P_(){return`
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
          <p>Uzbieraj <b>${$i(_n)} zł</b> w kasie i kup własny sklep. Sezon ma <b>18 dni</b>. Kasa to jednocześnie Twój cel i portfel — zamówienia oraz inwestycje płacisz od razu.</p>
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
  </div>`}function I_(n){return`
  <div class="pause-modal paper" role="document">
    <div class="modal-stripe" aria-hidden="true"></div>
    <div class="pause-head">
      <div class="modal-kicker">TARGOWISKO '80 • ${Re(n.dateLabel())}</div>
      <h2 class="pause-title">Pauza</h2>
      <p class="pause-sub">Handel poczeka. Milicja też. Podobno.</p>
    </div>
    <div class="pause-body">
      <div class="pause-facts">
        <div><span>Kasa</span><b>${$e(n.cash)}</b></div>
        <div><span>Cel</span><b>${$i(_n)} zł</b></div>
        <div><span>Ranga</span><b>${Re(n.rank.name)}</b></div>
        <div><span>Dzień</span><b>${n.day} / ${n.seasonDays}</b></div>
      </div>
      <p class="pause-tip">Postęp zapisuje się tylko w tej karcie przeglądarki. Nowa gra wyczyści kasę, magazynek, inwestycje i rangę.</p>
    </div>
    <div class="pause-actions">
      <button type="button" class="btn btn-primary btn-lg" data-act="pause-resume">Wznów grę [P]</button>
      <button type="button" class="btn btn-ghost btn-lg" data-act="pause-new">Nowa gra</button>
    </div>
  </div>`}function L_(n){const e=Math.max(zs,Math.min(Hd,Math.floor(n))),t=Math.floor(e/60)%24,i=e%60;return`${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`}const ve=n=>document.getElementById(n),Vd=(n,e,t)=>Math.max(e,Math.min(t,n));function Je(n,e){const t=typeof n=="string"?ve(n):n;t&&t.textContent!==e&&(t.textContent=e)}function Kn(n,e){const t=typeof n=="string"?ve(n):n;if(!t)return;const i=`${Vd(e,0,100).toFixed(1)}%`;t.style.width!==i&&(t.style.width=i)}class D_{constructor({game:e,audio:t,world:i}){this.game=e,this.audio=t,this.world=i,this.overlay=null,this.paused=!1,this.cart={},this.compTab="catalog",this.compMsg=null,this.joy={x:0,z:0,active:!1,pointerId:null},this._hudT=0,this._lastNarr=-1e9,this._lastNarrText="",this._narrTimer=null,this._bannerTimer=null,this._stockSig="",this._cardMode="",this._idleKey="",this._custId=null,this._custStatic="",this._patienceLevel="",this._promptSig="",this._bubbleCustId=null,this._proj={},this._wasBlocked=!1,this._cardH=0,this.contentEl=ve("overlay-content"),this.overlayEl=ve("overlay"),this._bindStatic(),this._bindOverlay(),this._bindJoystick(),this._bindGame(),this._bindOverlayKeys(),this._syncAudioButtons(),this._detectTouch(),window.addEventListener("resize",()=>{this._cardH=0,setTimeout(()=>this._syncCardHeight(),60)}),setTimeout(()=>this._syncCardHeight(),400);try{document.fonts?.ready?.then(()=>setTimeout(()=>this._syncCardHeight(),50))}catch{}}_syncCardHeight(){const e=ve("customer-card");if(!e)return;const t=Math.round(e.offsetHeight);t>0&&Math.abs(t-this._cardH)>1&&(this._cardH=t,document.documentElement.style.setProperty("--card-h",`${t}px`))}_detectTouch(){(window.matchMedia?.("(pointer: coarse)").matches||(navigator.maxTouchPoints||0)>0||"ontouchstart"in window)&&document.body.classList.add("touch"),window.addEventListener("touchstart",()=>document.body.classList.add("touch"),{once:!0,passive:!0})}_syncAudioButtons(){const e=this.audio.soundOn,t=this.audio.voiceOn,i=ve("toggle-sound-title");i&&(i.setAttribute("aria-pressed",String(e)),i.textContent=`♪ Dźwięk: ${e?"WŁ.":"WYŁ."}`);const s=ve("toggle-voice-title");s&&(s.setAttribute("aria-pressed",String(t)),s.textContent=`🎙 Lektor: ${t?"WŁ.":"WYŁ."}`);const a=ve("btn-sound");a&&a.setAttribute("aria-pressed",String(e));const r=ve("btn-voice");r&&r.setAttribute("aria-pressed",String(t))}toggleSound(){const e=!this.audio.soundOn;e&&(this.audio.init(),this.audio.resume()),this.audio.setSound(e),this._syncAudioButtons(),e&&this.audio.ctx&&this.audio.click()}toggleVoice(){const e=!this.audio.voiceOn;this.audio.setVoice(e),this._syncAudioButtons(),this.audio.init(),this.audio.resume(),e&&(this.audio.beep(),this.audio.voice||this.audio._loadVoices?.(),this.audio.voice&&this.audio.speak("Lektor gotowy do pracy."))}_bindStatic(){ve("btn-start")?.addEventListener("click",()=>this.startGame()),ve("btn-howto")?.addEventListener("click",()=>this.openHelp()),ve("toggle-sound-title")?.addEventListener("click",()=>this.toggleSound()),ve("toggle-voice-title")?.addEventListener("click",()=>this.toggleVoice()),ve("btn-open-computer")?.addEventListener("click",()=>this.openComputer()),ve("btn-sound")?.addEventListener("click",()=>this.toggleSound()),ve("btn-voice")?.addEventListener("click",()=>this.toggleVoice()),ve("btn-pause")?.addEventListener("click",()=>this.togglePause()),ve("btn-help")?.addEventListener("click",()=>this.openHelp()),ve("btn-close-day")?.addEventListener("click",()=>this.closeDay()),ve("btn-touch-computer")?.addEventListener("click",()=>this.openComputer()),ve("btn-touch-interact")?.addEventListener("click",()=>this.interact()),ve("btn-sell")?.addEventListener("click",()=>this.sellActive()),ve("btn-haggle")?.addEventListener("click",()=>this.haggleActive()),ve("btn-refuse")?.addEventListener("click",()=>this.refuseActive()),ve("btn-usd-buy")?.addEventListener("click",()=>this.exchangeUsd("buy")),ve("btn-usd-sell")?.addEventListener("click",()=>this.exchangeUsd("sell")),ve("btn-usd-refuse")?.addEventListener("click",()=>this.refuseActive())}_bindGame(){const e=this.game;e.on("game:start",()=>{ve("title-screen")?.classList.add("hidden"),ve("hud")?.classList.remove("hidden"),document.body.classList.add("playing"),this.overlay&&this.closeOverlay(!0),this.paused=!1,this.cart={},this.compTab="catalog",this.compMsg=null,ve("toasts").innerHTML="",ve("day-banner")?.classList.add("hidden"),ve("narrator")?.classList.add("hidden"),this._stockSig="",this._cardMode="",this._custId=null,this._idleKey="",this._promptSig="",this._hudT=0,this._syncAudioButtons(),this.updateHUD(!0),setTimeout(()=>this._syncCardHeight(),0)}),e.on("day:start",({day:t,event:i,delivered:s})=>{if(this._showBanner(t,i),s&&s.length){const a=s.map(r=>`${r.item.name} ×${r.qty}`).join(", ");this.addToast({text:`Dostawa przyjęta: ${a}.`,tone:"good",duration:3800})}this._stockSig="",this._cardMode="",this._custId=null,this.updateHUD(!0)}),e.on("day:next",()=>this.updateHUD(!0)),e.on("day:closing",()=>{this.addToast({text:"18:00 — stragan zaraz zamyka się. Dokończ kolejkę albo kliknij „Zamknij dzień”.",tone:"gold"})}),e.on("customer:spawn",()=>{this._cardMode=""}),e.on("sale",({item:t,qty:i,total:s,haggled:a,offer:r})=>{this.audio.sale(),this.audio.cash(),a?this.addToast({text:`Wytargowane! ${t.name} ×${i} — ${$e(s)} (zamiast ${$e(r*i)}).`,tone:"gold"}):this.addToast({text:`Sprzedano: ${t.name} ×${i} za ${$e(s)}.`,tone:"good"}),this.updateHUD(!0)}),e.on("rank:up",({rank:t})=>{this.audio.rankUp(),this.addToast({text:`Awans! Nowa ranga: „${t.name}”.`,tone:"gold",duration:5200})}),e.on("haggle:fail",()=>{this.audio.error(),this.addToast({text:"Targowanie nie wyszło — klient obrażony odchodzi. −2 reputacji.",tone:"bad"})}),e.on("militia:approach",({reason:t})=>{this.audio.siren(),this.world.callOfficer(),this.addToast({text:t==="raid"?"NALOT! Milicja idzie do straganu!":"Kontrola! Milicja zmierza do straganu.",tone:"bad",duration:3600}),e.narrate(Ps.inspection_risk,{force:!0})}),e.on("inspection:open",t=>{this.audio.alarm(),this._mount("inspection",A_(t),{canClose:!1,overlayClass:"inspection-open"}),this.resetJoystick()}),e.on("inspection:resolved",t=>{t.choice==="bluff"&&t.ok===!1?this.audio.siren():t.choice==="bribe"?this.audio.cash():t.choice==="takings"?this.audio.error():this.audio.beep(),this._mount("inspectionResult",R_(t,e),{canClose:!1,overlayClass:"inspection-open"}),this.addToast({text:`Kontrola zakończona: ${t.title}.`,tone:t.ok===!1?"bad":"info"}),this.updateHUD(!0)}),e.on("order",t=>{this.audio.order(),this.addToast({text:`Zamówienie przyjęte: ${t.qtySum} szt. za ${$e(t.total)}. Dostawa jutro o 7:00.`,tone:"good"})}),e.on("upgrade",t=>{this.audio.upgrade(),this.addToast({text:`Inwestycja: ${Va[t.id]?.name||t.id} — poziom ${t.lvl}.`,tone:"good"})}),e.on("error",({text:t})=>{this.audio.error(),this.addToast({text:t,tone:"bad"})}),e.on("narrate",({text:t,force:i,soft:s})=>this.showNarration(t,{force:i,soft:s})),e.on("story:open",({chapter:t,index:i})=>{this.audio.click(),this._mount("story",Dr(t,e),{canClose:!0,overlayClass:"story-open"})}),e.on("story:choice",({chapter:t,option:i})=>{this.audio.key(),this.addToast({text:`Decyzja: ${i.label}`,tone:"gold",duration:4200}),this._refresh(Dr(t,e)),this.updateHUD(!0)}),e.on("story:complete",({chapter:t,reward:i})=>{this.audio.rankUp(),this.addToast({text:`Rozdział „${t.title}” ukończony.`,tone:"good",duration:5200}),this.overlay?.type==="story"&&this._refresh(Dr(t,e)),this.updateHUD(!0)}),e.on("exchange",({side:t,qty:i,rate:s,total:a,usdAfter:r,cashAfter:o})=>{this.audio.cash();const l=t==="buy"?"Kupiono":"Sprzedano";this.addToast({text:`${l} ${i} USD po ${s} zł • aktualnie ${r} USD, ${$e(o)}.`,tone:"gold",duration:5200}),this.updateHUD(!0)}),e.on("day:end",t=>{this.resetJoystick();const i=t.outcome;i==="victory"?this.audio.rankUp():i==="seasonEnd"?this.audio.whoosh():this.audio.click(),this._mount("summary",z_(t),{canClose:!1,overlayClass:"summary-open"}),this.updateHUD(!0)})}showNarration(e,{force:t=!1,soft:i=!1}={}){if(!e)return;const s=performance.now();if(!t&&i&&s-this._lastNarr<4200||!t&&e===this._lastNarrText&&s-this._lastNarr<1800)return;this._lastNarr=s,this._lastNarrText=e;const a=ve("narrator"),r=ve("narrator-text");a&&r&&(r.textContent=e,a.classList.remove("hidden"),clearTimeout(this._narrTimer),this._narrTimer=setTimeout(()=>a.classList.add("hidden"),t?7800:i?5200:6500)),this.audio.speak(e)}addToast({text:e,tone:t="info",duration:i=3e3}){const s=ve("toasts");if(!s||!e)return;for(;s.children.length>=4;)s.firstElementChild.remove();const a=document.createElement("div");a.className=`toast ${t}`,a.textContent=e,s.appendChild(a),setTimeout(()=>{a.classList.add("out"),setTimeout(()=>a.remove(),300)},i)}_showBanner(e,t){const i=ve("day-banner");i&&(Je("day-banner-label",`DZIEŃ ${e}`),Je("day-banner-title",t.headline),Je("day-banner-deck",t.deck),i.classList.remove("hidden"),clearTimeout(this._bannerTimer),this._bannerTimer=setTimeout(()=>i.classList.add("hidden"),6200))}startGame(){this.audio.init(),this.audio.resume(),this.closeOverlay(!0),this.paused=!1,this.game.paused=!1,this.cart={},this.compTab="catalog",this.compMsg=null,this.game.startGame()}restartGame(){this.audio.init(),this.audio.resume(),this.closeOverlay(!0),this.paused=!1,this.game.paused=!1,this.cart={},this.compTab="catalog",this.compMsg=null,this.game.startGame()}togglePause(){if(this.overlay){this.overlay.type==="pause"&&this.closeOverlay();return}this.game.phase==="play"&&(this.paused=!0,this.game.paused=!0,this.resetJoystick(),this.audio.click(),this._mount("pause",I_(this.game),{canClose:!0}))}closeDay(){this.overlay||this.game.phase!=="play"||this.game.pendingInspection||this.game.inspection||this.game.endDay("manual")}isBlocking(){return!!this.overlay}_mount(e,t,{canClose:i=!1,overlayClass:s=""}={}){this.overlay={type:e,canClose:i};const a=this.overlayEl;a.className=`overlay${s?` ${s}`:""}`,a.setAttribute("aria-hidden","false"),this.contentEl.className="overlay-content",this.contentEl.scrollTop=0,this.contentEl.innerHTML=t,this.resetJoystick()}_refresh(e){const t=this.contentEl.scrollTop,i=this.contentEl.querySelector(".crt-body"),s=i?i.scrollTop:0;this.contentEl.innerHTML=e,this.contentEl.scrollTop=t;const a=this.contentEl.querySelector(".crt-body");a&&(a.scrollTop=s)}closeOverlay(e=!1){if(!this.overlay||!e&&!this.overlay.canClose)return!1;const t=this.overlay;return this.overlay=null,this.overlayEl.className="overlay hidden",this.overlayEl.setAttribute("aria-hidden","true"),this.contentEl.className="overlay-content",this.contentEl.innerHTML="",this.resetJoystick(),t.type==="computer"&&(this.audio.computerOff(),this.compMsg=null),t.type==="pause"&&(this.paused=!1,this.game.paused=!1,this.audio.click()),t.type==="inspectionResult"&&this.world.releaseOfficer(),!0}_bindOverlay(){this.contentEl.addEventListener("click",e=>{const t=e.target.closest("[data-act]");if(!t||t.disabled||!this.overlay)return;const i=t.dataset.act;if(i==="comp-close"){this.closeOverlay();return}if(i==="comp-tab"){const s=t.dataset.tab;this.compTab=["catalog","upgrades","missions","achievements"].includes(s)?s:"catalog",this.compMsg=null,this.audio.key(),this.renderComputer(!0);return}if(i==="mission-claim"){const s=t.dataset.id,a=this.game.claimMission(s);a.ok?(this.compMsg={text:`Odebrano nagrodę: ${a.mission.title}.`},this.audio.click()):(this.compMsg={tone:"err",text:"Nagroda jest niedostępna lub została już odebrana."},this.audio.error()),this.renderComputer(!0),this.updateHUD(!0);return}if(i==="comp-qty"){const s=t.dataset.id,a=Number(t.dataset.delta)||0,r=Math.max(0,(this.cart[s]||0)+a);r>0?this.cart[s]=r:delete this.cart[s],this.compMsg=null,this.audio.key(),this.renderComputer(!0);return}if(i==="comp-clear"){this.cart={},this.compMsg=null,this.audio.click(),this.renderComputer(!0);return}if(i==="comp-order"){const s=this.game.order(this.cart);s.ok?(this.cart={},this.compMsg={text:`Zamówienie przyjęte: ${s.qtySum} szt. za ${$e(s.total)}. Dostawa jutro o 7:00.`}):(this.audio.error(),this.compMsg={tone:"err",text:s.error||"Nie udało się złożyć zamówienia."}),this.renderComputer(!0),this.updateHUD(!0);return}if(i==="comp-upgrade"){const s=t.dataset.id,a=this.game.buyUpgrade(s);a.ok?this.compMsg={text:`Zainstalowano: ${Va[s]?.name||s} — poziom ${a.lvl}.`}:(this.audio.error(),this.compMsg={tone:"err",text:a.error||"Nie udało się kupić inwestycji."}),this.renderComputer(!0),this.updateHUD(!0);return}if(i==="story-choice"){const s=this.game.chooseStoryOption(t.dataset.id);s.ok||(this.audio.error(),this.addToast({text:s.error||"Nie można podjąć tej decyzji.",tone:"bad"}));return}if(i==="story-close"){this.closeOverlay();return}if(i==="insp-choice"){this.game.resolveInspection(t.dataset.choice)||(this.audio.error(),this.addToast({text:"Ta opcja jest teraz niedostępna.",tone:"bad"}));return}if(i==="insp-continue"){this.continueInspection();return}if(i==="help-close"){this.closeOverlay();return}if(i==="pause-resume"){this.closeOverlay();return}if(i==="pause-new"){this.restartGame();return}if(i==="summary-next"){this.closeOverlay(!0),this.audio.click(),this.game.nextDay(),this.updateHUD(!0);return}if(i==="summary-extend"){this.closeOverlay(!0),this.audio.click(),this.game.extendSeason(),this.updateHUD(!0);return}if(i==="summary-new"){this.restartGame();return}})}_bindOverlayKeys(){window.addEventListener("keydown",e=>{if(!this.overlay||e.repeat)return;const t=this.overlay.type;let i=!0;if(e.code==="Escape"&&this.overlay.canClose)this.closeOverlay();else if(t==="pause"&&e.code==="KeyP")this.closeOverlay();else if(t==="inspection"&&["Digit1","Digit2","Digit3","Numpad1","Numpad2","Numpad3"].includes(e.code)){const s={1:"bribe",2:"takings",3:"bluff"}[Number(e.code.slice(-1))],a=this.contentEl.querySelector(`[data-act="insp-choice"][data-choice="${s}"]`);a&&!a.disabled&&a.click()}else t==="inspectionResult"&&["Enter","Space","KeyE"].includes(e.code)?this.continueInspection():i=!1;i&&(e.preventDefault(),e.stopImmediatePropagation())},!0)}openComputer(){const e=this.game;return e.phase!=="play"||this.overlay||e.pendingInspection||e.inspection?!1:(this.audio.init(),this.audio.resume(),this.cart={},this.compTab="catalog",this.compMsg=null,this.audio.computerOn(),e.flags.firstComputer||(e.flags.firstComputer=!0,e.narrate(ft.first_computer,{force:!0})),this.renderComputer(!1),!0)}renderComputer(e=!1){const t=T_({game:this.game,tab:this.compTab,cart:this.cart,message:this.compMsg});e&&this.overlay?.type==="computer"?this._refresh(t):this._mount("computer",t,{canClose:!0,overlayClass:"computer-open"})}openHelp(){this.overlay||(this.audio.init(),this.audio.click(),this._mount("help",P_(),{canClose:!0,overlayClass:"help-open"}))}nearComputer(){const e=this.world.player;return Math.hypot(e.x-wc.x,e.z-wc.z)<2.15}interact(){const e=this.game;if(e.phase!=="play"||this.overlay||e.pendingInspection||e.inspection)return;if(this.nearComputer()){this.openComputer();return}if(e.activeCustomer){const i=e.acceptSale();if(i.ok)return;i.error==="stock"&&(this.audio.error(),this.addToast({text:"Brak towaru na stanie. Otwórz komputer (K) i zamów dostawę na jutro.",tone:"bad"}))}}sellActive(){const e=this.game;if(e.phase!=="play"||this.overlay||e.pendingInspection||e.inspection||!e.activeCustomer)return;e.acceptSale().ok&&this.audio.click()}haggleActive(){const e=this.game;if(e.phase!=="play"||this.overlay||e.pendingInspection||e.inspection)return;const t=e.activeCustomer;if(t){if((e.inventory[t.itemId]||0)<t.qty){this.audio.error();return}this.audio.click(),e.haggleSale()}}refuseActive(){const e=this.game;e.phase!=="play"||this.overlay||e.pendingInspection||e.inspection||e.activeCustomer&&(this.audio.click(),e.refuseActive())}continueInspection(){this.overlay?.type==="inspectionResult"&&(this.audio.click(),this.closeOverlay(!0),this.world.releaseOfficer(),this.updateHUD(!0))}exchangeUsd(e){const t=this.game;if(t.phase!=="play"||this.overlay||t.pendingInspection||t.inspection)return;const i=t.activeCustomer;if(!i||i.kind!=="cinkciarz"){this.audio.error(),this.addToast({text:"Wymiana jest możliwa tylko z Bronkiem przy ladzie.",tone:"bad"});return}const s=t.exchangeCurrency(e);s.ok||(this.audio.error(),this.addToast({text:s.error||"Wymiana się nie udała.",tone:"bad"}))}resetJoystick(){this.joy.x=0,this.joy.z=0,this.joy.active=!1,this.joy.pointerId=null;const e=ve("joystick-knob");e&&(e.style.transform="translate(-50%, -50%)")}_bindJoystick(){const e=ve("joystick"),t=ve("joystick-knob");if(!e||!t)return;const i=a=>{const r=e.getBoundingClientRect();if(!r.width)return;const o=r.left+r.width/2,l=r.top+r.height/2,c=r.width*.27;let d=a.clientX-o,u=a.clientY-l;const h=Math.hypot(d,u);h>c&&(d=d/h*c,u=u/h*c),this.joy.x=d/c,this.joy.z=u/c,this.joy.active=Math.hypot(d,u)>3,t.style.transform=`translate(calc(-50% + ${d.toFixed(1)}px), calc(-50% + ${u.toFixed(1)}px))`};e.addEventListener("pointerdown",a=>{if(!this.overlay){a.preventDefault(),this.joy.pointerId=a.pointerId;try{e.setPointerCapture(a.pointerId)}catch{}i(a)}}),e.addEventListener("pointermove",a=>{this.joy.pointerId===a.pointerId&&(a.preventDefault(),i(a))});const s=a=>{this.joy.pointerId===a.pointerId&&this.resetJoystick()};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),e.addEventListener("lostpointercapture",s)}tick(e){if(this.game.phase==="title")return;const t=!!this.overlay;t!==this._wasBlocked&&(this._wasBlocked=t,this._promptSig=""),this._hudT-=e,this._hudT<=0&&(this._hudT=.1,this.updateHUD()),this.updateCustomerCard(),this.updateBubbles(),this.updatePrompt()}updateHUD(e=!1){const t=this.game;if(t.phase==="title")return;Je("hud-date",t.dateLabel()),Je("hud-event",t.event.label),Je("hud-clock",L_(t.time)),Je("hud-day-count",`Dzień ${t.day} / ${t.seasonDays}`),Je("hud-cash",$e(t.cash)),Je("hud-usd",`${t.usd} USD`),Je("hud-utarg",$e(t.today.utarg)),Je("hud-goal",`${$i(t.cash)} / ${$i(_n)} zł`),Kn("hud-goal-bar",t.cash/_n*100);const i=t.rank,s=t.nextRank;Je("hud-rank",i.name),s?(Je("hud-rep",`${t.rep} / ${s.min} pkt`),Kn("hud-rep-bar",(t.rep-i.min)/Math.max(1,s.min-i.min)*100),Je("hud-rep-hint",`Do rangi „${s.name}”: ${Math.max(0,s.min-t.rep)} pkt reputacji.`)):(Je("hud-rep",`${t.rep} pkt • MAX`),Kn("hud-rep-bar",100),Je("hud-rep-hint","Najwyższa ranga — jesteś legendą Zielonego Rynku."));const a=t.suspicion;let r="SPOKÓJ",o="low",l="Trzymaj czysty interes albo miej jeansy USA na łapówkę.";a>=85?(r="GORĄCO",o="max",l="Milicja niemal na pewno Cię sprawdzi. Przygotuj jeansy albo gotówkę."):a>=70?(r="WYSOKIE",o="high",l="Szykuje się kontrola. Przygotuj jeansy na łapówkę albo utarg do oddania."):a>=40&&(r="UWAGA",o="mid",l="Kapitan zaczyna się przyglądać. Kolejne zachodnie sztuki zwiększą ryzyko.");const c=ve("hud-risk-label"),d=ve("hud-risk-fill");c&&(c.textContent!==r&&(c.textContent=r),c.dataset.level!==o&&(c.dataset.level=o)),d&&(d.dataset.level!==o&&(d.dataset.level=o),Kn(d,a)),Je("hud-risk-hint",l),this._renderStock();const u=ve("btn-close-day");if(u){const h=t.phase==="play"&&t.time>=Ui;u.classList.toggle("hidden",!h)}}_renderStock(){const e=this.game,t=e.pendingOrders.map(r=>`${r.itemId}:${r.qty}`).join(","),i=`${Ri.map(r=>e.inventory[r.id]||0).join(",")}|${t}|${e.capacity}`;if(i===this._stockSig)return;this._stockSig=i;const s=[];for(const r of Ri){const o=e.inventory[r.id]||0;o>0&&s.push(`<div class="stock-item"><span class="si-ico">${To(r)}</span><span class="si-name">${r.short}</span><span class="si-qty">${o}</span></div>`)}for(const r of e.pendingOrders){const o=Oi[r.itemId];o&&s.push(`<div class="stock-item pending"><span class="si-ico">📦</span><span class="si-name">${o.short} (w drodze)</span><span class="si-qty">+${r.qty}</span></div>`)}s.length||s.push('<div class="stock-empty">Magazynek pusty — zamów towar w komputerze (K).</div>');const a=ve("stock-list");a&&(a.innerHTML=s.join("")),Je("stock-count",`${e.stockTotal} / ${e.capacity}`),Kn("stock-bar",e.stockTotal/e.capacity*100),Je("stock-pending",e.pendingTotal>0?`W drodze na jutro: ${e.pendingTotal} szt.`:"")}updateCustomerCard(){const e=this.game,t=e.activeCustomer,i=ve("cust-idle"),s=ve("cust-active");if(!i||!s)return;if(!t){(this._cardMode!=="idle"||this._custId!==null)&&(this._cardMode="idle",this._custId=null,s.classList.add("hidden"),i.classList.remove("hidden"),this._idleKey="");const l=e.queue[0];let c,d,u=!1;l?(c="Klient idzie do straganu…",d=`${l.name} już zmierza do lady. Przygotuj towar.`):e.time>=Ui?(c="Czas zamykać stragan",d="Kliknij „Zamknij dzień” w prawym górnym rogu, żeby policzyć utarg.",u=!0):(c="Kolejka pusta",d="Klienci zaraz podejdą. Możesz zamówić towar w komputerze (K).");const h=`${c}|${d}|${u}`;h!==this._idleKey&&(this._idleKey=h,Je("cust-idle-title",c),Je("cust-idle-sub",d),i.classList.toggle("alert",u),this._syncCardHeight());return}const a=!!(e.pendingInspection||e.inspection);if(t.kind==="cinkciarz"){const l=`${t.id}|${e.usd}|${e.cash}|${t.usdBuyRate}|${t.usdSellRate}|${e.queue.length}|${a?1:0}`;if(this._cardMode!=="cinkciarz"||this._custId!==t.id||this._custStatic!==l){this._cardMode="cinkciarz",this._custId=t.id,this._custStatic=l,i.classList.add("hidden"),s.classList.remove("hidden"),Je("cust-avatar","💵"),Je("cust-name",t.name),Je("cust-quote",t.quote),Je("cust-queue",`${e.queue.length} os.`),Je("cust-item","Nielegalna wymiana USD");const c=ve("cust-icon");c&&(c.textContent="💵",c.classList.remove("west"));const d=s.querySelector(".want-price-label");d&&(d.textContent="Partia"),Je("cust-price",`${t.tradeQty} USD`);const u=ve("cust-meta");u&&(u.textContent=`kupno ${t.usdSellRate} zł/USD • skup ${t.usdBuyRate} zł/USD • masz ${e.usd} USD`,u.classList.toggle("missing",e.usd<t.tradeQty));const h=ve("cust-warning");h&&(h.classList.remove("hidden"),h.textContent="Wymiana waluty podnosi podejrzenie milicji. Kurs ważny tylko przy Bronku.");const _=s.querySelector(".cust-actions");_&&_.classList.add("hidden");const f=ve("currency-actions");f&&f.classList.remove("hidden");const x=ve("btn-usd-buy");x&&(x.disabled=a||e.cash<t.usdSellRate*t.tradeQty,x.textContent=`Kup ${t.tradeQty} USD`);const p=ve("btn-usd-sell");p&&(p.disabled=a||e.usd<t.tradeQty,p.textContent=`Sprzedaj ${t.tradeQty} USD`);const g=ve("btn-usd-refuse");g&&(g.disabled=a);const y=ve("currency-note");y&&(y.textContent=`Bronek kupuje po ${t.usdBuyRate} zł/USD, sprzedaje po ${t.usdSellRate} zł/USD.`),this._patienceLevel="",this._syncCardHeight()}}else{const l=Oi[t.itemId];if(!l)return;const c=e.inventory[t.itemId]||0,d=c<t.qty,u=`${t.id}|${c}|${t.qty}|${e.queue.length}|${a?1:0}|${e.upgrades.calc}|${e.rankIndex}`;if(this._cardMode!=="active"||this._custId!==t.id||this._custStatic!==u){this._cardMode="active",this._custId=t.id,this._custStatic=u,i.classList.add("hidden"),s.classList.remove("hidden"),Je("cust-avatar",M_(t)),Je("cust-name",t.name),Je("cust-quote",t.quote),Je("cust-queue",`${e.queue.length} os.`),Je("cust-item",l.name);const h=s.querySelector(".cust-actions");h&&h.classList.remove("hidden");const _=ve("currency-actions");_&&_.classList.add("hidden");const f=ve("cust-icon");f&&(f.textContent=To(l),f.classList.toggle("west",l.tier==="west"));const x=s.querySelector(".want-price-label");x&&(x.textContent=t.qty>1?"Oferta / szt.":"Oferta"),Je("cust-price",$e(t.offer));const p=ve("cust-meta");p&&(p.textContent=`${t.qty} szt. • na stanie: ${c}`,p.classList.toggle("missing",d));const g=ve("cust-warning");g&&(g.classList.toggle("hidden",!d),g.textContent=`Brak towaru: potrzebujesz ${t.qty} szt. „${l.name}”. Przeproś klienta lub zamów dostawę w komputerze.`);const y=ve("btn-sell");y&&(y.disabled=d||a,y.innerHTML=`Sprzedaj <b>${$e(t.offer*t.qty)}</b>`);const E=ve("btn-haggle");if(E){E.disabled=d||a;const T=Math.round(e.haggleChance(t)*100);E.innerHTML=`Targuj się <small>${T}%</small>`}const b=ve("btn-refuse");b&&(b.disabled=a),this._patienceLevel="",this._syncCardHeight()}}const r=Vd(t.patience/t.patienceMax,0,1);Kn("cust-patience",r*100);const o=r>.55?"high":r>.25?"mid":"low";if(o!==this._patienceLevel){this._patienceLevel=o;const l=ve("cust-patience");l&&(l.dataset.level=o)}}_placeBubble(e,t,i,s,a){if(!e)return;if(!a){e.classList.contains("hidden")||e.classList.add("hidden");return}const r=this.world.project(t,i,s,this._proj);if(!r.visible){e.classList.contains("hidden")||e.classList.add("hidden");return}e.classList.remove("hidden"),e.style.transform=`translate(${Math.round(r.x)}px, ${Math.round(r.y)}px) translate(-50%, -100%)`}updateBubbles(){const e=this.game,t=ve("customer-bubble"),i=ve("officer-bubble");if(this.overlay||e.phase!=="play"){this._placeBubble(t,0,0,0,!1),this._placeBubble(i,0,0,0,!1);return}const s=e.activeCustomer;s&&s.mesh?(this._bubbleCustId!==s.id&&(this._bubbleCustId=s.id,t&&(t.textContent=s.quote)),this._placeBubble(t,s.mesh.position.x,2.12,s.mesh.position.z,!0)):this._placeBubble(t,0,0,0,!1);const a=this.world.officerState,r=a.mode==="approach"||a.mode==="wait";this._placeBubble(i,a.x,2.25,a.z,r)}updatePrompt(){const e=this.game,t=ve("hud-prompt");if(!t)return;let i="";if(!this.overlay&&e.phase==="play"&&!e.pendingInspection&&!e.inspection)if(this.nearComputer())i="Otwórz Unitrę Merkury 80";else{const s=e.activeCustomer;if(s){const a=Oi[s.itemId],r=e.inventory[s.itemId]||0;a&&r>=s.qty?i=`Sprzedaj: ${a.name} ×${s.qty} za ${$e(s.offer*s.qty)}`:a&&(i=`Brak towaru: ${a.name} — otwórz komputer (K)`)}}if(i!==this._promptSig){this._promptSig=i;const s=ve("hud-prompt-text");s&&(s.textContent=i),t.classList.toggle("hidden",!i)}}}const k_=document.getElementById("scene");let Ct;try{Ct=new t_(k_)}catch(n){console.error("Nie udało się uruchomić sceny 3D:",n);const e=document.querySelector(".title-lead"),t=document.querySelector(".title-actions");throw e&&(e.innerHTML="<b>Nie udało się uruchomić grafiki 3D w tej przeglądarce.</b> Włącz WebGL lub akcelerację sprzętową i odśwież stronę. Gra potrzebuje WebGL 2, żeby narysować targowisko."),t&&(t.style.display="none"),n}const Ut=new g_,Wd=new y_,Ti=new D_({game:Ut,audio:Wd,world:Ct}),ts=new Set;Ut.on("customer:spawn",n=>{ts.add(n),Ct.spawnCustomer(n)});function $d(){for(const n of ts)Ct.removeCustomer(n);ts.clear()}Ut.on("game:start",()=>{$d(),Ct.resetOfficer(),Ct.player.x=.35,Ct.player.z=1.32,Ct.player.yaw=0,Ct.player.mesh.position.set(Ct.player.x,0,Ct.player.z)});Ut.on("day:start",()=>Ct.resetOfficer());Ut.on("day:next",()=>$d());const Ka=new Set,N_=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"]);window.addEventListener("keydown",n=>{if(!(Ti.isBlocking()||Ut.phase!=="play")){if(n.code==="KeyK"){n.preventDefault(),n.repeat||Ti.openComputer();return}if(n.code==="KeyE"){n.preventDefault(),n.repeat||Ti.interact();return}if(n.code==="KeyP"){n.preventDefault(),n.repeat||Ti.togglePause();return}N_.has(n.code)&&n.preventDefault(),Ka.add(n.code)}});window.addEventListener("keyup",n=>{Ka.delete(n.code)});window.addEventListener("blur",()=>{Ka.clear(),Ti.resetJoystick()});document.addEventListener("visibilitychange",()=>{document.hidden&&Ka.clear()});let kc=performance.now(),Xd=0;function qd(n){requestAnimationFrame(qd);const e=Math.min(.1,Math.max(0,(n-kc)/1e3));kc=n,Xd+=1;const t=Ti.isBlocking();Ut.phase==="play"&&!Ut.paused&&!t&&Ut.update(e),Ut.pendingInspection&&Ct.isOfficerAtStall()&&!Ut.inspection&&!t&&Ut.openInspection();const a=t&&(Ti.overlay.type==="inspection"||Ti.overlay.type==="inspectionResult")||!!Ut.inspection||!!Ut.pendingInspection&&Ct.isOfficerAtStall(),r=Ut.phase==="title"?"title":a?"inspect":"play",o={x:0,z:0,run:!1};Ct.update(e,{mode:r,move:o,customers:Array.from(ts)});for(const l of Array.from(ts))l.leaving&&l.arrivedExit&&(Ct.removeCustomer(l),ts.delete(l));Ti.tick(e)}requestAnimationFrame(qd);window.__targowisko={game:Ut,world:Ct,ui:Ti,audio:Wd,get frames(){return Xd}};
