(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Eo="188",$u=0,rl=1,Yu=2,Mr=1,Pc=2,Ts=3,ii=0,Wt=1,_n=2,Ji=0,Cs=1,al=2,ol=3,ll=4,Ku=5,ji=100,Zu=101,ju=102,Ju=103,Qu=104,ed=200,td=201,nd=202,id=203,Lc=204,Ic=205,sd=206,rd=207,ad=208,od=209,ld=210,cd=211,ud=212,dd=213,hd=214,Da=0,Na=1,Ua=2,Ls=3,za=4,Oa=5,Fa=6,ka=7,Dc=0,fd=1,pd=2,Wn=0,Nc=1,Uc=2,zc=3,To=4,Oc=5,Fc=6,kc=7,Bc=300,si=301,Si=302,br=303,Er=304,_i=1e3,Hn=1001,Ba=1002,mt=1003,Kr=1004,cl=1005,$t=1006,md=1007,ns=1008,jt=1009,Gc=1010,Hc=1011,Is=1012,wo=1013,Ln=1014,Jt=1015,In=1016,Ao=1017,Ro=1018,is=1020,Vc=35902,Wc=35899,Xc=1021,qc=1022,An=1023,$n=1026,Bn=1027,Co=1028,Po=1029,yi=1030,Lo=1031,Io=1033,Tr=33776,wr=33777,Ar=33778,Rr=33779,Ga=35840,Ha=35841,Va=35842,Wa=35843,Xa=36196,qa=37492,$a=37496,Ya=37488,Ka=37489,Lr=37490,Za=37491,ja=37808,Ja=37809,Qa=37810,eo=37811,to=37812,no=37813,io=37814,so=37815,ro=37816,ao=37817,oo=37818,lo=37819,co=37820,uo=37821,ho=36492,fo=36494,po=36495,mo=36283,go=36284,Ir=36285,_o=36286,gd=3200,xo=0,_d=1,ni="",qt="srgb",Dr="srgb-linear",Nr="linear",nt="srgb",Zr=7680,xd=519,vd=512,Sd=513,yd=514,$c=515,Md=516,bd=517,Yc=518,Kc=519,Zc=35044,ul="300 es",xn=2e3,Ds=2001;function Ed(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Td(){const i=Ur("canvas");return i.style.display="block",i}const dl={};function zr(...i){const e="THREE."+i.shift();console.log(e,...i)}function jc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=jc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=jc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vn(...i){const e=i.join(" ");e in dl||(dl[e]=!0,Ue(...i))}function wd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ad={[Da]:Da,[Ua]:Fa,[za]:za,[Ls]:Oa,[Na]:Na,[Fa]:Ua,[ka]:ka,[Oa]:Ls};class Mi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jr=Math.PI/180,vo=180/Math.PI;function bi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Rd(i,e){return(i%e+e)%e}function Jr(i,e,t){return(1-t)*i+t*e}function So(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jc(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Wr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qc(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Wr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Wo=class Wo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wo.prototype.isVector2=!0;let De=Wo;class Ei{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],_=r[a+1],m=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==_||u!==m){let f=l*h+c*_+u*m+d*v;f<0&&(h=-h,_=-_,m=-m,v=-v,f=-f);let g=1-o;if(f<.9995){const x=Math.acos(f),T=Math.sin(x);g=Math.sin(g*x)/T,o=Math.sin(o*x)/T,l=l*g+h*o,c=c*g+_*o,u=u*g+m*o,d=d*g+v*o}else{l=l*g+h*o,c=c*g+_*o,u=u*g+m*o,d=d*g+v*o;const x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],_=r[a+2],m=r[a+3];return e[t]=o*m+u*d+l*_-c*h,e[t+1]=l*m+u*h+c*d-o*_,e[t+2]=c*m+u*_+o*h-l*d,e[t+3]=u*m-o*d-l*h-c*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),_=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*_*m,this._y=c*_*d-h*u*m,this._z=c*u*m+h*_*d,this._w=c*u*d-h*_*m;break;case"YXZ":this._x=h*u*d+c*_*m,this._y=c*_*d-h*u*m,this._z=c*u*m-h*_*d,this._w=c*u*d+h*_*m;break;case"ZXY":this._x=h*u*d-c*_*m,this._y=c*_*d+h*u*m,this._z=c*u*m+h*_*d,this._w=c*u*d-h*_*m;break;case"ZYX":this._x=h*u*d-c*_*m,this._y=c*_*d+h*u*m,this._z=c*u*m-h*_*d,this._w=c*u*d+h*_*m;break;case"YZX":this._x=h*u*d+c*_*m,this._y=c*_*d+h*u*m,this._z=c*u*m-h*_*d,this._w=c*u*d-h*_*m;break;case"XZY":this._x=h*u*d-c*_*m,this._y=c*_*d-h*u*m,this._z=c*u*m+h*_*d,this._w=c*u*d+h*_*m;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const _=.5/Math.sqrt(h+1);this._w=.25/_,this._x=(u-l)*_,this._y=(r-c)*_,this._z=(a-s)*_}else if(n>o&&n>d){const _=2*Math.sqrt(1+n-o-d);this._w=(u-l)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+c)/_}else if(o>d){const _=2*Math.sqrt(1+o-n-d);this._w=(r-c)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(l+u)/_}else{const _=2*Math.sqrt(1+d-n-o);this._w=(a-s)/_,this._x=(r+c)/_,this._y=(l+u)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Xo=class Xo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qr.copy(this).projectOnVector(e),this.sub(Qr)}reflect(e){return this.sub(Qr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xo.prototype.isVector3=!0;let z=Xo;const Qr=new z,hl=new Ei,qo=class qo{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],_=n[5],m=n[8],v=s[0],f=s[3],g=s[6],x=s[1],T=s[4],b=s[7],w=s[2],y=s[5],p=s[8];return r[0]=a*v+o*x+l*w,r[3]=a*f+o*T+l*y,r[6]=a*g+o*b+l*p,r[1]=c*v+u*x+d*w,r[4]=c*f+u*T+d*y,r[7]=c*g+u*b+d*p,r[2]=h*v+_*x+m*w,r[5]=h*f+_*T+m*y,r[8]=h*g+_*b+m*p,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,_=c*r-a*l,m=t*d+n*h+s*_;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=d*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=_*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ea.makeScale(e,t)),this}rotate(e){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ea.makeRotation(-e)),this}translate(e,t){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};qo.prototype.isMatrix3=!0;let Oe=qo;const ea=new Oe,fl=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pl=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cd(){const i={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===nt&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nt&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dr]:{primaries:e,whitePoint:n,transfer:Nr,toXYZ:fl,fromXYZ:pl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:fl,fromXYZ:pl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}const Ke=Cd();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ci;class Pd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ci===void 0&&(Ci=Ur("canvas")),Ci.width=e.width,Ci.height=e.height;const s=Ci.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ci}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ur("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ld=0;class Do{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ta(s[a].image)):r.push(ta(s[a]))}else r=ta(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}let Id=0;const na=new z;class Ft extends Mi{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,n=Hn,s=Hn,r=$t,a=ns,o=An,l=jt,c=Ft.DEFAULT_ANISOTROPY,u=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=bi(),this.name="",this.source=new Do(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(na).x}get height(){return this.source.getSize(na).y}get depth(){return this.source.getSize(na).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=Bc;Ft.DEFAULT_ANISOTROPY=1;const $o=class $o{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=$e(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],_=l[5],m=l[9],v=l[2],f=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(m+f)<.1&&Math.abs(c+_+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,b=(_+1)/2,w=(g+1)/2,y=(u+h)/4,p=(d+v)/4,S=(m+f)/4;return T>b&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=y/n,r=p/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=y/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=p/r,s=S/r),this.set(n,s,r,t),this}let x=Math.sqrt((f-m)*(f-m)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(f-m)/x,this.y=(d-v)/x,this.z=(h-u)/x,this.w=Math.acos((c+_+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$o.prototype.isVector4=!0;let lt=$o;class Dd extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ft({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Do(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends Dd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class eu extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nd extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Vr=class Vr{constructor(e,t,n,s,r,a,o,l,c,u,d,h,_,m,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,_,m,v,f)}set(e,t,n,s,r,a,o,l,c,u,d,h,_,m,v,f){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=_,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Pi.setFromMatrixColumn(e,0).length(),r=1/Pi.setFromMatrixColumn(e,1).length(),a=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,_=a*d,m=o*u,v=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=_+m*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=m+_*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,_=l*d,m=c*u,v=c*d;t[0]=h+v*o,t[4]=m*o-_,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=_*o-m,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,_=l*d,m=c*u,v=c*d;t[0]=h-v*o,t[4]=-a*d,t[8]=m+_*o,t[1]=_+m*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,_=a*d,m=o*u,v=o*d;t[0]=l*u,t[4]=m*c-_,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=_*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,_=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=v-h*d,t[8]=m*d+_,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=_*d+m,t[10]=h-v*d}else if(e.order==="XZY"){const h=a*l,_=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+v,t[5]=a*u,t[9]=_*d-m,t[2]=m*d-_,t[6]=o*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ud,e,zd)}lookAt(e,t,n){const s=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Zn.crossVectors(n,Kt),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Zn.crossVectors(n,Kt)),Zn.normalize(),Bs.crossVectors(Kt,Zn),s[0]=Zn.x,s[4]=Bs.x,s[8]=Kt.x,s[1]=Zn.y,s[5]=Bs.y,s[9]=Kt.y,s[2]=Zn.z,s[6]=Bs.z,s[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],_=n[13],m=n[2],v=n[6],f=n[10],g=n[14],x=n[3],T=n[7],b=n[11],w=n[15],y=s[0],p=s[4],S=s[8],C=s[12],R=s[1],N=s[5],I=s[9],L=s[13],G=s[2],H=s[6],J=s[10],k=s[14],Q=s[3],X=s[7],q=s[11],ae=s[15];return r[0]=a*y+o*R+l*G+c*Q,r[4]=a*p+o*N+l*H+c*X,r[8]=a*S+o*I+l*J+c*q,r[12]=a*C+o*L+l*k+c*ae,r[1]=u*y+d*R+h*G+_*Q,r[5]=u*p+d*N+h*H+_*X,r[9]=u*S+d*I+h*J+_*q,r[13]=u*C+d*L+h*k+_*ae,r[2]=m*y+v*R+f*G+g*Q,r[6]=m*p+v*N+f*H+g*X,r[10]=m*S+v*I+f*J+g*q,r[14]=m*C+v*L+f*k+g*ae,r[3]=x*y+T*R+b*G+w*Q,r[7]=x*p+T*N+b*H+w*X,r[11]=x*S+T*I+b*J+w*q,r[15]=x*C+T*L+b*k+w*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],_=e[14],m=e[3],v=e[7],f=e[11],g=e[15],x=l*_-c*h,T=o*_-c*d,b=o*h-l*d,w=a*_-c*u,y=a*h-l*u,p=a*d-o*u;return t*(v*x-f*T+g*b)-n*(m*x-f*w+g*y)+s*(m*T-v*w+g*p)-r*(m*b-v*y+f*p)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],_=e[11],m=e[12],v=e[13],f=e[14],g=e[15],x=t*o-n*a,T=t*l-s*a,b=t*c-r*a,w=n*l-s*o,y=n*c-r*o,p=s*c-r*l,S=u*v-d*m,C=u*f-h*m,R=u*g-_*m,N=d*f-h*v,I=d*g-_*v,L=h*g-_*f,G=x*L-T*I+b*N+w*R-y*C+p*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/G;return e[0]=(o*L-l*I+c*N)*H,e[1]=(s*I-n*L-r*N)*H,e[2]=(v*p-f*y+g*w)*H,e[3]=(h*y-d*p-_*w)*H,e[4]=(l*R-a*L-c*C)*H,e[5]=(t*L-s*R+r*C)*H,e[6]=(f*b-m*p-g*T)*H,e[7]=(u*p-h*b+_*T)*H,e[8]=(a*I-o*R+c*S)*H,e[9]=(n*R-t*I-r*S)*H,e[10]=(m*y-v*b+g*x)*H,e[11]=(d*b-u*y-_*x)*H,e[12]=(o*C-a*N-l*S)*H,e[13]=(t*N-n*C+s*S)*H,e[14]=(v*T-m*w-f*x)*H,e[15]=(u*w-d*T+h*x)*H,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,_=r*u,m=r*d,v=a*u,f=a*d,g=o*d,x=l*c,T=l*u,b=l*d,w=n.x,y=n.y,p=n.z;return s[0]=(1-(v+g))*w,s[1]=(_+b)*w,s[2]=(m-T)*w,s[3]=0,s[4]=(_-b)*y,s[5]=(1-(h+g))*y,s[6]=(f+x)*y,s[7]=0,s[8]=(m+T)*p,s[9]=(f-x)*p,s[10]=(1-(h+v))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Pi.set(s[0],s[1],s[2]).length();const o=Pi.set(s[4],s[5],s[6]).length(),l=Pi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hn.copy(this);const c=1/a,u=1/o,d=1/l;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=u,hn.elements[5]*=u,hn.elements[6]*=u,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,t.setFromRotationMatrix(hn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=xn,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),_=(n+s)/(n-s);let m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===xn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ds)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=xn,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),_=-(n+s)/(n-s);let m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===xn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ds)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=_,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Vr.prototype.isMatrix4=!0;let et=Vr;const Pi=new z,hn=new et,Ud=new z(0,0,0),zd=new z(1,1,1),Zn=new z,Bs=new z,Kt=new z,ml=new et,gl=new Ei;class Yn{constructor(e=0,t=0,n=0,s=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,_),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,_),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ml.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ml,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gl.setFromEuler(this),this.setFromQuaternion(gl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class tu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Od=0;const _l=new z,Li=new Ei,Nn=new et,Gs=new z,ds=new z,Fd=new z,kd=new Ei,xl=new z(1,0,0),vl=new z(0,1,0),Sl=new z(0,0,1),yl={type:"added"},Bd={type:"removed"},Ii={type:"childadded",child:null},ia={type:"childremoved",child:null};let sa=!0,ra=!0;class It extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new z,t=new Yn,n=new Ei,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new Oe}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=sa,this.matrixWorldAutoUpdate=ra,this.matrixWorldNeedsUpdate=!1,this.layers=new tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(xl,e)}rotateY(e){return this.rotateOnAxis(vl,e)}rotateZ(e){return this.rotateOnAxis(Sl,e)}translateOnAxis(e,t){return _l.copy(e).applyQuaternion(this.quaternion),this.position.add(_l.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xl,e)}translateY(e){return this.translateOnAxis(vl,e)}translateZ(e){return this.translateOnAxis(Sl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gs.copy(e):Gs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(ds,Gs,this.up):Nn.lookAt(Gs,ds,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(Nn),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bd),ia.child=e,this.dispatchEvent(ia),ia.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,Fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,kd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),_=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),_.length>0&&(n.animations=_),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ra}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ra=e}}It.DEFAULT_UP=new z(0,1,0);class Lt extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gd={type:"move"};class aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const f=t.getJointPose(v,n),g=this._getHandJoint(c,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),_=.02,m=.005;c.inputState.pinching&&h>_+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=_-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},ui={h:0,s:0,l:0};function oa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=Rd(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=oa(a,r,e+1/3),this.g=oa(a,r,e),this.b=oa(a,r,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){const n=nu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return Ke.workingToColorSpace(Ot.copy(this),e),Math.round($e(Ot.r*255,0,255))*65536+Math.round($e(Ot.g*255,0,255))*256+Math.round($e(Ot.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Ot.copy(this),t);const n=Ot.r,s=Ot.g,r=Ot.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=qt){Ke.workingToColorSpace(Ot.copy(this),e);const t=Ot.r,n=Ot.g,s=Ot.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fn),this.setHSL(fn.h+e,fn.s+t,fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fn),e.getHSL(ui),fn.s===0&&(fn.h=ui.h),ui.s===0&&(ui.h=fn.h);const n=Jr(fn.h,ui.h,t),s=Jr(fn.s,ui.s,t),r=Jr(fn.l,ui.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new ke;ke.NAMES=nu;class No{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new No(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Hd extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const pn=new z,Un=new z,la=new z,zn=new z,Di=new z,Ni=new z,Ml=new z,ca=new z,ua=new z,da=new z,ha=new lt,fa=new lt,pa=new lt;class Gn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pn.subVectors(e,t),s.cross(pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pn.subVectors(s,t),Un.subVectors(n,t),la.subVectors(e,t);const a=pn.dot(pn),o=pn.dot(Un),l=pn.dot(la),c=Un.dot(Un),u=Un.dot(la),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,_=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-_-m,m,_)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ha.setScalar(0),fa.setScalar(0),pa.setScalar(0),ha.fromBufferAttribute(e,t),fa.fromBufferAttribute(e,n),pa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ha,r.x),a.addScaledVector(fa,r.y),a.addScaledVector(pa,r.z),a}static isFrontFacing(e,t,n,s){return pn.subVectors(n,t),Un.subVectors(e,t),pn.cross(Un).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),pn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Gn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Di.subVectors(s,n),Ni.subVectors(r,n),ca.subVectors(e,n);const l=Di.dot(ca),c=Ni.dot(ca);if(l<=0&&c<=0)return t.copy(n);ua.subVectors(e,s);const u=Di.dot(ua),d=Ni.dot(ua);if(u>=0&&d<=u)return t.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Di,a);da.subVectors(e,r);const _=Di.dot(da),m=Ni.dot(da);if(m>=0&&_<=m)return t.copy(r);const v=_*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Ni,o);const f=u*m-_*d;if(f<=0&&d-u>=0&&_-m>=0)return Ml.subVectors(r,s),o=(d-u)/(d-u+(_-m)),t.copy(s).addScaledVector(Ml,o);const g=1/(f+v+h);return a=v*g,o=h*g,t.copy(n).addScaledVector(Di,a).addScaledVector(Ni,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ti{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(e.matrixWorld),this.union(Hs)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(hs),Vs.subVectors(this.max,hs),Ui.subVectors(e.a,hs),zi.subVectors(e.b,hs),Oi.subVectors(e.c,hs),!ma(Vd,Ui,zi,Oi,Vs)))return!1;jn.subVectors(zi,Ui),Jn.subVectors(Oi,zi),di.subVectors(Ui,Oi);let t=[0,-jn.z,jn.y,0,-Jn.z,Jn.y,0,-di.z,di.y,jn.z,0,-jn.x,Jn.z,0,-Jn.x,di.z,0,-di.x,-jn.y,jn.x,0,-Jn.y,Jn.x,0,-di.y,di.x,0];return ma(t,Ui,zi,Oi,Vs)?(Ws.crossVectors(jn,Jn),t=[Ws.x,Ws.y,Ws.z],ma(t,Ui,zi,Oi,Vs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const On=[new z,new z,new z,new z,new z,new z,new z,new z],mn=new z,Hs=new Ti,Ui=new z,zi=new z,Oi=new z,jn=new z,Jn=new z,di=new z,hs=new z,Vs=new z,Ws=new z,hi=new z,Vd=[1,0,0,0,1,0,0,0,1];function ma(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hi.fromArray(i,r);const o=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=e.dot(hi),c=t.dot(hi),u=n.dot(hi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const St=new z,Xs=new De;let Wd=0;class vn extends Mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zc,this.updateRanges=[],this.gpuType=Jt,this.version=0,this._normalizationScale=e!==void 0?Wr(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xs.fromBufferAttribute(this,t),Xs.applyMatrix3(e),this.setXY(t,Xs.x,Xs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qc(e,this.array)}}class iu extends vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class su extends vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends vn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Xd=new Ti,fs=new z,ga=new z;class wi{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Xd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);const t=fs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(ga)),this.expandByPoint(fs.copy(e.center).sub(ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let qd=0;const an=new et,_a=new It,Fi=new z,Zt=new Ti,ps=new Ti,Mn=new z,qs=new z,$s=new z;class Dt extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ed(e)?su:iu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return _a.lookAt(e),_a.updateMatrix(),this.applyMatrix4(_a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(qs.addVectors(this.boundingBox.min,Zt.min),$s.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(qs),this.boundingBox.expandByPoint($s)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(qs.addVectors(Zt.min,ps.min),$s.addVectors(Zt.max,ps.max),Zt.expandByPoint(qs),Zt.expandByPoint($s)):(Zt.expandByPoint(ps.min),Zt.expandByPoint(ps.max))}Zt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Mn.fromBufferAttribute(o,c),l&&(Fi.fromBufferAttribute(e,c),Mn.add(Fi)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new z,l[C]=new z;const u=new z,d=new z,h=new z,_=new De,m=new De,v=new De,f=new z,g=new z;function x(C,R,N){c[C]=c[R]=c[N]=1,u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,N),_.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,N),d.sub(u),h.sub(u),m.sub(_),v.sub(_);const I=1/(m.x*v.y-v.x*m.y);isFinite(I)&&(f.copy(d).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(I),g.copy(h).multiplyScalar(m.x).addScaledVector(d,-v.x).multiplyScalar(I),o[C].add(f),o[R].add(f),o[N].add(f),l[C].add(g),l[R].add(g),l[N].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let C=0,R=T.length;C<R;++C){const N=T[C],I=N.start,L=N.count;for(let G=I,H=Math.min(e.count,I+L);G<H;G+=3)x(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const b=new z,w=new z,y=new z,p=new z;function S(C){y.fromBufferAttribute(s,C),p.copy(y);const R=o[C];b.copy(R),b.sub(y.multiplyScalar(y.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),w.crossVectors(p,R);const I=w.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,I)}for(let C=0,R=n.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,_=n.count;h<_;h++)n.setXYZ(h,0,0,0);const s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,d=new z;if(e)for(let h=0,_=e.count;h<_;h+=3){const m=e.getX(h+0),v=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,_=t.count;h<_;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let _=0,m=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?_=l[v]*o.data.stride+o.offset:_=l[v]*u;for(let g=0;g<u;g++)h[m++]=c[_++]}return new vn(h,u,d)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Dt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],_=e(h,n);l.push(_)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const _=c[d];u.push(_.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,_=d.length;h<_;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $d{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zc,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=bl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=bl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function bl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Gt=new z;class Or{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Wr(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Or(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qc(e,this.data.array)}}const xa=new z,Yd=new z,Kd=new Oe;class ti{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=xa.subVectors(n,t).cross(Yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(xa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Kd.getNormalMatrix(e),s=this.coplanarPoint(xa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Zd=0;class ai extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=Cs,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Ic,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zr,this.stencilZFail=Zr,this.stencilZPass=Zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ru extends ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ki;const ms=new z,Bi=new z,Gi=new z,Hi=new De,gs=new De,au=new et,Ys=new z,_s=new z,Ks=new z,El=new De,va=new De,Tl=new De;class jd extends It{constructor(e=new ru){if(super(),this.isSprite=!0,this.type="Sprite",ki===void 0){ki=new Dt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $d(t,5);ki.setIndex([0,1,2,0,2,3]),ki.setAttribute("position",new Or(n,3,0,!1)),ki.setAttribute("uv",new Or(n,2,3,!1))}this.geometry=ki,this.material=e,this.center=new De(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bi.setFromMatrixScale(this.matrixWorld),au.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bi.multiplyScalar(-Gi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Zs(Ys.set(-.5,-.5,0),Gi,a,Bi,s,r),Zs(_s.set(.5,-.5,0),Gi,a,Bi,s,r),Zs(Ks.set(.5,.5,0),Gi,a,Bi,s,r),El.set(0,0),va.set(1,0),Tl.set(1,1);let o=e.ray.intersectTriangle(Ys,_s,Ks,!1,ms);if(o===null&&(Zs(_s.set(-.5,.5,0),Gi,a,Bi,s,r),va.set(0,1),o=e.ray.intersectTriangle(Ys,Ks,_s,!1,ms),o===null))return;const l=e.ray.origin.distanceTo(ms);l<e.near||l>e.far||t.push({distance:l,point:ms.clone(),uv:Gn.getInterpolation(ms,Ys,_s,Ks,El,va,Tl,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Zs(i,e,t,n,s,r){Hi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(gs.x=r*Hi.x-s*Hi.y,gs.y=s*Hi.x+r*Hi.y):gs.copy(Hi),i.copy(e),i.x+=gs.x,i.y+=gs.y,i.applyMatrix4(au)}const Fn=new z,Sa=new z,js=new z,Js=new z;class Uo{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sa.copy(e).add(t).multiplyScalar(.5),js.copy(t).sub(e).normalize(),Js.copy(this.origin).sub(Sa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(js),o=Js.dot(this.direction),l=-Js.dot(js),c=Js.lengthSq(),u=Math.abs(1-a*a);let d,h,_,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){const v=1/u;d*=v,h*=v,_=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),_=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),_=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),_=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),_=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),_=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),_=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Sa).addScaledVector(js,h),_}intersectSphere(e,t){if(e.radius<0)return null;Fn.subVectors(e.center,this.origin);const n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,_=e.z-a.z,m=t.x-a.x,v=t.y-a.y,f=t.z-a.z,g=n.x-a.x,x=n.y-a.y,T=n.z-a.z,b=Math.abs(l),w=Math.abs(c),y=Math.abs(u);let p,S,C,R,N,I,L,G,H,J,k,Q;if(b>=w&&b>=y?(C=l,I=d,H=m,Q=g,l>=0?(p=c,S=u,R=h,N=_,L=v,G=f,J=x,k=T):(p=u,S=c,R=_,N=h,L=f,G=v,J=T,k=x)):w>=y?(C=c,I=h,H=v,Q=x,c>=0?(p=u,S=l,R=_,N=d,L=f,G=m,J=T,k=g):(p=l,S=u,R=d,N=_,L=m,G=f,J=g,k=T)):(C=u,I=_,H=f,Q=T,u>=0?(p=l,S=c,R=d,N=h,L=m,G=v,J=g,k=x):(p=c,S=l,R=h,N=d,L=v,G=m,J=x,k=g)),C===0)return null;const X=p/C,q=S/C,ae=1/C,ve=R-X*I,Ne=N-q*I,Z=L-X*H,me=G-q*H,ye=J-X*Q,Re=k-q*Q,ge=ye*me-Re*Z,Fe=ve*Re-Ne*ye,xt=Z*Ne-me*ve;if(s){if(ge<0||Fe<0||xt<0)return null}else if((ge<0||Fe<0||xt<0)&&(ge>0||Fe>0||xt>0))return null;const Ce=ge+Fe+xt;if(Ce===0)return null;const tt=ae*(ge*I+Fe*H+xt*Q);return(Ce>0?tt<0:tt>0)?null:this.at(tt/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zs extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wl=new et,fi=new Uo,Qs=new wi,Al=new z,er=new z,tr=new z,nr=new z,Rl=new z,Cl=new z,Pl=new z,ir=new De,sr=new De,rr=new De,ya=new lt,ar=new lt,Ll=new z,or=new z;class gt extends It{constructor(e=new Dt,t=new zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){ar.setScalar(0);for(let c=0,u=a.length;c<u;c++){const d=l[c];d!==0&&(ya.fromBufferAttribute(a[c],t),o?ar.addScaledVector(ya,d):ar.addScaledVector(ya.sub(n),d))}n.add(ar)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(r),fi.copy(e.ray).recast(e.near),!(Qs.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Qs,Al)===null||fi.origin.distanceToSquared(Al)>(e.far-e.near)**2))&&(wl.copy(r).invert(),fi.copy(e.ray).applyMatrix4(wl),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,_=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){const f=h[m],g=a[f.materialIndex],x=Math.max(f.start,_.start),T=Math.min(o.count,Math.min(f.start+f.count,_.start+_.count));for(let b=x,w=T;b<w;b+=3){const y=o.getX(b),p=o.getX(b+1),S=o.getX(b+2);s=lr(this,g,e,n,c,u,d,y,p,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const m=Math.max(0,_.start),v=Math.min(o.count,_.start+_.count);for(let f=m,g=v;f<g;f+=3){const x=o.getX(f),T=o.getX(f+1),b=o.getX(f+2);s=lr(this,a,e,n,c,u,d,x,T,b),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){const f=h[m],g=a[f.materialIndex],x=Math.max(f.start,_.start),T=Math.min(l.count,Math.min(f.start+f.count,_.start+_.count));for(let b=x,w=T;b<w;b+=3){const y=b,p=b+1,S=b+2;s=lr(this,g,e,n,c,u,d,y,p,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const m=Math.max(0,_.start),v=Math.min(l.count,_.start+_.count);for(let f=m,g=v;f<g;f+=3){const x=f,T=f+1,b=f+2;s=lr(this,a,e,n,c,u,d,x,T,b),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}}function Jd(i,e,t,n,s,r,a,o){let l;if(e.side===Wt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ii,o),l===null)return null;or.copy(o),or.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(or);return c<t.near||c>t.far?null:{distance:c,point:or.clone(),object:i}}function lr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,er),i.getVertexAttribute("position",l,tr),i.getVertexAttribute("position",c,nr);const u=Jd(i,e,t,n,er,tr,nr,Ll);if(u){const d=new z;Gn.getBarycoord(Ll,er,tr,nr,d),s&&(i.getVertexAttribute("uv",o,ir),i.getVertexAttribute("uv",l,sr),i.getVertexAttribute("uv",c,rr),u.uv=new De().addScaledVector(ir,d.x).addScaledVector(sr,d.y).addScaledVector(rr,d.z)),r&&(i.getVertexAttribute("uv1",o,ir),i.getVertexAttribute("uv1",l,sr),i.getVertexAttribute("uv1",c,rr),u.uv1=new De().addScaledVector(ir,d.x).addScaledVector(sr,d.y).addScaledVector(rr,d.z)),a&&(i.getVertexAttribute("normal",o,Rl),i.getVertexAttribute("normal",l,Cl),i.getVertexAttribute("normal",c,Pl),u.normal=new z().addScaledVector(Rl,d.x).addScaledVector(Cl,d.y).addScaledVector(Pl,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new z,materialIndex:0};Gn.getNormal(er,tr,nr,h.normal),u.face=h,u.barycoord=d}return u}class ou extends Ft{constructor(e=null,t=1,n=1,s,r,a,o,l,c=mt,u=mt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Il extends vn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Vi=new et,Dl=new et,cr=[],Nl=new Ti,Qd=new et,xs=new gt,vs=new wi;class eh extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Il(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),Nl.copy(e.boundingBox).applyMatrix4(Vi),this.boundingBox.union(Nl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),vs.copy(e.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),e.ray.intersectsSphere(vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vi),Dl.multiplyMatrices(n,Vi),xs.matrixWorld=Dl,xs.raycast(e,cr);for(let a=0,o=cr.length;a<o;a++){const l=cr[a];l.instanceId=r,l.object=this,t.push(l)}cr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ou(new Float32Array(s*this.count),s,this.count,Co,Jt));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const pi=new wi,th=new De(.5,.5),ur=new z;class Ns{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],_=r[7],m=r[8],v=r[9],f=r[10],g=r[11],x=r[12],T=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-a,_-u,g-m,w-x).normalize(),s[1].setComponents(c+a,_+u,g+m,w+x).normalize(),s[2].setComponents(c+o,_+d,g+v,w+T).normalize(),s[3].setComponents(c-o,_-d,g-v,w-T).normalize(),n)s[4].setComponents(l,h,f,b).normalize(),s[5].setComponents(c-l,_-h,g-f,w-b).normalize();else if(s[4].setComponents(c-l,_-h,g-f,w-b).normalize(),t===xn)s[5].setComponents(c+l,_+h,g+f,w+b).normalize();else if(t===Ds)s[5].setComponents(l,h,f,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){pi.center.set(0,0,0);const t=th.distanceTo(e.center);return pi.radius=.7071067811865476+t,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ur.x=s.normal.x>0?e.max.x:e.min.x,ur.y=s.normal.y>0?e.max.y:e.min.y,ur.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ur)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ul=new et;class zo{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Ul.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ns),n[s].setFromProjectionMatrix(Ul,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ns),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new zo().copy(this)}}class lu extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fr=new z,kr=new z,zl=new et,Ss=new Uo,dr=new wi,Ma=new z,Ol=new z;class nh extends It{constructor(e=new Dt,t=new lu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Fr.fromBufferAttribute(t,s-1),kr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Fr.distanceTo(kr);e.setAttribute("lineDistance",new _t(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(s),dr.radius+=r,e.ray.intersectsSphere(dr)===!1)return;zl.copy(s).invert(),Ss.copy(e.ray).applyMatrix4(zl);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const _=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=_,f=m-1;v<f;v+=c){const g=u.getX(v),x=u.getX(v+1),T=hr(this,e,Ss,l,g,x,v);T&&t.push(T)}if(this.isLineLoop){const v=u.getX(m-1),f=u.getX(_),g=hr(this,e,Ss,l,v,f,m-1);g&&t.push(g)}}else{const _=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=_,f=m-1;v<f;v+=c){const g=hr(this,e,Ss,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=hr(this,e,Ss,l,m-1,_,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function hr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Fr.fromBufferAttribute(o,s),kr.fromBufferAttribute(o,r),t.distanceSqToSegment(Fr,kr,Ma,Ol)>n)return;Ma.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ma);if(!(c<e.near||c>e.far))return{distance:c,point:Ol.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}class cu extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Fl=new et,yo=new Uo,fr=new wi,pr=new z;class ih extends It{constructor(e=new Dt,t=new cu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(s),fr.radius+=r,e.ray.intersectsSphere(fr)===!1)return;Fl.copy(s).invert(),yo.copy(e.ray).applyMatrix4(Fl);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),_=Math.min(c.count,a.start+a.count);for(let m=h,v=_;m<v;m++){const f=c.getX(m);pr.fromBufferAttribute(d,f),kl(pr,f,l,s,e,t,this)}}else{const h=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let m=h,v=_;m<v;m++)pr.fromBufferAttribute(d,m),kl(pr,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function kl(i,e,t,n,s,r,a){const o=yo.distanceSqToPoint(i);if(o<t){const l=new z;yo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class uu extends Ft{constructor(e=[],t=si,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sh extends Ft{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ss extends Ft{constructor(e,t,n=Ln,s,r,a,o=mt,l=mt,c,u=$n,d=1){if(u!==$n&&u!==Bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Do(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class du extends ss{constructor(e,t=Ln,n=si,s,r,a=mt,o=mt,l,c=$n){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class hu extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ai extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,_=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(d,2));function m(v,f,g,x,T,b,w,y,p,S,C){const R=b/p,N=w/S,I=b/2,L=w/2,G=y/2,H=p+1,J=S+1;let k=0,Q=0;const X=new z;for(let q=0;q<J;q++){const ae=q*N-L;for(let ve=0;ve<H;ve++){const Ne=ve*R-I;X[v]=Ne*x,X[f]=ae*T,X[g]=G,c.push(X.x,X.y,X.z),X[v]=0,X[f]=0,X[g]=y>0?1:-1,u.push(X.x,X.y,X.z),d.push(ve/p),d.push(1-q/S),k+=1}}for(let q=0;q<S;q++)for(let ae=0;ae<p;ae++){const ve=h+ae+H*q,Ne=h+ae+H*(q+1),Z=h+(ae+1)+H*(q+1),me=h+(ae+1)+H*q;l.push(ve,Ne,me),l.push(Ne,Z,me),Q+=6}o.addGroup(_,Q,C),_+=Q,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class os extends Dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],_=[];let m=0;const v=[],f=n/2;let g=0;x(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(_,2));function x(){const b=new z,w=new z;let y=0;const p=(t-e)/n;for(let S=0;S<=r;S++){const C=[],R=S/r,N=R*(t-e)+e;for(let I=0;I<=s;I++){const L=I/s,G=L*l+o,H=Math.sin(G),J=Math.cos(G);w.x=N*H,w.y=-R*n+f,w.z=N*J,d.push(w.x,w.y,w.z),b.set(H,p,J).normalize(),h.push(b.x,b.y,b.z),_.push(L,1-R),C.push(m++)}v.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){const R=v[C][S],N=v[C+1][S],I=v[C+1][S+1],L=v[C][S+1];(e>0||C!==0)&&(u.push(R,N,L),y+=3),(t>0||C!==r-1)&&(u.push(N,I,L),y+=3)}c.addGroup(g,y,0),g+=y}function T(b){const w=m,y=new De,p=new z;let S=0;const C=b===!0?e:t,R=b===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,f*R,0),h.push(0,R,0),_.push(.5,.5),m++;const N=m;for(let I=0;I<=s;I++){const G=I/s*l+o,H=Math.cos(G),J=Math.sin(G);p.x=C*J,p.y=f*R,p.z=C*H,d.push(p.x,p.y,p.z),h.push(0,R,0),y.x=H*.5+.5,y.y=J*.5*R+.5,_.push(y.x,y.y),m++}for(let I=0;I<s;I++){const L=w+I,G=N+I;b===!0?u.push(G,G+1,L):u.push(G+1,G,L),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new os(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Oo extends Dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const T=new z,b=new z,w=new z;for(let y=0;y<t.length;y+=3)_(t[y+0],T),_(t[y+1],b),_(t[y+2],w),l(T,b,w,x)}function l(x,T,b,w){const y=w+1,p=[];for(let S=0;S<=y;S++){p[S]=[];const C=x.clone().lerp(b,S/y),R=T.clone().lerp(b,S/y),N=y-S;for(let I=0;I<=N;I++)I===0&&S===y?p[S][I]=C:p[S][I]=C.clone().lerp(R,I/N)}for(let S=0;S<y;S++)for(let C=0;C<2*(y-S)-1;C++){const R=Math.floor(C/2);C%2===0?(h(p[S][R+1]),h(p[S+1][R]),h(p[S][R])):(h(p[S][R+1]),h(p[S+1][R+1]),h(p[S+1][R]))}}function c(x){const T=new z;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(x),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function u(){const x=new z;for(let T=0;T<r.length;T+=3){x.x=r[T+0],x.y=r[T+1],x.z=r[T+2];const b=f(x)/2/Math.PI+.5,w=g(x)/Math.PI+.5;a.push(b,1-w)}m(),d()}function d(){for(let x=0;x<a.length;x+=6){const T=a[x+0],b=a[x+2],w=a[x+4],y=Math.max(T,b,w),p=Math.min(T,b,w);y>.9&&p<.1&&(T<.2&&(a[x+0]+=1),b<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function _(x,T){const b=x*3;T.x=e[b+0],T.y=e[b+1],T.z=e[b+2]}function m(){const x=new z,T=new z,b=new z,w=new z,y=new De,p=new De,S=new De;for(let C=0,R=0;C<r.length;C+=9,R+=6){x.set(r[C+0],r[C+1],r[C+2]),T.set(r[C+3],r[C+4],r[C+5]),b.set(r[C+6],r[C+7],r[C+8]),y.set(a[R+0],a[R+1]),p.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),w.copy(x).add(T).add(b).divideScalar(3);const N=f(w);v(y,R+0,x,N),v(p,R+2,T,N),v(S,R+4,b,N)}}function v(x,T,b,w){w<0&&x.x===1&&(a[T]=x.x-1),b.x===0&&b.z===0&&(a[T]=w/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oo(e.vertices,e.indices,e.radius,e.detail)}}class Ri extends Oo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ri(e.radius,e.detail)}}class Rn extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,_=[],m=[],v=[],f=[];for(let g=0;g<u;g++){const x=g*h-a;for(let T=0;T<c;T++){const b=T*d-r;m.push(b,-x,0),v.push(0,0,1),f.push(T/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const T=x+c*g,b=x+c*(g+1),w=x+1+c*(g+1),y=x+1+c*g;_.push(T,b,y),_.push(b,w,y)}this.setIndex(_),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Os extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new z,h=new z,_=[],m=[],v=[],f=[];for(let g=0;g<=n;g++){const x=[],T=g/n,b=a+T*o,w=e*Math.cos(b),y=Math.sqrt(e*e-w*w);let p=0;g===0&&a===0?p=.5/t:g===n&&l===Math.PI&&(p=-.5/t);for(let S=0;S<=t;S++){const C=S/t,R=s+C*r;d.x=-y*Math.cos(R),d.y=w,d.z=y*Math.sin(R),m.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),f.push(C+p,1-T),x.push(c++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){const T=u[g][x+1],b=u[g][x],w=u[g+1][x],y=u[g+1][x+1];(g!==0||a>0)&&_.push(T,b,y),(g!==n-1||l<Math.PI)&&_.push(b,w,y)}this.setIndex(_),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Os(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function rs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Bl(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Bl(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ht(i){const e={};for(let t=0;t<i.length;t++){const n=rs(i[t]);for(const s in n)e[s]=n[s]}return e}function Bl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const ah={clone:rs,merge:Ht};var oh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oh,this.fragmentShader=lh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=rh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new De().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ch extends ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Us extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class uh extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dh extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Fo extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class hh extends Fo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ba=new et,Gl=new z,Hl=new z;class pu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=jt,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Gl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gl),Hl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ba,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ds||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ba)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const mr=new z,gr=new Ei,bn=new z;class mu extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mr,gr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mr,gr,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(mr,gr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mr,gr,bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Qn=new z,Vl=new De,Wl=new De;class ln extends mu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,Vl,Wl),t.subVectors(Wl,Vl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class fh extends pu{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}}class ph extends Fo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class gu extends mu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class mh extends pu{constructor(){super(new gu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xl extends Fo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Wi=-90,Xi=1;class ko extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(Wi,Xi,e,t);s.layers=this.layers,this.add(s);const r=new ln(Wi,Xi,e,t);r.layers=this.layers,this.add(r);const a=new ln(Wi,Xi,e,t);a.layers=this.layers,this.add(a);const o=new ln(Wi,Xi,e,t);o.layers=this.layers,this.add(o);const l=new ln(Wi,Xi,e,t);l.layers=this.layers,this.add(l);const c=new ln(Wi,Xi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,_),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class gh extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function ql(i,e,t,n){const s=_h(n);switch(t){case Xc:return i*e;case Co:return i*e/s.components*s.byteLength;case Po:return i*e/s.components*s.byteLength;case yi:return i*e*2/s.components*s.byteLength;case Lo:return i*e*2/s.components*s.byteLength;case qc:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case Io:return i*e*4/s.components*s.byteLength;case Tr:case wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ar:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:case Wa:return Math.max(i,16)*Math.max(e,8)/4;case Ga:case Va:return Math.max(i,8)*Math.max(e,8)/2;case Xa:case qa:case Ya:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case Lr:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case eo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case to:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case io:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case so:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ro:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case oo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case lo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case co:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ho:case fo:case po:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mo:case go:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ir:case _o:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _h(i){switch(i){case jt:case Gc:return{byteLength:1,components:1};case Is:case Hc:case In:return{byteLength:2,components:1};case Ao:case Ro:return{byteLength:2,components:4};case Ln:case wo:case Jt:return{byteLength:4,components:1};case Vc:case Wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Eo}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Eo);function _u(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function xh(i){const e=new WeakMap;function t(l,c){const u=l.array,d=l.usage,h=u.byteLength,_=i.createBuffer();i.bindBuffer(c,_),i.bufferData(c,u,d),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){const d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let _=0;for(let m=1;m<h.length;m++){const v=h[_],f=h[m];f.start<=v.start+v.count+1?v.count=Math.max(v.count,f.start+f.count-v.start):(++_,h[_]=f)}h.length=_+1;for(let m=0,v=h.length;m<v;m++){const f=h[m];i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var vh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sh=`#ifdef USE_ALPHAHASH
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
#endif`,yh=`#ifdef USE_ALPHAMAP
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
#endif`,Th=`#ifdef USE_AOMAP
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
#endif`,wh=`#ifdef USE_AOMAP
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
#endif`,Fh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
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
#endif`,rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,af=`#ifdef USE_GRADIENTMAP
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,df=`#ifdef USE_ANISOTROPY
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
#endif`,Sf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wf=`#ifdef USE_MAP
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
vec3 nonPerturbedNormal = normal;`,Ff=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kf=`#ifndef FLAT_SHADED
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
}`,rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ap=`#ifdef USE_SKINNING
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
#endif`,up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dp=`#if defined( TONE_MAPPING )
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
}`,Sp=`uniform sampler2D t2D;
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
}`,yp=`varying vec3 vWorldDirection;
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
}`,Tp=`#include <common>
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
}`,wp=`#if DEPTH_PACKING == 3200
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
}`,Fp=`#define MATCAP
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
}`,kp=`#define NORMAL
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
}`,He={alphahash_fragment:vh,alphahash_pars_fragment:Sh,alphamap_fragment:yh,alphamap_pars_fragment:Mh,alphatest_fragment:bh,alphatest_pars_fragment:Eh,aomap_fragment:Th,aomap_pars_fragment:wh,batching_pars_vertex:Ah,batching_vertex:Rh,begin_vertex:Ch,beginnormal_vertex:Ph,bsdfs:Lh,iridescence_fragment:Ih,bumpmap_pars_fragment:Dh,clipping_planes_fragment:Nh,clipping_planes_pars_fragment:Uh,clipping_planes_pars_vertex:zh,clipping_planes_vertex:Oh,color_fragment:Fh,color_pars_fragment:kh,color_pars_vertex:Bh,color_vertex:Gh,common:Hh,defaultnormal_vertex:Vh,displacementmap_pars_vertex:Wh,displacementmap_vertex:Xh,emissivemap_fragment:qh,emissivemap_pars_fragment:$h,colorspace_fragment:Yh,colorspace_pars_fragment:Kh,envmap_fragment:Zh,envmap_common_pars_fragment:jh,envmap_pars_fragment:Jh,envmap_pars_vertex:Qh,envmap_physical_pars_fragment:df,envmap_vertex:ef,fog_vertex:tf,fog_pars_vertex:nf,fog_fragment:sf,fog_pars_fragment:rf,gradientmap_pars_fragment:af,lightmap_pars_fragment:of,lights_lambert_fragment:lf,lights_lambert_pars_fragment:cf,lights_pars_begin:uf,lights_toon_fragment:hf,lights_toon_pars_fragment:ff,lights_phong_fragment:pf,lights_phong_pars_fragment:mf,lights_physical_fragment:gf,lights_physical_pars_fragment:_f,lights_fragment_begin:xf,lights_fragment_maps:vf,lights_fragment_end:Sf,lightprobes_pars_fragment:yf,logdepthbuf_fragment:Mf,logdepthbuf_pars_fragment:bf,logdepthbuf_pars_vertex:Ef,logdepthbuf_vertex:Tf,map_fragment:wf,map_pars_fragment:Af,map_particle_fragment:Rf,map_particle_pars_fragment:Cf,metalnessmap_fragment:Pf,metalnessmap_pars_fragment:Lf,morphinstance_vertex:If,morphcolor_vertex:Df,morphnormal_vertex:Nf,morphtarget_pars_vertex:Uf,morphtarget_vertex:zf,normal_fragment_begin:Of,normal_fragment_maps:Ff,normal_pars_fragment:kf,normal_pars_vertex:Bf,normal_vertex:Gf,normalmap_pars_fragment:Hf,clearcoat_normal_fragment_begin:Vf,clearcoat_normal_fragment_maps:Wf,clearcoat_pars_fragment:Xf,iridescence_pars_fragment:qf,opaque_fragment:$f,packing:Yf,premultiplied_alpha_fragment:Kf,project_vertex:Zf,dithering_fragment:jf,dithering_pars_fragment:Jf,roughnessmap_fragment:Qf,roughnessmap_pars_fragment:ep,shadowmap_pars_fragment:tp,shadowmap_pars_vertex:np,shadowmap_vertex:ip,shadowmask_pars_fragment:sp,skinbase_vertex:rp,skinning_pars_vertex:ap,skinning_vertex:op,skinnormal_vertex:lp,specularmap_fragment:cp,specularmap_pars_fragment:up,tonemapping_fragment:dp,tonemapping_pars_fragment:hp,transmission_fragment:fp,transmission_pars_fragment:pp,uv_pars_fragment:mp,uv_pars_vertex:gp,uv_vertex:_p,worldpos_vertex:xp,background_vert:vp,background_frag:Sp,backgroundCube_vert:yp,backgroundCube_frag:Mp,cube_vert:bp,cube_frag:Ep,depth_vert:Tp,depth_frag:wp,distance_vert:Ap,distance_frag:Rp,equirect_vert:Cp,equirect_frag:Pp,linedashed_vert:Lp,linedashed_frag:Ip,meshbasic_vert:Dp,meshbasic_frag:Np,meshlambert_vert:Up,meshlambert_frag:zp,meshmatcap_vert:Op,meshmatcap_frag:Fp,meshnormal_vert:kp,meshnormal_frag:Bp,meshphong_vert:Gp,meshphong_frag:Hp,meshphysical_vert:Vp,meshphysical_frag:Wp,meshtoon_vert:Xp,meshtoon_frag:qp,points_vert:$p,points_frag:Yp,shadow_vert:Kp,shadow_frag:Zp,sprite_vert:jp,sprite_frag:Jp};class Bo extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new uu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ai(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:Ji});r.uniforms.tEquirect.value=t;const a=new gt(s,r),o=t.minFilter;return t.minFilter===ns&&(t.minFilter=$t),new ko(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class xu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ko(1,10,null),this._boxMesh=new gt(new Ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===si||e.mapping===Si?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$l(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Br(i,e,t){return new Bo(i,{minFilter:ns,generateMipmaps:e,type:In,colorSpace:Dr,depthBuffer:t})}function ls(i,e,t){return new ri({name:i,uniforms:e,vertexShader:He.cube_vert,fragmentShader:t,side:Wt,blending:Ji,depthTest:!1,depthWrite:!1})}function $l(i){return ls(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yl(i){return ls(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Qp=256,Kl=256,e0=512;class t0{constructor(e){this._cubeMapGenerator=new xu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(So(6/r),16),Qp),o=Math.min(2*a,Kl),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Br(a,!1,!1),n.texture.minFilter=$t);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=n0());const h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===si||e.mapping===Si?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(So(s),Kl),e0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Br(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function n0(){return ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const pe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},wn={basic:{uniforms:Ht([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Ht([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Ht([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Ht([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Ht([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new ke(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Ht([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Ht([pe.points,pe.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Ht([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Ht([pe.common,pe.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Ht([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Ht([pe.sprite,pe.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:Ht([pe.common,pe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:Ht([pe.lights,pe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};wn.physical={uniforms:Ht([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const _r={r:0,b:0,g:0},i0=new et,vu=new Oe;vu.set(-1,0,0,0,1,0,0,0,1);function s0(i,e,t,n,s,r){const a=new ke(0);let o=s===!0?0:1,l,c,u=null,d=0,h=null,_=new WeakMap,m=null;function v(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){const p=y.mapping;(p===si||p===Si||p===br||p===Er)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=f(w):y=e.get(y)}return y}function f(w){const y=w.background;let p=_.get(w);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},_.set(w,p));const S=w.backgroundBlurriness;if(p.texture!==y||p.version!==y.pmremVersion||p.blurriness!==S){const C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new t0(i)),p.renderTarget=m.fromTexture(y,S,p.renderTarget),p.texture!==y&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),y.addEventListener("dispose",p.onTextureDispose),p.texture=y),p.version=y.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function g(w){let y=!1;const p=v(w);p===null?T(a,o):p&&p.isColor&&(T(p,1),y=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,y){const p=v(y);p&&p.isCubeTexture?(c===void 0&&(c=new gt(new Ai(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:rs(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(y.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vu),c.material.toneMapped=Ke.getTransfer(p.colorSpace)!==nt,(u!==p||d!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,d=p.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new gt(new Rn(2,2),new ri({name:"BackgroundMaterial",uniforms:rs(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(p.colorSpace)!==nt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||d!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,d=p.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,y){w.getRGB(_r,fu(i)),t.buffers.color.setClear(_r.r,_r.g,_r.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),_=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),o=y,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,T(a,o)},render:g,addToRenderList:x,dispose:b}}function r0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(N,I,L,G,H){let J=!1;const k=d(N,G,L,I);r!==k&&(r=k,c(r.object)),J=_(N,G,L,H),J&&m(N,G,L,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,b(N,I,L,G),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function d(N,I,L,G){const H=G.wireframe===!0;let J=n[I.id];J===void 0&&(J={},n[I.id]=J);const k=N.isInstancedMesh===!0?N.id:0;let Q=J[k];Q===void 0&&(Q={},J[k]=Q);let X=Q[L.id];X===void 0&&(X={},Q[L.id]=X);let q=X[H];return q===void 0&&(q=h(l()),X[H]=q),q}function h(N){const I=[],L=[],G=[];for(let H=0;H<t;H++)I[H]=0,L[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:G,object:N,attributes:{},index:null}}function _(N,I,L,G){const H=r.attributes,J=I.attributes;let k=0;const Q=L.getAttributes();for(const X in Q)if(Q[X].location>=0){const ae=H[X];let ve=J[X];if(ve===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ve=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ve=N.instanceColor)),ae===void 0||ae.attribute!==ve||ve&&ae.data!==ve.data)return!0;k++}return r.attributesNum!==k||r.index!==G}function m(N,I,L,G){const H={},J=I.attributes;let k=0;const Q=L.getAttributes();for(const X in Q)if(Q[X].location>=0){let ae=J[X];ae===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ae=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ae=N.instanceColor));const ve={};ve.attribute=ae,ae&&ae.data&&(ve.data=ae.data),H[X]=ve,k++}r.attributes=H,r.attributesNum=k,r.index=G}function v(){const N=r.newAttributes;for(let I=0,L=N.length;I<L;I++)N[I]=0}function f(N){g(N,0)}function g(N,I){const L=r.newAttributes,G=r.enabledAttributes,H=r.attributeDivisors;L[N]=1,G[N]===0&&(i.enableVertexAttribArray(N),G[N]=1),H[N]!==I&&(i.vertexAttribDivisor(N,I),H[N]=I)}function x(){const N=r.newAttributes,I=r.enabledAttributes;for(let L=0,G=I.length;L<G;L++)I[L]!==N[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function T(N,I,L,G,H,J,k){k===!0?i.vertexAttribIPointer(N,I,L,H,J):i.vertexAttribPointer(N,I,L,G,H,J)}function b(N,I,L,G){v();const H=G.attributes,J=L.getAttributes(),k=I.defaultAttributeValues;for(const Q in J){const X=J[Q];if(X.location>=0){let q=H[Q];if(q===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),q!==void 0){const ae=q.normalized,ve=q.itemSize,Ne=e.get(q);if(Ne===void 0)continue;const Z=Ne.buffer,me=Ne.type,ye=Ne.bytesPerElement,Re=me===i.INT||me===i.UNSIGNED_INT||q.gpuType===wo;if(q.isInterleavedBufferAttribute){const ge=q.data,Fe=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,xt=q.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ce=0;Ce<X.locationSize;Ce++)g(X.location+Ce,ge.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ce=0;Ce<X.locationSize;Ce++)f(X.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ce=0;Ce<X.locationSize;Ce++)T(X.location+Ce,ve/X.locationSize,me,ae,Fe*ye,(xt+ve/X.locationSize*Ce)*ye,Re)}else{if(q.isInstancedBufferAttribute){for(let ge=0;ge<X.locationSize;ge++)g(X.location+ge,q.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ge=0;ge<X.locationSize;ge++)f(X.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ge=0;ge<X.locationSize;ge++)T(X.location+ge,ve/X.locationSize,me,ae,ve*ye,ve/X.locationSize*ge*ye,Re)}}else if(k!==void 0){const ae=k[Q];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(X.location,ae);break;case 3:i.vertexAttrib3fv(X.location,ae);break;case 4:i.vertexAttrib4fv(X.location,ae);break;default:i.vertexAttrib1fv(X.location,ae)}}}}x()}function w(){C();for(const N in n){const I=n[N];for(const L in I){const G=I[L];for(const H in G){const J=G[H];for(const k in J)u(J[k].object),delete J[k];delete G[H]}}delete n[N]}}function y(N){if(n[N.id]===void 0)return;const I=n[N.id];for(const L in I){const G=I[L];for(const H in G){const J=G[H];for(const k in J)u(J[k].object),delete J[k];delete G[H]}}delete n[N.id]}function p(N){for(const I in n){const L=n[I];for(const G in L){const H=L[G];if(H[N.id]===void 0)continue;const J=H[N.id];for(const k in J)u(J[k].object),delete J[k];delete H[N.id]}}}function S(N){for(const I in n){const L=n[I],G=N.isInstancedMesh===!0?N.id:0,H=L[G];if(H!==void 0){for(const J in H){const k=H[J];for(const Q in k)u(k[Q].object),delete k[Q];delete H[J]}delete L[G],Object.keys(L).length===0&&delete n[I]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:f,disableUnusedAttributes:x}}function a0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let _=0;_<u;_++)h+=c[_];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function o0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==An&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){const S=p===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==jt&&p!==Jt&&!S&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ue("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:_,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:b,maxSamples:w,samples:y}}function l0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ti,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const _=d.length!==0||h||n!==0||s;return s=h,n=d.length,_},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,_){const m=d.clippingPlanes,v=d.clipIntersection,f=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!f)r?u(null):c();else{const x=r?0:n,T=x*4;let b=g.clippingState||null;l.value=b,b=u(m,h,T,_);for(let w=0;w!==T;++w)b[w]=t[w];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,_,m){const v=d!==null?d.length:0;let f=null;if(v!==0){if(f=l.value,m!==!0||f===null){const g=_+v*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<g)&&(f=new Float32Array(g));for(let T=0,b=_;T!==v;++T,b+=4)a.copy(d[T]).applyMatrix4(x,o),a.normal.toArray(f,b),f[b+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}const Zl=256,c0=3,u0=20,Su=256,yu=16,d0=3,h0=new z,f0=new ke;class Gr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=h0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,_=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(f0));const f=new ko(n,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=_,l.autoClearStencil=m,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zl,So(e))}_fromTexture(e,t){e.mapping===si||e.mapping===Si?this._setSize(e.image.length===0?Zl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Br(e,!1,!1),n=Math.log2(e)-c0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Br(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=p0(),this._integrationMaterial=m0());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/yu);for(let a=0;a<=n;a++){const o=Gr.lodToRoughness(a,n);if(a>n-d0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Su*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=g0());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function p0(){return ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Su}u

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
	`)}function m0(){return ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yu}},`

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
	`)}function g0(){return ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${u0}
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
	`)}function _0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,_=!1){return h==null?null:_?a(h):r(h)}function r(h){if(h&&h.isTexture){const _=h.mapping;if(_===br||_===Er)if(e.has(h)){const m=e.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const v=new Bo(m.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const _=h.mapping,m=_===br||_===Er,v=_===si||_===Si;if(m||v){let f=t.get(h);const g=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Gr(i)),f=m?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{const x=h.image;return m&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Gr(i)),f=m?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,_){return _===br?h.mapping=si:_===Er&&(h.mapping=Si),h}function l(h){let _=0;const m=6;for(let v=0;v<m;v++)h[v]!==void 0&&_++;return _===m}function c(h){const _=h.target;_.removeEventListener("dispose",c);const m=e.get(_);m!==void 0&&(e.delete(_),m.dispose())}function u(h){const _=h.target;_.removeEventListener("dispose",u);const m=t.get(_);m!==void 0&&(t.delete(_),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function x0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Vn("WebGLRenderer: "+n+" extension not supported."),s}}}function v0(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const f in m.attributes)e.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(m){const v=m.attributes;for(const f in v)e.update(v[f],i.ARRAY_BUFFER)}function d(m){const v=m.index,f=m.attributes.position;let g=0;if(f===void 0)return;const x=v!==null?v.count:f.count-1,T=f.count>=65535?su:iu,b=new T(Math.ceil(x/3)*6,1),w=b.array;if(v!==null){const p=v.array;g=v.version;for(let S=0,C=0;S<x;S+=3){const R=p[S+0],N=p[S+1],I=p[S+2];w[C++]=R,w[C++]=N,w[C++]=N,w[C++]=I,w[C++]=I,w[C++]=R}}else{g=f.version;for(let p=0,S=0;p<x;p+=3){const C=p+0,R=p+1,N=p+2;w[S++]=C,w[S++]=R,w[S++]=R,w[S++]=N,w[S++]=N,w[S++]=C}}b.version=g;const y=r.get(m);y&&e.remove(y),r.set(m,b)}function h(m){const v=r.get(m);if(v){const f=m.index;f!==null&&v.version<f.version&&d(m)}else d(m);return r.get(m)}function _(){for(const m in s){const v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:_}}function S0(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,_){_!==0&&(i.drawElementsInstanced(n,h,r,d*a,_),t.update(h,n,_))}function u(d,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,_);let v=0;for(let f=0;f<_;f++)v+=h[f];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function y0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function M0(i,e,t){const n=new WeakMap,s=new lt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let R=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var _=R;h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let b=0;m===!0&&(b=1),v===!0&&(b=2),f===!0&&(b=3);let w=o.attributes.position.count*b,y=1;w>e.maxTextureSize&&(y=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const p=new Float32Array(w*y*4*d),S=new eu(p,w,y,d);S.type=Jt,S.needsUpdate=!0;const C=b*4;for(let N=0;N<d;N++){const I=g[N],L=x[N],G=T[N],H=w*y*4*N;for(let J=0;J<I.count;J++){const k=J*C;m===!0&&(s.fromBufferAttribute(I,J),p[H+k+0]=s.x,p[H+k+1]=s.y,p[H+k+2]=s.z,p[H+k+3]=0),v===!0&&(s.fromBufferAttribute(L,J),p[H+k+4]=s.x,p[H+k+5]=s.y,p[H+k+6]=s.z,p[H+k+7]=0),f===!0&&(s.fromBufferAttribute(G,J),p[H+k+8]=s.x,p[H+k+9]=s.y,p[H+k+10]=s.z,p[H+k+11]=G.itemSize===4?s.w:1)}}h={count:d,texture:S,size:new De(w,y)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let f=0;f<c.length;f++)m+=c[f];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function b0(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const _=c.skeleton;r.get(_)!==u&&(_.update(),r.set(_,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const E0={[Nc]:"LINEAR_TONE_MAPPING",[Uc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[To]:"ACES_FILMIC_TONE_MAPPING",[Fc]:"AGX_TONE_MAPPING",[kc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function T0(i,e,t,n,s,r){const a=new Cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Dt;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));const d=new ch({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new gt(u,d),_=new gu(-1,1,1,-1,0,1);let m=null,v=null,f=!1,g,x=null,T=[],b=!1,w=performance.now();this.setSize=function(y,p){a.setSize(y,p),o!==null&&o.setSize(y,p),l!==null&&l.setSize(y,p);for(let S=0;S<T.length;S++){const C=T[S];C.setSize&&C.setSize(y,p)}},this.setEffects=function(y){T=y,b=T.length>0&&T[0].isRenderPass===!0;const p=a.width,S=a.height;T.length>0&&o===null&&(o=new Cn(p,S,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(p,S,{type:In,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&T.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ss(p,S),r===!0&&(c.format=Bn,c.type=is)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<T.length;R++){const N=T[R];N.setSize&&N.setSize(p,S),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(y,p){if(f||y.toneMapping===Wn&&T.length===0)return!1;if(x=p,p!==null){const S=p.width,C=p.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return b===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=Wn,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=g,f=!0;const p=performance.now(),S=(p-w)/1e3;w=p;let C=a,R=o;for(let N=0;N<T.length;N++){const I=T[N];I.enabled!==!1&&(I.render(y,R,C,S),I.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(m!==y.outputColorSpace||v!==y.toneMapping){m=y.outputColorSpace,v=y.toneMapping,d.defines={},Ke.getTransfer(m)===nt&&(d.defines.SRGB_TRANSFER="");const N=E0[v];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(x),y.render(h,_),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const Mu=new Ft,bu=new ss(1,1),Eu=new du(1),Tu=new eu,wu=new Nd,Au=new uu,jl=[],Jl=[],Ql=new Float32Array(16),ec=new Float32Array(9),tc=new Float32Array(4);function cs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=jl[s];if(r===void 0&&(r=new Float32Array(s),jl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xr(i,e){let t=Jl[e];t===void 0&&(t=new Int32Array(e),Jl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function w0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function A0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function R0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function C0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function P0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;tc.set(n),i.uniformMatrix2fv(this.addr,!1,tc),Tt(t,n)}}function L0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;ec.set(n),i.uniformMatrix3fv(this.addr,!1,ec),Tt(t,n)}}function I0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;Ql.set(n),i.uniformMatrix4fv(this.addr,!1,Ql),Tt(t,n)}}function D0(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function N0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function U0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function z0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function O0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function F0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function k0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function B0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function qr(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function G0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=qr(bu):r=Mu,t.setTexture2D(e||r,s)}function H0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wu,s)}function V0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=qr(Eu):r=Au,t.setTextureCube(e||r,s)}function W0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tu,s)}function X0(i){switch(i){case 5126:return w0;case 35664:return A0;case 35665:return R0;case 35666:return C0;case 35674:return P0;case 35675:return L0;case 35676:return I0;case 5124:case 35670:return D0;case 35667:case 35671:return N0;case 35668:case 35672:return U0;case 35669:case 35673:return z0;case 5125:return O0;case 36294:return F0;case 36295:return k0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return V0;case 36289:case 36303:case 36311:case 36292:return W0}}function q0(i,e){i.uniform1fv(this.addr,e)}function $0(i,e){const t=cs(e,this.size,2);i.uniform2fv(this.addr,t)}function Y0(i,e){const t=cs(e,this.size,3);i.uniform3fv(this.addr,t)}function K0(i,e){const t=cs(e,this.size,4);i.uniform4fv(this.addr,t)}function Z0(i,e){const t=cs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function j0(i,e){const t=cs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function J0(i,e){const t=cs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Q0(i,e){i.uniform1iv(this.addr,e)}function em(i,e){i.uniform2iv(this.addr,e)}function tm(i,e){i.uniform3iv(this.addr,e)}function nm(i,e){i.uniform4iv(this.addr,e)}function im(i,e){i.uniform1uiv(this.addr,e)}function sm(i,e){i.uniform2uiv(this.addr,e)}function rm(i,e){i.uniform3uiv(this.addr,e)}function am(i,e){i.uniform4uiv(this.addr,e)}function om(i,e,t){const n=this.cache,s=e.length,r=Xr(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=qr(bu):a=Mu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function lm(i,e,t){const n=this.cache,s=e.length,r=Xr(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wu,r[a])}function cm(i,e,t){const n=this.cache,s=e.length,r=Xr(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=qr(Eu):a=Au;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function um(i,e,t){const n=this.cache,s=e.length,r=Xr(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Tu,r[a])}function dm(i){switch(i){case 5126:return q0;case 35664:return $0;case 35665:return Y0;case 35666:return K0;case 35674:return Z0;case 35675:return j0;case 35676:return J0;case 5124:case 35670:return Q0;case 35667:case 35671:return em;case 35668:case 35672:return tm;case 35669:case 35673:return nm;case 5125:return im;case 36294:return sm;case 36295:return rm;case 36296:return am;case 35678:case 36198:case 36298:case 36306:case 35682:return om;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return um}}class hm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=X0(t.type)}}class fm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dm(t.type)}}class pm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Ea=/(\w+)(\])?(\[|\.)?/g;function nc(i,e){i.seq.push(e),i.map[e.id]=e}function mm(i,e,t){const n=i.name,s=n.length;for(Ea.lastIndex=0;;){const r=Ea.exec(n),a=Ea.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){nc(t,c===void 0?new hm(o,i,e):new fm(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new pm(o),nc(t,d)),t=d}}}class Cr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);mm(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function ic(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const gm=37297;let _m=0;function xm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const sc=new Oe;function vm(i){Ke._getMatrix(sc,Ke.workingColorSpace,i);const e=`mat3( ${sc.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Nr:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+xm(i.getShaderSource(e),o)}else return r}function Sm(i,e){const t=vm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ym={[Nc]:"Linear",[Uc]:"Reinhard",[zc]:"Cineon",[To]:"ACESFilmic",[Fc]:"AgX",[kc]:"Neutral",[Oc]:"Custom"};function Mm(i,e){const t=ym[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xr=new z;function bm(){Ke.getLuminanceCoefficients(xr);const i=xr.x.toFixed(4),e=xr.y.toFixed(4),t=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Em(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function Tm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ws(i){return i!==""}function ac(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function oc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Am=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mo(i){return i.replace(Am,Rm)}function Rm(i,e){const t=He[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mo(t)}const Cm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lc(i){return i.replace(Cm,Pm)}function Pm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Lm={[Mr]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"};function Im(i){return Lm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Dm={[Si]:"ENVMAP_MODE_REFRACTION"};function Nm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Um={[Dc]:"ENVMAP_BLENDING_MULTIPLY",[fd]:"ENVMAP_BLENDING_MIX",[pd]:"ENVMAP_BLENDING_ADD"};function zm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Um[i.combine]||"ENVMAP_BLENDING_NONE"}function Om(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Im(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Nm(t),d=zm(t),h=Em(t),_=Tm(r),m=s.createProgram();let v,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ws).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ws).join(`
`),f.length>0&&(f+=`
`)):(v=[cc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),f=[cc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?He.tonemapping_pars_fragment:"",t.toneMapping!==Wn?Mm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Sm("linearToOutputTexel",t.outputColorSpace),bm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ws).join(`
`)),a=Mo(a),a=ac(a,t),a=oc(a,t),o=Mo(o),o=ac(o,t),o=oc(o,t),a=lc(a),o=lc(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",t.glslVersion===ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const x=g+v+a,T=g+f+o,b=ic(s,s.VERTEX_SHADER,x),w=ic(s,s.FRAGMENT_SHADER,T);s.attachShader(m,b),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(R){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(w)||"",G=N.trim(),H=I.trim(),J=L.trim();let k=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,w);else{const X=rc(s,b,"vertex"),q=rc(s,w,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+X+`
`+q)}else G!==""?Ue("WebGLProgram: Program Info Log:",G):(H===""||J==="")&&(Q=!1);Q&&(R.diagnostics={runnable:k,programLog:G,vertexShader:{log:H,prefix:v},fragmentShader:{log:J,prefix:f}})}s.deleteShader(b),s.deleteShader(w),p=new Cr(s,m),S=wm(s,m)}let p;this.getUniforms=function(){return p===void 0&&y(this),p};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,gm)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_m++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=w,this}let Fm=0;class km{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Bm(e),t.set(e,n)),n}}class Bm{constructor(e){this.id=Fm++,this.code=e,this.usedTimes=0}}function Gm(i){return i===yi||i===Lr||i===Ir}function Hm(i,e,t,n,s,r){const a=new tu,o=new km,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,S,C,R,N,I){const L=R.fog,G=N.geometry,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,k=e.get(p.envMap||H,J),Q=h[p.type];let X=n.precision;p.precision!==null&&(X=n.getMaxPrecision(p.precision),X!==p.precision&&Ue("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));const q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ae=q!==void 0?q.length:0;let ve=0;G.morphAttributes.position!==void 0&&(ve=1),G.morphAttributes.normal!==void 0&&(ve=2),G.morphAttributes.color!==void 0&&(ve=3);let Ne,Z,me,ye;if(Q){const fe=wn[Q];Ne=fe.vertexShader,Z=fe.fragmentShader}else{Ne=p.vertexShader,Z=p.fragmentShader;const fe=o.getVertexShaderStage(p),Ge=o.getFragmentShaderStage(p);o.update(p,fe,Ge),me=fe.id,ye=Ge.id}const Re=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Fe=N.isInstancedMesh===!0,xt=N.isBatchedMesh===!0,Ce=!!p.map,tt=!!p.matcap,ct=!!k,We=ct&&k.isPMREMTexture===!0,Rt=!!p.aoMap,ft=!!p.lightMap,tn=!!p.bumpMap&&p.wireframe===!1,ut=!!p.normalMap,cn=!!p.displacementMap,Ct=!!p.emissiveMap,Yt=!!p.metalnessMap,nn=!!p.roughnessMap,sn=p.anisotropy>0,U=p.clearcoat>0,rn=p.diffuseRoughness>0,dt=p.dispersion>0,ht=p.retroreflectivity>0,oe=p.iridescence>0,yt=p.sheen>0,Pe=p.transmission>0,ze=sn&&!!p.anisotropyMap,A=U&&!!p.clearcoatMap,M=U&&!!p.clearcoatNormalMap,O=U&&!!p.clearcoatRoughnessMap,ee=rn&&!!p.diffuseRoughnessMap,j=oe&&!!p.iridescenceMap,se=oe&&!!p.iridescenceThicknessMap,le=yt&&!!p.sheenColorMap,Y=yt&&!!p.sheenRoughnessMap,K=!!p.specularMap,re=!!p.specularColorMap,Se=!!p.specularIntensityMap,P=Pe&&!!p.transmissionMap,$=Pe&&!!p.thicknessMap,te=!!p.gradientMap,ie=!!p.alphaMap,de=p.alphaTest>0,he=!!p.alphaHash,Le=!!p.extensions;let ne=Wn;p.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ne=i.toneMapping);const Be=We?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Te={shaderID:Q,shaderType:p.type,shaderName:p.name,vertexShader:Ne,fragmentShader:Z,defines:p.defines,customVertexShaderID:me,customFragmentShaderID:ye,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:xt,batchingColor:xt&&N._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&N.instanceColor!==null,instancingMorph:Fe&&N.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ce,matcap:tt,envMap:ct,envMapMode:ct&&k.mapping,envMapPMREM:We,envMapMaxLod:We?Be.length-1:null,envMapSize:We?Be[0].width:null,aoMap:Rt,lightMap:ft,bumpMap:tn,normalMap:ut,displacementMap:cn,emissiveMap:Ct,normalMapObjectSpace:ut&&p.normalMapType===_d,normalMapTangentSpace:ut&&p.normalMapType===xo,packedNormalMap:ut&&p.normalMapType===xo&&Gm(p.normalMap.format),metalnessMap:Yt,roughnessMap:nn,anisotropy:sn,anisotropyMap:ze,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:O,diffuseRoughness:rn,diffuseRoughnessMap:ee,dispersion:dt,retroreflection:ht,iridescence:oe,iridescenceMap:j,iridescenceThicknessMap:se,sheen:yt,sheenColorMap:le,sheenRoughnessMap:Y,specularMap:K,specularColorMap:re,specularIntensityMap:Se,transmission:Pe,transmissionMap:P,thicknessMap:$,gradientMap:te,opaque:p.transparent===!1&&p.blending===Cs&&p.alphaToCoverage===!1,alphaMap:ie,alphaTest:de,alphaHash:he,combine:p.combine,mapUv:Ce&&_(p.map.channel),aoMapUv:Rt&&_(p.aoMap.channel),lightMapUv:ft&&_(p.lightMap.channel),bumpMapUv:tn&&_(p.bumpMap.channel),normalMapUv:ut&&_(p.normalMap.channel),displacementMapUv:cn&&_(p.displacementMap.channel),emissiveMapUv:Ct&&_(p.emissiveMap.channel),metalnessMapUv:Yt&&_(p.metalnessMap.channel),roughnessMapUv:nn&&_(p.roughnessMap.channel),anisotropyMapUv:ze&&_(p.anisotropyMap.channel),clearcoatMapUv:A&&_(p.clearcoatMap.channel),clearcoatNormalMapUv:M&&_(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&_(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&_(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&_(p.iridescenceMap.channel),iridescenceThicknessMapUv:se&&_(p.iridescenceThicknessMap.channel),sheenColorMapUv:le&&_(p.sheenColorMap.channel),sheenRoughnessMapUv:Y&&_(p.sheenRoughnessMap.channel),specularMapUv:K&&_(p.specularMap.channel),specularColorMapUv:re&&_(p.specularColorMap.channel),specularIntensityMapUv:Se&&_(p.specularIntensityMap.channel),transmissionMapUv:P&&_(p.transmissionMap.channel),thicknessMapUv:$&&_(p.thicknessMap.channel),alphaMapUv:ie&&_(p.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ut||sn),vertexNormals:!!G.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(Ce||ie),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||G.attributes.normal===void 0&&ut===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ve,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(fe=>fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ce&&p.map.isVideoTexture===!0&&Ke.getTransfer(p.map.colorSpace)===nt,decodeVideoTextureEmissive:Ct&&p.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(p.emissiveMap.colorSpace)===nt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===_n,flipSided:p.side===Wt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Le&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&p.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function v(p){const S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(const C in p.defines)S.push(C),S.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(f(S,p),g(S,p)),S.push(p.customProgramCacheKey),S.join()}function f(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function g(p,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function x(p){const S=h[p.type];let C;if(S){const R=wn[S];C=ah.clone(R.uniforms)}else C=p.uniforms;return C}function T(p,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new Om(i,S,p,s),c.push(C),u.set(S,C)),C}function b(p){if(--p.usedTimes===0){const S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function w(p){o.remove(p)}function y(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:T,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:y}}function Vm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Wm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function uc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let _=0;return h.isInstancedMesh&&(_+=2),h.isSkinnedMesh&&(_+=1),_}function o(h,_,m,v,f,g){let x=i[e];return x===void 0?(x={id:h.id,object:h,geometry:_,material:m,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:f,group:g},i[e]=x):(x.id=h.id,x.object=h,x.geometry=_,x.material=m,x.materialVariant=a(h),x.groupOrder=v,x.renderOrder=h.renderOrder,x.z=f,x.group=g),e++,x}function l(h,_,m,v,f,g,x){x.reversedDepth===!0&&(f=-f);const T=o(h,_,m,v,f,g);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):t.push(T)}function c(h,_,m,v,f,g){const x=o(h,_,m,v,f,g);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function u(h,_){t.length>1&&t.sort(h||Wm),n.length>1&&n.sort(_||uc),s.length>1&&s.sort(_||uc)}function d(){for(let h=e,_=i.length;h<_;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Xm(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new dc,i.set(n,[a])):s>=r.length?(a=new dc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function qm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new ke};break;case"SpotLight":t={position:new z,direction:new z,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function $m(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Ym=0;function Km(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zm(i){const e=new qm,t=$m(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new et,a=new et;function o(c){let u=0,d=0,h=0,_=0,m=0,v=0,f=0,g=0,x=0,T=0,b=0,w=0,y=0,p=0,S=0,C=0;c.sort(Km);for(let N=0,I=c.length;N<I;N++){const L=c[N],G=L.color,H=L.intensity,J=L.distance;let k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===yi?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=G.r*H,d+=G.g*H,h+=G.b*H;else if(L.isSunLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,q=t.get(L);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=q,n.sunShadowMap[m]=k;const ae=X.getViewportCount();for(let ve=0;ve<ae;ve++)n.sunShadowMatrix[v+ve]=X.getMatrix(ve),n.sunShadowCascade[v+ve]=X._cascadeData[ve];v+=ae,m++}n.sun[_]=Q,_++}else if(L.isDirectionalLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,q=t.get(L);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=L.shadow.matrix,w++}n.directional[f]=Q,f++}else if(L.isSpotLight){const Q=e.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(G).multiplyScalar(H),Q.distance=J,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[x]=Q;const X=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,X.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[x]=X.matrix,L.castShadow){const q=t.get(L);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=k,p++}x++}else if(L.isRectAreaLight){const Q=e.get(L);Q.color.copy(G).multiplyScalar(H),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=Q,T++}else if(L.isPointLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){const X=L.shadow,q=t.get(L);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,q.shadowCameraNear=X.camera.near,q.shadowCameraFar=X.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=Q,g++}else if(L.isHemisphereLight){const Q=e.get(L);Q.skyColor.copy(L.color).multiplyScalar(H),Q.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[b]=Q,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const R=n.hash;(R.sunLength!==_||R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==T||R.hemiLength!==b||R.numSunShadows!==m||R.numDirectionalShadows!==w||R.numPointShadows!==y||R.numSpotShadows!==p||R.numSpotMaps!==S)&&(n.sun.length=_,n.directional.length=f,n.spot.length=x,n.rectArea.length=T,n.point.length=g,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,R.sunLength=_,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=T,R.hemiLength=b,R.numSunShadows=m,R.numDirectionalShadows=w,R.numPointShadows=y,R.numSpotShadows=p,R.numSpotMaps=S,n.version=Ym++)}function l(c,u){let d=0,h=0,_=0,m=0,v=0,f=0;const g=u.matrixWorldInverse;for(let x=0,T=c.length;x<T;x++){const b=c[x];if(b.isSunLight){const w=n.sun[d];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),d++}else if(b.isDirectionalLight){const w=n.directional[h];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),h++}else if(b.isSpotLight){const w=n.spot[m];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(b.isRectAreaLight){const w=n.rectArea[v];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){const w=n.point[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),_++}else if(b.isHemisphereLight){const w=n.hemi[f];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function hc(i){const e=new Zm(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jm(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new hc(i),e.set(s,[o])):r>=a.length?(o=new hc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Jm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qm=`uniform sampler2D shadow_pass;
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
}`,eg=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],tg=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],fc=new et,ys=new z,Ta=new z;function ng(i,e,t){let n=new Ns;const s=new De,r=new De,a=new lt,o=new uh,l=new dh,c={},u=t.maxTextureSize,d={[ii]:Wt,[Wt]:ii,[_n]:_n},h=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Jm,fragmentShader:Qm}),_=h.clone();_.defines.HORIZONTAL_PASS=1;const m=new Dt;m.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new gt(m,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let g=this.type;this.render=function(y,p,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||y.length===0)return;this.type===Pc&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);const C=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ji),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const L=g!==this.type;L&&p.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(H=>H.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,H=y.length;G<H;G++){const J=y[G],k=J.shadow;if(k===void 0){Ue("WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const Q=k.getFrameExtents();s.multiply(Q),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,k.mapSize.y=r.y));const X=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ts){if(J.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Cn(s.x,s.y,{format:yi,type:In,minFilter:$t,magFilter:$t,generateMipmaps:!1}),k.map.texture.name=J.name+".shadowMap",k.map.depthTexture=new ss(s.x,s.y,Jt),k.map.depthTexture.name=J.name+".shadowMapDepth",k.map.depthTexture.format=$n,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=mt,k.map.depthTexture.magFilter=mt}else J.isPointLight?(k.map=new Bo(s.x),k.map.depthTexture=new du(s.x,Ln)):(k.map=new Cn(s.x,s.y),k.map.depthTexture=new ss(s.x,s.y,Ln)),k.map.depthTexture.name=J.name+".shadowMap",k.map.depthTexture.format=$n,this.type===Mr?(k.map.depthTexture.compareFunction=X?Yc:$c,k.map.depthTexture.minFilter=$t,k.map.depthTexture.magFilter=$t):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=mt,k.map.depthTexture.magFilter=mt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);const q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();J.isPointLight!==!0&&k.updateMatrices(J,S);const ae=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let ve=0;ve<q;ve++){const Ne=k.getCamera(ve);if(J.isPointLight){const Z=k.camera,me=k.matrix,ye=J.distance||Z.far;ye!==Z.far&&(Z.far=ye,Z.updateProjectionMatrix()),ys.setFromMatrixPosition(J.matrixWorld),Z.position.copy(ys),Ta.copy(Z.position),Ta.add(eg[ve]),Z.up.copy(tg[ve]),Z.lookAt(Ta),Z.updateMatrixWorld(),me.makeTranslation(-ys.x,-ys.y,-ys.z),fc.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(fc,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(k.map),i.clear());const Z=k.getViewport(ve);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),I.viewport(a)}n=k.getFrustum(ve),b(p,S,Ne,J,ae,this.type)}k.isPointLightShadow!==!0&&this.type===Ts&&x(k,S),k.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(C,R,N)};function x(y,p){const S=e.update(v);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,_.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,_.needsUpdate=!0),y.mapPass===null?y.mapPass=new Cn(s.x,s.y,{format:yi,type:In}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(p,null,S,h,v,null),_.uniforms.shadow_pass.value=y.mapPass.texture,_.uniforms.resolution.value.set(y.map.width,y.map.height),_.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(p,null,S,_,v,null)}function T(y,p,S,C){let R=null;const N=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){const I=R.uuid,L=p.uuid;let G=c[I];G===void 0&&(G={},c[I]=G);let H=G[L];H===void 0&&(H=R.clone(),G[L]=H,p.addEventListener("dispose",w)),R=H}if(R.visible=p.visible,R.wireframe=p.wireframe,C===Ts?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:d[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const I=i.properties.get(R);I.light=S}return R}function b(y,p,S,C,R,N){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===Ts)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);const G=e.update(y),H=y.material;if(Array.isArray(H)){const J=G.groups;for(let k=0,Q=J.length;k<Q;k++){const X=J[k],q=H[X.materialIndex];if(q&&q.visible){const ae=T(y,q,C,N);y.onBeforeShadow(i,y,p,S,G,ae,X),i.renderBufferDirect(S,null,G,ae,y,X),y.onAfterShadow(i,y,p,S,G,ae,X)}}}else if(H.visible){const J=T(y,H,C,N);y.onBeforeShadow(i,y,p,S,G,J,null),i.renderBufferDirect(S,null,G,J,y,null),y.onAfterShadow(i,y,p,S,G,J,null)}}const L=y.children;for(let G=0,H=L.length;G<H;G++)b(L[G],p,S,C,R,N)}function w(y){y.target.removeEventListener("dispose",w);for(const S in c){const C=c[S],R=y.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function ig(i,e){function t(){let P=!1;const $=new lt;let te=null;const ie=new lt(0,0,0,0);return{setMask:function(de){te!==de&&!P&&(i.colorMask(de,de,de,de),te=de)},setLocked:function(de){P=de},setClear:function(de,he,Le,ne,Be){Be===!0&&(de*=ne,he*=ne,Le*=ne),$.set(de,he,Le,ne),ie.equals($)===!1&&(i.clearColor(de,he,Le,ne),ie.copy($))},reset:function(){P=!1,te=null,ie.set(-1,0,0,0)}}}function n(){let P=!1,$=!1,te=null,ie=null,de=null;return{setReversed:function(he){if($!==he){const Le=e.get("EXT_clip_control");he?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),$=he;const ne=de;de=null,this.setClear(ne)}},getReversed:function(){return $},setTest:function(he){he?ge(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(he){te!==he&&!P&&(i.depthMask(he),te=he)},setFunc:function(he){if($&&(he=Ad[he]),ie!==he){switch(he){case Da:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case Oa:i.depthFunc(i.GEQUAL);break;case Fa:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=he}},setLocked:function(he){P=he},setClear:function(he){de!==he&&(de=he,$&&(he=1-he),i.clearDepth(he))},reset:function(){P=!1,te=null,ie=null,de=null,$=!1}}}function s(){let P=!1,$=null,te=null,ie=null,de=null,he=null,Le=null,ne=null,Be=null;return{setTest:function(Te){P||(Te?ge(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(Te){$!==Te&&!P&&(i.stencilMask(Te),$=Te)},setFunc:function(Te,fe,Ge){(te!==Te||ie!==fe||de!==Ge)&&(i.stencilFunc(Te,fe,Ge),te=Te,ie=fe,de=Ge)},setOp:function(Te,fe,Ge){(he!==Te||Le!==fe||ne!==Ge)&&(i.stencilOp(Te,fe,Ge),he=Te,Le=fe,ne=Ge)},setLocked:function(Te){P=Te},setClear:function(Te){Be!==Te&&(i.clearStencil(Te),Be=Te)},reset:function(){P=!1,$=null,te=null,ie=null,de=null,he=null,Le=null,ne=null,Be=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let u={},d={},h={},_=new WeakMap,m=[],v=null,f=!1,g=null,x=null,T=null,b=null,w=null,y=null,p=null,S=new ke(0,0,0),C=0,R=!1,N=null,I=null,L=null,G=null,H=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Q=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=Q>=2);let q=null,ae={};const ve=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),Z=new lt().fromArray(ve),me=new lt().fromArray(Ne);function ye(P,$,te,ie){const de=new Uint8Array(4),he=i.createTexture();i.bindTexture(P,he),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<te;Le++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D($+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return he}const Re={};Re[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),a.setFunc(Ls),ut(!1),cn(rl),ge(i.CULL_FACE),ft(Ji);function ge(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function Fe(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function xt(P,$){return P===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===$&&h[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),h[i.DRAW_FRAMEBUFFER]=$,h[i.READ_FRAMEBUFFER]=$,!0):h[P]===$?!1:(i.bindFramebuffer(P,$),h[P]=$,!0)}function Ce(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),h[P]||null}function tt(P,$){let te=m,ie=!1;if(P){te=_.get($),te===void 0&&(te=[],_.set($,te));const de=P.textures;if(te.length!==de.length||te[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Le=de.length;he<Le;he++)te[he]=i.COLOR_ATTACHMENT0+he;te.length=de.length,ie=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,ie=!0);ie&&i.drawBuffers(te)}function ct(P){return v!==P?(i.useProgram(P),v=P,!0):!1}const We={[ji]:i.FUNC_ADD,[Zu]:i.FUNC_SUBTRACT,[ju]:i.FUNC_REVERSE_SUBTRACT};We[Ju]=i.MIN,We[Qu]=i.MAX;const Rt={[ed]:i.ZERO,[td]:i.ONE,[nd]:i.SRC_COLOR,[Lc]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[ad]:i.DST_COLOR,[sd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[Ic]:i.ONE_MINUS_SRC_ALPHA,[od]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[cd]:i.CONSTANT_COLOR,[ud]:i.ONE_MINUS_CONSTANT_COLOR,[dd]:i.CONSTANT_ALPHA,[hd]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(P,$,te,ie,de,he,Le,ne,Be,Te){if(P===Ji){f===!0&&(Fe(i.BLEND),f=!1);return}if(f===!1&&(ge(i.BLEND),f=!0),P!==Ku){if(P!==g||Te!==R){if((x!==ji||w!==ji)&&(i.blendEquation(i.FUNC_ADD),x=ji,w=ji),Te)switch(P){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case al:i.blendFunc(i.ONE,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ll:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",P);break}else switch(P){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case al:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ol:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ll:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",P);break}T=null,b=null,y=null,p=null,S.set(0,0,0),C=0,g=P,R=Te}return}de=de||$,he=he||te,Le=Le||ie,($!==x||de!==w)&&(i.blendEquationSeparate(We[$],We[de]),x=$,w=de),(te!==T||ie!==b||he!==y||Le!==p)&&(i.blendFuncSeparate(Rt[te],Rt[ie],Rt[he],Rt[Le]),T=te,b=ie,y=he,p=Le),(ne.equals(S)===!1||Be!==C)&&(i.blendColor(ne.r,ne.g,ne.b,Be),S.copy(ne),C=Be),g=P,R=!1}function tn(P,$){P.side===_n?Fe(i.CULL_FACE):ge(i.CULL_FACE);let te=P.side===Wt;$&&(te=!te),ut(te),P.blending===Cs&&P.transparent===!1?ft(Ji):ft(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const ie=P.stencilWrite;o.setTest(ie),ie&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Yt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(P){N!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),N=P)}function cn(P){P!==$u?(ge(i.CULL_FACE),P!==I&&(P===rl?i.cullFace(i.BACK):P===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),I=P}function Ct(P){P!==L&&(k&&i.lineWidth(P),L=P)}function Yt(P,$,te){P?(ge(i.POLYGON_OFFSET_FILL),(G!==$||H!==te)&&(G=$,H=te,a.getReversed()&&($=-$,te=-te),i.polygonOffset($,te))):Fe(i.POLYGON_OFFSET_FILL)}function nn(P){P?ge(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function sn(P){P===void 0&&(P=i.TEXTURE0+J-1),q!==P&&(i.activeTexture(P),q=P)}function U(P,$,te){te===void 0&&(q===null?te=i.TEXTURE0+J-1:te=q);let ie=ae[te];ie===void 0&&(ie={type:void 0,texture:void 0},ae[te]=ie),(ie.type!==P||ie.texture!==$)&&(q!==te&&(i.activeTexture(te),q=te),i.bindTexture(P,$||Re[P]),ie.type=P,ie.texture=$)}function rn(){const P=ae[q];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function dt(){try{i.compressedTexImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function ht(){try{i.compressedTexImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function oe(){try{i.texSubImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function yt(){try{i.texSubImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function Pe(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function A(){try{i.texStorage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function M(){try{i.texStorage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function O(){try{i.texImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function ee(){try{i.texImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function j(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function se(P,$){d[P]!==$&&(i.pixelStorei(P,$),d[P]=$)}function le(P){Z.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function Y(P){me.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),me.copy(P))}function K(P,$){let te=c.get($);te===void 0&&(te=new WeakMap,c.set($,te));let ie=te.get(P);ie===void 0&&(ie=i.getUniformBlockIndex($,P.name),i.uniformBlockBinding($,ie,ie),te.set(P,ie))}function re(P,$,te){const de=c.get($).get(P);l[de]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,te),l[de]=te)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},q=null,ae={},h={},l={},_=new WeakMap,m=[],v=null,f=!1,g=null,x=null,T=null,b=null,w=null,y=null,p=null,S=new ke(0,0,0),C=0,R=!1,N=null,I=null,L=null,G=null,H=null,Z.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:Fe,bindFramebuffer:xt,getBoundFramebuffer:Ce,drawBuffers:tt,useProgram:ct,setBlending:ft,setMaterial:tn,setFlipSided:ut,setCullFace:cn,setLineWidth:Ct,setPolygonOffset:Yt,setScissorTest:nn,activeTexture:sn,bindTexture:U,unbindTexture:rn,compressedTexImage2D:dt,compressedTexImage3D:ht,texImage2D:O,texImage3D:ee,pixelStorei:se,getParameter:j,updateUBOMapping:K,uniformBlockBinding:re,texStorage2D:A,texStorage3D:M,texSubImage2D:oe,texSubImage3D:yt,compressedTexSubImage2D:Pe,compressedTexSubImage3D:ze,scissor:le,viewport:Y,reset:Se}}function sg(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,u=new WeakMap,d=new Set;let h;const _=new WeakMap,m=new Set,v=new FinalizationRegistry(A=>m.delete(A));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return f?new OffscreenCanvas(A,M):Ur("canvas")}function x(A,M,O){let ee=1;const j=ze(A);if((j.width>O||j.height>O)&&(ee=O/Math.max(j.width,j.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const se=Math.floor(ee*j.width),le=Math.floor(ee*j.height);h===void 0&&(h=g(se,le));const Y=M?g(se,le):h;return Y.width=se,Y.height=le,Y.getContext("2d").drawImage(A,0,0,se,le),Ue("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+se+"x"+le+")."),Y}else return"data"in A&&Ue("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function T(A){return A.type===Jt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function b(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,M,O,ee,j,se=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let le;ee&&(le=e.get("EXT_texture_norm16"),le||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=M;if(M===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8),O===i.UNSIGNED_SHORT&&le&&(Y=le.R16_EXT),O===i.SHORT&&le&&(Y=le.R16_SNORM_EXT)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),M===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8),O===i.UNSIGNED_SHORT&&le&&(Y=le.RG16_EXT),O===i.SHORT&&le&&(Y=le.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&(O===i.UNSIGNED_SHORT&&le&&(Y=le.RGB16_EXT),O===i.SHORT&&le&&(Y=le.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),M===i.RGBA){const K=se?Nr:Ke.getTransfer(j);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=K===nt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&le&&(Y=le.RGBA16_EXT),O===i.SHORT&&le&&(Y=le.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function p(A,M){let O;return A?M===null||M===Ln||M===is?O=i.DEPTH24_STENCIL8:M===Jt?O=i.DEPTH32F_STENCIL8:M===Is&&(O=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ln||M===is?O=i.DEPTH_COMPONENT24:M===Jt?O=i.DEPTH_COMPONENT32F:M===Is&&(O=i.DEPTH_COMPONENT16),O}function S(A,M){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==mt&&A.minFilter!==$t?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function C(A){const M=new WeakRef(A);n.get(A).__ref=M,m.add(M),v.register(A,M,M)}function R(A){const M=n.get(A).__ref;M!==void 0&&(m.delete(M),v.unregister(M))}function N(A){L(A.target)}function I(A){G(A.target)}function L(A){A.removeEventListener("dispose",N),R(A),J(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function G(A){A.removeEventListener("dispose",I),R(A),Q(A)}function H(){for(const A of m){const M=A.deref();M!==void 0&&(M.isRenderTarget===!0?G(M):L(M))}m.clear(),d.clear()}function J(A){const M=n.get(A);if(M.__webglInit===void 0)return;const O=A.source,ee=_.get(O);if(ee){const j=ee[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(A),Object.keys(ee).length===0&&_.delete(O)}n.remove(A)}function k(A){const M=n.get(A);i.deleteTexture(M.__webglTexture);const O=A.source,ee=_.get(O);delete ee[M.__cacheKey],a.memory.textures--}function Q(A){const M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();const O=A.depthTexture;if(O&&O.renderTarget===A&&L(O),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let se=0;se<M.__webglFramebuffer[j].length;se++)i.deleteFramebuffer(M.__webglFramebuffer[j][se]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const ee=A.textures;for(let j=0,se=ee.length;j<se;j++){const le=n.get(ee[j]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(ee[j])}n.remove(A)}let X=0;function q(){X=0}function ae(){return X}function ve(A){X=A}function Ne(){const A=X;return A>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function Z(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function me(A,M){const O=n.get(A);if(A.isVideoTexture&&yt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){const ee=A.image;if(ee===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(O,A,M);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function ye(A,M){const O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){ft(O,A,M);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function Re(A,M){const O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){ft(O,A,M);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function ge(A,M){const O=n.get(A);if(A.version>0&&O.__version!==A.version){tn(O,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}const Fe={[_i]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},xt={[mt]:i.NEAREST,[Kr]:i.NEAREST_MIPMAP_NEAREST,[cl]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[md]:i.LINEAR_MIPMAP_NEAREST,[ns]:i.LINEAR_MIPMAP_LINEAR},Ce={[vd]:i.NEVER,[Kc]:i.ALWAYS,[Sd]:i.LESS,[$c]:i.LEQUAL,[yd]:i.EQUAL,[Yc]:i.GEQUAL,[Md]:i.GREATER,[bd]:i.NOTEQUAL};function tt(A,M){let O=M.magFilter,ee=M.minFilter;if(M.type===Jt&&M.format!==$n&&M.format!==Bn&&e.has("OES_texture_float_linear")===!1&&((O!==mt||ee!==mt&&ee!==Kr)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=mt,ee=ee!==mt&&ee!==$t&&M.mipmaps.length>0?Kr:mt),i.texParameteri(A,i.TEXTURE_WRAP_S,Fe[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Fe[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Fe[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,xt[O]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,xt[ee]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ce[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===mt||M.minFilter!==cl&&M.minFilter!==ns||M.type===Jt&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ct(A,M){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",N),C(M));const ee=M.source;let j=_.get(ee);j===void 0&&(j={},_.set(ee,j));const se=Z(M);if(se!==A.__cacheKey){j[se]===void 0&&(j[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),j[se].usedTimes++;const le=j[A.__cacheKey];le!==void 0&&(j[A.__cacheKey].usedTimes--,le.usedTimes===0&&k(M)),A.__cacheKey=se,A.__webglTexture=j[se].texture}return O}function We(A,M,O){return Math.floor(Math.floor(A/O)/M)}function Rt(A,M,O,ee){const se=A.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,O,ee,M.data);else{se.sort((Se,P)=>Se.start-P.start);let le=0;for(let Se=1;Se<se.length;Se++){const P=se[le],$=se[Se],te=P.start+P.count,ie=We($.start,M.width,4),de=We(P.start,M.width,4);$.start<=te+1&&ie===de&&We($.start+$.count-1,M.width,4)===ie?P.count=Math.max(P.count,$.start+$.count-P.start):(++le,se[le]=$)}se.length=le+1;const Y=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Se=0,P=se.length;Se<P;Se++){const $=se[Se],te=Math.floor($.start/4),ie=Math.ceil($.count/4),de=te%M.width,he=Math.floor(te/M.width),Le=ie,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,he),t.texSubImage2D(i.TEXTURE_2D,0,de,he,Le,ne,O,ee,M.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function ft(A,M,O){let ee=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ee=i.TEXTURE_3D);const j=ct(A,M),se=M.source;t.bindTexture(ee,A.__webglTexture,i.TEXTURE0+O);const le=n.get(se);if(se.version!==le.__version||j===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const ne=Ke.getPrimaries(Ke.workingColorSpace),Be=M.colorSpace===ni?null:Ke.getPrimaries(M.colorSpace),Te=M.colorSpace===ni||ne===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let K=x(M.image,!1,s.maxTextureSize);K=Pe(M,K);const re=r.convert(M.format,M.colorSpace),Se=r.convert(M.type);let P=y(M.internalFormat,re,Se,M.normalized,M.colorSpace,M.isVideoTexture);tt(ee,M);let $;const te=M.mipmaps,ie=M.isVideoTexture!==!0,de=le.__version===void 0||j===!0,he=se.dataReady,Le=S(M,K);if(M.isDepthTexture)P=p(M.format===Bn,M.type),de&&(ie?t.texStorage2D(i.TEXTURE_2D,1,P,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,re,Se,null));else if(M.isDataTexture)if(te.length>0){ie&&de&&t.texStorage2D(i.TEXTURE_2D,Le,P,te[0].width,te[0].height);for(let ne=0,Be=te.length;ne<Be;ne++)$=te[ne],ie?he&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,$.width,$.height,re,Se,$.data):t.texImage2D(i.TEXTURE_2D,ne,P,$.width,$.height,0,re,Se,$.data);M.generateMipmaps=!1}else ie?(de&&t.texStorage2D(i.TEXTURE_2D,Le,P,K.width,K.height),he&&Rt(M,K,re,Se)):t.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,re,Se,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ie&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,P,te[0].width,te[0].height,K.depth);for(let ne=0,Be=te.length;ne<Be;ne++)if($=te[ne],M.format!==An)if(re!==null)if(ie){if(he)if(M.layerUpdates.size>0){const Te=ql($.width,$.height,M.format,M.type);for(const fe of M.layerUpdates){const Ge=$.data.subarray(fe*Te/$.data.BYTES_PER_ELEMENT,(fe+1)*Te/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,fe,$.width,$.height,1,re,Ge)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,$.width,$.height,K.depth,re,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,P,$.width,$.height,K.depth,0,$.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,$.width,$.height,K.depth,re,Se,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,P,$.width,$.height,K.depth,0,re,Se,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ie&&de&&t.texStorage2D(i.TEXTURE_2D,Le,P,te[0].width,te[0].height);for(let ne=0,Be=te.length;ne<Be;ne++)$=te[ne],M.format!==An?re!==null?ie?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,$.width,$.height,re,$.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,P,$.width,$.height,0,$.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?he&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,$.width,$.height,re,Se,$.data):t.texImage2D(i.TEXTURE_2D,ne,P,$.width,$.height,0,re,Se,$.data)}else if(M.isDataArrayTexture)if(ie){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,P,K.width,K.height,K.depth),he)if(M.layerUpdates.size>0){const ne=ql(K.width,K.height,M.format,M.type);for(const Be of M.layerUpdates){const Te=K.data.subarray(Be*ne/K.data.BYTES_PER_ELEMENT,(Be+1)*ne/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,K.width,K.height,1,re,Se,Te)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,re,Se,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,re,Se,K.data);else if(M.isData3DTexture)ie?(de&&t.texStorage3D(i.TEXTURE_3D,Le,P,K.width,K.height,K.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,re,Se,K.data)):t.texImage3D(i.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,re,Se,K.data);else if(M.isFramebufferTexture){if(de)if(ie)t.texStorage2D(i.TEXTURE_2D,Le,P,K.width,K.height);else{let ne=K.width,Be=K.height;for(let Te=0;Te<Le;Te++)t.texImage2D(i.TEXTURE_2D,Te,P,ne,Be,0,re,Se,null),ne>>=1,Be>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ne){ne.appendChild(K),d.add(M),ne.onpaint=Ge=>{const vt=Ge.changedElements;for(const un of d)vt.includes(un.image)&&(un.needsUpdate=!0)},ne.requestPaint();return}let Be;try{Be=ne.getElementImageDefaultSize(K)}catch(Ge){if(Ge.name!=="InvalidStateError")throw Ge;ne.requestPaint();return}const Te=Math.ceil(Be.width),fe=Math.ceil(Be.height);if(Te===0||fe===0)return;(de||A.__width!==Te||A.__height!==fe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Te,fe,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Te,A.__height=fe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Te,height:fe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(ie&&de){const ne=ze(te[0]);t.texStorage2D(i.TEXTURE_2D,Le,P,ne.width,ne.height)}for(let ne=0,Be=te.length;ne<Be;ne++)$=te[ne],ie?he&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,re,Se,$):t.texImage2D(i.TEXTURE_2D,ne,P,re,Se,$);M.generateMipmaps=!1}else if(ie){if(de){const ne=ze(K);t.texStorage2D(i.TEXTURE_2D,Le,P,ne.width,ne.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,Se,K)}else t.texImage2D(i.TEXTURE_2D,0,P,re,Se,K);T(M)&&M.mipmapsAutoUpdate===!0&&b(ee),le.__version=se.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function tn(A,M,O){if(M.image.length!==6)return;const ee=ct(A,M),j=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);const se=n.get(j);if(j.version!==se.__version||ee===!0){t.activeTexture(i.TEXTURE0+O);const le=Ke.getPrimaries(Ke.workingColorSpace),Y=M.colorSpace===ni?null:Ke.getPrimaries(M.colorSpace),K=M.colorSpace===ni||le===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const re=M.isCompressedTexture||M.image[0].isCompressedTexture,Se=M.image[0]&&M.image[0].isDataTexture,P=[];for(let fe=0;fe<6;fe++)!re&&!Se?P[fe]=x(M.image[fe],!0,s.maxCubemapSize):P[fe]=Se?M.image[fe].image:M.image[fe],P[fe]=Pe(M,P[fe]);const $=P[0],te=r.convert(M.format,M.colorSpace),ie=r.convert(M.type);let de=y(M.internalFormat,te,ie,M.normalized,M.colorSpace);const he=M.isVideoTexture!==!0,Le=se.__version===void 0||ee===!0,ne=j.dataReady;let Be=S(M,$);tt(i.TEXTURE_CUBE_MAP,M);let Te;if(M.isDepthTexture){if(de=p(M.format===Bn,M.type),Le)if(he)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,$.width,$.height);else for(let fe=0;fe<6;fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,de,$.width,$.height,0,te,ie,null)}else if(re){he&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,de,$.width,$.height);for(let fe=0;fe<6;fe++){Te=P[fe].mipmaps;for(let Ge=0;Ge<Te.length;Ge++){const vt=Te[Ge];M.format!==An?te!==null?he?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,0,0,vt.width,vt.height,te,vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,de,vt.width,vt.height,0,vt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,0,0,vt.width,vt.height,te,ie,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,de,vt.width,vt.height,0,te,ie,vt.data)}}}else{if(Te=M.mipmaps,he&&Le){Te.length>0&&Be++;const fe=ze(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,de,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(Se){he?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,P[fe].width,P[fe].height,te,ie,P[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,de,P[fe].width,P[fe].height,0,te,ie,P[fe].data);for(let Ge=0;Ge<Te.length;Ge++){const un=Te[Ge].image[fe].image;he?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,0,0,un.width,un.height,te,ie,un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,de,un.width,un.height,0,te,ie,un.data)}}else{he?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,te,ie,P[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,de,te,ie,P[fe]);for(let Ge=0;Ge<Te.length;Ge++){const vt=Te[Ge];he?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,0,0,te,ie,vt.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,de,te,ie,vt.image[fe])}}}T(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),se.__version=j.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ut(A,M,O,ee,j,se){const le=r.convert(O.format,O.colorSpace),Y=r.convert(O.type),K=y(O.internalFormat,le,Y,O.normalized,O.colorSpace),re=n.get(M),Se=n.get(O);if(Se.__renderTarget=M,!re.__hasExternalTextures){const P=Math.max(1,M.width>>se),$=Math.max(1,M.height>>se);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,se,K,P,$,M.depth,0,le,Y,null):t.texImage2D(j,se,K,P,$,0,le,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,j,Se.__webglTexture,0,ht(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,j,Se.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function cn(A,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){const ee=M.depthTexture,j=ee&&ee.isDepthTexture?ee.type:null,se=p(M.stencilBuffer,j),le=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(M),se,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(M),se,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,se,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,A)}else{const ee=M.textures;for(let j=0;j<ee.length;j++){const se=ee[j],le=r.convert(se.format,se.colorSpace),Y=r.convert(se.type),K=y(se.internalFormat,le,Y,se.normalized,se.colorSpace);oe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(M),K,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(M),K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(A,M,O){const ee=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(M.depthTexture);j.__renderTarget=M;const se=ee?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||se.width!==M.width||se.height!==M.height)&&(se.width=M.width,se.height=M.height,M.depthTexture.needsUpdate=!0),ee?ge(M.depthTexture,0):me(M.depthTexture,0);const le=j.__webglTexture,Y=ht(M),K=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,re=M.depthTexture.format===Bn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===$n)oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,K,le,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,re,K,le,0);else if(M.depthTexture.format===Bn)oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,K,le,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,re,K,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(A){const M=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const ee=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ee){const j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ee.removeEventListener("dispose",j)};ee.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=ee}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(O)for(let ee=0;ee<6;ee++)Ct(M.__webglFramebuffer[ee],A,ee);else A.texture.mipmaps.length>0?Ct(M.__webglFramebuffer[0],A,0):Ct(M.__webglFramebuffer,A,0);else if(O){M.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ee]),M.__webglDepthbuffer[ee]===void 0)M.__webglDepthbuffer[ee]=i.createRenderbuffer(),cn(M.__webglDepthbuffer[ee],A,!1);else{const j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,se)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),cn(M.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nn(A,M,O){const ee=n.get(A);M!==void 0&&ut(ee.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Yt(A)}function sn(A){const M=A.texture,O=n.get(A),ee=n.get(M);A.addEventListener("dispose",I),C(A);const j=A.textures,se=A.isWebGLCubeRenderTarget===!0,le=j.length>1;if(le||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=M.version,a.memory.textures++),se){O.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0){O.__webglFramebuffer[Y]=[];for(let K=0;K<M.mipmaps.length;K++)O.__webglFramebuffer[Y][K]=i.createFramebuffer()}else O.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(M.mipmaps.length>0){O.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)O.__webglFramebuffer[Y]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(le)for(let Y=0,K=j.length;Y<K;Y++){const re=n.get(j[Y]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&oe(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){const K=j[Y];O.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Y]);const re=r.convert(K.format,K.colorSpace),Se=r.convert(K.type),P=y(K.internalFormat,re,Se,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),$=ht(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,P,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,O.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),cn(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),tt(i.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)ut(O.__webglFramebuffer[Y][K],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else ut(O.__webglFramebuffer[Y],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);T(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(le){for(let Y=0,K=j.length;Y<K;Y++){const re=j[Y],Se=n.get(re);let P=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Se.__webglTexture),tt(P,re),ut(O.__webglFramebuffer,A,re,i.COLOR_ATTACHMENT0+Y,P,0),T(re)&&b(P)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,ee.__webglTexture),tt(Y,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)ut(O.__webglFramebuffer[K],A,M,i.COLOR_ATTACHMENT0,Y,K);else ut(O.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,Y,0);T(M)?b(Y):M.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Yt(A)}function U(A){const M=A.textures;for(let O=0,ee=M.length;O<ee;O++){const j=M[O];if(T(j)&&j.mipmapsAutoUpdate===!0){const se=w(A),le=n.get(j).__webglTexture;t.bindTexture(se,le),b(se),t.unbindTexture()}}}const rn=[];function dt(A){if(A.samples>0){if(oe(A)===!1){const M=A.textures,O=A.width,ee=A.height;let j=i.COLOR_BUFFER_BIT;const se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(A),Y=M.length>1;if(Y)for(let re=0;re<M.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let re=0;re<M.length;re++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[re]);const Se=n.get(M[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,O,ee,0,0,O,ee,j,i.NEAREST),l===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+re),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&rn.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let re=0;re<M.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,le.__webglColorRenderbuffer[re]);const Se=n.get(M[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ht(A){return Math.min(s.maxSamples,A.samples)}function oe(A){const M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function yt(A){const M=a.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function Pe(A,M){const O=A.colorSpace,ee=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Dr&&O!==ni&&(Ke.getTransfer(O)===nt?(ee!==An||j!==jt)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",O)),M}function ze(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=q,this.getTextureUnits=ae,this.setTextureUnits=ve,this.setTexture2D=me,this.setTexture2DArray=ye,this.setTexture3D=Re,this.setTextureCube=ge,this.rebindTextures=nn,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=oe,this.dispose=H}function rg(i,e){function t(n,s=ni){let r;const a=Ke.getTransfer(s);if(n===jt)return i.UNSIGNED_BYTE;if(n===Ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ro)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===wo)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===Jt)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===qc)return i.RGB;if(n===An)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===Bn)return i.DEPTH_STENCIL;if(n===Co)return i.RED;if(n===Po)return i.RED_INTEGER;if(n===yi)return i.RG;if(n===Lo)return i.RG_INTEGER;if(n===Io)return i.RGBA_INTEGER;if(n===Tr||n===wr||n===Ar||n===Rr)if(a===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Ha||n===Va||n===Wa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xa||n===qa||n===$a||n===Ya||n===Ka||n===Lr||n===Za)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xa||n===qa)return a===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$a)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ya)return r.COMPRESSED_R11_EAC;if(n===Ka)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lr)return r.COMPRESSED_RG11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ja||n===Ja||n===Qa||n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===uo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ja)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===to)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===no)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===io)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===so)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ro)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ao)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===co)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ho||n===fo||n===po)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ho)return a===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mo||n===go||n===Ir||n===_o)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ir)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const ag=`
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

}`;class lg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new hu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ri({vertexShader:ag,fragmentShader:og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cg extends Mi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,_=null,m=null;const v=typeof XRWebGLBinding<"u",f=new lg,g={},x=t.getContextAttributes();let T=null,b=null;const w=[],y=[],p=new De;let S=null,C=null;const R=new ln;R.viewport=new lt;const N=new ln;N.viewport=new lt;const I=[R,N],L=new gh;let G=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let me=w[Z];return me===void 0&&(me=new aa,w[Z]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Z){let me=w[Z];return me===void 0&&(me=new aa,w[Z]=me),me.getGripSpace()},this.getHand=function(Z){let me=w[Z];return me===void 0&&(me=new aa,w[Z]=me),me.getHandSpace()};function J(Z){const me=y.indexOf(Z.inputSource);if(me===-1)return;const ye=w[me];ye!==void 0&&(ye.update(Z.inputSource,Z.frame,c||a),ye.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<w.length;Z++){const me=y[Z];me!==null&&(y[Z]=null,w[Z].disconnect(me))}G=null,H=null,f.reset();for(const Z in g)delete g[Z];if(e.setRenderTarget(T),_=null,h=null,d=null,s=null,b=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(p.width,p.height,!1),C!==null){const Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:_},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Re=null,ge=null;x.depth&&(ge=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=x.stencil?Bn:$n,Re=x.stencil?is:Ln);const Fe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Fe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Cn(h.textureWidth,h.textureHeight,{format:An,type:jt,depthTexture:new ss(h.textureWidth,h.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ye={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),b=new Cn(_.framebufferWidth,_.framebufferHeight,{format:An,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Q(Z){for(let me=0;me<Z.removed.length;me++){const ye=Z.removed[me],Re=y.indexOf(ye);Re>=0&&(y[Re]=null,w[Re].disconnect(ye))}for(let me=0;me<Z.added.length;me++){const ye=Z.added[me];let Re=y.indexOf(ye);if(Re===-1){for(let Fe=0;Fe<w.length;Fe++)if(Fe>=y.length){y.push(ye),Re=Fe;break}else if(y[Fe]===null){y[Fe]=ye,Re=Fe;break}if(Re===-1)break}const ge=w[Re];ge&&ge.connect(ye)}}function X(Z,me){me===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(me.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let me=Z.near,ye=Z.far;f.texture!==null&&(f.depthNear>0&&(me=f.depthNear),f.depthFar>0&&(ye=f.depthFar)),L.near=N.near=R.near=me,L.far=N.far=R.far=ye,(G!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),G=L.near,H=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;const Re=Z.parent,ge=L.cameras;X(L,Re);for(let Fe=0;Fe<ge.length;Fe++)X(ge[Fe],Re);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,L,Re)};function q(Z,me,ye){ye===null?Z.matrix.copy(me.matrixWorld):(Z.matrix.copy(ye.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(me.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(me.projectionMatrix),Z.projectionMatrixInverse.copy(me.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&_===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function(Z){return g[Z]};let ae=null;function ve(Z,me){if(u=me.getViewerPose(c||a),m=me,u!==null){const ye=u.views;_!==null&&(e.setRenderTargetFramebuffer(b,_.framebuffer),e.setRenderTarget(b));let Re=!1;ye.length!==L.cameras.length&&(L.cameras.length=0,Re=!0);for(let Ce=0;Ce<ye.length;Ce++){const tt=ye[Ce];let ct=null;if(_!==null)ct=_.getViewport(tt);else{const Rt=d.getViewSubImage(h,tt);ct=Rt.viewport,Ce===0&&(e.setRenderTargetTextures(b,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(b))}let We=I[Ce];We===void 0&&(We=new ln,We.layers.enable(Ce),We.viewport=new lt,I[Ce]=We),We.matrix.fromArray(tt.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(tt.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(ct.x,ct.y,ct.width,ct.height),Ce===0&&(L.matrix.copy(We.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Re===!0&&L.cameras.push(We)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const Ce=d.getDepthInformation(ye[0]);Ce&&Ce.isValid&&Ce.texture&&f.init(Ce,s.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let Ce=0;Ce<ye.length;Ce++){const tt=ye[Ce].camera;if(tt){let ct=g[tt];ct||(ct=new hu,g[tt]=ct);const We=d.getCameraImage(tt);ct.sourceTexture=We}}}}for(let ye=0;ye<w.length;ye++){const Re=y[ye],ge=w[ye];Re!==null&&ge!==void 0&&ge.update(Re,me,c||a)}ae&&ae(Z,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),m=null}const Ne=new _u;Ne.setAnimationLoop(ve),this.setAnimationLoop=function(Z){ae=Z},this.dispose=function(){}}}const ug=new et,Ru=new Oe;Ru.set(-1,0,0,0,1,0,0,0,1);function dg(i,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,fu(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,x,T,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),d(f,g)):g.isMeshPhongMaterial?(r(f,g),u(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),h(f,g),g.isMeshPhysicalMaterial&&_(f,g,b)):g.isMeshMatcapMaterial?(r(f,g),m(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),v(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,x,T):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Wt&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Wt&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);const x=e.get(g),T=x.envMap,b=x.envMapRotation;T&&(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4(ug.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Ru),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,x,T){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*x,f.scale.value=T*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function d(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function h(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function _(f,g,x){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Wt&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function v(f,g){const x=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hg(i,e,t,n){let s={},r={};function a(x,T){const b=T.program;n.uniformBlockBinding(x,b,s[x.id])}function o(x,T){let b=s[x.id];b===void 0&&(m(x),b=l(x),s[x.id]=b,x.addEventListener("dispose",f));const w=T.program;n.updateUBOMapping(x,w);const y=e.render.frame;r[x.id]!==y&&(c(x),r[x.id]=y)}function l(x){const T=i.createBuffer(),b=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(x){const T=s[x.id],b=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,p=b.length;y<p;y++){const S=b[y];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)u(S[C],y,C,w);else u(S,y,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,T,b,w){if(h(x,T,b,w)===!0){const y=x.__offset,p=x.value;if(Array.isArray(p)){let S=0;for(let C=0;C<p.length;C++){const R=p[C],N=v(R,!0);d(R,x.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,x.__data)}}function d(x,T,b){typeof x=="number"||typeof x=="boolean"?T[b]=x:x.isMatrix3?(T[b]=x.elements[0],T[b+1]=x.elements[1],T[b+2]=x.elements[2],T[b+3]=0,T[b+4]=x.elements[3],T[b+5]=x.elements[4],T[b+6]=x.elements[5],T[b+7]=0,T[b+8]=x.elements[6],T[b+9]=x.elements[7],T[b+10]=x.elements[8],T[b+11]=0):ArrayBuffer.isView(x)?T.set(x.subarray(0,T.length-b),b):x.toArray(T,b)}function h(x,T,b,w){const y=x.value,p=T+"_"+b;if(Array.isArray(y)){w[p]===void 0&&(w[p]=[]);const S=w[p];let C=!1;for(let R=0;R<y.length;R++)_(y[R],S,R)===!0&&(C=!0);return C}return _(y,w,p)}function _(x,T,b){if(T[b]===void 0)return typeof x=="number"||typeof x=="boolean"?T[b]=x:ArrayBuffer.isView(x)?T[b]=x.slice():T[b]=x.clone(),!0;{const w=T[b];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return T[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function m(x){const T=x.uniforms;let b=0;const w=16;for(let p=0,S=T.length;p<S;p++){const C=Array.isArray(T[p])?T[p]:[T[p]];for(let R=0,N=C.length;R<N;R++){const I=C[R],L=Array.isArray(I.value)?I.value:[I.value],G=Array.isArray(T[p])||Array.isArray(I.value);let H=b;for(let k=0,Q=L.length;k<Q;k++){const X=L[k],q=v(X,G),ae=b%w,ve=ae%q.boundary,Ne=ae+ve;b+=ve,Ne!==0&&w-Ne<q.storage&&(b+=w-Ne),k===0&&(H=b),b+=q.storage}const J=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new J((b-H)/Float32Array.BYTES_PER_ELEMENT),I.__offset=H}}const y=b%w;return y>0&&(b+=w-y),x.__size=b,x.__cache={},this}function v(x,T){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",x),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function f(x){const T=x.target;T.removeEventListener("dispose",f),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}const fg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let En=null;function pg(){return En===null&&(En=new ou(fg,16,16,yi,In),En.name="DFG_LUT",En.minFilter=$t,En.magFilter=$t,En.wrapS=Hn,En.wrapT=Hn,En.generateMipmaps=!1,En.needsUpdate=!0),En}class mg{constructor(e={}){const{canvas:t=Td(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:_=jt}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const v=_,f=new Set([Io,Lo,Po]),g=new Set([jt,Ln,Is,is,Ao,Ro]),x=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,y=null;const p=[],S=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,I=null,L=null,G=null,H=null;this._outputColorSpace=qt;let J=0,k=0,Q=null,X=-1,q=null;const ae=new lt,ve=new lt;let Ne=null;const Z=new ke(0);let me=0,ye=t.width,Re=t.height,ge=1,Fe=null,xt=null;const Ce=new lt(0,0,ye,Re),tt=new lt(0,0,ye,Re);let ct=!1;const We=new Ns,Rt=new zo;let ft=!1,tn=!1;const ut=new et,cn=new z,Ct=new lt,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nn=!1;function sn(){return Q===null?ge:1}let U=n;function rn(E,D){return t.getContext(E,D)}let dt,ht,oe,yt,Pe,ze,A,M,O,ee,j,se,le,Y,K,re,Se,P,$,te,ie,de,he;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Eo}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",fe,!1),U===null){const D="webgl2";if(U=rn(D,E),U===null)throw rn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(E){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Je("WebGLRenderer: "+E.message),E}function Le(){dt=new x0(U),dt.init(),ie=new rg(U,dt),ht=new o0(U,dt,e,ie),oe=new ig(U,dt),ht.reversedDepthBuffer&&h&&oe.buffers.depth.setReversed(!0),L=U.createFramebuffer(),G=U.createFramebuffer(),H=U.createFramebuffer(),yt=new y0(U),Pe=new Vm,ze=new sg(U,dt,oe,Pe,ht,ie,yt),A=new _0(R),M=new xh(U),de=new r0(U,M),O=new v0(U,M,yt,de),ee=new b0(U,O,M,de,yt),P=new M0(U,ht,ze),K=new l0(Pe),j=new Hm(R,A,dt,ht,de,K),se=new dg(R,Pe),le=new Xm,Y=new jm(dt),Se=new s0(R,A,oe,ee,m,l),re=new ng(R,ee,ht),he=new hg(U,yt,ht,oe),$=new a0(U,dt,yt),te=new S0(U,dt,yt),yt.programs=j.programs,R.capabilities=ht,R.extensions=dt,R.properties=Pe,R.renderLists=le,R.shadowMap=re,R.state=oe,R.info=yt}v!==jt&&(C=new T0(v,t.width,t.height,o,s,r));const ne=new cg(R,U);this.xr=ne,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(E){E===void 0||E===ge||(ge=E,this.setSize(ye,Re,!1))},this.getSize=function(E){return E.set(ye,Re)},this.setSize=function(E,D,W=!0){if(ne.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=E,Re=D,t.width=Math.floor(E*ge),t.height=Math.floor(D*ge),W===!0&&(t.style.width=E+"px",t.style.height=D+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,D)},this.getDrawingBufferSize=function(E){return E.set(ye*ge,Re*ge).floor()},this.setDrawingBufferSize=function(E,D,W){ye=E,Re=D,ge=W,t.width=Math.floor(E*W),t.height=Math.floor(D*W),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,D)},this.setEffects=function(E){if(v===jt){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let D=0;D<E.length;D++)if(E[D].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ae)},this.getViewport=function(E){return E.copy(Ce)},this.setViewport=function(E,D,W,F){E.isVector4?Ce.set(E.x,E.y,E.z,E.w):Ce.set(E,D,W,F),oe.viewport(ae.copy(Ce).multiplyScalar(sn()).round())},this.getScissor=function(E){return E.copy(tt)},this.setScissor=function(E,D,W,F){E.isVector4?tt.set(E.x,E.y,E.z,E.w):tt.set(E,D,W,F),oe.scissor(ve.copy(tt).multiplyScalar(sn()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(E){oe.setScissorTest(ct=E)},this.setOpaqueSort=function(E){Fe=E},this.setTransparentSort=function(E){xt=E},this.getClearColor=function(E){return E.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(E=!0,D=!0,W=!0){let F=0;if(E){let B=!1;if(Q!==null){const ce=Q.texture.format;B=f.has(ce)}if(B){const ce=Q.texture.type,Me=g.has(ce),ue=Se.getClearColor(),_e=Se.getClearAlpha(),we=ue.r,Ie=ue.g,Xe=ue.b;Me?(x[0]=we,x[1]=Ie,x[2]=Xe,x[3]=_e,U.clearBufferuiv(U.COLOR,0,x)):(T[0]=we,T[1]=Ie,T[2]=Xe,T[3]=_e,U.clearBufferiv(U.COLOR,0,T))}else F|=U.COLOR_BUFFER_BIT}D&&(F|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(F|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&U.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),C!==null&&C.dispose(),Se.dispose(),le.dispose(),Y.dispose(),ze.dispose(),Pe.dispose(),A.dispose(),ee.dispose(),O.dispose(),de.dispose(),he.dispose(),j.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Ko),ne.removeEventListener("sessionend",Zo),oi.stop()};function Be(E){E.preventDefault(),zr("WebGLRenderer: Context Lost."),N=!0}function Te(){zr("WebGLRenderer: Context Restored."),N=!1;const E=yt.autoReset,D=re.enabled,W=re.autoUpdate,F=re.needsUpdate,B=re.type;Le(),yt.autoReset=E,re.enabled=D,re.autoUpdate=W,re.needsUpdate=F,re.type=B}function fe(E){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ge(E){const D=E.target;D.removeEventListener("dispose",Ge),vt(D)}function vt(E){un(E),Pe.remove(E)}function un(E){const D=Pe.get(E).programs;D!==void 0&&(D.forEach(function(W){j.releaseProgram(W)}),(E.isShaderMaterial||E.isNodeMaterial)&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,D,W,F,B,ce){D===null&&(D=Yt);const Me=B.isMesh&&B.matrixWorld.determinantAffine()<0,ue=Wu(E,D,W,F,B);oe.setMaterial(F,Me);let _e=W.index,we=1;if(F.wireframe===!0){if(_e=O.getWireframeAttribute(W),_e===void 0)return;we=2}const Ie=W.drawRange,Xe=W.attributes.position;let Ee=Ie.start*we,Ve=(Ie.start+Ie.count)*we;ce!==null&&(Ee=Math.max(Ee,ce.start*we),Ve=Math.min(Ve,(ce.start+ce.count)*we)),_e!==null?(Ee=Math.max(Ee,0),Ve=Math.min(Ve,_e.count)):Xe!=null&&(Ee=Math.max(Ee,0),Ve=Math.min(Ve,Xe.count));const pt=Ve-Ee;if(pt<0||pt===1/0)return;de.setup(B,F,ue,W,_e);let st,it=$;if(_e!==null&&(st=M.get(_e),it=te,it.setIndex(st)),B.isMesh)F.wireframe===!0?(oe.setLineWidth(F.wireframeLinewidth*sn()),it.setMode(U.LINES)):it.setMode(U.TRIANGLES);else if(B.isLine){let Nt=F.linewidth;Nt===void 0&&(Nt=1),oe.setLineWidth(Nt*sn()),B.isLineSegments?it.setMode(U.LINES):B.isLineLoop?it.setMode(U.LINE_LOOP):it.setMode(U.LINE_STRIP)}else B.isPoints?it.setMode(U.POINTS):B.isSprite&&it.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))it.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Nt=B._multiDrawStarts,be=B._multiDrawCounts,Bt=B._multiDrawCount,Qe=_e?M.get(_e).bytesPerElement:1,li=Pe.get(F).currentProgram.getUniforms();for(let Ut=0;Ut<Bt;Ut++)li.setValue(U,"_gl_DrawID",Ut),it.render(Nt[Ut]/Qe,be[Ut])}else if(B.isInstancedMesh)it.renderInstances(Ee,pt,B.count);else if(W.isInstancedBufferGeometry){const Nt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,be=Math.min(W.instanceCount,Nt);it.renderInstances(Ee,pt,be)}else it.render(Ee,pt)};function Yo(E,D,W,F){I!==null&&E.isNodeMaterial&&I.setObject(F,E),ft===!0&&K.setState(E,W,!1),E.transparent===!0&&E.side===_n&&E.forceSinglePass===!1?(E.side=Wt,E.needsUpdate=!0,us(E,D,F),E.side=ii,E.needsUpdate=!0,us(E,D,F),E.side=_n):us(E,D,F)}this.compile=function(E,D,W=null){W===null&&(W=E),I!==null&&I.renderStart(E,D,W),y=Y.get(W),y.init(D),S.push(y),W.traverseVisible(function(B){B.isLight&&B.layers.test(D.layers)&&(y.pushLight(B),B.castShadow&&y.pushShadow(B))}),E!==W&&E.traverseVisible(function(B){B.isLight&&B.layers.test(D.layers)&&(y.pushLight(B),B.castShadow&&y.pushShadow(B))}),y.setupLights(),I!==null&&I.updateLights(y.state.lightsArray),tn=this.localClippingEnabled,ft=K.init(this.clippingPlanes,tn),ft===!0&&K.setGlobalState(this.clippingPlanes,D),I!==null&&re.render(y.state.shadowsArray,W,D);const F=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ce=B.material;if(ce)if(Array.isArray(ce))for(let Me=0;Me<ce.length;Me++){const ue=ce[Me];Yo(ue,W,D,B),F.add(ue)}else Yo(ce,W,D,B),F.add(ce)}),y=S.pop(),I!==null&&I.renderEnd(),F},this.compileAsync=function(E,D,W=null){const F=this.compile(E,D,W);return new Promise(B=>{function ce(){if(F.forEach(function(Me){const _e=Pe.get(Me).currentProgram;(_e===void 0||_e.isReady())&&F.delete(Me)}),F.size===0){B(E);return}setTimeout(ce,10)}dt.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let $r=null;function Hu(E){$r&&$r(E)}function Ko(){oi.stop()}function Zo(){oi.start()}const oi=new _u;oi.setAnimationLoop(Hu),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(E){$r=E,ne.setAnimationLoop(E),E===null?oi.stop():oi.start()},ne.addEventListener("sessionstart",Ko),ne.addEventListener("sessionend",Zo),this.render=function(E,D){if(D!==void 0&&D.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;I!==null&&I.renderStart(E,D);const W=ne.enabled===!0&&ne.isPresenting===!0,F=C!==null&&(Q===null||W)&&C.begin(R,Q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(D),D=ne.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,D,Q),y=Y.get(E,S.length),y.init(D),y.state.textureUnits=ze.getTextureUnits(),S.push(y),ut.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Rt.setFromArrayCamera(D):We.setFromProjectionMatrix(ut,xn,D.reversedDepth),tn=this.localClippingEnabled,ft=K.init(this.clippingPlanes,tn),w=le.get(E,p.length),w.init(),p.push(w),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){const Me=R.xr.getDepthSensingMesh();Me!==null&&Yr(Me,D,-1/0,R.sortObjects)}Yr(E,D,0,R.sortObjects),w.finish(),I!==null&&I.updateLights(y.state.lightsArray),R.sortObjects===!0&&w.sort(Fe,xt),nn=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,nn&&Se.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),ft===!0&&K.beginShadows();const B=y.state.shadowsArray;if(re.render(B,E,D),ft===!0&&K.endShadows(),(F&&C.hasRenderPass())===!1){const Me=w.opaque,ue=w.transmissive;if(y.setupLights(),D.isArrayCamera){const _e=D.cameras;if(ue.length>0)for(let we=0,Ie=_e.length;we<Ie;we++){const Xe=_e[we];Jo(Me,ue,E,Xe)}nn&&Se.render(E);for(let we=0,Ie=_e.length;we<Ie;we++){const Xe=_e[we];jo(w,E,Xe,Xe.viewport)}}else ue.length>0&&Jo(Me,ue,E,D),nn&&Se.render(E),jo(w,E,D)}Q!==null&&k===0&&(ze.updateMultisampleRenderTarget(Q),ze.updateRenderTargetMipmap(Q)),F&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,D),de.resetDefaultState(),X=-1,q=null,S.pop(),S.length>0?(y=S[S.length-1],ze.setTextureUnits(y.state.textureUnits),ft===!0&&K.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,p.pop(),p.length>0?w=p[p.length-1]:w=null,I!==null&&I.renderEnd()};function Yr(E,D,W,F){if(E.visible===!1)return;if(E.layers.test(D.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(D);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){const Me=D.isArrayCamera?Rt:We;if(!E.frustumCulled||E.intersectsFrustum(Me)){F&&Ct.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ut);const ue=ee.update(E),_e=E.material;_e.visible&&w.push(E,ue,_e,W,Ct.z,null,D)}}else if(E.isMesh||E.isLine||E.isPoints){const Me=D.isArrayCamera?Rt:We;if(!E.frustumCulled||E.intersectsFrustum(Me)){const ue=ee.update(E),_e=E.material;if(F&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ct.copy(E.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Ct.copy(ue.boundingSphere.center)),Ct.applyMatrix4(E.matrixWorld).applyMatrix4(ut)),Array.isArray(_e)){const we=ue.groups;for(let Ie=0,Xe=we.length;Ie<Xe;Ie++){const Ee=we[Ie],Ve=_e[Ee.materialIndex];Ve&&Ve.visible&&w.push(E,ue,Ve,W,Ct.z,Ee,D)}}else _e.visible&&w.push(E,ue,_e,W,Ct.z,null,D)}}}const ce=E.children;for(let Me=0,ue=ce.length;Me<ue;Me++)Yr(ce[Me],D,W,F)}function jo(E,D,W,F){const{opaque:B,transmissive:ce,transparent:Me}=E;y.setupLightsView(W),ft===!0&&K.setGlobalState(R.clippingPlanes,W),F&&oe.viewport(ae.copy(F)),B.length>0&&Fs(B,D,W),ce.length>0&&Fs(ce,D,W),Me.length>0&&Fs(Me,D,W),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Jo(E,D,W,F){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[F.id]===void 0){const Ee=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[F.id]=new Cn(1,1,{generateMipmaps:!0,type:Ee?In:jt,minFilter:ns,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const ce=y.state.transmissionRenderTarget[F.id],Me=F.viewport||ae;ce.setSize(Me.z*R.transmissionResolutionScale,Me.w*R.transmissionResolutionScale);const ue=R.getRenderTarget(),_e=R.getActiveCubeFace(),we=R.getActiveMipmapLevel();R.setRenderTarget(ce),R.getClearColor(Z),me=R.getClearAlpha(),me<1&&R.setClearColor(16777215,.5),R.clear(),nn&&Se.render(W);const Ie=R.toneMapping;R.toneMapping=Wn;const Xe=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),y.setupLightsView(F),ft===!0&&K.setGlobalState(R.clippingPlanes,F),Fs(E,W,F),ze.updateMultisampleRenderTarget(ce),ze.updateRenderTargetMipmap(ce),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Ve=0,pt=D.length;Ve<pt;Ve++){const st=D[Ve],{object:it,geometry:Nt,material:be,group:Bt}=st;if(be.side===_n&&it.layers.test(F.layers)){const Qe=be.side;be.side=Wt,be.needsUpdate=!0,Qo(it,W,F,Nt,be,Bt),be.side=Qe,be.needsUpdate=!0,Ee=!0}}Ee===!0&&(ze.updateMultisampleRenderTarget(ce),ze.updateRenderTargetMipmap(ce))}R.setRenderTarget(ue,_e,we),R.setClearColor(Z,me),Xe!==void 0&&(F.viewport=Xe),R.toneMapping=Ie}function Fs(E,D,W){const F=D.isScene===!0?D.overrideMaterial:null;for(let B=0,ce=E.length;B<ce;B++){const Me=E[B],{object:ue,geometry:_e,group:we}=Me;let Ie=Me.material;Ie.allowOverride===!0&&F!==null&&(Ie=F),ue.layers.test(W.layers)&&Qo(ue,D,W,_e,Ie,we)}}function Qo(E,D,W,F,B,ce){I!==null&&B.isNodeMaterial&&I.setObject(E,B),E.onBeforeRender(R,D,W,F,B,ce),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(R,D,W,F,E,ce),B.transparent===!0&&B.side===_n&&B.forceSinglePass===!1?(B.side=Wt,B.needsUpdate=!0,R.renderBufferDirect(W,D,F,B,E,ce),B.side=ii,B.needsUpdate=!0,R.renderBufferDirect(W,D,F,B,E,ce),B.side=_n):R.renderBufferDirect(W,D,F,B,E,ce),E.onAfterRender(R,D,W,F,B,ce)}function el(E){let D=0;for(const W of E)W.texture!==null&&D++;return D}function us(E,D,W){D.isScene!==!0&&(D=Yt);const F=Pe.get(E),B=y.state.lights,ce=y.state.shadowsArray,Me=B.state.version,ue=j.getParameters(E,B.state,ce,D,W,y.state.lightProbeGridArray),_e=j.getProgramCacheKey(ue);let we=F.programs;F.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?D.environment:null,F.fog=D.fog;const Ie=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;F.envMap=A.get(E.envMap||F.environment,Ie),F.envMapRotation=F.environment!==null&&E.envMap===null?D.environmentRotation:E.envMapRotation,we===void 0&&(E.addEventListener("dispose",Ge),we=new Map,F.programs=we,F.programVariants=new Map);let Xe=we.get(_e);if(Xe!==void 0){if(F.currentProgram===Xe&&F.lightsStateVersion===Me)return nl(E,ue),Xe}else ue.uniforms=j.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,W,ue),E.onBeforeCompile(ue,R),Xe=j.acquireProgram(ue,_e),we.set(_e,Xe),F.uniforms=ue.uniforms;const Ee=F.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ee.clippingPlanes=K.uniform),nl(E,ue),F.needsLights=qu(E),F.lightsStateVersion=Me,F.needsLights&&(Ee.ambientLightColor.value=B.state.ambient,Ee.sunLights.value=B.state.sun,Ee.sunLightShadows.value=B.state.sunShadow,Ee.directionalLights.value=B.state.directional,Ee.directionalLightShadows.value=B.state.directionalShadow,Ee.spotLights.value=B.state.spot,Ee.spotLightShadows.value=B.state.spotShadow,Ee.rectAreaLights.value=B.state.rectArea,Ee.ltc_1.value=B.state.rectAreaLTC1,Ee.ltc_2.value=B.state.rectAreaLTC2,Ee.pointLights.value=B.state.point,Ee.pointLightShadows.value=B.state.pointShadow,Ee.hemisphereLights.value=B.state.hemi,Ee.sunShadowMatrix.value=B.state.sunShadowMatrix,Ee.sunShadowCascade.value=B.state.sunShadowCascade,Ee.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ee.spotLightMatrix.value=B.state.spotLightMatrix,Ee.spotLightMap.value=B.state.spotLightMap,Ee.pointShadowMatrix.value=B.state.pointShadowMatrix),F.numLightProbeGrids=el(y.state.lightProbeGridArray),F.currentProgram=Xe,F.uniformsList=null,Xe}function Vu(E,D,W,F,B){const ce=Pe.get(E),Me=ce.currentProgram.id+","+F+","+B;let ue=ce.programVariants.get(Me);return ue===void 0?(ue=us(E,D,W),ce.programVariants.set(Me,ue)):(ce.currentProgram=ue,ce.uniformsList=null,ce.outputColorSpace=F,ce.toneMapping=B),ue}function tl(E){if(E.uniformsList===null){const D=E.currentProgram.getUniforms();E.uniformsList=Cr.seqWithValue(D.seq,E.uniforms)}return E.uniformsList}function nl(E,D){const W=Pe.get(E);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function Wu(E,D,W,F,B){D.isScene!==!0&&(D=Yt),ze.resetTextureUnits();const ce=D.fog,Me=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?D.environment:null,ue=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ke.workingColorSpace,_e=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,we=A.get(F.envMap||Me,_e),Ie=F.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xe=!!W.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ee=!!W.morphAttributes.position,Ve=!!W.morphAttributes.normal,pt=!!W.morphAttributes.color;let st=Wn;F.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(st=R.toneMapping);const it=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Nt=it!==void 0?it.length:0,be=Pe.get(F),Bt=y.state.lights;if(ft===!0&&(tn===!0||E!==q)){const ot=E===q&&F.id===X;K.setState(F,E,ot)}let Qe=!1,li=!1;F.version===be.__version?be.needsLights&&be.lightsStateVersion!==Bt.state.version||B.isBatchedMesh&&be.batching===!1||!B.isBatchedMesh&&be.batching===!0||B.isBatchedMesh&&be.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&be.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&be.instancing===!1||!B.isInstancedMesh&&be.instancing===!0||B.isSkinnedMesh&&be.skinning===!1||!B.isSkinnedMesh&&be.skinning===!0||B.isInstancedMesh&&be.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&be.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&be.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&be.instancingMorph===!1&&B.morphTexture!==null||be.envMap!==we||F.fog===!0&&be.fog!==ce||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==K.numPlanes||be.numIntersection!==K.numIntersection)||be.vertexAlphas!==Ie||be.vertexTangents!==Xe||be.morphTargets!==Ee||be.morphNormals!==Ve||be.morphColors!==pt||be.morphTargetsCount!==Nt||be.numLightProbeGrids!==el(y.state.lightProbeGridArray)?Qe=!0:(be.outputColorSpace!==ue||be.toneMapping!==st)&&(li=!0):(Qe=!0,be.__version=F.version);let Ut=be.currentProgram;(Qe===!0||li===!0)&&(Ut=li===!0?Vu(F,D,B,ue,st):us(F,D,B),I&&F.isNodeMaterial&&I.onUpdateProgram(F,Ut,be));let ks=!1,Kn=!1,ci=!1;const Ze=Ut.getUniforms(),wt=be.uniforms;if(oe.useProgram(Ut.program)&&(ks=!0,Kn=!0,ci=!0),F.id!==X&&(X=F.id,Kn=!0),ks||q!==E){oe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ze.setValue(U,"projectionMatrix",E.projectionMatrix),Ze.setValue(U,"viewMatrix",E.matrixWorldInverse);const Mt=Ze.map.cameraPosition;Mt!==void 0&&Mt.setValue(U,cn.setFromMatrixPosition(E.matrixWorld)),ht.logarithmicDepthBuffer&&Ze.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Ze.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,Kn=!0,ci=!0)}if(be.needsLights&&(Bt.state.sunShadowMap.length>0&&Ze.setValue(U,"sunShadowMap",Bt.state.sunShadowMap,ze),Bt.state.directionalShadowMap.length>0&&Ze.setValue(U,"directionalShadowMap",Bt.state.directionalShadowMap,ze),Bt.state.spotShadowMap.length>0&&Ze.setValue(U,"spotShadowMap",Bt.state.spotShadowMap,ze),Bt.state.pointShadowMap.length>0&&Ze.setValue(U,"pointShadowMap",Bt.state.pointShadowMap,ze)),B.isSkinnedMesh){Ze.setOptional(U,B,"bindMatrix"),Ze.setOptional(U,B,"bindMatrixInverse");const ot=B.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),Ze.setValue(U,"boneTexture",ot.boneTexture,ze))}B.isBatchedMesh&&(Ze.setOptional(U,B,"batchingTexture"),Ze.setValue(U,"batchingTexture",B._matricesTexture,ze),Ze.setOptional(U,B,"batchingIdTexture"),Ze.setValue(U,"batchingIdTexture",B._indirectTexture,ze),Ze.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&Ze.setValue(U,"batchingColorTexture",B._colorsTexture,ze));const dn=W.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&P.update(B,W,Ut),(Kn||be.receiveShadow!==B.receiveShadow)&&(be.receiveShadow=B.receiveShadow,Ze.setValue(U,"receiveShadow",B.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&D.environment!==null&&(wt.envMapIntensity.value=D.environmentIntensity),wt.dfgLUT!==void 0&&(wt.dfgLUT.value=pg()),Kn){if(Ze.setValue(U,"toneMappingExposure",R.toneMappingExposure),be.needsLights&&Xu(wt,ci),ce&&F.fog===!0&&se.refreshFogUniforms(wt,ce),se.refreshMaterialUniforms(wt,F,ge,Re,y.state.transmissionRenderTarget[E.id]),be.needsLights&&be.numLightProbeGrids>0){const ot=b;let Mt=0;for(const yn of y.state.lightProbeGridArray)yn.texture!==null&&(ot.textures[Mt]=yn.texture,ot.min[Mt]=yn.boundingBox.min,ot.max[Mt]=yn.boundingBox.max,ot.resolution[Mt]=yn.resolution,ot.intensity[Mt]=yn.intensity,Mt++);for(const yn in ot)ot[yn].length=Mt;wt.probesSH.value=ot.textures,wt.probesMin.value=ot.min,wt.probesMax.value=ot.max,wt.probesResolution.value=ot.resolution,wt.probesIntensity.value=ot.intensity}Cr.upload(U,tl(be),wt,ze)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Cr.upload(U,tl(be),wt,ze),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Ze.setValue(U,"center",B.center),Ze.setValue(U,"modelViewMatrix",B.modelViewMatrix),Ze.setValue(U,"normalMatrix",B.normalMatrix),Ze.setValue(U,"modelMatrix",B.matrixWorld),F.uniformsGroups!==void 0){const ot=F.uniformsGroups;for(let Mt=0,yn=ot.length;Mt<yn;Mt++){const sl=ot[Mt];he.update(sl,Ut),he.bind(sl,Ut)}}return Ut}function Xu(E,D){E.ambientLightColor.needsUpdate=D,E.sunLights.needsUpdate=D,E.sunLightShadows.needsUpdate=D,E.directionalLights.needsUpdate=D,E.directionalLightShadows.needsUpdate=D,E.pointLights.needsUpdate=D,E.pointLightShadows.needsUpdate=D,E.spotLights.needsUpdate=D,E.spotLightShadows.needsUpdate=D,E.rectAreaLights.needsUpdate=D,E.hemisphereLights.needsUpdate=D}function qu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(E,D,W){const F=Pe.get(E);F.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Pe.get(E.texture).__webglTexture=D,Pe.get(E.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:W,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,D){const W=Pe.get(E);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(E,D=0,W=0){Q=E,J=D,k=W;let F=null,B=!1,ce=!1;if(E){const ue=Pe.get(E);if(ue.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(U.FRAMEBUFFER,ue.__webglFramebuffer),ae.copy(E.viewport),ve.copy(E.scissor),Ne=E.scissorTest,oe.viewport(ae),oe.scissor(ve),oe.setScissorTest(Ne),X=-1;return}else if(ue.__webglFramebuffer===void 0)ze.setupRenderTarget(E);else if(ue.__hasExternalTextures)ze.rebindTextures(E,Pe.get(E.texture).__webglTexture,Pe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ie=E.depthTexture;if(ue.__boundDepthTexture!==Ie){if(Ie!==null&&Pe.has(Ie)&&(E.width!==Ie.image.width||E.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(E)}}const _e=E.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ce=!0);const we=Pe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(we[D])?F=we[D][W]:F=we[D],B=!0):E.samples>0&&ze.useMultisampledRTT(E)===!1?F=Pe.get(E).__webglMultisampledFramebuffer:Array.isArray(we)?F=we[W]:F=we,ae.copy(E.viewport),ve.copy(E.scissor),Ne=E.scissorTest}else ae.copy(Ce).multiplyScalar(ge).round(),ve.copy(tt).multiplyScalar(ge).round(),Ne=ct;if(W!==0&&(F=L),oe.bindFramebuffer(U.FRAMEBUFFER,F)&&oe.drawBuffers(E,F),oe.viewport(ae),oe.scissor(ve),oe.setScissorTest(Ne),B){const ue=Pe.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,ue.__webglTexture,W)}else if(ce){const ue=D;for(let _e=0;_e<E.textures.length;_e++){const we=Pe.get(E.textures[_e]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+_e,we.__webglTexture,W,ue)}}else if(E!==null&&W!==0){const ue=Pe.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ue.__webglTexture,W)}X=-1};function il(E){const D=Pe.get(E);return(D.__readFormat!==E.format||D.__readType!==E.type)&&(D.__readFormat=E.format,D.__readType=E.type,D.__formatReadable=ht.textureFormatReadable(E.format),D.__typeReadable=ht.textureTypeReadable(E.type)),D}this.readRenderTargetPixels=function(E,D,W,F,B,ce,Me,ue=0){if(!(E&&E.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me]),Array.isArray(_e)&&(_e=_e[0]),_e){const we=oe.getBoundFramebuffer(U.READ_FRAMEBUFFER);oe.bindFramebuffer(U.READ_FRAMEBUFFER,_e);try{const Ie=E.textures[ue],Xe=Ie.format,Ee=Ie.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ue);const Ve=il(Ie);if(Ve.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=E.width-F&&W>=0&&W<=E.height-B&&U.readPixels(D,W,F,B,ie.convert(Xe),ie.convert(Ee),ce)}finally{oe.bindFramebuffer(U.READ_FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(E,D,W,F,B,ce,Me,ue=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me]),Array.isArray(_e)&&(_e=_e[0]),_e)if(D>=0&&D<=E.width-F&&W>=0&&W<=E.height-B){const we=oe.getBoundFramebuffer(U.READ_FRAMEBUFFER);oe.bindFramebuffer(U.READ_FRAMEBUFFER,_e);const Ie=E.textures[ue],Xe=Ie.format,Ee=Ie.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ue);const Ve=il(Ie);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,pt),U.bufferData(U.PIXEL_PACK_BUFFER,ce.byteLength,U.STREAM_READ),U.readPixels(D,W,F,B,ie.convert(Xe),ie.convert(Ee),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(U.READ_FRAMEBUFFER,we);const st=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wd(U,st,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,pt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ce),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(pt),U.deleteSync(st),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,D=null,W=0){const F=Math.pow(2,-W),B=Math.floor(E.image.width*F),ce=Math.floor(E.image.height*F),Me=D!==null?D.x:0,ue=D!==null?D.y:0;ze.setTexture2D(E,0),oe.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Me,ue,B,ce),oe.unbindTexture()},this.copyTextureToTexture=function(E,D,W=null,F=null,B=0,ce=0){let Me,ue,_e,we,Ie,Xe,Ee,Ve,pt;const st=E.isCompressedTexture?E.mipmaps[ce]:E.image;if(W!==null)Me=W.max.x-W.min.x,ue=W.max.y-W.min.y,_e=W.isBox3?W.max.z-W.min.z:1,we=W.min.x,Ie=W.min.y,Xe=W.isBox3?W.min.z:0;else{const Ze=Math.pow(2,-B);Me=Math.floor(E.width*Ze),ue=Math.floor(E.height*Ze),E.isDataArrayTexture?_e=st.depth:E.isData3DTexture?_e=Math.floor(st.depth*Ze):_e=1,we=0,Ie=0,Xe=0}F!==null?(Ee=F.x,Ve=F.y,pt=F.z):(Ee=0,Ve=0,pt=0);const it=ie.convert(D.format),Nt=ie.convert(D.type);let be;D.isData3DTexture?(ze.setTexture3D(D,0),be=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(ze.setTexture2DArray(D,0),be=U.TEXTURE_2D_ARRAY):(ze.setTexture2D(D,0),be=U.TEXTURE_2D),oe.activeTexture(U.TEXTURE0),oe.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),oe.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),oe.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);const Bt=oe.getParameter(U.UNPACK_ROW_LENGTH),Qe=oe.getParameter(U.UNPACK_IMAGE_HEIGHT),li=oe.getParameter(U.UNPACK_SKIP_PIXELS),Ut=oe.getParameter(U.UNPACK_SKIP_ROWS),ks=oe.getParameter(U.UNPACK_SKIP_IMAGES);oe.pixelStorei(U.UNPACK_ROW_LENGTH,st.width),oe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,st.height),oe.pixelStorei(U.UNPACK_SKIP_PIXELS,we),oe.pixelStorei(U.UNPACK_SKIP_ROWS,Ie),oe.pixelStorei(U.UNPACK_SKIP_IMAGES,Xe);const Kn=E.isDataArrayTexture||E.isData3DTexture,ci=D.isDataArrayTexture||D.isData3DTexture;if(E.isDepthTexture){const Ze=Pe.get(E),wt=Pe.get(D),dn=Pe.get(Ze.__renderTarget),ot=Pe.get(wt.__renderTarget);oe.bindFramebuffer(U.READ_FRAMEBUFFER,dn.__webglFramebuffer),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let Mt=0;Mt<_e;Mt++)Kn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.get(E).__webglTexture,B,Xe+Mt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.get(D).__webglTexture,ce,pt+Mt)),U.blitFramebuffer(we,Ie,we+Me,Ie+ue,Ee,Ve,Ee+Me,Ve+ue,U.DEPTH_BUFFER_BIT,U.NEAREST);oe.bindFramebuffer(U.READ_FRAMEBUFFER,null),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||Pe.has(E)){const Ze=Pe.get(E),wt=Pe.get(D);oe.bindFramebuffer(U.READ_FRAMEBUFFER,G),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let dn=0;dn<_e;dn++)Kn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ze.__webglTexture,B,Xe+dn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ze.__webglTexture,B),ci?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wt.__webglTexture,ce,pt+dn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wt.__webglTexture,ce),B!==0?U.blitFramebuffer(we,Ie,we+Me,Ie+ue,Ee,Ve,Ee+Me,Ve+ue,U.COLOR_BUFFER_BIT,U.NEAREST):ci?U.copyTexSubImage3D(be,ce,Ee,Ve,pt+dn,we,Ie,Me,ue):U.copyTexSubImage2D(be,ce,Ee,Ve,we,Ie,Me,ue);oe.bindFramebuffer(U.READ_FRAMEBUFFER,null),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ci?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(be,ce,Ee,Ve,pt,Me,ue,_e,it,Nt,st.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(be,ce,Ee,Ve,pt,st.width,st.height,_e,it,st.data):U.texSubImage3D(be,ce,Ee,Ve,pt,Me,ue,_e,it,Nt,st):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ce,Ee,Ve,Me,ue,it,Nt,st.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ce,Ee,Ve,st.width,st.height,it,st.data):U.texSubImage2D(U.TEXTURE_2D,ce,Ee,Ve,Me,ue,it,Nt,st);oe.pixelStorei(U.UNPACK_ROW_LENGTH,Bt),oe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qe),oe.pixelStorei(U.UNPACK_SKIP_PIXELS,li),oe.pixelStorei(U.UNPACK_SKIP_ROWS,Ut),oe.pixelStorei(U.UNPACK_SKIP_IMAGES,ks),ce===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(be),oe.unbindTexture()},this.initRenderTarget=function(E){Pe.get(E).__webglFramebuffer===void 0&&ze.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ze.setTextureCube(E,0):E.isData3DTexture?ze.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ze.setTexture2DArray(E,0):ze.setTexture2D(E,0),oe.unbindTexture()},this.resetState=function(){J=0,k=0,Q=null,oe.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}function gg(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Dt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){const d=i[u];let h=0,_=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),_++}if(_!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0;const d=[];for(let h=0;h<i.length;++h){const _=i[h].index;for(let m=0;m<_.count;++m)d.push(_.getX(m)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(const u in r){const d=pc(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const _=[];for(let v=0;v<a[u].length;++v)_.push(a[u][v][h]);const m=pc(_);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function pc(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const d=u.isInterleavedBufferAttribute?Jt:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new vn(a,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let h=0,_=u.count;h<_;h++)for(let m=0;m<t;m++){const v=u.getComponent(h,m);o.setComponent(h+d,m,v)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const _g=new Float64Array(1);new Int32Array(_g.buffer);const xg=new Ai(1,1,1),vg=new Rn(1,1);new os(1,1,1,10);new Ri(1,0);new Ri(1,1);const Sg=(()=>{const i=new Dt;return i.setAttribute("position",new _t([-.16,0,0,.16,0,0,0,-.42,0],3)),i.setAttribute("uv",new _t([0,1,1,1,.5,0],2)),i.computeVertexNormals(),i})();function on(i,e=0,t=0){const n=new ke(i);return n.offsetHSL(0,t,e),"#"+n.getHexString()}function Dn(i=1){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}const es=new Map;function V(i,e={}){const t=i+JSON.stringify(e);return es.has(t)||es.set(t,new Us({color:i,roughness:.88,metalness:0,flatShading:!0,...e})),es.get(t)}function as(i,e={}){const t="basic:"+i+JSON.stringify(e);return es.has(t)||es.set(t,new zs({color:i,...e})),es.get(t)}function xi(i,e={}){return new Us({map:i,roughness:.92,metalness:0,...e})}function yg(i,e={}){return new zs({map:i,toneMapped:!1,transparent:!!e.transparent,alphaTest:e.alphaTest||0,side:e.doubleSide?_n:ii,depthWrite:e.depthWrite!==!1,...e})}class Sn{constructor(){this.buckets=new Map}addGeometry(e,t,n,s=!1){let r=e.index?e.toNonIndexed():e.clone();r.applyMatrix4(n),r.hasAttribute("uv2")&&r.deleteAttribute("uv2"),r.clearGroups();const a=t.uuid+(s?"|c":"|n");this.buckets.has(a)||this.buckets.set(a,{material:t,cast:s,geos:[]}),this.buckets.get(a).geos.push(r)}_matrix(e,t,n,s=0,r=0,a=0,o=1,l=1,c=1){const u=new Ei().setFromEuler(new Yn(s,r,a,"YXZ"));return new et().compose(new z(e,t,n),u,new z(o,l,c))}box(e,t,n,s,r,a,o,l={}){return this.addGeometry(xg,e,this._matrix(r,a,o,l.rx,l.ry,l.rz,t,n,s),!!l.cast),this}cyl(e,t,n,s,r,a,o,l,c={}){const u=new os(t,n,s,r);return this.addGeometry(u,e,this._matrix(a,o,l,c.rx,c.ry,c.rz),!!c.cast),this}ico(e,t,n,s,r,a,o={}){const l=new Ri(t,n);return this.addGeometry(l,e,this._matrix(s,r,a,o.rx,o.ry,o.rz,o.sx||1,o.sy||1,o.sz||1),!!o.cast),this}sphere(e,t,n,s,r,a={}){const o=new Os(t,a.ws||10,a.hs||7);return this.addGeometry(o,e,this._matrix(n,s,r,a.rx,a.ry,a.rz,a.sx||1,a.sy||1,a.sz||1),!!a.cast),this}build(e){for(const t of this.buckets.values()){if(!t.geos.length)continue;const n=gg(t.geos,!1);for(const r of t.geos)r.dispose();if(!n)continue;const s=new gt(n,t.material);s.castShadow=t.cast,s.receiveShadow=!0,e.add(s)}return this.buckets.clear(),e}}function kt(i,e,t,{repeat:n=null,anisotropy:s=4}={}){const r=document.createElement("canvas");r.width=i,r.height=e;const a=r.getContext("2d");t(a,i,e);const o=new sh(r);return o.colorSpace=qt,o.anisotropy=s,n&&(o.wrapS=o.wrapT=_i,o.repeat.set(n[0],n[1])),o}function mc(i,e,t,n,s,r=400){let a=Math.floor(n);do{if(i.font=`${r} ${a}px "${s}", sans-serif`,i.measureText(e).width<=t)break;a-=2}while(a>10);return a}function Qt(i,e={}){const{w:t=512,h:n=128,bg:s="#efe2c4",fg:r="#2c2118",border:a=8,borderColor:o=null,stripe:l=null,stripePos:c="both",font:u="Russo One",weight:d=400,size:h=null,sub:_=null,subColor:m=null,subSize:v=.3,subFont:f="PT Sans",padding:g=26,grain:x=.08,seed:T=7,autoCase:b=!1}=e,w=b?i.toUpperCase():i;return kt(t,n,y=>{y.fillStyle=s,y.fillRect(0,0,t,n);const p=y.createLinearGradient(0,0,0,n);p.addColorStop(0,"rgba(255,255,255,0.12)"),p.addColorStop(.55,"rgba(255,255,255,0)"),p.addColorStop(1,"rgba(0,0,0,0.10)"),y.fillStyle=p,y.fillRect(0,0,t,n);const S=o||r;if(a>0&&(y.strokeStyle=S,y.lineWidth=a,y.strokeRect(a/2+2,a/2+2,t-a-4,n-a-4)),l){y.fillStyle=l;const I=Math.max(5,n*.06);c!=="bottom"&&y.fillRect(a+2,a+2,t-a*2-4,I),c!=="top"&&y.fillRect(a+2,n-a-2-I,t-a*2-4,I)}if(x>0){const I=Dn(T+t),L=Math.floor(t*n/700*x*8);for(let G=0;G<L;G++)y.fillStyle=I()>.5?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.07)",y.fillRect(I()*t,I()*n,1+I()*3,1+I()*2)}const C=t-g*2,R=_?n*(1-v-.1):n;let N=h||Math.floor(R*.62);if(N=mc(y,w,C,N,u,d),y.fillStyle=r,y.textAlign="center",y.textBaseline="middle",y.font=`${d} ${N}px "${u}", sans-serif`,y.fillText(w,t/2,_?n*(.5-v/2-.02):n*.5+2),_){let I=Math.min(n*v,t*.85/Math.max(8,_.length)*1.75);I=mc(y,_,C,I,f,700),y.fillStyle=m||r,y.font=`700 ${I}px "${f}", sans-serif`,y.fillText(_,t/2,n*(.5+(1-v)/2-.01))}})}function Mg({title:i,sub:e,top:t="PRL • 1980",bg:n="#efe1c2",fg:s="#a62e28",accent:r="#2f4f7a",w:a=1024,h:o=320}){return kt(a,o,l=>{l.fillStyle=n,l.fillRect(0,0,a,o),l.save(),l.translate(105,o/2);for(let u=0;u<12;u++)l.rotate(Math.PI/6),l.fillStyle=u%2?r:s,l.globalAlpha=.9,l.beginPath(),l.moveTo(0,0),l.lineTo(260,-24),l.lineTo(260,24),l.closePath(),l.fill();l.restore(),l.fillStyle=n,l.beginPath(),l.arc(105,o/2,62,0,Math.PI*2),l.fill(),l.strokeStyle=s,l.lineWidth=8,l.stroke(),l.fillStyle=s,l.font='400 28px "Russo One", sans-serif',l.textAlign="center",l.fillText("★",105,o/2+11),l.textAlign="center",l.fillStyle=r,l.font='700 26px "PT Mono", monospace',l.fillText(t,a/2+70,48),l.fillStyle=s;let c=168;do l.font=`400 ${c}px "Russo One", sans-serif`,c-=4;while(l.measureText(i).width>a-360&&c>40);if(l.fillText(i,a/2+70,o*.53),e){l.fillStyle=r;let u=32;do l.font=`700 ${u}px "PT Sans", sans-serif`,u-=2;while(l.measureText(e).width>a-360&&u>15);l.fillText(e,a/2+70,o-40)}l.strokeStyle=r,l.lineWidth=8,l.strokeRect(14,14,a-28,o-28)})}function Go(i,e="#efe2c4",t=8){return kt(256,128,(n,s,r)=>{const a=s/t;for(let o=0;o<t;o++)n.fillStyle=o%2?e:i,n.fillRect(o*a,0,a+1,r),n.fillStyle="rgba(0,0,0,0.07)",n.fillRect(o*a+a-2,0,2,r);n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(0,r-8,s,8),n.fillStyle="rgba(255,255,255,0.07)",n.fillRect(0,0,s,10)})}function Cu(i,e="#efe2c4",t=12){return kt(768,84,(n,s,r)=>{const a=s/t;for(let o=0;o<t;o++){const l=o*a,c=l+a/2;n.fillStyle=o%2?e:i,n.beginPath(),n.moveTo(l,0),n.lineTo(l,24),n.arc(c,24,a/2,Math.PI,0,!0),n.lineTo(l+a,0),n.closePath(),n.fill(),n.strokeStyle="rgba(0,0,0,0.14)",n.lineWidth=2,n.stroke(),n.fillStyle="rgba(0,0,0,0.07)",n.fillRect(l,0,2,24)}n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(0,0,s,6)})}function gc(i=3,e=["#b4a58f","#a69680","#b9ab95","#9a8c79","#c0af96","#8f8373"]){return kt(512,512,(t,n,s)=>{const r=Dn(i);t.fillStyle="#7e7364",t.fillRect(0,0,n,s);const a=10,o=6,l=s/a,c=n/o;for(let u=0;u<a;u++){const d=u%2*c*.5;for(let h=-1;h<=o;h++){const _=h*c+d+2.5,m=u*l+2.5,v=c-5,f=l-5;t.fillStyle=e[Math.floor(r()*e.length)],t.beginPath(),t.roundRect(_,m,v,f,6),t.fill(),t.fillStyle="rgba(255,255,255,0.10)",t.fillRect(_+5,m+4,v-10,3),t.fillStyle="rgba(0,0,0,0.10)",t.fillRect(_+5,m+f-7,v-10,3),r()<.35&&(t.fillStyle="rgba(60,50,40,0.10)",t.beginPath(),t.arc(_+v*r(),m+f*r(),8+r()*16,0,Math.PI*2),t.fill())}}for(let u=0;u<900;u++)t.fillStyle=r()>.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",t.fillRect(r()*n,r()*s,2,2)})}function bg(){return kt(256,256,(i,e,t)=>{const n=Dn(91);i.fillStyle="#6c6964",i.fillRect(0,0,e,t);for(let s=0;s<2600;s++)i.fillStyle=n()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.10)",i.fillRect(n()*e,n()*t,1+n()*2,1+n()*2)})}function Eg(){return kt(512,256,(i,e,t)=>{i.fillStyle="#7c3329",i.fillRect(0,0,e,t),i.strokeStyle="#d4b277",i.lineWidth=10,i.strokeRect(12,12,e-24,t-24),i.strokeStyle="#3f2c24",i.lineWidth=4,i.strokeRect(28,28,e-56,t-56),i.save(),i.translate(e/2,t/2),i.rotate(Math.PI/4),i.fillStyle="#3c3f48",i.fillRect(-58,-58,116,116),i.strokeStyle="#d4b277",i.lineWidth=7,i.strokeRect(-58,-58,116,116),i.fillStyle="#d4b277",i.fillRect(-22,-22,44,44),i.restore(),i.fillStyle="#d4b277";for(const n of[90,e-90])for(const s of[70,t-70])i.save(),i.translate(n,s),i.rotate(Math.PI/4),i.fillRect(-15,-15,30,30),i.restore();i.fillStyle="#d4b277";for(let n=8;n<t;n+=12)i.fillRect(0,n,12,5),i.fillRect(e-12,n,12,5)})}function Tg(){return kt(512,384,(i,e,t)=>{i.fillStyle="#071a0c",i.fillRect(0,0,e,t);for(let n=0;n<t;n+=4)i.fillStyle="rgba(0,0,0,0.22)",i.fillRect(0,n,e,2);i.fillStyle="#8dff92",i.shadowColor="#5dff70",i.shadowBlur=12,i.font='400 46px "Russo One", sans-serif',i.fillText("UNITRA",30,62),i.font='700 24px "PT Mono", monospace',i.fillText("MERKURY 80",32,94),i.fillStyle="#b6ffba",i.font='400 22px "PT Mono", monospace',i.fillText("> SYSTEM ZAOPATRZENIA",32,160),i.fillText("> TARGOWISKO v1.980",32,192),i.fillText("> KATALOG: 12 POZYCJI",32,224),i.fillStyle="#e1ffe2",i.fillText("GOTOWY _",32,290),i.fillStyle="#8dff92",i.fillRect(32,318,448,4),i.font='400 16px "PT Mono", monospace',i.fillText("NACISNIJ [K] ABY ROZPOCZĄĆ",32,352),i.shadowBlur=0})}function wg(){return kt(384,448,(i,e,t)=>{i.fillStyle="#243a32",i.fillRect(0,0,e,t),i.strokeStyle="#c9a76c",i.lineWidth=16,i.strokeRect(10,10,e-20,t-20),i.fillStyle="#f3ead7",i.textAlign="center",i.font='400 62px "Russo One", sans-serif',i.fillText("CENNIK",e/2,102),i.strokeStyle="rgba(243,234,215,0.7)",i.lineWidth=4,i.beginPath(),i.moveTo(50,126),i.lineTo(e-50,128),i.stroke(),i.font='700 44px "PT Sans", sans-serif',i.fillStyle="#ffd27a",i.fillText("od 25 zł",e/2,194),i.fillStyle="#f3ead7",i.font='700 34px "PT Sans", sans-serif',i.fillText("TARGOWANIE",e/2,286),i.fillText("WSKAZANE!",e/2,330),i.font='700 27px "PT Mono", monospace',i.fillStyle="#b8d8c1",i.fillText("JEANSY USA",e/2,392)})}function Ag(i,{fg:e="#9a2f27",bg:t="#f4ead2"}={}){return kt(256,128,(n,s,r)=>{n.fillStyle=t,n.fillRect(0,0,s,r),n.strokeStyle=e,n.lineWidth=7,n.strokeRect(6,6,s-12,r-12),n.fillStyle=e,n.textAlign="center",n.textBaseline="middle";let a=62;do n.font=`400 ${a}px "Russo One", sans-serif`,a-=2;while(n.measureText(i).width>s-40&&a>20);n.fillText(i,s/2,r/2+3)})}function Rg(){return kt(512,256,(i,e,t)=>{i.fillStyle="#d5c7aa",i.fillRect(0,0,e,t);const n=[["TYGODNIK","#b63a2f","#f5e6c8"],["KRONIKA","#2e4f7c","#f5e6c8"],["MALUCH","#d7a534","#2c241c"],["MODA","#e7d7b8","#8e2f66"],["SPORT","#3c6b4a","#f5e6c8"],["FILM","#6a3f76","#ffd77a"],["GIEŁDA","#e8dcc3","#2c5a6a"],["DZIAŁKOWIEC","#4c7a3d","#f5e6c8"]],s=e/4,r=t/2;for(let a=0;a<8;a++){const o=a%4*s,l=Math.floor(a/4)*r,[c,u,d]=n[a];i.fillStyle=u,i.fillRect(o+6,l+6,s-12,r-12),i.fillStyle="rgba(0,0,0,0.15)",i.fillRect(o+s-11,l+6,5,r-12),i.fillStyle=d,i.textAlign="center";let h=29;do i.font=`400 ${h}px "Russo One", sans-serif`,h-=2;while(i.measureText(c).width>s-24&&h>12);i.fillText(c,o+s/2,l+46),i.globalAlpha=.5,i.fillRect(o+24,l+64,s-48,r-88),i.globalAlpha=1,i.fillStyle=u,i.beginPath(),i.arc(o+s/2,l+64+(r-88)/2,16,0,Math.PI*2),i.fill()}})}function wa({top:i="TARGOWISKO MIEJSKIE",title:e="KUPUJ TANIO",sub:t="I SMACZNIE!",bg:n="#efe1c2",fg:s="#25201c",accent:r="#b1372e",motif:a="sun"}){return kt(384,512,(o,l,c)=>{if(o.fillStyle=n,o.fillRect(0,0,l,c),o.fillStyle=r,a==="sun"){o.beginPath(),o.arc(l/2,200,118,Math.PI,0),o.fill();for(let h=0;h<7;h++)o.save(),o.translate(l/2,200),o.rotate(-Math.PI+(h+.5)*Math.PI/7),o.fillRect(-5,-170,10,52),o.restore()}else if(a==="bars")for(let h=0;h<5;h++)o.fillStyle=h%2?s:r,o.fillRect(0,70+h*42,l,30);else a==="diamond"&&(o.save(),o.translate(l/2,200),o.rotate(Math.PI/4),o.fillRect(-105,-105,210,210),o.fillStyle=n,o.fillRect(-60,-60,120,120),o.fillStyle=r,o.fillRect(-26,-26,52,52),o.restore());o.fillStyle=s,o.textAlign="center",o.font='700 23px "PT Mono", monospace',o.fillText(i.toUpperCase(),l/2,42),o.font='400 52px "Russo One", sans-serif';let u=54;do o.font=`400 ${u}px "Russo One", sans-serif`,u-=2;while(o.measureText(e).width>l-40&&u>24);o.fillText(e,l/2,374),o.fillStyle=r,o.font='700 37px "PT Sans", sans-serif';let d=38;do o.font=`700 ${d}px "PT Sans", sans-serif`,d-=2;while(o.measureText(t).width>l-40&&d>18);o.fillText(t,l/2,426),o.strokeStyle=s,o.lineWidth=8,o.strokeRect(12,12,l-24,c-24),o.fillStyle=s,o.fillRect(40,456,l-80,5),o.font='700 19px "PT Mono", monospace',o.fillText("PRL • HANDEL • 1980",l/2,490)})}function Cg(){return kt(512,320,(i,e,t)=>{i.fillStyle="#1c4d88",i.fillRect(0,0,e,t),i.fillStyle="#e2b63f",i.save(),i.translate(e/2,t/2),i.rotate(-.08),i.fillRect(-e,-62,e*2,112),i.restore(),i.fillStyle="#16283e",i.textAlign="center",i.font='400 86px "Russo One", sans-serif',i.fillText("PEWEX",e/2,t/2+22),i.fillStyle="#f5e9cf",i.font='700 30px "PT Sans", sans-serif',i.fillText("TOWARY Z IMPORTU",e/2,68),i.font='700 25px "PT Mono", monospace',i.fillText("JEANSY • ADIDASY • KOSMETYKI",e/2,t-36),i.strokeStyle="#f5e9cf",i.lineWidth=8,i.strokeRect(10,10,e-20,t-20)})}function Pg(){return kt(512,320,(i,e,t)=>{i.fillStyle="#f0e4ca",i.fillRect(0,0,e,t),i.fillStyle="#a5322b",i.fillRect(0,0,e,88),i.fillStyle="#f7ecd4",i.textAlign="center",i.font='400 58px "Russo One", sans-serif',i.fillText("BAR MLECZNY",e/2,64),i.fillStyle="#2b241d",i.font='700 30px "PT Mono", monospace',i.fillText("ZUPA POMIDOROWA .... 5 zł",e/2,140),i.fillText("PLACEK ZIEMNIACZANY ... 8 zł",e/2,182),i.fillText("KOMBINAT NALEŚNIKOWY .... 9 zł",e/2,224),i.fillStyle="#a5322b",i.font='700 24px "PT Sans", sans-serif',i.fillText("ZAPRASZAMY! SMACZNEGO!",e/2,282),i.strokeStyle="#2b241d",i.lineWidth=8,i.strokeRect(8,8,e-16,t-16)})}function at(i,e,t,n,s,r,a,o={}){const l=yg(e,o),c=new gt(vg,l);return c.scale.set(t,n,1),c.position.set(s,r,a),c.rotation.set(o.rx||0,o.ry||0,o.rz||0,"YXZ"),c.renderOrder=o.renderOrder||0,i.add(c),c}function Lg(i){const e=new ri({side:Wt,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new ke("#4779a8")},midColor:{value:new ke("#e9c293")},bottomColor:{value:new ke("#d7b48e")}},vertexShader:`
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
    `}),t=new gt(new Os(120,24,14),e);t.renderOrder=-10,i.add(t);const n=kt(256,256,(l,c,u)=>{const d=l.createRadialGradient(c/2,u/2,4,c/2,u/2,c/2);d.addColorStop(0,"rgba(255,244,214,1)"),d.addColorStop(.18,"rgba(255,224,160,0.95)"),d.addColorStop(.45,"rgba(255,196,120,0.35)"),d.addColorStop(1,"rgba(255,180,100,0)"),l.fillStyle=d,l.fillRect(0,0,c,u)}),s=new jd(new ru({map:n,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1,opacity:.95}));s.position.set(-34,25,-62),s.scale.set(34,34,1),i.add(s);const r=new zs({color:"#f8e5cb",transparent:!0,opacity:.55,depthWrite:!1,fog:!1,toneMapped:!1}),a=new Sn,o=[[-26,30,-54,1.5],[-6,34,-62,2],[18,29,-50,1.6],[36,33,-58,1.8],[-42,26,-44,1.2]];for(const[l,c,u,d]of o)a.ico(r,2.6,1,l,c,u,{sx:1.8*d,sy:.55*d,sz:.8*d}),a.ico(r,2.2,1,l+2.8*d,c-.2,u,{sx:1.5*d,sy:.48*d,sz:.75*d}),a.ico(r,2,1,l-2.7*d,c-.25,u+.2,{sx:1.4*d,sy:.42*d,sz:.7*d});a.build(i)}function Ig(i,e){const t=Math.min(8,e.capabilities.getMaxAnisotropy?.()||4),n=new gt(new Rn(160,160),V("#918673",{roughness:1}));n.rotation.x=-Math.PI/2,n.position.y=-.05,n.receiveShadow=!0,i.add(n);const s=gc(11);s.anisotropy=t,s.wrapS=s.wrapT=_i,s.repeat.set(11,6.6);const r=new gt(new Rn(48,28.2),xi(s,{roughness:.97}));r.rotation.x=-Math.PI/2,r.position.set(0,0,2.7),r.receiveShadow=!0,i.add(r);const a=gc(29,["#c9bba3","#b9aa92","#d1c3aa","#b1a28c"]);a.anisotropy=t,a.wrapS=a.wrapT=_i,a.repeat.set(4.2,3.4);const o=new gt(new Rn(13.6,11.2),xi(a,{roughness:.95}));o.rotation.x=-Math.PI/2,o.position.set(0,.008,2.9),o.receiveShadow=!0,i.add(o);const l=new Sn,c=bg();c.wrapS=c.wrapT=_i,c.repeat.set(10,1);const u=new gt(new Rn(64,3.5),xi(c,{roughness:.96}));u.rotation.x=-Math.PI/2,u.position.set(0,.015,-12.85),u.receiveShadow=!0,i.add(u),l.box(V("#b6ad9e"),66,.12,1.2,0,0,-15),l.box(V("#a79d8c"),66,.14,.5,0,.02,-14.55),l.box(V("#a79d8c"),66,.14,.5,0,.02,-11.2),l.box(V("#b9b0a0"),48.4,.16,.34,0,.02,-11.05),l.box(V("#b9b0a0"),.34,.16,28.2,-24.1,.02,2.7),l.box(V("#b9b0a0"),.34,.16,28.2,24.1,.02,2.7);const d=V("#d9cfb8",{roughness:.9});for(let h=-27;h<=27;h+=3.6)Math.abs(h)<2.4||l.box(d,1.7,.02,.13,h,.033,-12.85);for(let h=0;h<7;h++)l.box(d,.48,.02,3,-2.1+h*.7,.034,-12.85);l.cyl(V("#5f5a52"),.42,.42,.025,12,-6.2,.02,10.6),l.cyl(V("#5f5a52"),.35,.35,.025,12,7,.02,10.2),l.build(i)}function _c(i,e,t=1){const n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)}function Ms(i,e){const t=new Lt;t.position.set(e.x,0,e.z),t.rotation.y=e.ry||0,i.add(t);const n=new Sn,s=Dn(e.seed||1),r=3.2+e.floors*2.8+.45,a=e.color,o=V(a),l=V(on(a,-.07)),c=V("#4d4b47"),u=V("#2c3d48",{roughness:.3,metalness:.15}),d=V("#ffd78c",{emissive:"#ffbb55",emissiveIntensity:.75,roughness:.5}),h=V(on(a,.12)),_=V("#b6afa2");n.box(o,e.w,r,e.d,0,r/2,0),n.box(l,e.w,.5,e.d+.12,0,.25,0),n.box(l,e.w+.16,.24,e.d+.16,0,3.15,0),n.box(c,e.w+.5,.38,e.d+.5,0,r+.19,0),n.box(c,e.w+.24,.5,.26,0,r+.5,e.d/2+.12),n.box(l,e.w,.34,.2,0,r+.56,e.d/2-.05);const m=1.15,v=e.w-2*m,f=b=>-e.w/2+m+(b+.5)*v/e.cols;if(e.stairCol!=null){const b=f(e.stairCol);n.box(l,v/e.cols*1.02,r-3.3,.09,b,3.2+(r-3.2)/2,e.d/2+.05)}for(let b=0;b<e.floors;b++)for(let w=0;w<e.cols;w++){if(e.mural&&b===e.mural.floor&&e.mural.skipCols.includes(w))continue;const p=f(w),S=3.2+b*2.8+1.5,C=_c(w,b,e.seed)<.16;n.box(C?d:u,.88,1.16,.12,p,S,e.d/2+.04),n.box(h,1.02,.085,.2,p,S-.62,e.d/2+.1),n.box(h,.055,1.16,.04,p,S,e.d/2+.115)}const g=e.balconyCols||[],x=["#f0e2c8","#b83c33","#3c5f88","#d6ad4a","#d5c1b0","#5f7f65"];for(let b=0;b<e.floors;b++)for(const w of g){if(e.mural&&b===e.mural.floor&&e.mural.skipCols.includes(w))continue;const y=f(w)+.15,p=3.2+b*2.8+.34,S=e.d/2+.5;if(n.box(_,2.15,.13,1.05,y,p,S),n.box(V("#98948b"),2.1,.84,.07,y,p+.48,S+.49),n.box(V("#c8c1b4"),2.18,.065,.12,y,p+.93,S+.49),n.box(_,.1,.86,1.02,y-1.03,p+.47,S),n.box(_,.1,.86,1.02,y+1.03,p+.47,S),_c(w+9,b,e.seed)<.42){const C=x[Math.floor(s()*x.length)];n.box(V(C),.34,.62,.035,y-.55,p+.62,S+.55,{rz:.02}),n.box(V(x[Math.floor(s()*x.length)]),.3,.52,.035,y-.18,p+.56,S+.56,{rz:-.03})}}const T=e.groundSigns?.length||0;if(T>0){n.box(l,e.w,2.72,.14,0,1.6,e.d/2+.02);const b=e.w/T;e.groundSigns.forEach((w,y)=>{const p=-e.w/2+(y+.5)*b,S=e.d/2+.13;n.box(u,b*.58,1.72,.1,p-b*.09,1.58,S);const C=y%2===0?V("#ffd38a",{emissive:"#ffc266",emissiveIntensity:.5,roughness:.6}):V("#e8b878",{emissive:"#d99b55",emissiveIntensity:.35,roughness:.6});n.box(C,b*.26,1.05,.05,p-b*.2,1.62,S+.065),n.box(u,.055,1.72,.08,p-b*.09,1.58,S+.09),n.box(V("#4b3324"),.64,2.1,.12,p+b*.32,1.2,S+.02),n.box(V("#2d3d48",{roughness:.35}),.42,.72,.06,p+b*.32,1.65,S+.09);const R=w.awning?V(w.awning):null;R&&n.box(R,b*.84,.09,.9,p,2.56,S+.42,{rx:.2});const N=Qt(w.text,{w:640,h:140,bg:w.bg||"#efe2c4",fg:w.fg||"#2b2118",sub:w.sub||null,subColor:w.subColor||null,stripe:w.stripe||null,border:8,size:w.size||62,subSize:.3,padding:30,grain:.08,seed:(e.seed||1)+y*7}),I=b*.84,L=.64;n.box(V(w.board||"#332b24"),I+.14,L+.14,.12,p,2.98,S+.08),at(t,N,I,L,p,2.98,S+.15),w.neon&&n.box(as(w.neon),I*.86,.045,.03,p,2.62,S+.18)})}if(e.mural){const b=e.mural,w=b.skipCols,y=w[0],p=w[w.length-1],S=(f(y)+f(p))/2,C=Math.abs(f(p)-f(y))+v/e.cols+.5,R=3.2+b.floor*2.8+1.45;n.box(V(on(a,.02)),C+.3,2.45,.08,S,R,e.d/2+.06);const N=Qt(b.text,{w:1200,h:240,bg:on(a,.02),fg:b.fg,sub:b.sub||null,subColor:b.fg,border:0,font:"Russo One",size:124,subSize:.28,padding:26,grain:.22,seed:(e.seed||3)+50});at(t,N,C,2.3,S,R,e.d/2+.105)}if(e.billboard){const b=e.billboard,w=b.w||8.4,y=b.h||2.6,p=r+1.9,S=e.d/2-1.2;n.box(V("#4a4642"),.18,2.6,.18,-w*.32,r+.9,S-.08),n.box(V("#4a4642"),.18,2.6,.18,w*.32,r+.9,S-.08),n.box(V("#3e3a36"),.12,1.9,.12,0,r+1,S-.06,{rz:.7}),n.box(V("#5a554f"),w+.3,y+.3,.16,0,p,S);const C=Mg({title:b.title,sub:b.sub,top:b.top});at(t,C,w,y,0,p,S+.1)}for(let b=0;b<3;b++){const w=-e.w*.36+b*e.w*.34+s()*.8,y=1.5+s()*1.5;n.box(V("#4c4b4a"),.055,y,.055,w,r+.55+y/2,-e.d*.18+s()*1.2),n.box(V("#4c4b4a"),.9,.045,.045,w,r+.55+y*.82,-e.d*.18),n.box(V("#4c4b4a"),.6,.04,.04,w,r+.55+y*.62,-e.d*.18)}return n.box(l,1.6,.9,1.3,e.w*.28,r+.82,-e.d*.15),n.box(V("#6b6761"),1.8,.1,1.5,e.w*.28,r+1.3,-e.d*.15),n.build(t),t}function Dg(i){Ms(i,{x:-12.7,z:-19.5,w:12.2,d:7.8,floors:4,cols:6,seed:11,color:"#a8a49b",stairCol:2,balconyCols:[1,4],groundSigns:[{text:"MLEKARNIA",sub:"NABIAŁ • PIECZYWO • SERKI",bg:"#f0e3c8",fg:"#9e2f29",stripe:"#9e2f29",board:"#d9caad",awning:"#b33a2f"}]}),Ms(i,{x:.5,z:-19.55,w:13.4,d:8.4,floors:5,cols:7,seed:23,color:"#b9aa8d",stairCol:3,balconyCols:[1,4,5],groundSigns:[{text:"PEWEX",sub:"TOWARY Z IMPORTU",bg:"#204f8c",fg:"#f8eed9",subColor:"#ffd766",stripe:"#e0b33f",board:"#1d3b63",awning:"#234f8a",neon:"#ffd766"},{text:"DOM TOWAROWY",sub:"CENTRUM HANDLOWE",bg:"#7e2c26",fg:"#f7ebd3",stripe:"#dcb45c",board:"#5d211d",awning:"#7e2c26"}],billboard:{title:"POKÓJ",sub:"NIECH ŻYJE POKÓJ NA ŚWIECIE",top:"PRL • LIPIEC 1980",w:8.8,h:2.75}}),Ms(i,{x:13.5,z:-19.5,w:11.8,d:7.8,floors:4,cols:5,seed:37,color:"#9fa19c",stairCol:1,balconyCols:[0,3],groundSigns:[{text:"KSIĄŻKI • PRASA",sub:"RUCH • PISMA • KSIĄŻKI",bg:"#e8d9b9",fg:"#293d4d",stripe:"#b33a2f",board:"#cbbda0",awning:"#33556f"}]}),Ms(i,{x:-23.6,z:-4.8,w:16,d:8,floors:5,cols:7,seed:41,ry:Math.PI/2,color:"#9c9992",stairCol:2,balconyCols:[0,3,6],groundSigns:[{text:"SKLEP SPOŻYWCZY",sub:"ARTYKUŁY ŻYWNOŚCIOWE",bg:"#e9dcc2",fg:"#3e5f3e",stripe:"#3e5f3e",board:"#d2c4a7",awning:"#4c6e4a"},{text:"MIĘSO I WĘDLINY",sub:"ŚWIEŻE • CODZIENNIE",bg:"#f0e0c3",fg:"#9e2f29",stripe:"#9e2f29",board:"#ddcaad",awning:"#a43a2f"}],mural:{text:"Czyn społeczny",sub:"BUDUJE NASZĄ WSPÓLNĄ PRZYSZŁOŚĆ",floor:4,skipCols:[2,3,4,5],bg:"#9c9992",fg:"#efe0c2"}}),Ms(i,{x:23.6,z:-5,w:16,d:8,floors:5,cols:7,seed:53,ry:-Math.PI/2,color:"#b2a588",stairCol:5,balconyCols:[0,3,6],groundSigns:[{text:"KINO POKÓJ",sub:"FILM RADZIECKI • BILETY 15 zł",bg:"#2d2b4a",fg:"#ffd77a",subColor:"#f2ece0",stripe:"#c94a4a",board:"#201e38",awning:"#3c3a66",neon:"#ffcf5a"},{text:"KWIACIARNIA",sub:"KWIATY CIĘTE I DONICZKOWE",bg:"#f2e5ca",fg:"#a1352d",stripe:"#4f7c4a",board:"#dccdb0",awning:"#b33a2f"}],mural:{text:"PRZODUJEMY W PRACY",sub:"BRYGADA SOCJALISTYCZNEJ PRACY",floor:4,skipCols:[1,2,3,4,5],bg:"#b2a588",fg:"#8e2d27"}});const e=new Sn,t=V("#9d9b96"),n=V("#aaa298"),s=V("#6f7780",{roughness:.5}),r=[[-24,-35,10,26,9,n],[-10,-38,11,31,10,t],[6,-36,9,24,9,n],[20,-39,12,29,10,t],[33,-35,9,21,9,n]];for(const[a,o,l,c,u,d]of r){e.box(d,l,c,u,a,c/2,o),e.box(V("#74716c"),l+.4,.45,u+.4,a,c+.2,o);const h=Dn(Math.floor(a*7+99));for(let _=0;_<Math.floor((c-4)/3);_++)for(let m=0;m<4;m++)h()<.25||e.box(h()<.15?V("#e9c17a"):s,.95,1.25,.12,a-l/2+1.3+m*(l-2.6)/3,4.2+_*3,o+u/2+.05);e.box(V("#55524e"),.08,3.2,.08,a+l*.2,c+1.6,o-1)}e.cyl(V("#a7a29a"),1.1,1.9,34,10,-36,17,-52),e.cyl(V("#b84a3e"),1.14,1.14,3,10,-36,32,-52),e.build(i)}const Ng=new Ai(1,1,1),bs=new Ri(1,1),xc=new Os(1,10,6,0,Math.PI*2,0,Math.PI*.56),Ug=new os(.78,1.15,1,8),gn=new os(1,1,1,10),Aa=new Map;function qe(i,e={}){const t=i+JSON.stringify(e);return Aa.has(t)||Aa.set(t,new Us({color:i,roughness:.88,metalness:0,flatShading:!0,...e})),Aa.get(t)}function xe(i,e,t,n,s,r,a,o,l,c={}){const u=new gt(e,t);return u.scale.set(n,s,r),u.position.set(a,o,l),c.rx&&(u.rotation.x=c.rx),c.ry&&(u.rotation.y=c.ry),c.rz&&(u.rotation.z=c.rz),u.castShadow=c.cast!==!1,u.receiveShadow=!1,i.add(u),u}const Pu=["#e3b08b","#d9a37c","#c98f68","#efc09c","#c58c61","#e8b895"],Lu=["#2c211a","#4a3323","#6a4a2f","#8a6a45","#3a2a20","#5a3a26","#9a8b7a","#241d19"],Iu=["#8a4b32","#c78b3a","#5a6b3c","#3f5d73","#7b3b45","#b56a4a","#9c8b6b","#4a4a63","#8f5b3d","#3f6f66","#b9a37a","#6b3f5a","#a84e2c","#4b6e56","#d2b56b","#6d4c3d","#2f5166","#9a3f3a"],Du=["#3a3a42","#4a3f34","#2f3f55","#4c4c4c","#5c4a3a","#36454f","#6a5d4f","#2c3340"],Nu=["#2a1c14","#1e1a18","#3a2a20","#4a3526","#171717"],Ho=["#b23a30","#2f5a86","#c6a03c","#3f6b4a","#8b4a6a","#d9c9a8","#6b3f2a","#3e5c68"];let Ps=1;function Tn(){return Ps=Ps*1664525+1013904223>>>0,Ps/4294967296}function Vt(i){return i[Math.floor(Tn()*i.length)]}function Uu(i="",e=0){Ps=7919+e*131+17;const t=/Pani|Babcia|Studentka|Dorotka|Kasia|Wanda|Koleżanka|Narzeczona|Krystyna|Genowefa|Halina|Ania|Basia|Bożenka|księgowości/i.test(i)||!i&&Tn()<.5,n=Tn();let s="pants";t&&(s=n<.42?"dress":n<.78?"skirt":"pants");const r=Tn();let a=null;t?a=r<.28?"scarf":r<.52?"hat":r<.64?"bun":null:a=r<.24?"cap":r<.38?"beret":r<.5?"hat":r<.57?"bald":null;const o=Vt(Iu),l=Vt(Ho),c=Tn(),u=c<.3?"net":c<.55?"bag":c<.68?"briefcase":null;return{skin:Vt(Pu),hair:Vt(Lu),top:o,bottom:s==="dress"?o:Vt(Du),accent:l,shoes:Vt(Nu),style:s,hat:a,female:t,shirtStrip:Tn()<.65?Vt(["#e8dcc3","#2c2c2c","#f1e6d0","#6c8ea6"]):null,mustache:!t&&Tn()<.42,glasses:Tn()<.25,bag:u,apron:null,scale:.88+Tn()*.1}}const zg={skin:"#dcab84",hair:"#3a281c",top:"#6d4a31",bottom:"#3b5c84",accent:"#e9dcc0",shoes:"#2a1c14",style:"pants",hat:null,female:!1,shirtStrip:"#eadfc8",mustache:!0,glasses:!1,bag:null,apron:null,scale:.95},Og={skin:"#d8a27c",hair:"#3d2c20",top:"#253550",bottom:"#1c2940",accent:"#b4372e",shoes:"#121212",style:"pants",hat:"milicja",female:!1,shirtStrip:"#e8e2d2",mustache:!0,glasses:!1,bag:null,apron:null,scale:.98};function Fg(i=0){return Ps=4231+i*97,{skin:Vt(Pu),hair:Vt(Lu),top:Vt(Iu),bottom:Vt(Du),accent:Vt(Ho),shoes:Vt(Nu),style:"pants",hat:i%2?"scarf":"cap",female:i%2===1,shirtStrip:"#e8dcc3",mustache:i%2===0,glasses:i%3===0,bag:null,apron:Vt(["#e7dfcc","#d9cdb3","#c9d3d8"]),scale:.94}}function As(i){const e=i,t=new Lt;t.name="person";const n=new Lt;t.add(n);const s=e.scale??.94;t.scale.setScalar(s);const r=qe(e.skin),a=qe(e.top),o=qe(e.bottom);qe(e.accent);const l=qe(e.shoes),c=qe(e.hair),u=qe("#1e1a17"),d=Ng,h={body:n,legL:null,legR:null,armL:null,armR:null,head:null,phase:Tn()*6},_=T=>{const b=new Lt;b.position.set(T*.145,.86,0);const w=e.style==="dress"?r:o;return xe(b,d,w,.185,.68,.2,0,-.34,0),e.style!=="dress"&&xe(b,d,w,.19,.26,.21,0,-.64,0),xe(b,d,l,.21,.115,.34,0,-.795,.075),n.add(b),b};if(h.legL=_(-1),h.legR=_(1),e.style==="skirt"||e.style==="dress"){const T=e.style==="dress"?a:o,b=xe(n,Ug,T,.285,.5,.265,0,.72,0);b.castShadow=!0}const m=e.female?.48:.54;xe(n,d,a,m,.64,.31,0,1.2,0),xe(n,d,u,m+.015,.07,.325,0,.91,0),xe(n,d,qe("#b79a5a"),.09,.075,.03,0,.91,.162),e.shirtStrip&&xe(n,d,qe(e.shirtStrip),.105,.5,.02,0,1.25,.16),e.style!=="dress"&&(xe(n,d,a,.12,.33,.035,-.115,1.39,.17,{rz:-.2,rx:.05}),xe(n,d,a,.12,.33,.035,.115,1.39,.17,{rz:.2,rx:.05})),e.apron&&(xe(n,d,qe(e.apron),.39,.7,.035,0,1.03,.175),xe(n,d,qe(e.apron),.24,.12,.045,0,1.08,.195));const v=T=>{const b=new Lt;return b.position.set(T*(m/2+.065),1.46,0),xe(b,d,a,.155,.6,.18,0,-.28,0),xe(b,gn,qe(e.female&&e.style==="dress"?e.skin:e.top),.08,.08,.085,0,-.59,0),xe(b,bs,r,.086,.095,.086,0,-.65,0),b.rotation.z=T*.06,n.add(b),b};if(h.armL=v(-1),h.armR=v(1),e.bag==="net"){const T=qe("#e6dfcf",{roughness:.95});xe(h.armR,bs,T,.15,.19,.12,.02,-.9,.02),xe(h.armR,d,qe("#8a8378"),.02,.14,.02,0,-.73,.02)}else e.bag==="bag"?(xe(h.armR,d,qe(Vt(Ho)),.26,.25,.13,.03,-.86,.02),xe(h.armR,d,qe("#3a2a20"),.045,.2,.03,.03,-.69,.02)):e.bag==="briefcase"&&(xe(h.armR,d,qe("#5a3c27"),.36,.29,.11,.03,-.88,.02),xe(h.armR,d,qe("#3a2618"),.1,.05,.12,.03,-.74,.02),xe(h.armR,d,qe("#c7a85c"),.05,.05,.14,.03,-.87,.04));xe(n,gn,r,.085,.14,.085,0,1.55,0);const f=new Lt;if(f.position.set(0,1.76,0),n.add(f),h.head=f,xe(f,bs,r,.21,.235,.205,0,0,0),xe(f,d,r,.065,.075,.075,0,-.015,.205),xe(f,d,r,.055,.1,.07,-.21,0,0),xe(f,d,r,.055,.1,.07,.21,0,0),e.hat!=="bald"){const T=xe(f,xc,c,.222,.235,.22,0,.035,-.015,{rx:-.08});T.castShadow=!1}else xe(f,d,c,.055,.13,.16,-.205,.02,-.02),xe(f,d,c,.055,.13,.16,.205,.02,-.02);e.female&&(xe(f,d,c,.37,.34,.14,0,-.06,-.12),xe(f,d,c,.085,.32,.15,-.2,-.07,-.05),xe(f,d,c,.085,.32,.15,.2,-.07,-.05));const g=qe("#221a15");if(xe(f,d,g,.042,.048,.02,-.075,.04,.197),xe(f,d,g,.042,.048,.02,.075,.04,.197),xe(f,d,c,.075,.022,.02,-.078,.105,.19,{rz:e.female?.08:-.08}),xe(f,d,c,.075,.022,.02,.078,.105,.19,{rz:e.female?-.08:.08}),xe(f,d,qe("#7a3f36"),.09,.025,.02,0,-.105,.195),e.mustache&&(xe(f,d,c,.17,.052,.035,0,-.058,.208),xe(f,d,c,.07,.036,.03,-.1,-.068,.2,{rz:-.3}),xe(f,d,c,.07,.036,.03,.1,-.068,.2,{rz:.3})),e.glasses){const T=qe("#1a1612",{roughness:.5});xe(f,d,T,.115,.03,.025,-.075,.045,.216),xe(f,d,T,.115,.03,.025,.075,.045,.216),xe(f,d,T,.03,.025,.025,0,.045,.216),xe(f,d,T,.03,.025,.2,-.13,.045,.11),xe(f,d,T,.03,.025,.2,.13,.045,.11)}const x=.15;if(e.hat==="cap"){const T=qe(e.accent==="#d9c9a8"?"#5c5142":e.accent);xe(f,gn,T,.235,.13,.235,0,x+.12,0),xe(f,d,T,.36,.055,.32,0,x+.19,0),xe(f,d,T,.27,.035,.19,0,x+.075,.225,{rx:.12})}else if(e.hat==="beret"){const T=qe(e.accent==="#d9c9a8"?"#6f563c":e.accent);xe(f,bs,T,.28,.115,.255,.035,x+.18,-.015,{rz:.2}),xe(f,gn,T,.025,.06,.025,.04,x+.3,0)}else if(e.hat==="scarf"){const T=qe(e.accent);xe(f,xc,T,.25,.25,.245,0,.025,-.025,{rx:-.1}),xe(f,d,T,.16,.16,.12,0,-.13,-.13),xe(f,d,T,.13,.1,.08,0,-.17,.15,{rx:.25})}else if(e.hat==="bun")xe(f,bs,c,.125,.125,.125,0,.17,-.24),xe(f,gn,c,.09,.04,.09,0,.22,-.2,{rx:.5});else if(e.hat==="hat"){const T=qe(e.accent==="#d9c9a8"?"#c9b383":"#b39a6a");xe(f,gn,T,.33,.03,.31,0,x+.105,0),xe(f,gn,T,.2,.17,.19,0,x+.2,0),xe(f,gn,qe("#5b3a2a"),.207,.055,.197,0,x+.155,0)}else if(e.hat==="milicja"){const T=qe("#22314c"),b=qe("#a82d2b");xe(f,gn,T,.215,.08,.215,0,x+.06,0),xe(f,gn,T,.26,.15,.25,0,x+.16,.015),xe(f,gn,b,.222,.028,.222,0,x+.1,0),xe(f,d,qe("#121722"),.34,.04,.22,0,x+.035,.215,{rx:.12}),xe(f,d,qe("#d7b34e"),.075,.075,.025,0,x+.17,.272),xe(f,d,qe("#d7b34e"),.045,.045,.02,0,x+.17,.286)}return e.hat==="milicja"&&(xe(h.armL,d,qe("#b4372e"),.17,.065,.19,0,-.06,0),xe(n,d,qe("#d7b34e"),.055,.07,.02,-.12,1.42,.165),xe(n,d,qe("#9c8f7c"),.52,.055,.335,0,.955,0),xe(n,d,qe("#9c8f7c"),.07,.07,.03,0,.955,.17)),t.userData.rig=h,t.userData.look=e,t}function Es(i,e,t,n){const s=i.userData.rig;if(!s)return;if(t>.12){s.phase+=e*(4.6+t*1.5);const a=Math.min(1,t/2.2)*.62,o=Math.sin(s.phase);s.legL.rotation.x=o*a,s.legR.rotation.x=-o*a,s.armL.rotation.x=-o*a*.72,s.armR.rotation.x=o*a*.72,s.armL.rotation.z=-.06,s.armR.rotation.z=.06,s.body.position.y=Math.abs(Math.cos(s.phase))*.035,s.body.rotation.z=o*.025}else{const a=1-Math.exp(-e*8);s.legL.rotation.x+=(0-s.legL.rotation.x)*a,s.legR.rotation.x+=(0-s.legR.rotation.x)*a;const o=Math.sin(n*1.25+s.phase)*.035;s.armL.rotation.x+=(o-s.armL.rotation.x)*a,s.armR.rotation.x+=(-o-s.armR.rotation.x)*a,s.body.position.y=Math.sin(n*1.5+s.phase)*.012,s.body.rotation.z*=.9,s.head&&(s.head.rotation.y=Math.sin(n*.65+s.phase)*.12)}}function qi(i,e,t){let n=(e-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*t}const $i=["#b3392f","#c94b30","#4f7a3b","#5d3a72","#d98f35","#7f9a5e","#d97a2e","#c7a53d"],Ra=["#d94b5a","#f0c24a","#e9dcc8","#b45a9a","#e67a3c","#d7d0e8","#c43a4a","#f2e3a0"];function kg(i,e,t,n,s=1){const r=V("#746c62"),a=V("#57534d");i.box(r,.065,2.55,.065,-t*.4,1.275,e),i.box(r,.065,2.55,.065,t*.4,1.275,e),i.box(a,t*.82,.065,.065,0,2.55,e);const o=6,l=Dn(s*13+5);for(let c=0;c<o;c++){const u=-t*.32+c*(t*.64/(o-1)),d=V(n[Math.floor(l()*n.length)]),h=2.05+(l()-.5)*.05;i.box(V("#4a4037"),.035,.24,.035,u,2.44,e+.01),i.box(d,.45,.68+l()*.1,.085,u,h,e+.03,{rz:(l()-.5)*.08}),i.box(d,.15,.5,.09,u-.295,h-.06,e+.03,{rz:-.16}),i.box(d,.15,.5,.09,u+.295,h-.06,e+.03,{rz:.16}),i.box(V("#efe2c8"),.13,.15,.03,u,h+.26,e+.08)}}function Bg(i,e,t,n,s,r=1){const a=Dn(r*7+3),o=["#c9783b","#b84a3c","#3f6f66","#355f96","#c9b383","#6b4f2d","#7b3b45","#e2d5b8"];for(const l of[-.3,.05,.34]){const c=n*l,u=2+Math.floor(a()*2);for(let d=0;d<u;d++)i.box(V(o[Math.floor(a()*o.length)]),.44-d*.015,.075,.34,c+(a()-.5)*.03,t+.04+d*.075,e+.04,{ry:(a()-.5)*.18})}i.box(V(s),.34,.03,.2,0,t+.035,e-.1,{ry:.15})}function Gg(i,e,t,n,s,r,a,o){kg(e,o,n,t.clothes||["#b84a3c","#d7c4a0","#386a66","#c9783b","#355f96","#d2b56b"],t.seed),Bg(e,r,a,n,t.accent,t.seed),e.box(V("#8b623d"),.85,.5,.55,n*.42,.25,s/2+.2),e.box(V("#6d4a2d"),.9,.07,.6,n*.42,.52,s/2+.2)}function Hg(i,e,t,n,s,r,a,o,l){const c=Dn(l*19+1);for(let u=0;u<4;u++){e.box(V("#a97c4f"),.48,.32,.36,-n*.33+u*.5,.16,o);for(let d=0;d<3;d++)e.ico(V($i[Math.floor(c()*$i.length)]),.09,0,-n*.33+u*.5+(d-1)*.11,.38,o+(c()-.5)*.12)}for(let u=0;u<4;u++){const d=-n*.33+u*n*.22;e.box(V("#b08a5a"),.68,.11,.44,d,a+.07,r),e.box(V("#8d6b44"),.68,.04,.46,d,a+.16,r);const h=$i[u%$i.length],_=$i[(u+3)%$i.length];for(let m=0;m<9;m++)e.ico(V(m%4===0?_:h),.105,0,d+(m%3-1)*.19+(c()-.5)*.04,a+.23+(m>5?.1:0),r+(Math.floor(m/3)-1)*.13);e.box(V("#efe2c4"),.34,.16,.03,d,a+.02,r+.27,{rx:-.25}),e.box(V("#9f322b"),.2,.035,.04,d,a+.03,r+.29,{rx:-.25})}e.box(V("#8d8a84"),.12,.42,.12,n*.37,a+.25,r-.02),e.box(V("#6f6d68"),.85,.06,.08,n*.37,a+.46,r-.02),e.cyl(V("#8b8882"),.2,.15,.08,10,n*.37-.42,a+.52,r-.02),e.cyl(V("#8b8882"),.2,.15,.08,10,n*.37+.42,a+.52,r-.02)}function Vg(i,e,t,n,s,r,a,o,l){const c=Dn(l*23+7),u=[[-n*.34,0,r+.04,.62],[-n*.12,0,r+.04,.66],[n*.12,0,r-.04,.6],[n*.33,0,r+.02,.64],[-n*.42,1,s/2+.25,.72],[-n*.14,1,s/2+.3,.78],[n*.2,1,s/2+.25,.7]];for(const[d,h,_,m]of u){const v=h?0:a,f=V(c()>.5?"#6e7f8d":"#8e9aa3",{metalness:.25,roughness:.5});e.cyl(f,.19,.15,.32,10,d,v+.16,_);const g=6;for(let x=0;x<g;x++){const T=d+(c()-.5)*.34,b=_+(c()-.5)*.26,w=m+(c()-.5)*.18;e.box(V("#4c7040"),.025,w,.025,T,v+.32+w/2-.05,b,{rz:(c()-.5)*.16}),e.ico(V(Ra[Math.floor(c()*Ra.length)]),.105,0,T,v+.34+w-.04,b),e.ico(V("#e8c24f"),.045,0,T,v+.38+w-.04,b+.07)}}for(const d of[-.3,.28])e.box(V("#5b4a38"),.03,.35,.03,n*d,2.55,o+.02),e.ico(V(Ra[d>0?1:0]),.22,0,n*d,2.36,o+.04,{sy:1.15})}function vr(i,e,t){const n=new Lt;n.position.set(e.x,0,e.z),n.rotation.y=e.ry||0,i.add(n);const s=new Sn,r=e.width||4.6,a=e.depth||3.2,o=e.accent,l=e.cream||"#efe2c4",c=r*.92,u=a/2-.36,d=.92,h=d+.075,_=-a/2+.38;s.box(V(on(o,-.32)),r+.7,.02,a+.55,0,.012,.08),s.box(V("#c9b17d"),r+.4,.023,a+.25,0,.013,.08),s.box(V(on(o,-.32)),r+.26,.025,a+.11,0,.014,.08);const m=V("#6b462c");s.box(m,c,d,.62,0,d/2,u),s.box(V("#c79a60"),c+.22,.09,.8,0,d+.045,u),s.box(V(on("#6b462c",-.07)),c,.36,.06,0,.27,u+.34),s.box(V(on(o,-.12)),c*.94,.075,.08,0,.55,u+.345);const v=Qt(e.name,{w:900,h:170,bg:o,fg:"#f7ecd5",sub:e.sub||null,subColor:"#ffe1a3",border:6,size:86,subSize:.27,padding:34,grain:.05,seed:e.seed+2});at(n,v,c*.82,.48,0,.38,u+.385),e.type==="produce"?Hg(n,s,e,c,a,u,h,_,e.seed):e.type==="flowers"?Vg(n,s,e,c,a,u,h,_,e.seed):Gg(n,s,e,c,a,u,h,_);const f=r+.65,g=a+.95,x=3.08,T=.1,b=xi(Go(o,l,8),{roughness:.95});s.box(b,f,.11,g,0,x,T,{cast:!0});const w=Cu(o,l,12);at(n,w,f,.46,0,x-.05-.23,T+g/2+.006,{transparent:!0,alphaTest:.45,doubleSide:!0}),at(n,w,f,.4,0,x-.05-.2,T-g/2-.006,{transparent:!0,alphaTest:.45,doubleSide:!0,ry:Math.PI});const y=V("#6f675d");for(const L of[-1,1])s.box(y,.085,x,.085,L*(f/2-.12),x/2,T+g/2-.16,{cast:!0}),s.box(y,.085,x,.085,L*(f/2-.12),x/2,T-g/2+.16,{cast:!0}),s.box(y,.05,.05,.8,L*(f/2-.12),2.92,T+g/2-.45,{rx:.65});const p=r*.82,S=.68,C=x+.62,R=T+g/2-.2;s.box(V(on(o,-.3)),p+.18,S+.18,.1,0,C,R-.06),s.box(y,.06,.55,.06,-p*.36,C-S/2-.22,R-.07),s.box(y,.06,.55,.06,p*.36,C-S/2-.22,R-.07);const N=Qt(e.name,{w:900,h:150,bg:l,fg:on(o,-.25),sub:e.sub||null,subColor:on(o,-.15),stripe:o,border:7,size:82,subSize:.28,padding:34,grain:.09,seed:e.seed+5});at(n,N,p,S,0,C,R+.01),s.box(V("#98754d"),.62,.42,.5,-c*.46,.21,u+.48,{ry:.16}),s.box(V("#805f3d"),.5,.3,.4,c*.45,.15,u+.5,{ry:-.2,cast:!0}),s.build(n);const I=As(Fg(e.seed));return I.position.set(e.type==="clothes"?.15:-.3,0,-.02),I.rotation.y=.05,n.add(I),t.push(I),n}function Ca(i,e){const t=new Lt;t.position.set(e.x,0,e.z),t.rotation.y=e.ry||0,i.add(t);const n=new Sn,s=e.w,r=e.d,a=e.h,o=V(e.color);n.box(o,s,a,r,0,a/2,0),n.box(V(on(e.color,-.12)),s+.2,.45,r+.2,0,.225,0),n.box(V("#524e49"),s+.5,.26,r+.5,0,a+.13,0),n.box(V("#3f3c38"),s+.2,.3,.2,0,a+.4,r/2+.02);const l=s*.62,c=-s*.12,u=r/2+.1;if(n.box(V("#2a3b44",{roughness:.3,metalness:.15}),l+.16,2.12,.12,c,1.78,u),e.windowTexture?at(t,e.windowTexture,l,1.92,c,1.78,u+.075):n.box(V("#f2d391",{emissive:"#f0b660",emissiveIntensity:.55,roughness:.6}),l-.12,1.9,.05,c,1.78,u+.07),n.box(V("#4a3325"),.78,2.15,.12,s*.36,1.22,r/2+.08),n.box(V("#2b3b44",{roughness:.3}),.5,1,.06,s*.36,1.68,r/2+.15),e.awning){const _=xi(Go(e.awning,"#efe2c4",8));n.box(_,s*.92,.09,1.05,0,2.78,r/2+.48,{rx:.2,cast:!0})}const d=Qt(e.name,{w:900,h:160,bg:e.signBg||"#efe2c4",fg:e.signFg||"#2c2118",sub:e.sub||null,subColor:e.subColor||null,stripe:e.stripe||null,border:8,size:88,subSize:.28,padding:36,grain:.08,seed:e.seed||3}),h=s*.88;return n.box(V(e.board||"#302a25"),h+.18,.92,.12,0,a-.2,r/2+.02),at(t,d,h,.78,0,a-.2,r/2+.09),n.build(t),t}function Wg(i){const e=[];return vr(i,{x:-8.3,z:1.45,ry:.24,width:4.6,depth:3.2,type:"clothes",seed:3,accent:"#3a6a5c",name:"MODA MĘSKA",sub:"U ZBYSZKA • OD 30 ZŁ",clothes:["#6b5b45","#3a5b70","#9c5a3a","#b9aa8d","#4e5f3b","#7b3b45"]},e),vr(i,{x:8.35,z:1.5,ry:-.24,width:4.7,depth:3.2,type:"clothes",seed:8,accent:"#2d4f7c",name:"TEKSAS & DŻINSY",sub:"TOWAR Z IMPORTU",clothes:["#355f96","#3f6f9a","#56789b","#b84a3c","#d9c9a8","#2c3e59"]},e),vr(i,{x:-8.6,z:8.45,ry:.36,width:4.5,depth:3,type:"produce",seed:14,accent:"#4f7a3f",name:"WARZYWA I OWOCE",sub:"ŚWIEŻE • CODZIENNIE"},e),vr(i,{x:8.6,z:8.4,ry:-.36,width:4.4,depth:3,type:"flowers",seed:21,accent:"#b3423a",name:"KWIATY",sub:"CIĘTE I DONICZKOWE"},e),Ca(i,{x:-7.35,z:-8.15,w:4.8,d:3.1,h:3.25,color:"#b9ac92",board:"#5a4e42",name:"BAR MLECZNY",sub:"ZUPA 5 zł • PLACEK 8 zł",signBg:"#f0e4ca",signFg:"#9e2f29",stripe:"#9e2f29",awning:"#4f7048",windowTexture:Pg(),seed:31}),Ca(i,{x:7.55,z:-8.25,w:5.2,d:3.3,h:3.45,color:"#b5b0a5",board:"#1d3b63",name:"PEWEX",sub:"TOWARY Z IMPORTU",signBg:"#204f8c",signFg:"#f8eed9",subColor:"#ffd766",stripe:"#e0b33f",awning:"#234f8a",windowTexture:Cg(),seed:37}),Ca(i,{x:-12.55,z:-8,w:2.1,d:1.8,h:2.65,color:"#d4c5a6",board:"#5a2a24",name:"RUCH",sub:"PISMA • KSIĄŻKI",signBg:"#b3362c",signFg:"#f7ecd5",stripe:"#f7ecd5",windowTexture:Rg(),awning:null,seed:43}),{vendors:e}}function Xg(){return kt(256,96,(i,e,t)=>{i.fillStyle="#b7a688",i.fillRect(0,0,e,t),i.fillStyle="#4a4136";for(let n=0;n<4;n++)for(let s=0;s<12;s++)n===3&&s>2&&s<9||i.fillRect(8+s*20.2,8+n*21,16,15);i.fillRect(68,71,120,15)})}function qg(i,e,t,n,s,r="shirt",a=1){const o=V(s),l=V("#4a4037");if(i.box(l,.035,.23,.035,e,t+.43,n+.02),r==="jeans")i.box(o,.48,.2,.085,e,t+.3,n+.03,{rz:.015}),i.box(o,.2,.68,.085,e-.125,t-.08,n+.035,{rz:.03}),i.box(o,.2,.68,.085,e+.125,t-.08,n+.035,{rz:-.03}),i.box(V("#d8b56a"),.07,.11,.03,e-.125,t-.34,n+.085),i.box(V("#d8b56a"),.07,.11,.03,e+.125,t-.34,n+.085);else{const c=r==="jacket"?.03:0;i.box(o,.47,.68,.1+c,e,t,n+.035,{rz:(a%3-1)*.03}),i.box(o,.155,.52,.105+c,e-.3,t-.06,n+.035,{rz:-.15}),i.box(o,.155,.52,.105+c,e+.3,t-.06,n+.035,{rz:.15}),i.box(V("#efe2c8"),.14,.16,.035,e,t+.27,n+.1),r==="shirt"&&i.box(V("#2d2a26"),.035,.6,.03,e,t,n+.095)}}function $g(i){const e=new Sn,t=V("#6b452b"),n=V("#553621"),s=V("#c8995f"),r=V("#6f675d"),a="#b33a2e",o="#efe2c4",l=Eg(),c=new gt(new Rn(7.1,3.55),xi(l,{roughness:1}));c.rotation.x=-Math.PI/2,c.position.set(0,.02,1.15),c.receiveShadow=!0,i.add(c);const u=3.62,d=7.7,h=4.4,_=1.13,m=xi(Go(a,o,10),{roughness:.95});e.box(m,d,.1,h,0,u,_,{cast:!0});const v=Cu(a,o,14);at(i,v,d,.46,0,u-.05-.23,_+h/2+.008,{transparent:!0,alphaTest:.45,doubleSide:!0}),at(i,v,h,.42,d/2+.005,u-.05-.21,_,{transparent:!0,alphaTest:.45,doubleSide:!0,ry:Math.PI/2}),at(i,v,h,.42,-d/2-.005,u-.05-.21,_,{transparent:!0,alphaTest:.45,doubleSide:!0,ry:-Math.PI/2});for(const q of[-1,1])e.box(r,.095,u,.095,q*3.66,u/2,3.05,{cast:!0}),e.box(r,.095,u,.095,q*3.66,u/2,-.82,{cast:!0}),e.box(r,.055,.055,.85,q*3.66,3.38,2.6,{rx:.6});const f=as("#ffd58f");for(let q=0;q<5;q++){const ae=-2.8+q*1.4;e.box(V("#4a4037"),.025,.14,.025,ae,u-.12,2.92),e.ico(f,.075,0,ae,u-.23,2.92)}const g=5.8,x=1.04,T=4.64,b=-.7;e.box(V("#55211c"),g+.24,x+.24,.13,0,T,b-.06,{cast:!0}),e.box(r,.07,.62,.07,-g*.33,T-x/2-.27,b-.07),e.box(r,.07,.62,.07,g*.33,T-x/2-.27,b-.07);const w=Qt("U ZDZISIA",{w:1152,h:200,bg:"#f1e3c6",fg:"#5b241e",sub:"UBRANIA • MODA • CIUCHY • OD 1980",subColor:"#8f2f27",stripe:a,border:9,size:116,subSize:.3,padding:46,grain:.1,seed:17});at(i,w,g,x,0,T,b+.015);const y=2.6;e.box(t,6.4,.92,.7,0,.46,y,{cast:!0}),e.box(s,6.74,.09,.86,0,.955,y,{cast:!0}),e.box(n,6.1,.36,.07,0,.24,y+.375);for(const q of[-1,1])e.box(n,.16,.95,.82,q*3.19,.475,y);e.box(V("#a9794a"),6.3,.07,.08,0,.56,y+.39);const p=Qt("CIUCHY • MODA • TARGOWANIE",{w:1152,h:150,bg:"#8f2f27",fg:"#f4e6ca",sub:"TARGOWANIE WSKAZANE • CENY PRZYSTĘPNE",subColor:"#f2d28e",stripe:"#d9b15c",border:6,size:68,subSize:.3,padding:38,grain:.07,seed:23});at(i,p,4.85,.47,0,.62,y+.416);const S=-2,C=2.62;e.box(V("#6a4630"),.62,.35,.23,S,1.185,C,{cast:!0}),e.box(V("#d4c4a6"),.065,.35,.235,S+.1,1.185,C+.002),e.cyl(V("#2c2b2a"),.115,.115,.035,12,S-.13,1.19,C+.115,{rx:Math.PI/2}),e.cyl(V("#bd9f6b"),.055,.055,.04,10,S-.13,1.19,C+.12,{rx:Math.PI/2}),e.box(V("#2c2b2a"),.035,.015,.02,S+.1,1.25,C+.125),e.box(V("#c8b89a"),.022,.6,.022,S+.22,1.62,C-.05,{rz:-.35});const R=[{x:-1.28,cols:["#d08a48","#c9783b","#e0a05a"],tag:"34 zł"},{x:-.52,cols:["#b84a3c","#a84236","#c85a48"],tag:"58 zł"},{x:.26,cols:["#386a66","#2f5a58","#4a7c76"],tag:"86 zł"},{x:1.04,cols:["#355f96","#2c527f","#416ea6"],tag:"295 zł"}];for(const q of R){q.cols.forEach((ve,Ne)=>{e.box(V(ve),.46-Ne*.012,.078,.35-Ne*.008,q.x+(Ne%2?.012:-.012),1.045+Ne*.079,2.57,{ry:(Ne-1)*.06,cast:Ne===2})});const ae=Ag(q.tag,{fg:q.tag==="295 zł"?"#254e82":"#9a2f27"});at(i,ae,.3,.15,q.x,.9,y+.3+.13,{rx:-.08}),e.box(V("#e7d9bc"),.32,.035,.18,q.x,1.065,2.36,{rx:-.25})}const N=Qt("JEANSY USA",{w:512,h:240,bg:"#f4ead2",fg:"#254e82",sub:"295 zł",subColor:"#9a2f27",border:7,size:68,subSize:.32,padding:28,grain:.06,seed:5});at(i,N,.68,.32,1.04,1.43,2.35,{rx:-.2,ry:-.04}),e.box(V("#7a5a3c"),.05,.42,.05,1.04,1.21,2.42),at(i,wg(),.56,.66,2.8,1.53,2.28,{rx:-.16,ry:-.24}),e.box(V("#3a2a1e"),.62,.72,.05,2.8,1.52,2.25,{rx:-.16,ry:-.24});const I=-2.58,L=.6;e.box(s,1.62,.075,.84,I,.92,L,{cast:!0});for(const[q,ae]of[[-.72,-.32],[.72,-.32],[-.72,.32],[.72,.32]])e.box(n,.085,.9,.085,I+q,.45,L+ae);e.box(t,1.4,.22,.06,I,.76,L+.36),e.box(V("#cdbc9c"),.84,.62,.62,I-.02,1.3,L-.1,{cast:!0}),e.box(V("#dbc9a8"),.9,.7,.07,I-.02,1.3,L+.23,{cast:!0}),e.box(V("#3c352c"),.66,.5,.04,I-.02,1.35,L+.25),at(i,Tg(),.64,.48,I-.02,1.36,L+.285);for(let q=0;q<4;q++)e.box(V("#9e8f76"),.36,.025,.02,I-.02,1.63,L-.41);e.box(as("#ff5c4a"),.055,.035,.025,I+.32,.985,L+.265),e.box(V("#5a5142"),.15,.03,.025,I+.16,.985,L+.265),e.box(V("#c4b392"),.84,.06,.3,I+.03,.985,L+.48,{rx:.06,cast:!0}),at(i,Xg(),.76,.245,I+.03,1.02,L+.48,{rx:-Math.PI/2+.06}),e.box(V("#efe4cc"),.22,.015,.3,I+.62,.97,L-.18,{ry:.3}),e.box(V("#2e3a52"),.17,.025,.17,I-.68,.975,L+.25,{ry:-.25}),e.box(V("#d7d0c2"),.1,.03,.05,I-.68,.985,L+.3,{ry:-.25});const G=new ph("#79ff86",1.6,3.2,2);G.position.set(I-.02,1.45,L+.78),i.add(G);const H=-.45;e.box(r,.07,2.72,.07,-.82,1.36,H),e.box(r,.07,2.72,.07,3.28,1.36,H),e.box(V("#55514b"),4.18,.07,.07,1.23,2.7,H),[[-.4,"#b84a3c","shirt"],[.14,"#d2b073","shirt"],[.68,"#355f96","jacket"],[1.22,"#3e6c62","shirt"],[1.76,"#c9783b","jacket"],[2.3,"#d8c7a5","shirt"],[2.84,"#355f96","jeans"]].forEach(([q,ae,ve],Ne)=>qg(e,q,2.06,H+.02,ae,ve,Ne));const k=V("#b28a5a");e.box(k,.78,.6,.68,2.92,.3,.58,{ry:-.08,cast:!0}),e.box(V("#c9a675"),.5,.34,.46,2.78,.78,.58,{ry:.16,cast:!0}),e.box(V("#8f6b44"),.08,.01,.7,2.92,.605,.58,{ry:-.08});const Q=Qt("PEWEX",{w:360,h:128,bg:"#204f8c",fg:"#f8eed9",stripe:"#e0b33f",border:6,size:64,padding:22,grain:.05});at(i,Q,.46,.2,2.9,.34,.925,{ry:-.08}),e.box(k,.72,.56,.6,-1.3,.28,.05,{ry:.12,cast:!0}),e.box(V("#c19b69"),.6,.42,.52,-1.22,.77,.06,{ry:-.08,cast:!0});const X=Qt("OD 1980",{w:256,h:96,bg:"#f1e3c6",fg:"#8f2f27",border:5,size:46,padding:16,grain:.07});return at(i,X,.7,.25,-3.66,2.6,3.12),at(i,X,.7,.25,3.66,2.6,3.12),e.build(i),{glow:G}}const Pa=["#b33a2f","#f0e2c6","#d7a53a","#3f6b4a","#315a86","#c8683a"];function vc(i,e,t,n=.8,s=22,r=1){const a=new Lt;i.add(a);const o=v=>{const f=e[0]+(t[0]-e[0])*v,g=e[2]+(t[2]-e[2])*v,x=e[1]+(t[1]-e[1])*v-n*4*v*(1-v);return new z(f,x,g)},l=[];for(let v=0;v<=40;v++)l.push(o(v/40));const c=new nh(new Dt().setFromPoints(l),new lu({color:"#3d3731"}));a.add(c);const u=new It,d=Pa.map(()=>[]),h=Dn(r*31+9);for(let v=0;v<s;v++){const f=(v+.5)/s,g=o(f);d[(v+Math.floor(h()*2))%Pa.length].push({pos:g,tilt:(h()-.5)*.35,s:.86+h()*.26})}const _=new z(t[0]-e[0],0,t[2]-e[2]).normalize(),m=Math.atan2(_.x,_.z)+Math.PI/2;return d.forEach((v,f)=>{if(!v.length)return;const g=new eh(Sg,V(Pa[f],{side:_n,roughness:.9}),v.length);v.forEach((x,T)=>{u.position.copy(x.pos),u.rotation.set(0,m,x.tilt),u.scale.setScalar(x.s),u.updateMatrix(),g.setMatrixAt(T,u.matrix)}),g.instanceMatrix.needsUpdate=!0,g.frustumCulled=!1,a.add(g)}),a}function Sc(i,e,t,n=5.3){const s=new Lt;s.position.set(e,0,t),i.add(s);const r=new Sn,a=V("#3e4b43",{roughness:.6,metalness:.25});r.cyl(a,.3,.38,.26,10,0,.13,0),r.cyl(a,.2,.28,.34,10,0,.42,0),r.cyl(a,.065,.1,n,8,0,n/2+.2,0,{cast:!0}),r.ico(a,.105,0,0,n+.26,0);const o=n-.22;r.box(a,1.65,.07,.07,0,o,0,{cast:!0});for(const c of[-1,1])r.box(a,.055,.34,.055,c*.72,o-.16,0),r.cyl(a,.07,.27,.2,10,c*.72,o-.38,0,{cast:!0}),r.ico(as("#ffe2a4"),.12,0,c*.72,o-.48,0,{cast:!1});const l=Qt("TARG 1980",{w:360,h:110,bg:"#e9dcc1",fg:"#2c3f36",border:7,size:52,padding:22,grain:.1,seed:Math.floor(e*7+30)});return r.box(V("#39463f"),.66,.24,.05,0,2.35,.09),at(s,l,.6,.19,0,2.35,.12),r.build(s),s}function yc(i,{x:e,z:t,ry:n=0,color:s="#e2cf8c",kind:r="maluch",roofSign:a=null,stripe:o=null,sideText:l=null}){const c=new Lt;c.position.set(e,0,t),c.rotation.y=n,i.add(c);const u=new Sn,d=V(s,{roughness:.55,metalness:.15}),h=V("#2b3d47",{roughness:.22,metalness:.25}),_=V("#b6b9b7",{roughness:.35,metalness:.55}),m=V("#1b1b1c",{roughness:.9}),v=as("#ffe7a8"),f=as("#b9322a"),g=r==="duzy",x=g?1.58:1.38,T=g?3.9:2.85,b=g?1.24:.86;for(const S of[-1,1])for(const C of[-1,1])u.cyl(m,.32,.32,.2,12,S*(x/2-.02),.32,C*b,{rz:Math.PI/2,cast:!0}),u.cyl(_,.15,.15,.215,10,S*(x/2-.01),.32,C*b,{rz:Math.PI/2});u.box(d,x,.52,T,0,.62,0,{cast:!0}),u.box(d,x*.94,.22,T*.24,0,.91,T*.36,{cast:!0}),g&&u.box(d,x*.94,.22,T*.2,0,.91,-T*.39,{cast:!0});const w=g?1.72:1.42,y=g?-.1:-.22,p=g?.64:.6;u.box(d,x*.88,p,w,0,.9+p/2,y,{cast:!0}),u.box(h,x*.74,p*.66,.06,0,.93+p/2,y+w/2+.035,{rx:-.05}),u.box(h,x*.72,p*.62,.06,0,.93+p/2,y-w/2-.035);for(const S of[-1,1])u.box(h,.06,p*.56,w*.38,S*(x*.44+.03),.95+p/2,y+w*.24),u.box(h,.06,p*.56,w*.34,S*(x*.44+.03),.95+p/2,y-w*.22),u.box(m,.11,.075,.05,S*(x/2+.08),1.08,y+w/2-.18),u.box(_,.3,.1,.12,S*(x/2-.25),.5,T/2+.05),u.box(_,.3,.1,.12,S*(x/2-.25),.5,-T/2-.05);for(const S of[-1,1])u.cyl(v,.115,.115,.06,10,S*x*.31,.72,T/2+.015,{rx:Math.PI/2}),u.box(f,.2,.11,.05,S*x*.32,.72,-T/2-.015);if(u.box(V("#efe8d8"),.44,.13,.04,0,.48,T/2+.12),u.box(V("#1d1d1d"),.3,.035,.045,0,.49,T/2+.14),o&&u.box(V(o),x+.015,.16,T*.72,0,.7,.08),l){const S=Qt(l,{w:512,h:110,bg:"#e7ecec",fg:"#1f3f74",border:4,size:68,padding:20,grain:.06,seed:12});for(const C of[-1,1])at(c,S,1.25,.27,C*(x/2+.02),.76,.2,{ry:C*Math.PI/2})}if(a){const S=Qt(a,{w:512,h:130,bg:"#1f3f74",fg:"#fff4df",border:6,size:70,padding:22,grain:.05,seed:8});u.box(V("#1b2c47"),.96,.3,.24,0,.9+p+.16,y+.1),at(c,S,.88,.23,0,.9+p+.16,y+.225)}return u.box(V("#3a3a3a"),.025,.9,.025,x*.3,.9+p+.4,y-w*.35,{rx:-.3}),u.build(c),c}function La(i,{x:e,z:t,ry:n=0,poster:s,w:r=1.15,h:a=1.52,stand:o=.45,seed:l=1,legs:c=!0}){const u=new Lt;u.position.set(e,0,t),u.rotation.y=n,i.add(u);const d=new Sn,h=V("#60452e"),_=o+a/2;return c?(d.box(h,.09,_+a/2+.1,.09,-r/2-.06,(_+a/2)/2,0,{cast:!0}),d.box(h,.09,_+a/2+.1,.09,r/2+.06,(_+a/2)/2,0,{cast:!0}),d.box(h,r+.3,.09,.12,0,_+.3,-.02),d.box(h,.07,.07,.9,0,_-a/2-.27,-.26,{rx:.65})):d.box(h,r+.22,a+.22,.14,0,_,-.07),d.box(h,r+.18,.1,.14,0,_+a/2+.05,-.04),d.box(h,r+.18,.1,.14,0,_-a/2-.05,-.04),d.build(u),at(u,s,r,a,0,_,.015),u}function Yg(i){Sc(i,-5.45,6.3,5.35),Sc(i,5.5,6.3,5.35),vc(i,[-9.55,3.95,-6.75],[10.05,3.95,-6.82],.8,28,4),vc(i,[-5.45,5.12,6.3],[5.5,5.12,6.3],.72,22,9),yc(i,{x:-12.45,z:-3.1,ry:.15,color:"#e3d08c",kind:"maluch"}),yc(i,{x:12.55,z:-3.45,ry:-.13,color:"#c7d7de",kind:"duzy",roofSign:"MILICJA",stripe:"#2b4e85"});const e=wa({top:"TARGOWISKO MIEJSKIE",title:"KUPUJ TANIO",sub:"I SMACZNIE!",bg:"#efe1c2",fg:"#25201c",accent:"#b1372e",motif:"sun"}),t=wa({top:"PEWEX ZAPRASZA",title:"MODA Z ZACHODU",sub:"DOSTĘPNA OD RĘKI",bg:"#1e4a82",fg:"#f5ead3",accent:"#e0b33f",motif:"diamond"}),n=wa({top:"KAMPANIA SPOŁECZNA",title:"CZYSTE TARGOWISKO",sub:"TO NASZA WSPÓLNA SPRAWA",bg:"#e7d8b8",fg:"#2b342c",accent:"#3f6b4a",motif:"bars"});La(i,{x:-4.35,z:-5.35,ry:.14,poster:e,w:1.12,h:1.5,stand:.55,seed:1}),La(i,{x:4.45,z:-5.5,ry:-.16,poster:t,w:1.1,h:1.46,stand:.55,seed:2}),La(i,{x:-4.2,z:4.5,ry:.35,poster:n,w:.92,h:1.22,stand:.42,seed:3,legs:!0});const s=new Sn,r=V("#8f6c45");s.box(r,.8,.55,.62,-11.4,.275,4.1,{ry:.2,cast:!0}),s.box(V("#a17c53"),.7,.48,.55,-11.5,.8,4.15,{ry:-.1,cast:!0}),s.box(r,.78,.5,.6,11.5,.25,4.4,{ry:-.25,cast:!0}),s.cyl(V("#4e5d50"),.26,.21,.62,10,-12.1,.31,6.2),s.cyl(V("#3c4940"),.28,.28,.05,10,-12.1,.63,6.2),s.cyl(V("#4e5d50"),.26,.21,.62,10,12.15,.31,6.1),s.cyl(V("#3c4940"),.28,.28,.05,10,12.15,.63,6.1),s.build(i)}const Ia=[{x:.8,z:4.05},{x:2.2,z:4.28},{x:3.55,z:4.58},{x:4.8,z:4.95},{x:5.95,z:5.35}],Sr=[{x:-10.4,z:12.6},{x:10.4,z:12.6}],Yi={x:-3.6,z:4.62},Mc={x:-2.58,z:.6},ei=[{x:4.8,z:11.6},{x:4.8,z:6.2},{x:3.9,z:5.25},{x:-3.9,z:5.25},{x:-4.8,z:6.2},{x:-4.8,z:11.6},{x:0,z:11.85}];class Kg{constructor(e){this.canvas=e,this.isCoarse=window.matchMedia?.("(pointer: coarse)").matches||!1,this.renderer=new mg({canvas:e,antialias:!this.isCoarse,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.isCoarse?1.25:1.6)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Pc,this.renderer.toneMapping=To,this.renderer.toneMappingExposure=1.1,this.renderer.outputColorSpace=qt,this.scene=new Hd,this.scene.background=new ke("#d9b690"),this.scene.fog=new No("#e2c09a",.0082),this.camera=new ln(42,1,.1,240),this.time=0,this.elapsed=0,this.viewW=1,this.viewH=1,this.camInit=!1,this.camPos=new z,this.camLook=new z,this._tmp=new z,this._desPos=new z,this._desLook=new z,this.player={x:.35,z:1.32,yaw:0,phase:0},this.officerState={mode:"patrol",pathIndex:0,returnIndex:3,x:ei[0].x,z:ei[0].z,yaw:0},this.strollers=[],this.vendors=[],this.pigeons=[],this.emptyCount=0,this.obstacles=[{x1:-3.36,x2:3.36,z1:2.08,z2:3.03},{x1:-3.38,x2:-1.8,z1:.14,z2:1.08},{x1:-.92,x2:3.38,z1:-.78,z2:-.08},{x1:2.45,x2:3.4,z1:.12,z2:1.04},{x1:-1.75,x2:-.86,z1:-.3,z2:.42},{x1:-10.95,x2:-5.7,z1:-.6,z2:3.55},{x1:5.7,x2:11,z1:-.55,z2:3.55},{x1:-11.25,x2:-6,z1:6.25,z2:10.55},{x1:6,x2:11.25,z1:6.2,z2:10.55},{x1:-4.85,x2:-3.55,z1:4,z2:5},{x1:-6.05,x2:-4.85,z1:5.9,z2:7},{x1:4.9,x2:6.1,z1:5.9,z2:7}],this.bounds={minX:-11.6,maxX:11.6,minZ:-4.35,maxZ:11.8},this._build(),this._onResize=()=>this.resize(),window.addEventListener("resize",this._onResize),this.resize()}_build(){const e=this.scene;this.hemi=new hh("#d3e4ff","#7d644b",1.25),e.add(this.hemi),this.sun=new Xl("#ffd3a4",2.9),this.sun.position.set(-14,21,11),this.sun.target.position.set(0,0,1.5),this.sun.castShadow=!0;const t=this.isCoarse?1024:2048;this.sun.shadow.mapSize.set(t,t),this.sun.shadow.camera.left=-15,this.sun.shadow.camera.right=15,this.sun.shadow.camera.top=15,this.sun.shadow.camera.bottom=-12,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=58,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.035,e.add(this.sun),e.add(this.sun.target);const n=new Xl("#9fbcdc",.42);n.position.set(11,8,14),e.add(n),Lg(e),Ig(e,this.renderer),Dg(e);const{vendors:s}=Wg(e);this.vendors=s,$g(e),Yg(e),this.player.mesh=As(zg),this.player.mesh.position.set(this.player.x,0,this.player.z),this.player.mesh.rotation.y=0,e.add(this.player.mesh),this.officer=As(Og),this.officer.position.set(this.officerState.x,0,this.officerState.z),e.add(this.officer);const r=[[[-12.15,5],[-12.15,11],[-9,11.7]],[[12.2,11.4],[12.2,5.3],[10.3,4.2]],[[-4.3,11],[4.3,11]],[[-4.3,-3.6],[4.3,-3.6]]];for(let m=0;m<r.length;m++){const v=As(Uu("",m+40)),f=r[m].map(([g,x])=>new z(g,0,x));v.position.copy(f[0]),this.scene.add(v),this.strollers.push({mesh:v,pts:f,idx:1,dir:1,speed:.95+m*.12})}const a=new Ri(1,0),o=new Us({color:"#8a8d91",roughness:.9,flatShading:!0}),l=new Us({color:"#4c4f55",roughness:.9,flatShading:!0}),c=new zs({color:"#d8a24a"}),u=[[4.4,7.45],[-3.3,7.7],[5.6,8.6],[-5.6,4.6],[2.2,6.9],[-2.6,9.2]];for(let m=0;m<u.length;m++){const v=new Lt,f=new gt(a,o);f.scale.set(.095,.075,.13),f.position.y=.11,v.add(f);const g=new gt(a,l);g.scale.set(.055,.055,.055),g.position.set(0,.17,.1),v.add(g);const x=new gt(a,c);x.scale.set(.018,.018,.04),x.position.set(0,.165,.155),v.add(x);const T=new gt(a,l);T.scale.set(.06,.02,.09),T.position.set(0,.11,-.14),T.rotation.x=-.25,v.add(T),v.position.set(u[m][0],0,u[m][1]),v.rotation.y=m*1.7%6.28,e.add(v),this.pigeons.push({g:v,body:f,baseY:.11,phase:m*1.9,speed:.7+m*.13})}const d=110,h=new Float32Array(d*3);this.dustBase=new Float32Array(d*3);for(let m=0;m<d;m++){const v=(Math.random()-.5)*26,f=.4+Math.random()*8,g=-8+Math.random()*21;h[m*3]=this.dustBase[m*3]=v,h[m*3+1]=this.dustBase[m*3+1]=f,h[m*3+2]=this.dustBase[m*3+2]=g}const _=new Dt;_.setAttribute("position",new vn(h,3)),this.dust=new ih(_,new cu({color:"#ffe1ab",size:.07,transparent:!0,opacity:.55,depthWrite:!1,sizeAttenuation:!0,fog:!1})),e.add(this.dust)}resize(){this.viewW=window.innerWidth,this.viewH=window.innerHeight,this.renderer.setSize(this.viewW,this.viewH,!1),this.camera.aspect=this.viewW/this.viewH,this.camera.updateProjectionMatrix()}onResize(){this._onResize?.()}spawnCustomer(e){if(e.mesh)return;const t=As(e.look);t.position.set(e.spawn.x,0,e.spawn.z),t.rotation.y=Math.atan2(e.target.x-e.spawn.x,e.target.z-e.spawn.z),this.scene.add(t),e.mesh=t,e.arrivedExit=!1}removeCustomer(e){e.mesh&&(this.scene.remove(e.mesh),e.mesh=null)}callOfficer(){const e=this.officerState;(e.mode==="patrol"||e.mode==="return")&&(e.mode="approach")}releaseOfficer(){const e=this.officerState;(e.mode==="approach"||e.mode==="wait")&&(e.mode="return",e.returnIndex=3)}isOfficerAtStall(){return this.officerState.mode==="wait"}get officerMode(){return this.officerState.mode}resetOfficer(){const e=this.officerState;e.mode="patrol",e.pathIndex=0,e.x=ei[0].x,e.z=ei[0].z,e.yaw=0,this.officer&&this.officer.position.set(e.x,0,e.z)}update(e,t){this.elapsed+=e;const n=t.mode||"title",s=n==="play",r=s||n==="title";r&&(this.time+=e),this._updatePlayer(e,t.move||{x:0,z:0},s),this._updateCustomers(e,t.customers||[],s),this._updateOfficer(e,r,s),this._updateAmbient(e,r),this._updateCamera(e,n),this.renderer.render(this.scene,this.camera)}_canStand(e,t){if(e<this.bounds.minX||e>this.bounds.maxX||t<this.bounds.minZ||t>this.bounds.maxZ)return!1;for(const s of this.obstacles)if(e>s.x1-.33&&e<s.x2+.33&&t>s.z1-.33&&t<s.z2+.33)return!1;return!0}_updatePlayer(e,t,n){const s=this.player;let r=t.x||0,a=t.z||0;const o=Math.hypot(r,a);let l=!1;if(n&&o>.05){const c=1/Math.max(1,o);r*=c,a*=c;const u=4*(t.run?1.35:1),d=s.x+r*u*e,h=s.z+a*u*e;this._canStand(d,s.z)&&(s.x=d),this._canStand(s.x,h)&&(s.z=h);const _=Math.atan2(r,a);s.yaw=qi(s.yaw,_,1-Math.exp(-e*12)),l=!0}s.mesh.position.set(s.x,0,s.z),s.mesh.rotation.y=s.yaw,Es(s.mesh,e,l?4:0,this.elapsed)}_updateCustomers(e,t,n){for(const s of t){if(!s.mesh||!s.target)continue;const r=s.mesh,a=s.target.x-r.position.x,o=s.target.z-r.position.z,l=Math.hypot(a,o);let c=!1,u=0;if(n||s.leaving)if(l>.07){s.arrived=!1,u=s.leaving?2.9:2.15;const d=Math.min(l,u*e);r.position.x+=a/l*d,r.position.z+=o/l*d;const h=Math.atan2(a,o);r.rotation.y=qi(r.rotation.y,h,1-Math.exp(-e*9)),c=!0}else s.leaving?(s.arrived=!1,s.arrivedExit=!0):(s.arrived=!0,s.faceYaw!=null&&(r.rotation.y=qi(r.rotation.y,s.faceYaw,1-Math.exp(-e*8))));else s.arrived=!s.leaving&&l<=.07;Es(r,e,c?u:0,this.elapsed)}}_updateOfficer(e,t,n){const s=this.officerState,r=this.officer;let a=null,o=null,l=0,c=!1;if(s.mode==="patrol"){if(t){const u=ei[s.pathIndex];a=u.x,o=u.z,l=1.72,Math.hypot(a-s.x,o-s.z)<.12?s.pathIndex=(s.pathIndex+1)%ei.length:c=!0}}else if(s.mode==="approach")n&&(a=Yi.x,o=Yi.z,l=2.55,Math.hypot(a-s.x,o-s.z)<.1?(s.mode="wait",s.x=a,s.z=o):c=!0);else if(s.mode==="wait")n&&Math.hypot(Yi.x-s.x,Yi.z-s.z)>.05&&(a=Yi.x,o=Yi.z,l=2.2,c=!0);else if(s.mode==="return"&&n){const u=ei[s.returnIndex];a=u.x,o=u.z,l=1.95,Math.hypot(a-s.x,o-s.z)<.15?(s.mode="patrol",s.pathIndex=(s.returnIndex+1)%ei.length):c=!0}if(c&&a!=null){const u=a-s.x,d=o-s.z,h=Math.hypot(u,d),_=Math.min(h,l*e);h>.001&&(s.x+=u/h*_,s.z+=d/h*_,s.yaw=qi(s.yaw,Math.atan2(u,d),1-Math.exp(-e*9)))}else s.mode==="wait"&&(s.yaw=qi(s.yaw,Math.PI,1-Math.exp(-e*7)));r.position.set(s.x,0,s.z),r.rotation.y=s.yaw,Es(r,e,c?l:0,this.elapsed)}_updateAmbient(e,t){for(const r of this.vendors)Es(r,e,0,this.elapsed);for(const r of this.strollers){const a=r.mesh;let o=!1;if(t){const l=r.pts[r.idx],c=l.x-a.position.x,u=l.z-a.position.z,d=Math.hypot(c,u);if(d<.15)r.pts.length===2?(r.dir*=-1,r.idx=r.dir>0?1:0):r.idx=(r.idx+1)%r.pts.length;else{const h=Math.min(d,r.speed*e);a.position.x+=c/d*h,a.position.z+=u/d*h,a.rotation.y=qi(a.rotation.y,Math.atan2(c,u),1-Math.exp(-e*6)),o=!0}}Es(a,e,o?r.speed:0,this.elapsed)}for(const r of this.pigeons){const a=this.time*r.speed+r.phase,o=Math.max(0,Math.sin(a*1.7))**8;r.g.position.y=Math.abs(Math.sin(a*2.2))*.02*(t?1:0),r.body.rotation.x=o*.6,r.g.rotation.y+=(t?e*.12:0)*Math.sin(a*.31)}const n=this.dust.geometry.attributes.position,s=this.elapsed;for(let r=0;r<n.count;r++)n.array[r*3]=this.dustBase[r*3]+Math.sin(s*.25+r)*.5,n.array[r*3+1]=this.dustBase[r*3+1]+Math.sin(s*.4+r*1.7)*.25,n.array[r*3+2]=this.dustBase[r*3+2]+Math.cos(s*.21+r)*.4;n.needsUpdate=!0}_updateCamera(e,t){const s=this.camera.aspect<.82||this.viewW<720,r=this._desPos,a=this._desLook;let o=41,l=1-Math.exp(-e*3.5);if(t==="title"){const c=this.time;if(s){const u=Math.sin(c*.075)*.42-.35;r.set(Math.sin(u)*13.5+1.5,10.2+Math.sin(c*.05)*.5,Math.cos(u)*13.5+11),a.set(0,2.5,2),o=49}else{const u=Math.sin(c*.075)*.55-.38;r.set(Math.sin(u)*13.2-1.8,8.1+Math.sin(c*.06)*.45,Math.cos(u)*13.2+6.8),a.set(-2.5,2.35,1.6),o=44}l=1-Math.exp(-e*1.8)}else if(t==="inspect")s?(r.set(2.2,12.5,19.5),a.set(-1,1.6,3.3),o=45):(r.set(2.3,8.4,12.1),a.set(-.9,1.7,3.4),o=38),l=1-Math.exp(-e*2.6);else{const c=this.player;s?(r.set(c.x*.42,27.5,c.z+21.5),a.set(c.x*.5,.2,c.z-2),o=46):(r.set(c.x*.52,16.8,c.z+11.3),a.set(c.x*.62,.5,c.z-2.15),o=41)}this.camInit?(this.camPos.lerp(r,l),this.camLook.lerp(a,l),this.camera.fov+=(o-this.camera.fov)*(1-Math.exp(-e*2.5))):(this.camInit=!0,this.camPos.copy(r),this.camLook.copy(a),this.camera.fov=o),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook),this.camera.updateProjectionMatrix()}project(e,t,n,s={}){return this._tmp.set(e,t,n).project(this.camera),s.x=(this._tmp.x*.5+.5)*this.viewW,s.y=(-this._tmp.y*.5+.5)*this.viewH,s.visible=this._tmp.z<1&&this._tmp.z>-1&&s.x>-40&&s.x<this.viewW+40&&s.y>-40&&s.y<this.viewH+40,s}dispose(){window.removeEventListener("resize",this._onResize),this.renderer.dispose()}}const Zg=18,vi=7500,jg=250,Jg=24,Rs=480,zu=1200,Qg=3.2,mi=1080,e_=5,t_={koszula:3,sweter:2,dres:1,jeansy:1},Pn=[{id:"koszula",name:"Koszula w kratę",short:"Koszula",tier:"pl",icon:"shirt",color:"#c9783b",cost:18,price:34,risk:0,rep:1,req:{},desc:"Klasyk z Łodzi. W kratę, bo w życiu trzeba mieć plan."},{id:"sweter",name:"Sweter z wełny",short:"Sweter",tier:"pl",icon:"sweater",color:"#b84a3c",cost:30,price:58,risk:0,rep:1,req:{},desc:"Bielsko-Biała. Grzeje i wygląda, jakby kosztował więcej."},{id:"czapka",name:"Czapka uszatka",short:"Uszatka",tier:"pl",icon:"hat",color:"#7b5a43",cost:12,price:26,risk:0,rep:1,req:{},desc:"Na lipiec może i głupia, ale na zimę? Inwestycja."},{id:"dres",name:"Dres „Turysta”",short:"Dres",tier:"pl",icon:"tracksuit",color:"#386a66",cost:44,price:86,risk:1,rep:1,req:{rank:1},desc:"Trzy paski, zero kompleksów. Król parkietu i przystanku."},{id:"kurtka",name:"Kurtka „Deszcz”",short:"Kurtka",tier:"pl",icon:"jacket",color:"#4d5d3a",cost:64,price:122,risk:2,rep:2,req:{rank:2},desc:"Nieprzemakalna podobno. Sprawdzimy w październiku."},{id:"garnitur",name:"Garnitur „Wesele”",short:"Garnitur",tier:"pl",icon:"suit",color:"#3c3a52",cost:130,price:252,risk:3,rep:3,req:{rank:3},desc:"Na wesele, chrzciny i zebranie zakładowe. Wszędzie pasuje."},{id:"jeansy",name:"Jeansy z USA",short:"Jeansy USA",tier:"west",icon:"jeans",color:"#355f96",cost:120,price:295,risk:16,rep:3,req:{},desc:"Prawdziwe USA. Wartość: jak złoto. Rola: towar i łapówka."},{id:"hawajska",name:"Koszula z Hawajów",short:"Hawajska",tier:"west",icon:"hawaiian",color:"#d56a3a",cost:74,price:172,risk:10,rep:2,req:{},desc:"Wzór: zachód słońca nad Wisłą. Import prosto z portu."},{id:"adidasy",name:"Adidasy z RFN",short:"Adidasy",tier:"west",icon:"sneaker",color:"#e2d5b8",cost:155,price:352,risk:15,rep:3,req:{rank:1},desc:"Trzy paski gwarantują szybkie tempo sprzedaży."},{id:"shetland",name:"Sweter shetlandzki",short:"Shetland",tier:"west",icon:"sweater",color:"#6f8a55",cost:104,price:228,risk:12,rep:2,req:{rank:2},desc:"Miękki jak obietnice przedwyborcze. Tylko lepszy."},{id:"bomber",name:"Kurtka bomber",short:"Bomber",tier:"west",icon:"bomber",color:"#6b4f2d",cost:235,price:510,risk:22,rep:4,req:{rank:3},desc:"Lotnicza elegancja z Zachodu. Klienci się o nią biją."},{id:"trencz",name:"Trencz z Londynu",short:"Trencz",tier:"west",icon:"trench",color:"#b39262",cost:390,price:880,risk:30,rep:5,req:{rank:4},desc:"Wyglądasz jak z telewizji. Tej zachodniej."}],kn=Object.fromEntries(Pn.map(i=>[i.id,i])),Vo=[{id:"sign",name:"Szyld i neon",icon:"sign",max:3,costs:[420,1050,2300],desc:"+14% klientów na poziom. Neon przyciąga wzrok i portfele.",effect:i=>`+${i*14}% klientów`},{id:"stand",name:"Lada z gablotą",icon:"stand",max:3,costs:[550,1400,3e3],desc:"+6% cen sprzedaży na poziom. Prestiż kosztuje, ale się zwraca.",effect:i=>`+${i*6}% cen`},{id:"storage",name:"Magazynek pod ladą",icon:"box",max:3,costs:[320,780,1650],desc:"+8 miejsc na towar na poziom. Więcej miejsca, więcej interesu.",effect:i=>`+${i*8} miejsc`},{id:"pewex",name:"Kontakt w Pewexie",icon:"pewex",max:2,costs:[1500,3400],desc:"Import -12% ceny i +1 limit towaru z Zachodu na poziom.",effect:i=>`import -${i*12}%`},{id:"calc",name:"Kalkulator kieszonkowy",icon:"calc",max:3,costs:[280,720,1550],desc:"+10% szansy na targowanie i +3% cen na poziom.",effect:i=>`+${i*10}% targowania, +${i*3}% cen`},{id:"screen",name:"Parawan i zasłonka",icon:"screen",max:2,costs:[750,1800],desc:"-20% podejrzeń milicji na poziom. Ciekawe, co tam stoi...",effect:i=>`-${i*20}% podejrzeń`}],Hr=Object.fromEntries(Vo.map(i=>[i.id,i])),gi=[{name:"Dorabiacz z walizki",min:0,priceBonus:0,trafficBonus:0,desc:"Każdy od czegoś zaczynał. Ty zaczynasz od straganu i siedmiu ciuchów."},{name:"Znawca ciuchów",min:18,priceBonus:.02,trafficBonus:.06,desc:"+2% cen, +6% klientów. Odblokowuje dres, adidasy i większy przydział."},{name:"Handlarz z błyskiem",min:55,priceBonus:.04,trafficBonus:.12,desc:"+4% cen, +12% klientów. Odblokowuje kurtkę, shetlandy i lepszy przydział."},{name:"Postrach Pewexu",min:110,priceBonus:.07,trafficBonus:.2,desc:"+7% cen, +20% klientów, import -8%. Odblokowuje bomberkę."},{name:"Król targowiska",min:185,priceBonus:.12,trafficBonus:.32,desc:"+12% cen, +32% klientów. Odblokowuje trencz z Londynu."}],n_={normal:{key:"normal",label:"Zwykły dzień",headline:"Targ żyje własnym rytmem",deck:"Handel idzie swoim tempem, a kolejka rośnie powoli.",traffic:1,risk:1},slonce:{key:"slonce",label:"Upalne lato",headline:"Słońce praży, tłumy na targu",deck:"Gorący lipiec wygonił wszystkich z mieszkań. Klientów nie zabraknie.",traffic:1.15,risk:1},deszcz:{key:"deszcz",label:"Przelotny deszcz",headline:"Deszcz przegonił klientów",deck:"Parasole zamiast siatek. Dziś sprzedasz mniej, ale nikt nie zmókł.",traffic:.86,risk:.9},wyplata:{key:"wyplata",label:"Dzień wypłaty",headline:"Wypłaty przyszły! Portfele pełne",deck:"Zakłady pracy wypłaciły pensje. Ludzie mają gest i chcą się pokazać.",traffic:1.28,risk:1},festyn:{key:"festyn",label:"Festyn zakładowy",headline:"Festyn przyciągnął spacerowiczów",deck:"Orkiestra, balony i tłum ciekawskich. Dobry dzień na handel.",traffic:1.18,risk:1.05},kontrola:{key:"kontrola",label:"Wzmocnione patrole",headline:"Milicja obywatelska wzmacnia patrole",deck:"Na targu pojawiło się więcej mundurów. Zachowaj spokój i czysty rachunek.",traffic:.96,risk:1.25}},bc=["normal","slonce","wyplata","normal","deszcz","festyn","kontrola","slonce","wyplata","normal","deszcz","festyn","kontrola","wyplata","slonce","normal","kontrola","wyplata"],i_=["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","września","października","listopada","grudnia"];function Ec(i){const e=new Date(1980,6,6+i);return`${e.getDate()} ${i_[e.getMonth()]} 1980`}function Tc(i){let e;if(i<=bc.length)e=bc[i-1];else{const t=["normal","slonce","deszcz","wyplata","festyn","kontrola"];e=t[Math.floor(Math.random()*t.length)]}return n_[e]}const wc=[{name:"Pani Halina",quote:"Czy to prawdziwe z USA? Mąż mówił, że drogo, ale co on wie."},{name:"Pan Zdzisiek",quote:"Biorę! Tylko owijcie w gazetę, sąsiad nie może widzieć."},{name:"Krystyna z kadr",quote:"Na wesele jak znalazł. Sąsiadka pęknie z zazdrości."},{name:"Mirek z warsztatu",quote:"Płacę gotówką i bez pytań. Tak jak w........"},{name:"Babcia Genowefa",quote:"Dla wnuka. Albo dla siebie. Zdecyduję przy kasie."},{name:"Studentka Ania",quote:"Mam stypendium. To znaczy: mam połowę stypendium."},{name:"Górnik Bogdan",quote:"Braliśmy wczoraj. Dziś przyszliśmy po resztę."},{name:"Pan Mietek",quote:"W Pewexie drożej, a tu bliżej. I jakoś tak swojsko."},{name:"Dorotka z mięsnego",quote:"Tylko niech nikt nie widzi. Zwłaszcza szwagier."},{name:"Listonosz Henryk",quote:"Przyniosłem pensję i od razu ją wydam. Tak trzeba."},{name:"Pani Basia",quote:"Czy z tego będzie faktura? Żartuję, oczywiście."},{name:"Wujek Rysiek",quote:"Kupuję, zanim rząd zmieni ceny. Znowu."},{name:"Narzeczona Kasia",quote:"Ślub za tydzień, a ja wciąż bez ciuchów. Ratuj."},{name:"Pan Roman z PGR-u",quote:"U nas tego nie ma. U was jest. To biorę."},{name:"Zenek z budowy",quote:"Ekipa się zrzuciła. Mam listę i pełne portki gotówki."},{name:"Pani Wanda",quote:"Wygląda na dobre. A przynajmniej na drogie."},{name:"Chłopak z technikum",quote:"Mama dała na podręczniki. Podręczniki poczekają."},{name:"Kierownik Czesiek",quote:"Oficjalnie: to na cele służbowe. Nieoficjalnie: dla siebie."},{name:"Koleżanka Bożenka",quote:"Wszyscy będą pytać, skąd mam. Powiem: z Pewexu."},{name:"Emeryt Pan Leon",quote:"Emerytura mała, ale gust wielki. Targuję się zawsze."},{name:"Taksówkarz Janusz",quote:"Wiozę pasażera na dworzec, ale najpierw zakupy."},{name:"Pani z księgowości",quote:"Liczę szybko. Jeśli się opłaca, to biorę od razu."},{name:"Baloniarz spod fontanny",quote:"Dzień festynu, dzień cudów. Dziś stać mnie na wszystko!"},{name:"Sąsiad z bloku obok",quote:"Obiecałem żonie coś ładnego. Ty masz ładne. Biorę."}],At={intro:"Lipiec 1980. Zielony Rynek. W kieszeni dwieście pięćdziesiąt złotych, w głowie plan na milion, a w straganie siedem ciuchów. Zaczynamy.",first_computer:"Unitra Merkury 80. Cud techniki. Podobno mieści się w niej cały plan gospodarczy. Na razie mieści się katalog ciuchów.",first_order_pl:"Zamówienie przyjęte. Dostawa jutro o siódmej. Punktualnie, czyli rano.",first_order_west:"Towar z Zachodu. Drogi, ale klient zapłaci. Milicja też się ucieszy.",first_sale:"Pierwsza sprzedaż! Interes się kręci. Powoli, ale w dobrą stronę.",first_west_sale:"Jeansy z USA! W Ameryce kosztują tyle co nic, u nas tyle co wszystko.",first_bribe:"Kapitan spojrzał na jeansy. Spojrzał na ciebie. Spojrzał w drugą stronę. Profesjonalizm.",first_takings:"Utarg dnia właśnie zmienił właściciela. Podobno na fundusz remontu komisariatu.",clean_check:"Milicja przeszukała stragan. Znalazła dwie skarpetki i gazetę. Przeprosiła i poszła.",high_suspicion:"Kapitan Nowak właśnie przypomniał sobie o twoim straganie. Zbieg okoliczności. Podobno.",haggle_success:"Wytargowane! Klient płaci więcej, a ty rośniesz w oczach sąsiadów.",haggle_fail:"Klient się obraził. Trudno, wróci. Po obniżce.",no_stock:"Klient chce coś, czego nie masz. Klasyka gatunku. Zamów towar w komputerze.",victory:"Udało się! Własny sklep, własny szyld i własna księgowa. Podobno księgowa jest z milicji.",extend:"Sezon się kończy, a sklep wciąż w sferze planów. Możesz dograć pięć dni. Partia w ciebie wierzy. Znaczy się: my w ciebie wierzymy.",rankUp:"Awans! Jeszcze trochę i będą o tobie pisać w gazecie. Na razie w kronice towarzyskiej.",closed:"Stragan zamknięty. Kasa policzona, nogi bolą, jutro znowu otwieramy.",milestone1000:"Tysiąc złotych utargu! To już nie handel, to instytucja."},Pr={bribe_done:"Jeansy zniknęły w teczce. Teczka zrobiła się podejrzanie wypukła.",takings_done:"Utarg dnia przeszedł do historii. I do kieszeni kapitana.",inspection_risk:"Milicjant zagląda do każdej skrzynki. Zapowiada się ciekawie.",order_ok:"Klik. Zamówienie poszło. Klik. Kasa się skurczyła. Klik. Jutro będzie towar."};function s_(i){return`${At.rankUp} Twoja nowa ranga: ${i}.`}function r_(i,e){return`Dzień ${i} za nami. W kasie ${e} zł. Jutro znowu otwieramy — mam nadzieję, że z czystym sumieniem.`}const yr=(i,e,t)=>Math.max(e,Math.min(t,i)),a_=()=>Object.fromEntries(Pn.map(i=>[i.id,0])),Ac=()=>({cashStart:0,revenue:0,utarg:0,itemsSold:0,served:0,lost:0,refused:0,haggleWins:0,haggleFails:0,orderSpend:0,upgradeSpend:0,takingsGiven:0,fines:0,bribes:0,confiscated:0,cleanChecks:0,warnedHigh:!1,milestone1000:!1,closeNarrated:!1,firstCustomerLine:!1,delivered:[],bestSale:null});class o_{constructor(){this.listeners=new Map,this.reset()}on(e,t){return this.listeners.has(e)||this.listeners.set(e,[]),this.listeners.get(e).push(t),()=>{const n=this.listeners.get(e),s=n?n.indexOf(t):-1;s>=0&&n.splice(s,1)}}emit(e,t){const n=this.listeners.get(e);if(n)for(const s of n.slice())try{s(t)}catch(r){console.error(`[game:${e}]`,r)}}narrate(e,t={}){e&&this.emit("narrate",{text:e,...t})}reset(){this.phase="title",this.paused=!1,this.day=1,this.seasonDays=Zg,this.time=Rs,this.cash=jg,this.rep=0,this.rankIndex=0,this.inventory=a_();for(const[e,t]of Object.entries(t_))this.inventory[e]=t;this.upgrades=Object.fromEntries(Vo.map(e=>[e.id,0])),this.today=Ac(),this.event=Tc(1),this.eventKey=this.event.key,this.queue=[],this.pendingOrders=[],this.checks=[],this.nextCustomerAt=Rs+8,this.suspicion=0,this.pendingInspection=null,this.inspection=null,this.inspectionCooldownUntil=0,this.nextId=1,this.flags={firstComputer:!1},this.totals={itemsSold:0,revenue:0,bribes:0,takingsLost:0,fines:0,upgrades:0,days:0,haggleWins:0,haggleFails:0,customersLost:0,bestDay:0,confiscated:0},this.victoryShown=!1,this.extensions=0}get rank(){return gi[this.rankIndex]}get nextRank(){return gi[this.rankIndex+1]||null}get priceMult(){return(1+this.rank.priceBonus)*(1+.06*this.upgrades.stand+.03*this.upgrades.calc)}get capacity(){return Jg+8*this.upgrades.storage}get stockTotal(){return Object.values(this.inventory).reduce((e,t)=>e+t,0)}get pendingTotal(){return this.pendingOrders.reduce((e,t)=>e+t.qty,0)}get westStockUnits(){return Pn.reduce((e,t)=>e+(t.tier==="west"&&this.inventory[t.id]||0),0)}get trafficMult(){return this.event.traffic*(1+this.rank.trafficBonus)*(1+.14*this.upgrades.sign)*(1+Math.min(.24,(this.day-1)*.012))}get importCostMult(){return(1-.12*this.upgrades.pewex)*(this.rankIndex>=3?.92:1)}get activeCustomer(){const e=this.queue[0];return e&&e.arrived&&!e.leaving?e:null}dateLabel(){return Ec(this.day)}isUnlocked(e){return(e.req?.rank||0)<=this.rankIndex}itemCost(e){return e.tier==="west"?Math.round(e.cost*this.importCostMult):e.cost}itemMarketPrice(e){return Math.round(e.price*this.priceMult)}itemMargin(e){return this.itemMarketPrice(e)-this.itemCost(e)}orderLimit(e){return e.tier==="west"?2+Math.floor(this.rankIndex/2)+this.upgrades.pewex:4+this.rankIndex*2}haggleChance(e){return yr(.42+.05*this.rankIndex+.1*this.upgrades.calc+.12*(e.patience/e.patienceMax),.1,.93)}upgradeCost(e){const t=Hr[e];if(!t)return null;const n=this.upgrades[e]||0;return n<t.max?t.costs[n]:null}startGame(){this.reset(),this.phase="play",this.emit("game:start"),this._beginDay(!0),this.narrate(At.intro,{force:!0})}_beginDay(e=!1){this.time=Rs,this.event=Tc(this.day),this.eventKey=this.event.key;const t=[];for(const r of this.pendingOrders)this.inventory[r.itemId]=(this.inventory[r.itemId]||0)+r.qty,t.push({...r,item:kn[r.itemId]});this.pendingOrders=[];const n=this.cash;this.today=Ac(),this.today.cashStart=n,this.today.delivered=t,this.queue=[],this.pendingInspection=null,this.inspection=null,this.inspectionCooldownUntil=0,this.nextCustomerAt=Rs+6+Math.random()*5;const s=5+this.westStockUnits*4+(this.day>=4?4:0)+(this.rankIndex>=3?4:0);this.suspicion=yr(Math.round(s*this.event.risk*(1-.2*this.upgrades.screen)),0,100),this.checks=[{at:760,kind:"routine",done:!1},{at:995,kind:"routine",done:!1}],this.eventKey==="kontrola"&&(this.checks.push({at:615,kind:"raid",done:!1}),this.checks.push({at:890,kind:"raid",done:!1})),this.checks.sort((r,a)=>r.at-a.at),this.emit("day:start",{day:this.day,event:this.event,delivered:t,first:e}),this.suspicion>=70&&(this.today.warnedHigh=!0,this.emit("toast",{text:"Milicja już coś podejrzewa — masz dużo towaru z Zachodu.",tone:"bad"}))}update(e){if(this.phase!=="play"||this.paused||this.pendingInspection||this.inspection)return;const t=e*Qg,n=this.time;if(this.time+=t,!this.today.closeNarrated&&this.time>=mi&&n<mi&&(this.today.closeNarrated=!0,this.emit("day:closing"),this.narrate(At.closed,{soft:!0})),this.time>=this.inspectionCooldownUntil){for(const r of this.checks)if(!r.done&&this.time>=r.at&&(r.done=!0,this._evaluateCheck(r),this.pendingInspection||this.inspection))return}const s=this.queue[0];if(s&&s.arrived&&!s.leaving&&(s.patience=Math.max(0,s.patience-t),s.patience<=0&&this._expireActive(s)),this.time<mi&&this.time>=this.nextCustomerAt&&(this.queue.length<e_?this._spawnCustomer():this.nextCustomerAt=this.time+4),this.time>=zu){this.endDay("auto");return}this.time>=mi+25&&this.queue.length===0&&this.endDay("auto")}_spawnCustomer(){const e=wc[Math.floor(Math.random()*wc.length)],t=Pn.filter(m=>this.isUnlocked(m)),n=t.filter(m=>(this.inventory[m.id]||0)>0);let s;n.length&&Math.random()<.8?s=n[Math.floor(Math.random()*n.length)]:s=t[Math.floor(Math.random()*t.length)];const a=(this.inventory[s.id]||0)>=2&&Math.random()<(s.tier==="west"?.16:.26)?2:1,o=s.price*this.priceMult,l=s.tier==="west"?.94+Math.random()*.2:.86+Math.random()*.28,c=Math.max(1,Math.round(o*l)),u=88+Math.random()*68,d=Sr[Math.floor(Math.random()*Sr.length)],h=this.nextId++,_={id:h,name:e.name,quote:e.quote,look:Uu(e.name,h),itemId:s.id,qty:a,offer:c,patience:u,patienceMax:u,arrived:!1,leaving:!1,state:"walking",spawn:{x:d.x,z:d.z},target:{...Ia[0]},faceYaw:Math.PI};return this.queue.push(_),this._syncQueueTargets(),this.nextCustomerAt=Math.min(mi,this.time+(38+Math.random()*24)/this.trafficMult),this.emit("customer:spawn",_),this.today.firstCustomerLine||(this.today.firstCustomerLine=!0,this.emit("first-customer",_)),_}_syncQueueTargets(){this.queue.forEach((e,t)=>{if(e.leaving)return;const n=Ia[Math.min(t,Ia.length-1)];e.target={x:n.x,z:n.z},e.faceYaw=Math.PI})}_leaveCustomer(e,t){const n=this.queue.indexOf(e);n>=0&&this.queue.splice(n,1),e.leaving=!0,e.arrived=!1,e.state="leaving";const s=Sr[e.id%Sr.length];e.target={x:s.x+(e.id%5-2)*.35,z:s.z+(e.id%3-1)*.3},this._syncQueueTargets(),this.emit("customer:leave",{cust:e,reason:t})}_expireActive(e){this.rep=Math.max(0,this.rep-2),this.today.lost+=1,this.totals.customersLost+=1,this._leaveCustomer(e,"patience"),this.emit("toast",{text:`${e.name} nie doczekał się obsługi i odszedł. -2 reputacji.`,tone:"bad"})}acceptSale(){if(this.pendingInspection||this.inspection)return{ok:!1,error:"Trwa kontrola milicji."};const e=this.activeCustomer;if(!e)return{ok:!1,error:"Brak klienta przy ladzie."};const t=kn[e.itemId];return(this.inventory[t.id]||0)<e.qty?(this.emit("error",{text:`Brak na stanie: ${t.name} (${e.qty} szt.).`}),{ok:!1,error:"stock"}):this._completeSale(e,e.offer,!1)}haggleSale(){if(this.pendingInspection||this.inspection)return{ok:!1,error:"Trwa kontrola milicji."};const e=this.activeCustomer;if(!e)return{ok:!1,error:"Brak klienta przy ladzie."};const t=kn[e.itemId];if((this.inventory[t.id]||0)<e.qty)return this.emit("error",{text:`Brak na stanie: ${t.name} (${e.qty} szt.).`}),{ok:!1,error:"stock"};const n=this.haggleChance(e);if(Math.random()<n){const s=Math.max(e.offer+2,Math.round(e.offer*1.14));this.today.haggleWins+=1,this.totals.haggleWins+=1;const r=this._completeSale(e,s,!0);return r.ok&&this.narrate(At.haggle_success,{soft:!0}),{...r,haggle:!0,success:!0}}return this.today.haggleFails+=1,this.totals.haggleFails+=1,this.rep=Math.max(0,this.rep-2),this._leaveCustomer(e,"haggled"),this.emit("haggle:fail",{cust:e}),this.narrate(At.haggle_fail,{soft:!0}),{ok:!1,haggle:!0,success:!1,error:"haggle"}}refuseActive(){if(this.pendingInspection||this.inspection)return{ok:!1,error:"Trwa kontrola milicji."};const e=this.activeCustomer;if(!e)return{ok:!1,error:"Brak klienta przy ladzie."};const t=(this.inventory[e.itemId]||0)>=e.qty;return t&&(this.rep=Math.max(0,this.rep-1)),this.today.refused+=1,this._leaveCustomer(e,"refused"),this.emit("toast",{text:t?`Odmówiono klientowi (${e.name}). -1 reputacji.`:`${e.name} chciał towar, którego nie masz.`,tone:t?"info":"bad"}),t||this.narrate(At.no_stock,{soft:!0}),{ok:!0,hadStock:t}}_completeSale(e,t,n){const s=kn[e.itemId];this.inventory[s.id]-=e.qty;const r=t*e.qty;this.cash+=r,this.today.revenue+=r,this.today.utarg+=r,this.today.itemsSold+=e.qty,this.today.served+=1,this.rep+=s.rep*e.qty+(n?1:0),this.totals.itemsSold+=e.qty,this.totals.revenue+=r,(!this.today.bestSale||r>this.today.bestSale.total)&&(this.today.bestSale={name:s.name,total:r,qty:e.qty}),s.tier==="west"&&this._addSuspicion(s.risk*e.qty*.55);const a=this._checkRankUp();let o=null,l=!1;a?(o=s_(a.name),l=!0):s.tier==="west"&&!this.flags.firstWestSale?(this.flags.firstWestSale=!0,o=At.first_west_sale,l=!0):this.flags.firstSale?this.today.revenue>=1e3&&!this.today.milestone1000&&(this.today.milestone1000=!0,o=At.milestone1000,l=!0):(this.flags.firstSale=!0,o=At.first_sale,l=!0),this._leaveCustomer(e,"served");const c={cust:e,item:s,qty:e.qty,unitPrice:t,total:r,offer:e.offer,haggled:n,rankUp:a,speech:o};return a&&this.emit("rank:up",{rank:a,rankIndex:this.rankIndex}),this.emit("sale",c),o&&this.narrate(o,{force:l}),{ok:!0,...c}}_checkRankUp(){let e=null;for(;this.rankIndex<gi.length-1&&this.rep>=gi[this.rankIndex+1].min;)this.rankIndex+=1,e=gi[this.rankIndex];return e}_addSuspicion(e){if(e<=0)return;const t=e*this.event.risk*(1-.2*this.upgrades.screen);this.suspicion=yr(this.suspicion+t,0,100),this.suspicion>=70&&!this.today.warnedHigh&&(this.today.warnedHigh=!0,this.narrate(At.high_suspicion,{soft:!0}),this.emit("toast",{text:"Podejrzenie milicji jest wysokie!",tone:"bad"})),this.emit("suspicion",this.suspicion)}_evaluateCheck(e){const t=yr((e.kind==="raid"?.42:.05)+this.suspicion*this.event.risk*.011,.03,.95);Math.random()<t&&(this.pendingInspection={reason:e.kind},this.emit("militia:approach",{reason:e.kind}))}inspectionSnapshot(){return{westStock:this.westStockUnits,jeans:this.inventory.jeansy||0,utarg:this.today.utarg,cash:this.cash,fine:Math.min(this.cash,400),reason:this.inspection?.reason||"routine"}}openInspection(){if(!this.pendingInspection||this.inspection)return null;const e=this.pendingInspection.reason;this.pendingInspection=null,this.inspection={reason:e};const t=this.inspectionSnapshot();return this.emit("inspection:open",t),t}resolveInspection(e){if(!this.inspection)return null;const t=this.inspectionSnapshot(),n={choice:e,ok:!0};if(e==="bribe"){if(t.jeans<1)return null;this.inventory.jeansy-=1,this.today.bribes+=1,this.totals.bribes+=1,this.suspicion=0,n.title="Umowa stoi",n.text="Kapitan znika za rogiem, a teczka zrobiła się podejrzanie wypukła.",n.detail="„Nie widziałem niczego, obywatelu. Miłego handlu.”",n.speech=this.flags.firstBribe?Pr.bribe_done:At.first_bribe,this.flags.firstBribe=!0}else if(e==="takings"){const r=this.today.utarg;this.cash-=r,this.today.utarg=0,this.today.takingsGiven+=r,this.totals.takingsLost+=r,this.suspicion=0,n.amount=r,n.title="Utarg oddany",n.text=r>0?`Cały dzisiejszy utarg — ${r} zł — znika w kieszeni kapitana.`:"Dziś jeszcze nic nie zarobiłeś. Kapitan wzdycha i odchodzi.",n.detail="„Na fundusz remontu komisariatu. Obywatelska postawa.”",n.speech=this.flags.firstTakings?Pr.takings_done:At.first_takings,this.flags.firstTakings=!0}else if(e==="bluff")if(t.westStock===0)this.rep+=3,this.today.cleanChecks+=1,this.suspicion=0,n.title="Czysto!",n.text="Milicjant przeszukał skrzynki, znalazł dwie skarpetki i gazetę. Przeprosił.",n.detail="„Nie ma towaru z importu. Kolejny fałszywy donos.” (+3 reputacji)",n.speech=At.clean_check;else{const r=Math.min(this.cash,400);this.cash-=r;let a=0;for(const o of Pn)o.tier==="west"&&(a+=this.inventory[o.id]||0,this.inventory[o.id]=0);this.rep=Math.max(0,this.rep-8),this.today.fines+=r,this.today.confiscated+=a,this.totals.fines+=r,this.totals.confiscated+=a,this.suspicion=0,n.ok=!1,n.fine=r,n.confiscated=a,n.title="Mandat i konfiskata",n.text=`W skrzynkach znaleziono ${a} szt. towaru z Zachodu. Mandat: ${r} zł, towar przepada.`,n.detail="„Następnym razem lepiej mieć jeansy na łapówkę.”",n.speech="No i po interesie. Mandat, konfiskata i wpis do kroniki. Następnym razem miej jeansy na łapówkę."}else return null;this.today.warnedHigh=!1,this.inspectionCooldownUntil=this.time+110,this.inspection=null;const s={...n,snapshot:t};return this.emit("inspection:resolved",s),s}order(e){if(this.phase!=="play")return{ok:!1,error:"Gra nie jest w toku."};const t=[];let n=0,s=0;const r=[];for(const[d,h]of Object.entries(e||{})){const _=Math.floor(h||0);if(!_)continue;const m=kn[d];if(!m)continue;if(!this.isUnlocked(m)){r.push(`${m.name}: wymaga wyższej rangi.`);continue}const v=this.orderLimit(m);if(_>v){r.push(`${m.name}: limit ${v} szt.`);continue}const f=this.itemCost(m);t.push({itemId:d,qty:_,unitCost:f,cost:f*_,item:m}),n+=f*_,s+=_}if(!t.length)return{ok:!1,error:r[0]||"Koszyk jest pusty."};if(r.length)return{ok:!1,error:r[0]};const a=this.stockTotal+this.pendingTotal+s;if(a>this.capacity)return{ok:!1,error:`Brak miejsca w magazynku (${a}/${this.capacity}).`};if(n>this.cash)return{ok:!1,error:`Brakuje ${n-this.cash} zł w kasie.`};this.cash-=n,this.today.orderSpend+=n;for(const d of t){const h=this.pendingOrders.find(_=>_.itemId===d.itemId);h?h.qty+=d.qty:this.pendingOrders.push({itemId:d.itemId,qty:d.qty})}const o=t.some(d=>d.item.tier==="west");let l,c=!0;o&&!this.flags.orderedWest?(l=At.first_order_west,c=!1,this.flags.orderedWest=!0,this.flags.orderedPl=!0):this.flags.orderedPl?l=Pr.order_ok:(l=At.first_order_pl,c=!1,this.flags.orderedPl=!0),this.narrate(l,{soft:c});const u={ok:!0,total:n,qtySum:s,hasWest:o,lines:t.map(({item:d,...h})=>({...h,name:d.name}))};return this.emit("order",u),u}buyUpgrade(e){const t=Hr[e];if(!t)return{ok:!1,error:"Nie ma takiej inwestycji."};const n=this.upgrades[e]||0;if(n>=t.max)return{ok:!1,error:"Maksymalny poziom."};const s=t.costs[n];if(this.cash<s)return{ok:!1,error:`Brakuje ${s-this.cash} zł.`};this.cash-=s,this.upgrades[e]=n+1,this.today.upgradeSpend+=s,this.totals.upgrades+=1;const r={ok:!0,id:e,lvl:n+1,cost:s};return this.emit("upgrade",r),r}endDay(e="manual"){if(this.phase!=="play")return null;this.phase="summary",this.pendingInspection=null,this.inspection=null;for(const s of this.queue.slice())this._leaveCustomer(s,"closing");this.queue=[],this.today.closeReason=e,this.totals.days+=1,this.totals.bestDay=Math.max(this.totals.bestDay,this.today.revenue);let t="summary";this.cash>=vi&&!this.victoryShown?(t="victory",this.victoryShown=!0):this.day>=this.seasonDays&&(t="seasonEnd");const n={outcome:t,summary:this.buildSummary(),day:this.day};return this.emit("day:end",n),this.narrate(r_(this.day,this.cash),{soft:!0}),n}buildSummary(){const e=this.today;return{day:this.day,date:Ec(this.day),event:this.event,cash:this.cash,cashStart:e.cashStart,delta:this.cash-e.cashStart,revenue:e.revenue,utarg:e.utarg,itemsSold:e.itemsSold,served:e.served,lost:e.lost,refused:e.refused,haggleWins:e.haggleWins,haggleFails:e.haggleFails,orderSpend:e.orderSpend,upgradeSpend:e.upgradeSpend,takingsGiven:e.takingsGiven,fines:e.fines,bribes:e.bribes,confiscated:e.confiscated,cleanChecks:e.cleanChecks,delivered:e.delivered,pendingOrders:this.pendingOrders.map(t=>({...t,item:kn[t.itemId]})),bestSale:e.bestSale,goal:vi,goalReached:this.cash>=vi,rep:this.rep,rankIndex:this.rankIndex,rank:this.rank,nextRank:this.nextRank,seasonDays:this.seasonDays,dayOfSeason:this.day,extensions:this.extensions,totals:{...this.totals},upgrades:{...this.upgrades}}}nextDay(){this.day+=1,this.phase="play",this._beginDay(!1),this.emit("day:next",{day:this.day})}extendSeason(){this.seasonDays+=5,this.extensions+=1,this.nextDay(),this.narrate(At.extend,{force:!0})}}const Ki=i=>440*Math.pow(2,(i-69)/12),l_=[{root:45,chord:[57,60,64],melody:[[0,76,2],[3,72,2],[6,69,2],[8,72,2],[11,74,2],[14,76,2]]},{root:45,chord:[57,60,64],melody:[[0,76,4],[6,79,2],[8,76,2],[11,72,2],[14,74,2]]},{root:41,chord:[53,57,60],melody:[[0,77,2],[3,72,2],[6,69,2],[8,72,2],[11,77,2],[14,76,2]]},{root:43,chord:[55,59,62],melody:[[0,74,2],[3,71,2],[6,67,2],[8,71,2],[11,74,2],[14,79,2]]},{root:45,chord:[57,60,64],melody:[[0,69,2],[3,72,2],[6,76,2],[8,81,2],[11,79,2],[14,76,2]]},{root:45,chord:[57,60,64],melody:[[0,72,2],[3,76,2],[6,74,2],[8,72,2],[11,71,2],[14,69,2]]},{root:38,chord:[50,53,57],melody:[[0,74,2],[3,77,2],[6,81,2],[8,77,2],[11,76,2],[14,74,2]]},{root:40,chord:[52,56,59],melody:[[0,71,2],[3,68,2],[6,64,2],[8,68,2],[11,71,2],[14,74,2]]}];class c_{constructor(){this.ctx=null,this.master=null,this.musicBus=null,this.sfxBus=null,this.noiseBuffer=null,this.schedulerId=null,this.nextNoteTime=0,this.step=0,this.soundOn=!0,this.voiceOn=!0,this.voice=null,this.polishVoiceFound=!1,this.voicesReady=!1,this.currentUtterance=null,this.pendingSpeech=null,this.boundSpeechText="",this._loadVoices=this._loadVoices.bind(this)}init(){if(!this.ctx)try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.soundOn?.8:0,this.master.connect(this.ctx.destination),this.musicBus=this.ctx.createGain(),this.musicBus.gain.value=.34,this.musicBus.connect(this.master),this.sfxBus=this.ctx.createGain(),this.sfxBus.gain.value=.7,this.sfxBus.connect(this.master);const t=this.ctx.sampleRate*2;this.noiseBuffer=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);let s=0;for(let r=0;r<t;r++){const a=Math.random()*2-1;s=(s+.02*a)/1.02,n[r]=s*3.2}this._startAmbience(),this.nextNoteTime=this.ctx.currentTime+.15,this.schedulerId=setInterval(()=>this._scheduler(),110),"speechSynthesis"in window&&(window.speechSynthesis.addEventListener?.("voiceschanged",this._loadVoices),this._loadVoices())}catch(e){console.warn("Audio niedostępne:",e)}}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})}setSound(e){this.soundOn=e,this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.linearRampToValueAtTime(e?.8:0,this.ctx.currentTime+.15)),e&&this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.08,this.resume())}setVoice(e){if(this.voiceOn=e,!e&&"speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}_loadVoices(){if(!("speechSynthesis"in window))return;const e=window.speechSynthesis.getVoices()||[];if(!e.length)return;const t=e.filter(s=>/^pl\b|^pl[-_]/i.test(s.lang||"")),n=t.find(s=>/male|męski|meski|jacek|jan|marek|krzysztof|adam|zbigniew|piotr/i.test(s.name));if(this.voice=n||t[0]||null,this.polishVoiceFound=!!this.voice,this.voicesReady=!0,this.voice&&this.pendingSpeech&&this.voiceOn){const s=this.pendingSpeech;this.pendingSpeech=null,this.speak(s)}}speak(e){if(!(!this.voiceOn||!("speechSynthesis"in window)||!e))try{if(this.voicesReady||this._loadVoices(),!this.voice){this.pendingSpeech=e;return}this.pendingSpeech=null,window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.voice=this.voice,t.lang=this.voice.lang||"pl-PL",t.rate=1.06,t.pitch=.82,t.volume=1,t.onerror=()=>{},this.currentUtterance=t,window.speechSynthesis.speak(t)}catch{}}stopSpeaking(){if("speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}_tone({freq:e=440,freqEnd:t=null,dur:n=.15,type:s="sine",gain:r=.1,when:a=0,bus:o=null,attack:l=.006,detune:c=0}){if(!this.ctx)return;const u=this.ctx.currentTime+a,d=this.ctx.createOscillator(),h=this.ctx.createGain();d.type=s,d.frequency.setValueAtTime(e,u),c&&(d.detune.value=c),t&&d.frequency.exponentialRampToValueAtTime(Math.max(20,t),u+n),h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(r,u+l),h.gain.exponentialRampToValueAtTime(1e-4,u+n),d.connect(h),h.connect(o||this.sfxBus||this.master),d.start(u),d.stop(u+n+.03)}_noise({dur:e=.1,gain:t=.1,when:n=0,filterFreq:s=2e3,filterType:r="highpass",bus:a=null}){if(!this.ctx||!this.noiseBuffer)return;const o=this.ctx.currentTime+n,l=this.ctx.createBufferSource();l.buffer=this.noiseBuffer;const c=this.ctx.createBiquadFilter();c.type=r,c.frequency.value=s;const u=this.ctx.createGain();u.gain.setValueAtTime(t,o),u.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(u),u.connect(a||this.sfxBus||this.master),l.start(o),l.stop(o+e+.03)}_startAmbience(){if(!this.ctx||!this.noiseBuffer)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.value=420,t.Q.value=.55;const n=this.ctx.createGain();n.gain.value=.055;const s=this.ctx.createOscillator();s.frequency.value=.13;const r=this.ctx.createGain();r.gain.value=.022,s.connect(r),r.connect(n.gain),e.connect(t),t.connect(n),n.connect(this.musicBus),e.start(),s.start()}_scheduler(){if(!this.ctx||!this.soundOn)return;const e=60/104/4;for(this.nextNoteTime<this.ctx.currentTime-.05&&(this.nextNoteTime=this.ctx.currentTime+.05);this.nextNoteTime<this.ctx.currentTime+.22;)this._playStep(this.step,this.nextNoteTime),this.step=(this.step+1)%128,this.nextNoteTime+=e}_playStep(e,t){const n=Math.max(0,t-this.ctx.currentTime),s=Math.floor(e/16),r=e%16,a=l_[s],o=60/104/4,l=this.musicBus;if((r===0||r===8||s%2===1&&r===14)&&this._tone({freq:140,freqEnd:46,dur:.16,type:"sine",gain:.55,when:n,bus:l}),(r===4||r===12)&&(this._noise({dur:.11,gain:.2,when:n,filterFreq:1600,filterType:"bandpass",bus:l}),this._tone({freq:190,freqEnd:150,dur:.07,type:"triangle",gain:.12,when:n,bus:l})),r%2===0&&this._noise({dur:.035,gain:r%4===2?.065:.04,when:n,filterFreq:6500,filterType:"highpass",bus:l}),[0,3,6,8,11,14].includes(r)){const c=a.root+(r===6||r===14?7:r===11?12:0);this._tone({freq:Ki(c),dur:o*1.7,type:"triangle",gain:.22,when:n,bus:l}),this._tone({freq:Ki(c),dur:o*1.2,type:"sawtooth",gain:.045,when:n,bus:l})}if(r===0||r===6||r===10){const c=r===0?o*4.4:o*2.2;for(const u of a.chord)this._tone({freq:Ki(u),dur:c,type:"sawtooth",gain:.034,when:n,bus:l,attack:.03,detune:4}),this._tone({freq:Ki(u),dur:c,type:"square",gain:.014,when:n,bus:l,attack:.04,detune:-5})}for(const[c,u,d]of a.melody)if(c===r){const h=o*d*.92;this._tone({freq:Ki(u),dur:h,type:"square",gain:.055,when:n,bus:l,attack:.015}),this._tone({freq:Ki(u+12),dur:h*.7,type:"triangle",gain:.025,when:n,bus:l,attack:.02})}}click(){this._tone({freq:620,freqEnd:420,dur:.045,type:"square",gain:.05})}key(){this._tone({freq:980+Math.random()*160,dur:.025,type:"square",gain:.035})}beep(){this._tone({freq:880,dur:.08,type:"square",gain:.055})}error(){this._tone({freq:180,freqEnd:110,dur:.22,type:"sawtooth",gain:.085}),this._tone({freq:120,freqEnd:90,dur:.26,type:"square",gain:.045,when:.1})}cash(){this._noise({dur:.06,gain:.12,filterFreq:2500,filterType:"bandpass"}),this._tone({freq:1318,dur:.12,type:"triangle",gain:.1,when:.01}),this._tone({freq:1760,dur:.24,type:"triangle",gain:.11,when:.09}),this._tone({freq:2637,dur:.2,type:"sine",gain:.05,when:.09})}sale(){this._tone({freq:660,dur:.08,type:"square",gain:.05}),this._tone({freq:880,dur:.08,type:"square",gain:.055,when:.07}),this._tone({freq:1320,dur:.16,type:"triangle",gain:.07,when:.14})}computerOn(){this._tone({freq:120,freqEnd:620,dur:.28,type:"sawtooth",gain:.045}),this._tone({freq:990,dur:.09,type:"square",gain:.045,when:.3}),this._tone({freq:1320,dur:.12,type:"square",gain:.04,when:.4})}computerOff(){this._tone({freq:620,freqEnd:90,dur:.22,type:"sawtooth",gain:.04})}order(){for(let e=0;e<5;e++)this._noise({dur:.025,gain:.09,when:e*.055,filterFreq:3e3,filterType:"bandpass"});this._tone({freq:740,dur:.1,type:"square",gain:.05,when:.32}),this._tone({freq:988,dur:.16,type:"square",gain:.055,when:.42}),this._tone({freq:1318,dur:.22,type:"triangle",gain:.06,when:.52})}upgrade(){[523,659,784,1047].forEach((e,t)=>this._tone({freq:e,dur:.2,type:"triangle",gain:.075,when:t*.08}))}rankUp(){[392,523,659,784,1047,1318].forEach((e,t)=>{this._tone({freq:e,dur:.32,type:"triangle",gain:.09,when:t*.1}),this._tone({freq:e*.5,dur:.34,type:"square",gain:.03,when:t*.1})})}alarm(){for(let e=0;e<4;e++)this._tone({freq:e%2?760:560,dur:.22,type:"sawtooth",gain:.06,when:e*.24})}siren(){for(let e=0;e<6;e++)this._tone({freq:e%2?880:640,dur:.26,type:"square",gain:.045,when:e*.27})}whoosh(){this._noise({dur:.25,gain:.06,filterFreq:700,filterType:"bandpass"})}}const u_={shirt:"👔",sweater:"🧶",hat:"🧢",tracksuit:"🏃",jacket:"🧥",suit:"🤵",jeans:"👖",hawaiian:"🌺",sneaker:"👟",bomber:"✈️",trench:"🕵️"},d_={sign:"🪧",stand:"🧾",storage:"📦",pewex:"💵",calc:"🧮",screen:"🪟"},Rc=["🧑","👩","👨","👵","👴","👩‍🦰","👨‍🦰","🧓","👩‍🦳","🧑‍🦱","👨‍🦱","👩‍🦱"];function bo(i){return u_[i?.icon]||"👕"}function h_(i){return d_[i?.icon]||"🔧"}function f_(i){const e=Math.abs(Number(i?.id)||0)%Rc.length;return Rc[e]}function Ye(i){const e=Math.round(Number(i)||0);return`${String(e).replace(/\B(?=(\d{3})+(?!\d))/g," ")} zł`}function qn(i){return String(Math.round(Number(i)||0)).replace(/\B(?=(\d{3})+(?!\d))/g," ")}const je=i=>String(i??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),p_=(i,e,t)=>Math.max(e,Math.min(t,i));function m_(i,e){return i.pendingOrders.reduce((t,n)=>t+(n.itemId===e?n.qty:0),0)}function g_(i,e){let t=0,n=0;for(const s of Pn){const r=e[s.id]||0;r>0&&(t+=r,n+=r*i.itemCost(s))}return{count:t,cost:n}}function __({game:i,tab:e="catalog",cart:t={},message:n=null}){const{count:s,cost:r}=g_(i,t),a=i.stockTotal+i.pendingTotal,o=i.capacity-a-s,l=i.cash-r,c=s>0&&(l<0||o<0),u=`
    <div class="crt-status">
      <span>KASA: <b>${Ye(i.cash)}</b></span>
      <span>ZAPAS: <b>${i.stockTotal} / ${i.capacity}</b></span>
      <span>W DRODZE: <b>${i.pendingTotal} szt.</b></span>
      <span>RANGA: <b>${je(i.rank.name)}</b></span>
      <span>REP: <b>${i.rep} pkt</b></span>
      <span>DZIEŃ: <b>${i.day} / ${i.seasonDays}</b></span>
    </div>`;let d="";e==="catalog"?d=`${Pn.map(m=>{const v=i.isUnlocked(m),f=m.req?.rank,g=t[m.id]||0,x=i.inventory[m.id]||0,T=m_(i,m.id),b=i.orderLimit(m),w=i.itemCost(m),y=i.itemMarketPrice(m),p=i.itemMargin(m),S=v&&g<b&&a+s+1<=i.capacity&&r+w<=i.cash,C=f!=null?gi[f]?.name:null,R=f!=null?Math.max(0,(gi[f]?.min||0)-i.rep):0;return`
        <div class="crt-item ${v?"":"locked"}">
          <div class="crt-item-top">
            <span class="crt-item-icon">${bo(m)}</span>
            <div class="crt-item-name">
              <b>${je(m.name)}</b>
              <small>${je(m.desc)}</small>
            </div>
            <span class="crt-badge ${m.tier==="west"?"west":"pl"}">${m.tier==="west"?"ZACHÓD":"KRAJ"}</span>
          </div>
          <div class="crt-item-stats">
            <span>Zakup: <b>${qn(w)} zł</b></span>
            <span>Cena rynkowa: <b>${qn(y)} zł</b></span>
            <span>Marża: <b>+${qn(p)} zł</b></span>
            <span>Reputacja: <b>+${m.rep}/szt.</b></span>
            <span>Ryzyko: <b>${m.risk>0?`+${m.risk}`:"0"}</b></span>
          </div>
          <div class="crt-item-meta">
            <span class="${x>0?"stock-ok":"stock-none"}">Na stanie: ${x} szt.</span>
            <span>W drodze: ${T} szt.</span>
            <span>Limit zamówienia: ${b} szt.</span>
          </div>
          ${v?`
          <div class="crt-item-buy">
            <div class="crt-qty">
              <button type="button" data-act="comp-qty" data-id="${m.id}" data-delta="-1" ${g<=0?"disabled":""} aria-label="Zmniejsz ilość: ${je(m.name)}">−</button>
              <span aria-label="Ilość w koszyku">${g}</span>
              <button type="button" data-act="comp-qty" data-id="${m.id}" data-delta="1" ${S?"":"disabled"} aria-label="Zwiększ ilość: ${je(m.name)}">+</button>
              <span class="crt-qty-label">w koszyku</span>
            </div>
            <span class="crt-line-total">${g>0?Ye(w*g):"—"}</span>
          </div>`:`
          <div class="crt-locked">🔒 ZABLOKOWANE — wymaga rangi „${je(C||"wyższa ranga")}”${R>0?` (brakuje ${R} pkt reputacji)`:""}.</div>`}
        </div>`}).join("")}
      <div class="crt-catalog-note">
        ZAMÓWIENIA REALIZOWANE SĄ NASTĘPNEGO DNIA O 7:00. Płatność pobierana od razu z kasy.
        ${i.pendingTotal>0?` Na jutro zamówiono już ${i.pendingTotal} szt.`:""}
      </div>`:d=`<div class="crt-catalog-note">INWESTYCJE DZIAŁAJĄ OD ZARAZ I NIE ZAJMUJĄ MIEJSCA W MAGAZYKU. Zakupy robisz raz — zostają do końca sezonu.</div>${Vo.map(m=>{const v=i.upgrades[m.id]||0,f=i.upgradeCost(m.id),g=f==null,x=!g&&i.cash>=f,T=Array.from({length:m.max},(w,y)=>`<i class="${y<v?"on":""}"></i>`).join(""),b=g?"MAKS. POZIOM":x?`KUP ▸ ${Ye(f)}`:`BRAKUJE ${Ye(f-i.cash)}`;return`
        <div class="crt-upgrade">
          <div class="crt-up-top">
            <span class="up-icon">${h_(m)}</span>
            <div>
              <b>${je(m.name)}</b>
              <small>${je(m.desc)}</small>
            </div>
          </div>
          <div class="crt-up-meta">
            <span class="up-pips" aria-label="Poziom ${v} z ${m.max}">${T}</span>
            <span>POZIOM: <b>${v} / ${m.max}</b></span>
            <span class="crt-up-effect">DZIAŁA: <b>${je(m.effect(v))}</b>${g?"":` → <b>${je(m.effect(v+1))}</b>`}</span>
          </div>
          <div class="crt-up-buy">
            <button type="button" class="crt-btn ${x?"primary":""}" data-act="comp-upgrade" data-id="${m.id}" ${x?"":"disabled"}>${b}</button>
          </div>
        </div>`}).join("")}`;const h=i.pendingOrders.length?i.pendingOrders.map(_=>`${Pn.find(m=>m.id===_.itemId)?.name||_.itemId} ×${_.qty}`).join(" • "):"";return`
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
          ${u}
          <div class="crt-tabs" role="tablist" aria-label="Program komputerowy">
            <button type="button" class="crt-tab ${e==="catalog"?"active":""}" data-act="comp-tab" data-tab="catalog" role="tab" aria-selected="${e==="catalog"}">▣ KATALOG TOWARU</button>
            <button type="button" class="crt-tab ${e==="upgrades"?"active":""}" data-act="comp-tab" data-tab="upgrades" role="tab" aria-selected="${e==="upgrades"}">⚙ INWESTYCJE</button>
          </div>
          ${n?`<div class="crt-message ${n.tone==="err"?"err":""}" role="status">${je(n.text)}</div>`:""}
          <div class="crt-body">${d}</div>
          <div class="crt-footer">
            <div class="crt-cart">
              <div class="crt-cart-info">
                <span>KOSZYK: <b>${s} szt.</b></span>
                <span>KOSZT: <b class="${l<0?"warn":""}">${Ye(r)}</b></span>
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
  </div>`}function x_(i){const e=i.reason==="raid",t=i.jeans>=1,n=i.westStock===0;return`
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
  </div>`}function v_(i,e){const t=i.ok!==!1,n=i.choice==="bribe"?"🤝":i.choice==="takings"?"💸":t?"✅":"🚨",s=[];return i.choice==="bribe"&&s.push("−1 jeans USA","podejrzenia: 0"),i.choice==="takings"&&s.push(`−${Ye(i.amount||0)} utargu`,"podejrzenia: 0"),i.choice==="bluff"&&S_(i)&&s.push("+3 reputacji","czysta kontrola"),i.choice==="bluff"&&!t&&s.push(`mandat ${Ye(i.fine||0)}`,`konfiskata ${i.confiscated||0} szt.`,"−8 reputacji"),s.push(`kasa: ${Ye(e.cash)}`,`reputacja: ${e.rep}`),`
  <div class="inspection-modal result" role="document">
    <div class="insp-stripe" aria-hidden="true"></div>
    <div class="insp-result-icon" aria-hidden="true">${n}</div>
    <div class="insp-kicker">KONTROLA ZAKOŃCZONA</div>
    <h2 class="insp-title">${je(i.title)}</h2>
    <p class="insp-text">${je(i.text)}</p>
    ${i.detail?`<div class="insp-quote">${je(i.detail)}</div>`:""}
    <div class="insp-result-stats">${s.map(r=>`<span>${je(r)}</span>`).join("")}</div>
    <button type="button" class="btn btn-primary btn-lg" data-act="insp-continue">Wracam do handlu</button>
  </div>`}function S_(i){return i.choice==="bluff"&&i.ok!==!1&&!i.fine&&!i.confiscated}function y_(i){const e=i.summary,t=i.outcome,n=p_(e.cash/e.goal*100,0,100),s=e.delta>=0?"+":"−",r=Ye(Math.abs(e.delta)),a=t==="victory"?"Własny sklep!":t==="seasonEnd"?"Sezon minął…":`Dzień ${e.day} za nami`,o=t==="victory"?"CEL OSIĄGNIĘTY • GRATULACJE":t==="seasonEnd"?"KONIEC SEZONU":"PODSUMOWANIE DNIA",l=t==="victory"?At.victory:t==="seasonEnd"?`Do własnego sklepu zabrakło ${Ye(Math.max(0,e.goal-e.cash))}. Sezon się skończył, ale partia w ciebie wierzy — możesz dograć jeszcze pięć dni.`:"Zamknięte, policzone, zapisane w zeszycie. Jutro znowu otwieramy o 8:00.",c=e.bestSale?`${je(e.bestSale.name)} ×${e.bestSale.qty} — ${Ye(e.bestSale.total)}`:"Brak transakcji",u=[];e.bribes&&u.push(`${e.bribes}× łapówka jeansami`),e.takingsGiven&&u.push(`oddany utarg ${Ye(e.takingsGiven)}`),e.fines&&u.push(`mandat ${Ye(e.fines)}`),e.confiscated&&u.push(`konfiskata ${e.confiscated} szt.`),e.cleanChecks&&u.push(`${e.cleanChecks}× czysta kontrola`);const d=u.length?e.fines||e.confiscated?"Wpadka":"Jakoś poszło":"Spokój",h=u.length?u.join(" • "):"Nikt nie zaglądał do skrzynek.",_=e.delivered.length?e.delivered.map(g=>`${je(g.item.name)} ×${g.qty}`).join(" • "):null,m=e.pendingOrders.length?e.pendingOrders.map(g=>`${je(g.item.name)} ×${g.qty}`).join(" • "):null,v=(g,x,T,b="")=>`
    <div class="sum-stat ${b}">
      <span>${je(g)}</span>
      <b>${x}</b>
      <small>${T}</small>
    </div>`;let f="";return t==="victory"?f=`
      <button type="button" class="btn btn-primary btn-lg" data-act="summary-next">Graj dalej →</button>
      <button type="button" class="btn btn-ghost btn-lg" data-act="summary-new">Nowa gra</button>`:t==="seasonEnd"?f=`
      <button type="button" class="btn btn-primary btn-lg" data-act="summary-extend">Dograj 5 dni →</button>
      <button type="button" class="btn btn-ghost btn-lg" data-act="summary-new">Nowa gra</button>`:f='<button type="button" class="btn btn-primary btn-lg" data-act="summary-next">Następny dzień →</button>',`
  <div class="summary-modal paper ${t}" role="document">
    <div class="sum-top ${t}">
      <div class="sum-kicker">${o}</div>
      <h2 class="sum-title">${je(a)}</h2>
      <p class="sum-sub">${je(e.date)} • ${je(e.event.label)} • ranga: ${je(e.rank.name)}</p>
    </div>
    <div class="sum-body">
      <p class="sum-story ${t}">${je(l)}</p>
      <div class="sum-hero">
        <div class="sum-cash">
          <span>KASA</span>
          <b>${Ye(e.cash)}</b>
          <em class="${e.delta>=0?"up":"down"}">${s}${r} względem poranka</em>
        </div>
        <div class="sum-goal">
          <div class="sum-goal-row"><span>Cel: własny sklep</span><b>${qn(e.cash)} / ${qn(e.goal)} zł</b></div>
          <div class="meter"><div class="meter-fill gold" style="width:${n}%"></div></div>
          <small>${e.goalReached?"Cel osiągnięty! Możesz grać dalej dla rekordu.":`Brakuje ${Ye(Math.max(0,e.goal-e.cash))}. Do końca sezonu: ${Math.max(0,e.seasonDays-e.day)} dni.`}</small>
        </div>
      </div>
      <div class="sum-grid">
        ${v("Utarg dnia",Ye(e.revenue),`${e.served} transakcji • ${e.itemsSold} szt.`)}
        ${v("Klienci",`${e.served} obsłużonych`,`straceni: ${e.lost} • odmowy: ${e.refused}`,e.lost>0?"warn":"")}
        ${v("Targowanie",`${e.haggleWins} wygrane`,`${e.haggleFails} przegrane`,e.haggleFails>0?"warn":"")}
        ${v("Zakupy i inwestycje",`−${Ye(e.orderSpend+e.upgradeSpend)}`,`towar: ${Ye(e.orderSpend)} • inwestycje: ${Ye(e.upgradeSpend)}`)}
        ${v("Milicja",je(d),je(h),e.fines>0||e.confiscated>0?"bad":"")}
        ${v("Największa transakcja",c,`${e.cleanChecks} czystych kontroli • ${e.bribes} łapówek`)}
      </div>
      <div class="sum-notes">
        ${_?`<div><b>Dostarczono dziś:</b> ${_}</div>`:""}
        ${m?`<div><b>W drodze na jutro:</b> ${m}</div>`:""}
        <div><b>Stan interesu:</b> reputacja ${e.rep} pkt • ranga „${je(e.rank.name)}”${e.nextRank?` • do rangi „${je(e.nextRank.name)}”: ${Math.max(0,e.nextRank.min-e.rep)} pkt`:" • najwyższa ranga"}</div>
        <div><b>Cały sezon:</b> ${e.totals.days} dni • ${Ye(e.totals.revenue)} przychodu • ${e.totals.customersLost} straconych klientów • ${e.totals.bribes} łapówek • ${e.totals.confiscated} skonfiskowanych szt.</div>
      </div>
    </div>
    <div class="sum-actions">${f}</div>
  </div>`}function M_(){return`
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
          <p>Uzbieraj <b>${qn(vi)} zł</b> w kasie i kup własny sklep. Sezon ma <b>18 dni</b>. Kasa to jednocześnie Twój cel i portfel — zamówienia oraz inwestycje płacisz od razu.</p>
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
  </div>`}function b_(i){return`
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
        <div><span>Cel</span><b>${qn(vi)} zł</b></div>
        <div><span>Ranga</span><b>${je(i.rank.name)}</b></div>
        <div><span>Dzień</span><b>${i.day} / ${i.seasonDays}</b></div>
      </div>
      <p class="pause-tip">Postęp zapisuje się tylko w tej karcie przeglądarki. Nowa gra wyczyści kasę, magazynek, inwestycje i rangę.</p>
    </div>
    <div class="pause-actions">
      <button type="button" class="btn btn-primary btn-lg" data-act="pause-resume">Wznów grę [P]</button>
      <button type="button" class="btn btn-ghost btn-lg" data-act="pause-new">Nowa gra</button>
    </div>
  </div>`}function E_(i){const e=Math.max(Rs,Math.min(zu,Math.floor(i))),t=Math.floor(e/60)%24,n=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}const Ae=i=>document.getElementById(i),Ou=(i,e,t)=>Math.max(e,Math.min(t,i));function rt(i,e){const t=typeof i=="string"?Ae(i):i;t&&t.textContent!==e&&(t.textContent=e)}function Zi(i,e){const t=typeof i=="string"?Ae(i):i;if(!t)return;const n=`${Ou(e,0,100).toFixed(1)}%`;t.style.width!==n&&(t.style.width=n)}class T_{constructor({game:e,audio:t,world:n}){this.game=e,this.audio=t,this.world=n,this.overlay=null,this.paused=!1,this.cart={},this.compTab="catalog",this.compMsg=null,this.joy={x:0,z:0,active:!1,pointerId:null},this._hudT=0,this._lastNarr=-1e9,this._lastNarrText="",this._narrTimer=null,this._bannerTimer=null,this._stockSig="",this._cardMode="",this._idleKey="",this._custId=null,this._custStatic="",this._patienceLevel="",this._promptSig="",this._bubbleCustId=null,this._proj={},this._wasBlocked=!1,this._cardH=0,this.contentEl=Ae("overlay-content"),this.overlayEl=Ae("overlay"),this._bindStatic(),this._bindOverlay(),this._bindJoystick(),this._bindGame(),this._bindOverlayKeys(),this._syncAudioButtons(),this._detectTouch(),window.addEventListener("resize",()=>{this._cardH=0,setTimeout(()=>this._syncCardHeight(),60)}),setTimeout(()=>this._syncCardHeight(),400);try{document.fonts?.ready?.then(()=>setTimeout(()=>this._syncCardHeight(),50))}catch{}}_syncCardHeight(){const e=Ae("customer-card");if(!e)return;const t=Math.round(e.offsetHeight);t>0&&Math.abs(t-this._cardH)>1&&(this._cardH=t,document.documentElement.style.setProperty("--card-h",`${t}px`))}_detectTouch(){(window.matchMedia?.("(pointer: coarse)").matches||(navigator.maxTouchPoints||0)>0||"ontouchstart"in window)&&document.body.classList.add("touch"),window.addEventListener("touchstart",()=>document.body.classList.add("touch"),{once:!0,passive:!0})}_syncAudioButtons(){const e=this.audio.soundOn,t=this.audio.voiceOn,n=Ae("toggle-sound-title");n&&(n.setAttribute("aria-pressed",String(e)),n.textContent=`♪ Dźwięk: ${e?"WŁ.":"WYŁ."}`);const s=Ae("toggle-voice-title");s&&(s.setAttribute("aria-pressed",String(t)),s.textContent=`🎙 Lektor: ${t?"WŁ.":"WYŁ."}`);const r=Ae("btn-sound");r&&r.setAttribute("aria-pressed",String(e));const a=Ae("btn-voice");a&&a.setAttribute("aria-pressed",String(t))}toggleSound(){const e=!this.audio.soundOn;e&&(this.audio.init(),this.audio.resume()),this.audio.setSound(e),this._syncAudioButtons(),e&&this.audio.ctx&&this.audio.click()}toggleVoice(){const e=!this.audio.voiceOn;this.audio.setVoice(e),this._syncAudioButtons(),this.audio.init(),this.audio.resume(),e&&(this.audio.beep(),this.audio.voice||this.audio._loadVoices?.(),this.audio.voice&&this.audio.speak("Lektor gotowy do pracy."))}_bindStatic(){Ae("btn-start")?.addEventListener("click",()=>this.startGame()),Ae("btn-howto")?.addEventListener("click",()=>this.openHelp()),Ae("toggle-sound-title")?.addEventListener("click",()=>this.toggleSound()),Ae("toggle-voice-title")?.addEventListener("click",()=>this.toggleVoice()),Ae("btn-open-computer")?.addEventListener("click",()=>this.openComputer()),Ae("btn-sound")?.addEventListener("click",()=>this.toggleSound()),Ae("btn-voice")?.addEventListener("click",()=>this.toggleVoice()),Ae("btn-pause")?.addEventListener("click",()=>this.togglePause()),Ae("btn-help")?.addEventListener("click",()=>this.openHelp()),Ae("btn-close-day")?.addEventListener("click",()=>this.closeDay()),Ae("btn-touch-computer")?.addEventListener("click",()=>this.openComputer()),Ae("btn-touch-interact")?.addEventListener("click",()=>this.interact()),Ae("btn-sell")?.addEventListener("click",()=>this.sellActive()),Ae("btn-haggle")?.addEventListener("click",()=>this.haggleActive()),Ae("btn-refuse")?.addEventListener("click",()=>this.refuseActive())}_bindGame(){const e=this.game;e.on("game:start",()=>{Ae("title-screen")?.classList.add("hidden"),Ae("hud")?.classList.remove("hidden"),document.body.classList.add("playing"),this.overlay&&this.closeOverlay(!0),this.paused=!1,this.cart={},this.compTab="catalog",this.compMsg=null,Ae("toasts").innerHTML="",Ae("day-banner")?.classList.add("hidden"),Ae("narrator")?.classList.add("hidden"),this._stockSig="",this._cardMode="",this._custId=null,this._idleKey="",this._promptSig="",this._hudT=0,this._syncAudioButtons(),this.updateHUD(!0),setTimeout(()=>this._syncCardHeight(),0)}),e.on("day:start",({day:t,event:n,delivered:s})=>{if(this._showBanner(t,n),s&&s.length){const r=s.map(a=>`${a.item.name} ×${a.qty}`).join(", ");this.addToast({text:`Dostawa przyjęta: ${r}.`,tone:"good",duration:3800})}this._stockSig="",this._cardMode="",this._custId=null,this.updateHUD(!0)}),e.on("day:next",()=>this.updateHUD(!0)),e.on("day:closing",()=>{this.addToast({text:"18:00 — stragan zaraz zamyka się. Dokończ kolejkę albo kliknij „Zamknij dzień”.",tone:"gold"})}),e.on("customer:spawn",()=>{this._cardMode=""}),e.on("sale",({item:t,qty:n,total:s,haggled:r,offer:a})=>{this.audio.sale(),this.audio.cash(),r?this.addToast({text:`Wytargowane! ${t.name} ×${n} — ${Ye(s)} (zamiast ${Ye(a*n)}).`,tone:"gold"}):this.addToast({text:`Sprzedano: ${t.name} ×${n} za ${Ye(s)}.`,tone:"good"}),this.updateHUD(!0)}),e.on("rank:up",({rank:t})=>{this.audio.rankUp(),this.addToast({text:`Awans! Nowa ranga: „${t.name}”.`,tone:"gold",duration:5200})}),e.on("haggle:fail",()=>{this.audio.error(),this.addToast({text:"Targowanie nie wyszło — klient obrażony odchodzi. −2 reputacji.",tone:"bad"})}),e.on("militia:approach",({reason:t})=>{this.audio.siren(),this.world.callOfficer(),this.addToast({text:t==="raid"?"NALOT! Milicja idzie do straganu!":"Kontrola! Milicja zmierza do straganu.",tone:"bad",duration:3600}),e.narrate(Pr.inspection_risk,{force:!0})}),e.on("inspection:open",t=>{this.audio.alarm(),this._mount("inspection",x_(t),{canClose:!1,overlayClass:"inspection-open"}),this.resetJoystick()}),e.on("inspection:resolved",t=>{t.choice==="bluff"&&t.ok===!1?this.audio.siren():t.choice==="bribe"?this.audio.cash():t.choice==="takings"?this.audio.error():this.audio.beep(),this._mount("inspectionResult",v_(t,e),{canClose:!1,overlayClass:"inspection-open"}),this.addToast({text:`Kontrola zakończona: ${t.title}.`,tone:t.ok===!1?"bad":"info"}),this.updateHUD(!0)}),e.on("order",t=>{this.audio.order(),this.addToast({text:`Zamówienie przyjęte: ${t.qtySum} szt. za ${Ye(t.total)}. Dostawa jutro o 7:00.`,tone:"good"})}),e.on("upgrade",t=>{this.audio.upgrade(),this.addToast({text:`Inwestycja: ${Hr[t.id]?.name||t.id} — poziom ${t.lvl}.`,tone:"good"})}),e.on("error",({text:t})=>{this.audio.error(),this.addToast({text:t,tone:"bad"})}),e.on("narrate",({text:t,force:n,soft:s})=>this.showNarration(t,{force:n,soft:s})),e.on("day:end",t=>{this.resetJoystick();const n=t.outcome;n==="victory"?this.audio.rankUp():n==="seasonEnd"?this.audio.whoosh():this.audio.click(),this._mount("summary",y_(t),{canClose:!1,overlayClass:"summary-open"}),this.updateHUD(!0)})}showNarration(e,{force:t=!1,soft:n=!1}={}){if(!e)return;const s=performance.now();if(!t&&n&&s-this._lastNarr<4200||!t&&e===this._lastNarrText&&s-this._lastNarr<1800)return;this._lastNarr=s,this._lastNarrText=e;const r=Ae("narrator"),a=Ae("narrator-text");r&&a&&(a.textContent=e,r.classList.remove("hidden"),clearTimeout(this._narrTimer),this._narrTimer=setTimeout(()=>r.classList.add("hidden"),t?7800:n?5200:6500)),this.audio.speak(e)}addToast({text:e,tone:t="info",duration:n=3e3}){const s=Ae("toasts");if(!s||!e)return;for(;s.children.length>=4;)s.firstElementChild.remove();const r=document.createElement("div");r.className=`toast ${t}`,r.textContent=e,s.appendChild(r),setTimeout(()=>{r.classList.add("out"),setTimeout(()=>r.remove(),300)},n)}_showBanner(e,t){const n=Ae("day-banner");n&&(rt("day-banner-label",`DZIEŃ ${e}`),rt("day-banner-title",t.headline),rt("day-banner-deck",t.deck),n.classList.remove("hidden"),clearTimeout(this._bannerTimer),this._bannerTimer=setTimeout(()=>n.classList.add("hidden"),6200))}startGame(){this.audio.init(),this.audio.resume(),this.closeOverlay(!0),this.paused=!1,this.game.paused=!1,this.cart={},this.compTab="catalog",this.compMsg=null,this.game.startGame()}restartGame(){this.audio.init(),this.audio.resume(),this.closeOverlay(!0),this.paused=!1,this.game.paused=!1,this.cart={},this.compTab="catalog",this.compMsg=null,this.game.startGame()}togglePause(){if(this.overlay){this.overlay.type==="pause"&&this.closeOverlay();return}this.game.phase==="play"&&(this.paused=!0,this.game.paused=!0,this.resetJoystick(),this.audio.click(),this._mount("pause",b_(this.game),{canClose:!0}))}closeDay(){this.overlay||this.game.phase!=="play"||this.game.pendingInspection||this.game.inspection||this.game.endDay("manual")}isBlocking(){return!!this.overlay}_mount(e,t,{canClose:n=!1,overlayClass:s=""}={}){this.overlay={type:e,canClose:n};const r=this.overlayEl;r.className=`overlay${s?` ${s}`:""}`,r.setAttribute("aria-hidden","false"),this.contentEl.className="overlay-content",this.contentEl.scrollTop=0,this.contentEl.innerHTML=t,this.resetJoystick()}_refresh(e){const t=this.contentEl.scrollTop,n=this.contentEl.querySelector(".crt-body"),s=n?n.scrollTop:0;this.contentEl.innerHTML=e,this.contentEl.scrollTop=t;const r=this.contentEl.querySelector(".crt-body");r&&(r.scrollTop=s)}closeOverlay(e=!1){if(!this.overlay||!e&&!this.overlay.canClose)return!1;const t=this.overlay;return this.overlay=null,this.overlayEl.className="overlay hidden",this.overlayEl.setAttribute("aria-hidden","true"),this.contentEl.className="overlay-content",this.contentEl.innerHTML="",this.resetJoystick(),t.type==="computer"&&(this.audio.computerOff(),this.compMsg=null),t.type==="pause"&&(this.paused=!1,this.game.paused=!1,this.audio.click()),t.type==="inspectionResult"&&this.world.releaseOfficer(),!0}_bindOverlay(){this.contentEl.addEventListener("click",e=>{const t=e.target.closest("[data-act]");if(!t||t.disabled||!this.overlay)return;const n=t.dataset.act;if(n==="comp-close"){this.closeOverlay();return}if(n==="comp-tab"){this.compTab=t.dataset.tab==="upgrades"?"upgrades":"catalog",this.compMsg=null,this.audio.key(),this.renderComputer(!0);return}if(n==="comp-qty"){const s=t.dataset.id,r=Number(t.dataset.delta)||0,a=Math.max(0,(this.cart[s]||0)+r);a>0?this.cart[s]=a:delete this.cart[s],this.compMsg=null,this.audio.key(),this.renderComputer(!0);return}if(n==="comp-clear"){this.cart={},this.compMsg=null,this.audio.click(),this.renderComputer(!0);return}if(n==="comp-order"){const s=this.game.order(this.cart);s.ok?(this.cart={},this.compMsg={text:`Zamówienie przyjęte: ${s.qtySum} szt. za ${Ye(s.total)}. Dostawa jutro o 7:00.`}):(this.audio.error(),this.compMsg={tone:"err",text:s.error||"Nie udało się złożyć zamówienia."}),this.renderComputer(!0),this.updateHUD(!0);return}if(n==="comp-upgrade"){const s=t.dataset.id,r=this.game.buyUpgrade(s);r.ok?this.compMsg={text:`Zainstalowano: ${Hr[s]?.name||s} — poziom ${r.lvl}.`}:(this.audio.error(),this.compMsg={tone:"err",text:r.error||"Nie udało się kupić inwestycji."}),this.renderComputer(!0),this.updateHUD(!0);return}if(n==="insp-choice"){this.game.resolveInspection(t.dataset.choice)||(this.audio.error(),this.addToast({text:"Ta opcja jest teraz niedostępna.",tone:"bad"}));return}if(n==="insp-continue"){this.continueInspection();return}if(n==="help-close"){this.closeOverlay();return}if(n==="pause-resume"){this.closeOverlay();return}if(n==="pause-new"){this.restartGame();return}if(n==="summary-next"){this.closeOverlay(!0),this.audio.click(),this.game.nextDay(),this.updateHUD(!0);return}if(n==="summary-extend"){this.closeOverlay(!0),this.audio.click(),this.game.extendSeason(),this.updateHUD(!0);return}if(n==="summary-new"){this.restartGame();return}})}_bindOverlayKeys(){window.addEventListener("keydown",e=>{if(!this.overlay||e.repeat)return;const t=this.overlay.type;let n=!0;if(e.code==="Escape"&&this.overlay.canClose)this.closeOverlay();else if(t==="pause"&&e.code==="KeyP")this.closeOverlay();else if(t==="inspection"&&["Digit1","Digit2","Digit3","Numpad1","Numpad2","Numpad3"].includes(e.code)){const s={1:"bribe",2:"takings",3:"bluff"}[Number(e.code.slice(-1))],r=this.contentEl.querySelector(`[data-act="insp-choice"][data-choice="${s}"]`);r&&!r.disabled&&r.click()}else t==="inspectionResult"&&["Enter","Space","KeyE"].includes(e.code)?this.continueInspection():n=!1;n&&(e.preventDefault(),e.stopImmediatePropagation())},!0)}openComputer(){const e=this.game;return e.phase!=="play"||this.overlay||e.pendingInspection||e.inspection?!1:(this.audio.init(),this.audio.resume(),this.cart={},this.compTab="catalog",this.compMsg=null,this.audio.computerOn(),e.flags.firstComputer||(e.flags.firstComputer=!0,e.narrate(At.first_computer,{force:!0})),this.renderComputer(!1),!0)}renderComputer(e=!1){const t=__({game:this.game,tab:this.compTab,cart:this.cart,message:this.compMsg});e&&this.overlay?.type==="computer"?this._refresh(t):this._mount("computer",t,{canClose:!0,overlayClass:"computer-open"})}openHelp(){this.overlay||(this.audio.init(),this.audio.click(),this._mount("help",M_(),{canClose:!0,overlayClass:"help-open"}))}nearComputer(){const e=this.world.player;return Math.hypot(e.x-Mc.x,e.z-Mc.z)<2.15}interact(){const e=this.game;if(e.phase!=="play"||this.overlay||e.pendingInspection||e.inspection)return;if(this.nearComputer()){this.openComputer();return}if(e.activeCustomer){const n=e.acceptSale();if(n.ok)return;n.error==="stock"&&(this.audio.error(),this.addToast({text:"Brak towaru na stanie. Otwórz komputer (K) i zamów dostawę na jutro.",tone:"bad"}))}}sellActive(){const e=this.game;if(e.phase!=="play"||this.overlay||e.pendingInspection||e.inspection||!e.activeCustomer)return;e.acceptSale().ok&&this.audio.click()}haggleActive(){const e=this.game;if(e.phase!=="play"||this.overlay||e.pendingInspection||e.inspection)return;const t=e.activeCustomer;if(t){if((e.inventory[t.itemId]||0)<t.qty){this.audio.error();return}this.audio.click(),e.haggleSale()}}refuseActive(){const e=this.game;e.phase!=="play"||this.overlay||e.pendingInspection||e.inspection||e.activeCustomer&&(this.audio.click(),e.refuseActive())}continueInspection(){this.overlay?.type==="inspectionResult"&&(this.audio.click(),this.closeOverlay(!0),this.world.releaseOfficer(),this.updateHUD(!0))}resetJoystick(){this.joy.x=0,this.joy.z=0,this.joy.active=!1,this.joy.pointerId=null;const e=Ae("joystick-knob");e&&(e.style.transform="translate(-50%, -50%)")}_bindJoystick(){const e=Ae("joystick"),t=Ae("joystick-knob");if(!e||!t)return;const n=r=>{const a=e.getBoundingClientRect();if(!a.width)return;const o=a.left+a.width/2,l=a.top+a.height/2,c=a.width*.27;let u=r.clientX-o,d=r.clientY-l;const h=Math.hypot(u,d);h>c&&(u=u/h*c,d=d/h*c),this.joy.x=u/c,this.joy.z=d/c,this.joy.active=Math.hypot(u,d)>3,t.style.transform=`translate(calc(-50% + ${u.toFixed(1)}px), calc(-50% + ${d.toFixed(1)}px))`};e.addEventListener("pointerdown",r=>{if(!this.overlay){r.preventDefault(),this.joy.pointerId=r.pointerId;try{e.setPointerCapture(r.pointerId)}catch{}n(r)}}),e.addEventListener("pointermove",r=>{this.joy.pointerId===r.pointerId&&(r.preventDefault(),n(r))});const s=r=>{this.joy.pointerId===r.pointerId&&this.resetJoystick()};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),e.addEventListener("lostpointercapture",s)}tick(e){if(this.game.phase==="title")return;const t=!!this.overlay;t!==this._wasBlocked&&(this._wasBlocked=t,this._promptSig=""),this._hudT-=e,this._hudT<=0&&(this._hudT=.1,this.updateHUD()),this.updateCustomerCard(),this.updateBubbles(),this.updatePrompt()}updateHUD(e=!1){const t=this.game;if(t.phase==="title")return;rt("hud-date",t.dateLabel()),rt("hud-event",t.event.label),rt("hud-clock",E_(t.time)),rt("hud-day-count",`Dzień ${t.day} / ${t.seasonDays}`),rt("hud-cash",Ye(t.cash)),rt("hud-utarg",Ye(t.today.utarg)),rt("hud-goal",`${qn(t.cash)} / ${qn(vi)} zł`),Zi("hud-goal-bar",t.cash/vi*100);const n=t.rank,s=t.nextRank;rt("hud-rank",n.name),s?(rt("hud-rep",`${t.rep} / ${s.min} pkt`),Zi("hud-rep-bar",(t.rep-n.min)/Math.max(1,s.min-n.min)*100),rt("hud-rep-hint",`Do rangi „${s.name}”: ${Math.max(0,s.min-t.rep)} pkt reputacji.`)):(rt("hud-rep",`${t.rep} pkt • MAX`),Zi("hud-rep-bar",100),rt("hud-rep-hint","Najwyższa ranga — jesteś legendą Zielonego Rynku."));const r=t.suspicion;let a="SPOKÓJ",o="low",l="Trzymaj czysty interes albo miej jeansy USA na łapówkę.";r>=85?(a="GORĄCO",o="max",l="Milicja niemal na pewno Cię sprawdzi. Przygotuj jeansy albo gotówkę."):r>=70?(a="WYSOKIE",o="high",l="Szykuje się kontrola. Przygotuj jeansy na łapówkę albo utarg do oddania."):r>=40&&(a="UWAGA",o="mid",l="Kapitan zaczyna się przyglądać. Kolejne zachodnie sztuki zwiększą ryzyko.");const c=Ae("hud-risk-label"),u=Ae("hud-risk-fill");c&&(c.textContent!==a&&(c.textContent=a),c.dataset.level!==o&&(c.dataset.level=o)),u&&(u.dataset.level!==o&&(u.dataset.level=o),Zi(u,r)),rt("hud-risk-hint",l),this._renderStock();const d=Ae("btn-close-day");if(d){const h=t.phase==="play"&&t.time>=mi;d.classList.toggle("hidden",!h)}}_renderStock(){const e=this.game,t=e.pendingOrders.map(a=>`${a.itemId}:${a.qty}`).join(","),n=`${Pn.map(a=>e.inventory[a.id]||0).join(",")}|${t}|${e.capacity}`;if(n===this._stockSig)return;this._stockSig=n;const s=[];for(const a of Pn){const o=e.inventory[a.id]||0;o>0&&s.push(`<div class="stock-item"><span class="si-ico">${bo(a)}</span><span class="si-name">${a.short}</span><span class="si-qty">${o}</span></div>`)}for(const a of e.pendingOrders){const o=kn[a.itemId];o&&s.push(`<div class="stock-item pending"><span class="si-ico">📦</span><span class="si-name">${o.short} (w drodze)</span><span class="si-qty">+${a.qty}</span></div>`)}s.length||s.push('<div class="stock-empty">Magazynek pusty — zamów towar w komputerze (K).</div>');const r=Ae("stock-list");r&&(r.innerHTML=s.join("")),rt("stock-count",`${e.stockTotal} / ${e.capacity}`),Zi("stock-bar",e.stockTotal/e.capacity*100),rt("stock-pending",e.pendingTotal>0?`W drodze na jutro: ${e.pendingTotal} szt.`:"")}updateCustomerCard(){const e=this.game,t=e.activeCustomer,n=Ae("cust-idle"),s=Ae("cust-active");if(!n||!s)return;if(!t){(this._cardMode!=="idle"||this._custId!==null)&&(this._cardMode="idle",this._custId=null,s.classList.add("hidden"),n.classList.remove("hidden"),this._idleKey="");const h=e.queue[0];let _,m,v=!1;h?(_="Klient idzie do straganu…",m=`${h.name} już zmierza do lady. Przygotuj towar.`):e.time>=mi?(_="Czas zamykać stragan",m="Kliknij „Zamknij dzień” w prawym górnym rogu, żeby policzyć utarg.",v=!0):(_="Kolejka pusta",m="Klienci zaraz podejdą. Możesz zamówić towar w komputerze (K).");const f=`${_}|${m}|${v}`;f!==this._idleKey&&(this._idleKey=f,rt("cust-idle-title",_),rt("cust-idle-sub",m),n.classList.toggle("alert",v),this._syncCardHeight());return}const r=kn[t.itemId];if(!r)return;const a=e.inventory[t.itemId]||0,o=a<t.qty,l=!!(e.pendingInspection||e.inspection),c=`${t.id}|${a}|${t.qty}|${e.queue.length}|${l?1:0}|${e.upgrades.calc}|${e.rankIndex}`;if(this._cardMode!=="active"||this._custId!==t.id||this._custStatic!==c){this._cardMode="active",this._custId=t.id,this._custStatic=c,n.classList.add("hidden"),s.classList.remove("hidden"),rt("cust-avatar",f_(t)),rt("cust-name",t.name),rt("cust-quote",t.quote),rt("cust-queue",`${e.queue.length} os.`),rt("cust-item",r.name);const h=Ae("cust-icon");h&&(h.textContent=bo(r),h.classList.toggle("west",r.tier==="west"));const _=s.querySelector(".want-price-label");_&&(_.textContent=t.qty>1?"Oferta / szt.":"Oferta"),rt("cust-price",Ye(t.offer));const m=Ae("cust-meta");m&&(m.textContent=`${t.qty} szt. • na stanie: ${a}`,m.classList.toggle("missing",o));const v=Ae("cust-warning");v&&(v.classList.toggle("hidden",!o),v.textContent=`Brak towaru: potrzebujesz ${t.qty} szt. „${r.name}”. Przeproś klienta lub zamów dostawę w komputerze.`);const f=Ae("btn-sell");f&&(f.disabled=o||l,f.innerHTML=`Sprzedaj <b>${Ye(t.offer*t.qty)}</b>`);const g=Ae("btn-haggle");if(g){g.disabled=o||l;const T=Math.round(e.haggleChance(t)*100);g.innerHTML=`Targuj się <small>${T}%</small>`}const x=Ae("btn-refuse");x&&(x.disabled=l),this._patienceLevel="",this._syncCardHeight()}const u=Ou(t.patience/t.patienceMax,0,1);Zi("cust-patience",u*100);const d=u>.55?"high":u>.25?"mid":"low";if(d!==this._patienceLevel){this._patienceLevel=d;const h=Ae("cust-patience");h&&(h.dataset.level=d)}}_placeBubble(e,t,n,s,r){if(!e)return;if(!r){e.classList.contains("hidden")||e.classList.add("hidden");return}const a=this.world.project(t,n,s,this._proj);if(!a.visible){e.classList.contains("hidden")||e.classList.add("hidden");return}e.classList.remove("hidden"),e.style.transform=`translate(${Math.round(a.x)}px, ${Math.round(a.y)}px) translate(-50%, -100%)`}updateBubbles(){const e=this.game,t=Ae("customer-bubble"),n=Ae("officer-bubble");if(this.overlay||e.phase!=="play"){this._placeBubble(t,0,0,0,!1),this._placeBubble(n,0,0,0,!1);return}const s=e.activeCustomer;s&&s.mesh?(this._bubbleCustId!==s.id&&(this._bubbleCustId=s.id,t&&(t.textContent=s.quote)),this._placeBubble(t,s.mesh.position.x,2.12,s.mesh.position.z,!0)):this._placeBubble(t,0,0,0,!1);const r=this.world.officerState,a=r.mode==="approach"||r.mode==="wait";this._placeBubble(n,r.x,2.25,r.z,a)}updatePrompt(){const e=this.game,t=Ae("hud-prompt");if(!t)return;let n="";if(!this.overlay&&e.phase==="play"&&!e.pendingInspection&&!e.inspection)if(this.nearComputer())n="Otwórz Unitrę Merkury 80";else{const s=e.activeCustomer;if(s){const r=kn[s.itemId],a=e.inventory[s.itemId]||0;r&&a>=s.qty?n=`Sprzedaj: ${r.name} ×${s.qty} za ${Ye(s.offer*s.qty)}`:r&&(n=`Brak towaru: ${r.name} — otwórz komputer (K)`)}}if(n!==this._promptSig){this._promptSig=n;const s=Ae("hud-prompt-text");s&&(s.textContent=n),t.classList.toggle("hidden",!n)}}}const w_=document.getElementById("scene");let Pt;try{Pt=new Kg(w_)}catch(i){console.error("Nie udało się uruchomić sceny 3D:",i);const e=document.querySelector(".title-lead"),t=document.querySelector(".title-actions");throw e&&(e.innerHTML="<b>Nie udało się uruchomić grafiki 3D w tej przeglądarce.</b> Włącz WebGL lub akcelerację sprzętową i odśwież stronę. Gra potrzebuje WebGL 2, żeby narysować targowisko."),t&&(t.style.display="none"),i}const bt=new o_,Fu=new c_,en=new T_({game:bt,audio:Fu,world:Pt}),ts=new Set;bt.on("customer:spawn",i=>{ts.add(i),Pt.spawnCustomer(i)});function ku(){for(const i of ts)Pt.removeCustomer(i);ts.clear()}bt.on("game:start",()=>{ku(),Pt.resetOfficer(),Pt.player.x=.35,Pt.player.z=1.32,Pt.player.yaw=0,Pt.player.mesh.position.set(Pt.player.x,0,Pt.player.z)});bt.on("day:start",()=>Pt.resetOfficer());bt.on("day:next",()=>ku());const Xt=new Set,A_=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"]);window.addEventListener("keydown",i=>{if(!(en.isBlocking()||bt.phase!=="play")){if(i.code==="KeyK"){i.preventDefault(),i.repeat||en.openComputer();return}if(i.code==="KeyE"){i.preventDefault(),i.repeat||en.interact();return}if(i.code==="KeyP"){i.preventDefault(),i.repeat||en.togglePause();return}A_.has(i.code)&&i.preventDefault(),Xt.add(i.code)}});window.addEventListener("keyup",i=>{Xt.delete(i.code)});window.addEventListener("blur",()=>{Xt.clear(),en.resetJoystick()});document.addEventListener("visibilitychange",()=>{document.hidden&&Xt.clear()});function R_(){let i=0,e=0;(Xt.has("KeyA")||Xt.has("ArrowLeft"))&&(i-=1),(Xt.has("KeyD")||Xt.has("ArrowRight"))&&(i+=1),(Xt.has("KeyW")||Xt.has("ArrowUp"))&&(e-=1),(Xt.has("KeyS")||Xt.has("ArrowDown"))&&(e+=1),en.joy.active&&(i+=en.joy.x,e+=en.joy.z);const t=Math.hypot(i,e);return t>1&&(i/=t,e/=t),{x:i,z:e,run:Xt.has("ShiftLeft")||Xt.has("ShiftRight")}}let Cc=performance.now(),Bu=0;function Gu(i){requestAnimationFrame(Gu);const e=Math.min(.1,Math.max(0,(i-Cc)/1e3));Cc=i,Bu+=1;const t=en.isBlocking(),n=bt.phase==="play";n&&!bt.paused&&!t&&bt.update(e),bt.pendingInspection&&Pt.isOfficerAtStall()&&!bt.inspection&&!t&&bt.openInspection();const r=t&&(en.overlay.type==="inspection"||en.overlay.type==="inspectionResult")||!!bt.inspection||!!bt.pendingInspection&&Pt.isOfficerAtStall(),a=bt.phase==="title"?"title":r?"inspect":"play",l=n&&!t&&!bt.paused&&!bt.pendingInspection&&!bt.inspection?R_():{x:0,z:0,run:!1};Pt.update(e,{mode:a,move:l,customers:Array.from(ts)});for(const c of Array.from(ts))c.leaving&&c.arrivedExit&&(Pt.removeCustomer(c),ts.delete(c));en.tick(e)}requestAnimationFrame(Gu);window.__targowisko={game:bt,world:Pt,ui:en,audio:Fu,get frames(){return Bu}};
