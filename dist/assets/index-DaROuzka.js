(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Uc="180",Wf=0,dl=1,Xf=2,Iu=1,Du=2,li=3,Di=0,ln=1,Ke=2,Ai=0,Fs=1,Po=2,pl=3,ml=4,Yf=5,Xi=100,qf=101,$f=102,Zf=103,jf=104,Kf=200,Jf=201,Qf=202,th=203,Io=204,Do=205,eh=206,nh=207,ih=208,sh=209,rh=210,ah=211,oh=212,ch=213,lh=214,Lo=0,Uo=1,No=2,Gs=3,Fo=4,zo=5,Oo=6,Bo=7,Lu=0,uh=1,fh=2,Ri=0,hh=1,dh=2,ph=3,Uu=4,mh=5,gh=6,_h=7,Nu=300,Hs=301,Vs=302,ko=303,Go=304,Ca=306,Ws=1e3,$i=1001,Ho=1002,bn=1003,xh=1004,zr=1005,$n=1006,ka=1007,Zi=1008,ei=1009,Fu=1010,zu=1011,br=1012,Nc=1013,Qi=1014,Zn=1015,Pr=1016,Fc=1017,zc=1018,Er=1020,Ou=35902,Bu=35899,ku=1021,Gu=1022,Vn=1023,wr=1026,Tr=1027,Oc=1028,Bc=1029,Hu=1030,kc=1031,Gc=1033,da=33776,pa=33777,ma=33778,ga=33779,Vo=35840,Wo=35841,Xo=35842,Yo=35843,qo=36196,$o=37492,Zo=37496,jo=37808,Ko=37809,Jo=37810,Qo=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,ac=37818,oc=37819,cc=37820,lc=37821,uc=36492,fc=36494,hc=36495,dc=36283,pc=36284,mc=36285,gc=36286,vh=3200,Mh=3201,Vu=0,Sh=1,wi="",We="srgb",Xs="srgb-linear",Sa="linear",_e="srgb",as=7680,gl=519,yh=512,bh=513,Eh=514,Wu=515,wh=516,Th=517,Ah=518,Rh=519,_c=35044,_l="300 es",jn=2e3,ya=2001;class Ks{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ga=Math.PI/180,xc=180/Math.PI;function Ci(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function Ch(i,t){return(i%t+t)%t}function Ha(i,t,e){return(1-e)*i+e*t}function qn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Wt{constructor(t=0,e=0){Wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ts{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3];const p=r[a+0],d=r[a+1],_=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=p,t[e+1]=d,t[e+2]=_,t[e+3]=g;return}if(f!==g||l!==p||c!==d||u!==_){let m=1-o;const h=l*p+c*d+u*_+f*g,y=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){const w=Math.sqrt(b),T=Math.atan2(w,h*y);m=Math.sin(m*T)/w,o=Math.sin(o*T)/w}const x=o*y;if(l=l*m+p*x,c=c*m+d*x,u=u*m+_*x,f=f*m+g*x,m===1-o){const w=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=w,c*=w,u*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],p=r[a+1],d=r[a+2],_=r[a+3];return t[e]=o*_+u*f+l*d-c*p,t[e+1]=l*_+u*p+c*f-o*d,t[e+2]=c*_+u*d+o*p-l*f,t[e+3]=u*_-o*f-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),p=l(n/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=p*u*f+c*d*_,this._y=c*d*f-p*u*_,this._z=c*u*_+p*d*f,this._w=c*u*f-p*d*_;break;case"YXZ":this._x=p*u*f+c*d*_,this._y=c*d*f-p*u*_,this._z=c*u*_-p*d*f,this._w=c*u*f+p*d*_;break;case"ZXY":this._x=p*u*f-c*d*_,this._y=c*d*f+p*u*_,this._z=c*u*_+p*d*f,this._w=c*u*f-p*d*_;break;case"ZYX":this._x=p*u*f-c*d*_,this._y=c*d*f+p*u*_,this._z=c*u*_-p*d*f,this._w=c*u*f+p*d*_;break;case"YZX":this._x=p*u*f+c*d*_,this._y=c*d*f+p*u*_,this._z=c*u*_-p*d*f,this._w=c*u*f-p*d*_;break;case"XZY":this._x=p*u*f-c*d*_,this._y=c*d*f-p*u*_,this._z=c*u*_+p*d*f,this._w=c*u*f+p*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],p=n+o+f;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=a*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Va.copy(this).projectOnVector(t),this.sub(Va)}reflect(t){return this.sub(Va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Va=new U,xl=new ts;class $t{constructor(t,e,n,s,r,a,o,l,c){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],p=n[2],d=n[5],_=n[8],g=s[0],m=s[3],h=s[6],y=s[1],b=s[4],x=s[7],w=s[2],T=s[5],A=s[8];return r[0]=a*g+o*y+l*w,r[3]=a*m+o*b+l*T,r[6]=a*h+o*x+l*A,r[1]=c*g+u*y+f*w,r[4]=c*m+u*b+f*T,r[7]=c*h+u*x+f*A,r[2]=p*g+d*y+_*w,r[5]=p*m+d*b+_*T,r[8]=p*h+d*x+_*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,p=o*l-u*r,d=c*r-a*l,_=e*f+n*p+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=f*g,t[1]=(s*c-u*n)*g,t[2]=(o*n-s*a)*g,t[3]=p*g,t[4]=(u*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Wa.makeScale(t,e)),this}rotate(t){return this.premultiply(Wa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wa=new $t;function Xu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ph(){const i=ba("canvas");return i.style.display="block",i}const vl={};function Ar(i){i in vl||(vl[i]=!0,console.warn(i))}function Ih(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ml=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sl=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dh(){const i={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xs]:{primaries:t,whitePoint:n,transfer:Sa,toXYZ:Ml,fromXYZ:Sl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Ml,fromXYZ:Sl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}const fe=Dh();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let os;class Lh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{os===void 0&&(os=ba("canvas")),os.width=t.width,os.height=t.height;const s=os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ba("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Uh=0;class Hc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=Ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xa(s[a].image)):r.push(Xa(s[a]))}else r=Xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nh=0;const Ya=new U;class Je extends Ks{constructor(t=Je.DEFAULT_IMAGE,e=Je.DEFAULT_MAPPING,n=$i,s=$i,r=$n,a=Zi,o=Vn,l=ei,c=Je.DEFAULT_ANISOTROPY,u=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Ci(),this.name="",this.source=new Hc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ya).x}get height(){return this.source.getSize(Ya).y}get depth(){return this.source.getSize(Ya).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ws:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ws:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Nu;Je.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,n=0,s=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],f=l[8],p=l[1],d=l[5],_=l[9],g=l[2],m=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,x=(d+1)/2,w=(h+1)/2,T=(u+p)/4,A=(f+g)/4,R=(_+m)/4;return b>x&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=A/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=R/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-_)*(m-_)+(f-g)*(f-g)+(p-u)*(p-u));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(f-g)/y,this.z=(p-u)/y,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fh extends Ks{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Je(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class es extends Fh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Yu extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zh extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),Br.subVectors(this.max,er),cs.subVectors(t.a,er),ls.subVectors(t.b,er),us.subVectors(t.c,er),_i.subVectors(ls,cs),xi.subVectors(us,ls),Ni.subVectors(cs,us);let e=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Ni.z,Ni.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Ni.z,0,-Ni.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Ni.y,Ni.x,0];return!qa(e,cs,ls,us,Br)||(e=[1,0,0,0,1,0,0,0,1],!qa(e,cs,ls,us,Br))?!1:(kr.crossVectors(_i,xi),e=[kr.x,kr.y,kr.z],qa(e,cs,ls,us,Br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const si=[new U,new U,new U,new U,new U,new U,new U,new U],zn=new U,Or=new is,cs=new U,ls=new U,us=new U,_i=new U,xi=new U,Ni=new U,er=new U,Br=new U,kr=new U,Fi=new U;function qa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fi.fromArray(i,r);const o=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=t.dot(Fi),c=e.dot(Fi),u=n.dot(Fi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Oh=new is,nr=new U,$a=new U;class Ir{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Oh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);const e=nr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add($a)),this.expandByPoint(nr.copy(t.center).sub($a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ri=new U,Za=new U,Gr=new U,vi=new U,ja=new U,Hr=new U,Ka=new U;class Bh{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Za.copy(t).add(e).multiplyScalar(.5),Gr.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(Za);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Gr),o=vi.dot(this.direction),l=-vi.dot(Gr),c=vi.lengthSq(),u=Math.abs(1-a*a);let f,p,d,_;if(u>0)if(f=a*l-o,p=a*o-l,_=r*u,f>=0)if(p>=-_)if(p<=_){const g=1/u;f*=g,p*=g,d=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*l)+c;else p<=-_?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c):p<=_?(f=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Za).addScaledVector(Gr,p),d}intersectSphere(t,e){ri.subVectors(t.center,this.origin);const n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,r){ja.subVectors(e,t),Hr.subVectors(n,t),Ka.crossVectors(ja,Hr);let a=this.direction.dot(Ka),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vi.subVectors(this.origin,t);const l=o*this.direction.dot(Hr.crossVectors(vi,Hr));if(l<0)return null;const c=o*this.direction.dot(ja.cross(vi));if(c<0||l+c>a)return null;const u=-o*vi.dot(Ka);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,r,a,o,l,c,u,f,p,d,_,g,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,p,d,_,g,m)}set(t,e,n,s,r,a,o,l,c,u,f,p,d,_,g,m){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=p,h[3]=d,h[7]=_,h[11]=g,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const p=a*u,d=a*f,_=o*u,g=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+_*c,e[5]=p-g*c,e[9]=-o*l,e[2]=g-p*c,e[6]=_+d*c,e[10]=a*l}else if(t.order==="YXZ"){const p=l*u,d=l*f,_=c*u,g=c*f;e[0]=p+g*o,e[4]=_*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-_,e[6]=g+p*o,e[10]=a*l}else if(t.order==="ZXY"){const p=l*u,d=l*f,_=c*u,g=c*f;e[0]=p-g*o,e[4]=-a*f,e[8]=_+d*o,e[1]=d+_*o,e[5]=a*u,e[9]=g-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const p=a*u,d=a*f,_=o*u,g=o*f;e[0]=l*u,e[4]=_*c-d,e[8]=p*c+g,e[1]=l*f,e[5]=g*c+p,e[9]=d*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const p=a*l,d=a*c,_=o*l,g=o*c;e[0]=l*u,e[4]=g-p*f,e[8]=_*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+_,e[10]=p-g*f}else if(t.order==="XZY"){const p=a*l,d=a*c,_=o*l,g=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=p*f+g,e[5]=a*u,e[9]=d*f-_,e[2]=_*f-d,e[6]=o*u,e[10]=g*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kh,t,Gh)}lookAt(t,e,n){const s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Mi.crossVectors(n,gn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Mi.crossVectors(n,gn)),Mi.normalize(),Vr.crossVectors(gn,Mi),s[0]=Mi.x,s[4]=Vr.x,s[8]=gn.x,s[1]=Mi.y,s[5]=Vr.y,s[9]=gn.y,s[2]=Mi.z,s[6]=Vr.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],p=n[9],d=n[13],_=n[2],g=n[6],m=n[10],h=n[14],y=n[3],b=n[7],x=n[11],w=n[15],T=s[0],A=s[4],R=s[8],M=s[12],v=s[1],I=s[5],C=s[9],L=s[13],F=s[2],k=s[6],W=s[10],G=s[14],H=s[3],K=s[7],it=s[11],_t=s[15];return r[0]=a*T+o*v+l*F+c*H,r[4]=a*A+o*I+l*k+c*K,r[8]=a*R+o*C+l*W+c*it,r[12]=a*M+o*L+l*G+c*_t,r[1]=u*T+f*v+p*F+d*H,r[5]=u*A+f*I+p*k+d*K,r[9]=u*R+f*C+p*W+d*it,r[13]=u*M+f*L+p*G+d*_t,r[2]=_*T+g*v+m*F+h*H,r[6]=_*A+g*I+m*k+h*K,r[10]=_*R+g*C+m*W+h*it,r[14]=_*M+g*L+m*G+h*_t,r[3]=y*T+b*v+x*F+w*H,r[7]=y*A+b*I+x*k+w*K,r[11]=y*R+b*C+x*W+w*it,r[15]=y*M+b*L+x*G+w*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],p=t[10],d=t[14],_=t[3],g=t[7],m=t[11],h=t[15];return _*(+r*l*f-s*c*f-r*o*p+n*c*p+s*o*d-n*l*d)+g*(+e*l*d-e*c*p+r*a*p-s*a*d+s*c*u-r*l*u)+m*(+e*c*f-e*o*d-r*a*f+n*a*d+r*o*u-n*c*u)+h*(-s*o*u-e*l*f+e*o*p+s*a*f-n*a*p+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],p=t[10],d=t[11],_=t[12],g=t[13],m=t[14],h=t[15],y=f*m*c-g*p*c+g*l*d-o*m*d-f*l*h+o*p*h,b=_*p*c-u*m*c-_*l*d+a*m*d+u*l*h-a*p*h,x=u*g*c-_*f*c+_*o*d-a*g*d-u*o*h+a*f*h,w=_*f*l-u*g*l-_*o*p+a*g*p+u*o*m-a*f*m,T=e*y+n*b+s*x+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=y*A,t[1]=(g*p*r-f*m*r-g*s*d+n*m*d+f*s*h-n*p*h)*A,t[2]=(o*m*r-g*l*r+g*s*c-n*m*c-o*s*h+n*l*h)*A,t[3]=(f*l*r-o*p*r-f*s*c+n*p*c+o*s*d-n*l*d)*A,t[4]=b*A,t[5]=(u*m*r-_*p*r+_*s*d-e*m*d-u*s*h+e*p*h)*A,t[6]=(_*l*r-a*m*r-_*s*c+e*m*c+a*s*h-e*l*h)*A,t[7]=(a*p*r-u*l*r+u*s*c-e*p*c-a*s*d+e*l*d)*A,t[8]=x*A,t[9]=(_*f*r-u*g*r-_*n*d+e*g*d+u*n*h-e*f*h)*A,t[10]=(a*g*r-_*o*r+_*n*c-e*g*c-a*n*h+e*o*h)*A,t[11]=(u*o*r-a*f*r-u*n*c+e*f*c+a*n*d-e*o*d)*A,t[12]=w*A,t[13]=(u*g*s-_*f*s+_*n*p-e*g*p-u*n*m+e*f*m)*A,t[14]=(_*o*s-a*g*s-_*n*l+e*g*l+a*n*m-e*o*m)*A,t[15]=(a*f*s-u*o*s+u*n*l-e*f*l-a*n*p+e*o*p)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,p=r*c,d=r*u,_=r*f,g=a*u,m=a*f,h=o*f,y=l*c,b=l*u,x=l*f,w=n.x,T=n.y,A=n.z;return s[0]=(1-(g+h))*w,s[1]=(d+x)*w,s[2]=(_-b)*w,s[3]=0,s[4]=(d-x)*T,s[5]=(1-(p+h))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(_+b)*A,s[9]=(m-y)*A,s[10]=(1-(p+g))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=fs.set(s[0],s[1],s[2]).length();const a=fs.set(s[4],s[5],s[6]).length(),o=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);const c=1/r,u=1/a,f=1/o;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=f,On.elements[9]*=f,On.elements[10]*=f,e.setFromRotationMatrix(On),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=jn,l=!1){const c=this.elements,u=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s);let _,g;if(l)_=r/(a-r),g=a*r/(a-r);else if(o===jn)_=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ya)_=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=jn,l=!1){const c=this.elements,u=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s);let _,g;if(l)_=1/(a-r),g=a/(a-r);else if(o===jn)_=-2/(a-r),g=-(a+r)/(a-r);else if(o===ya)_=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const fs=new U,On=new le,kh=new U(0,0,0),Gh=new U(1,1,1),Mi=new U,Vr=new U,gn=new U,yl=new le,bl=new ts;class Un{constructor(t=0,e=0,n=0,s=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bl.setFromEuler(this),this.setFromQuaternion(bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class qu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Hh=0;const El=new U,hs=new ts,ai=new le,Wr=new U,ir=new U,Vh=new U,Wh=new ts,wl=new U(1,0,0),Tl=new U(0,1,0),Al=new U(0,0,1),Rl={type:"added"},Xh={type:"removed"},ds={type:"childadded",child:null},Ja={type:"childremoved",child:null};class be extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=be.DEFAULT_UP.clone();const t=new U,e=new Un,n=new ts,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new $t}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(wl,t)}rotateY(t){return this.rotateOnAxis(Tl,t)}rotateZ(t){return this.rotateOnAxis(Al,t)}translateOnAxis(t,e){return El.copy(t).applyQuaternion(this.quaternion),this.position.add(El.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wl,t)}translateY(t){return this.translateOnAxis(Tl,t)}translateZ(t){return this.translateOnAxis(Al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wr.copy(t):Wr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(ir,Wr,this.up):ai.lookAt(Wr,ir,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(ai),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xh),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,Vh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Wh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),p=a(t.skeletons),d=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}be.DEFAULT_UP=new U(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bn=new U,oi=new U,Qa=new U,ci=new U,ps=new U,ms=new U,Cl=new U,to=new U,eo=new U,no=new U,io=new Se,so=new Se,ro=new Se;class In{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),oi.subVectors(n,e),Qa.subVectors(t,e);const a=Bn.dot(Bn),o=Bn.dot(oi),l=Bn.dot(Qa),c=oi.dot(oi),u=oi.dot(Qa),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const p=1/f,d=(c*l-o*u)*p,_=(a*u-o*l)*p;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return io.setScalar(0),so.setScalar(0),ro.setScalar(0),io.fromBufferAttribute(t,e),so.fromBufferAttribute(t,n),ro.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(io,r.x),a.addScaledVector(so,r.y),a.addScaledVector(ro,r.z),a}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),oi.subVectors(t,e),Bn.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Bn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return In.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return In.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return In.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return In.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return In.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ps.subVectors(s,n),ms.subVectors(r,n),to.subVectors(t,n);const l=ps.dot(to),c=ms.dot(to);if(l<=0&&c<=0)return e.copy(n);eo.subVectors(t,s);const u=ps.dot(eo),f=ms.dot(eo);if(u>=0&&f<=u)return e.copy(s);const p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(ps,a);no.subVectors(t,r);const d=ps.dot(no),_=ms.dot(no);if(_>=0&&d<=_)return e.copy(r);const g=d*c-l*_;if(g<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(ms,o);const m=u*_-d*f;if(m<=0&&f-u>=0&&d-_>=0)return Cl.subVectors(r,s),o=(f-u)/(f-u+(d-_)),e.copy(s).addScaledVector(Cl,o);const h=1/(m+g+p);return a=g*h,o=p*h,e.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function ao(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Ch(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ao(a,r,t+1/3),this.g=ao(a,r,t),this.b=ao(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){const n=$u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return fe.workingToColorSpace(je.copy(this),t),Math.round(re(je.r*255,0,255))*65536+Math.round(re(je.g*255,0,255))*256+Math.round(re(je.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(je.copy(this),e);const n=je.r,s=je.g,r=je.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=We){fe.workingToColorSpace(je.copy(this),t);const e=je.r,n=je.g,s=je.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(Xr);const n=Ha(Si.h,Xr.h,e),s=Ha(Si.s,Xr.s,e),r=Ha(Si.l,Xr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const je=new Kt;Kt.NAMES=$u;let Yh=0;class Js extends Ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=Fs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Io,this.blendDst=Do,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Io&&(n.blendSrc=this.blendSrc),this.blendDst!==Do&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ae extends Js{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oe=new U,Yr=new Wt;let qh=0;class En{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_c&&(t.usage=this.usage),t}}class Zu extends En{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ju extends En{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ee extends En{constructor(t,e,n){super(new Float32Array(t),e,n)}}let $h=0;const Rn=new le,oo=new be,gs=new U,_n=new is,sr=new is,Ve=new U;class Qe extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xu(t)?ju:Zu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return oo.lookAt(t),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ir);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(_n.min,sr.min),_n.expandByPoint(Ve),Ve.addVectors(_n.max,sr.max),_n.expandByPoint(Ve)):(_n.expandByPoint(sr.min),_n.expandByPoint(sr.max))}_n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ve.fromBufferAttribute(o,c),l&&(gs.fromBufferAttribute(t,c),Ve.add(gs)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new U,l[R]=new U;const c=new U,u=new U,f=new U,p=new Wt,d=new Wt,_=new Wt,g=new U,m=new U;function h(R,M,v){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,M),f.fromBufferAttribute(n,v),p.fromBufferAttribute(r,R),d.fromBufferAttribute(r,M),_.fromBufferAttribute(r,v),u.sub(c),f.sub(c),d.sub(p),_.sub(p);const I=1/(d.x*_.y-_.x*d.y);isFinite(I)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-d.y).multiplyScalar(I),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(I),o[R].add(g),o[M].add(g),o[v].add(g),l[R].add(m),l[M].add(m),l[v].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,M=y.length;R<M;++R){const v=y[R],I=v.start,C=v.count;for(let L=I,F=I+C;L<F;L+=3)h(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const b=new U,x=new U,w=new U,T=new U;function A(R){w.fromBufferAttribute(s,R),T.copy(w);const M=o[R];b.copy(M),b.sub(w.multiplyScalar(w.dot(M))).normalize(),x.crossVectors(T,M);const I=x.dot(l[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,I)}for(let R=0,M=y.length;R<M;++R){const v=y[R],I=v.start,C=v.count;for(let L=I,F=I+C;L<F;L+=3)A(t.getX(L+0)),A(t.getX(L+1)),A(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,f=new U;if(t)for(let p=0,d=t.count;p<d;p+=3){const _=t.getX(p+0),g=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,f=o.normalized,p=new c.constructor(l.length*u);let d=0,_=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*u;for(let h=0;h<u;h++)p[_++]=c[d++]}return new En(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Qe,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){const p=c[u],d=t(p,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){const d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pl=new le,zi=new Bh,qr=new Ir,Il=new U,$r=new U,Zr=new U,jr=new U,co=new U,Kr=new U,Dl=new U,Jr=new U;class pt extends be{constructor(t=new Qe,e=new ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],f=r[l];u!==0&&(co.fromBufferAttribute(f,t),a?Kr.addScaledVector(co,u):Kr.addScaledVector(co.sub(e),u))}e.add(Kr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(qr.containsPoint(zi.origin)===!1&&(zi.intersectSphere(qr,Il)===null||zi.origin.distanceToSquared(Il)>(t.far-t.near)**2))&&(Pl.copy(r).invert(),zi.copy(t.ray).applyMatrix4(Pl),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=p.length;_<g;_++){const m=p[_],h=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,w=b;x<w;x+=3){const T=o.getX(x),A=o.getX(x+1),R=o.getX(x+2);s=Qr(this,h,t,n,c,u,f,T,A,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=_,h=g;m<h;m+=3){const y=o.getX(m),b=o.getX(m+1),x=o.getX(m+2);s=Qr(this,a,t,n,c,u,f,y,b,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,g=p.length;_<g;_++){const m=p[_],h=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,w=b;x<w;x+=3){const T=x,A=x+1,R=x+2;s=Qr(this,h,t,n,c,u,f,T,A,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=_,h=g;m<h;m+=3){const y=m,b=m+1,x=m+2;s=Qr(this,a,t,n,c,u,f,y,b,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Zh(i,t,e,n,s,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Di,o),l===null)return null;Jr.copy(o),Jr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Jr);return c<e.near||c>e.far?null:{distance:c,point:Jr.clone(),object:i}}function Qr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,$r),i.getVertexPosition(l,Zr),i.getVertexPosition(c,jr);const u=Zh(i,t,e,n,$r,Zr,jr,Dl);if(u){const f=new U;In.getBarycoord(Dl,$r,Zr,jr,f),s&&(u.uv=In.getInterpolatedAttribute(s,o,l,c,f,new Wt)),r&&(u.uv1=In.getInterpolatedAttribute(r,o,l,c,f,new Wt)),a&&(u.normal=In.getInterpolatedAttribute(a,o,l,c,f,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new U,materialIndex:0};In.getNormal($r,Zr,jr,p.normal),u.face=p,u.barycoord=f}return u}class Nn extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],f=[];let p=0,d=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(f,2));function _(g,m,h,y,b,x,w,T,A,R,M){const v=x/A,I=w/R,C=x/2,L=w/2,F=T/2,k=A+1,W=R+1;let G=0,H=0;const K=new U;for(let it=0;it<W;it++){const _t=it*I-L;for(let Xt=0;Xt<k;Xt++){const Tt=Xt*v-C;K[g]=Tt*y,K[m]=_t*b,K[h]=F,c.push(K.x,K.y,K.z),K[g]=0,K[m]=0,K[h]=T>0?1:-1,u.push(K.x,K.y,K.z),f.push(Xt/A),f.push(1-it/R),G+=1}}for(let it=0;it<R;it++)for(let _t=0;_t<A;_t++){const Xt=p+_t+k*it,Tt=p+_t+k*(it+1),Et=p+(_t+1)+k*(it+1),xt=p+(_t+1)+k*it;l.push(Xt,Tt,xt),l.push(Tt,Et,xt),H+=6}o.addGroup(d,H,M),d+=H,p+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ys(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function sn(i){const t={};for(let e=0;e<i.length;e++){const n=Ys(i[e]);for(const s in n)t[s]=n[s]}return t}function jh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ku(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const Kh={clone:Ys,merge:sn};var Jh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends Js{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jh,this.fragmentShader=Qh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=jh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ju extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yi=new U,Ll=new Wt,Ul=new Wt;class Sn extends Ju{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=xc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xc*2*Math.atan(Math.tan(Ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Ll,Ul),e.subVectors(Ul,Ll)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ga*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _s=-90,xs=1;class td extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(_s,xs,t,e);s.layers=this.layers,this.add(s);const r=new Sn(_s,xs,t,e);r.layers=this.layers,this.add(r);const a=new Sn(_s,xs,t,e);a.layers=this.layers,this.add(a);const o=new Sn(_s,xs,t,e);o.layers=this.layers,this.add(o);const l=new Sn(_s,xs,t,e);l.layers=this.layers,this.add(l);const c=new Sn(_s,xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,p,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Qu extends Je{constructor(t=[],e=Hs,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ed extends es{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nn(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Ai});r.uniforms.tEquirect.value=e;const a=new pt(s,r),o=e.minFilter;return e.minFilter===Zi&&(e.minFilter=$n),new td(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class pe extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nd={type:"move"};class lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),h=this._getHandJoint(c,g);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),d=.02,_=.005;c.inputState.pinching&&p>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Vc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=n}clone(){return new Vc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class id extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class sd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_c,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const en=new U;class Ea{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new En(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ea(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Wc extends Js{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let vs;const rr=new U,Ms=new U,Ss=new U,ys=new Wt,ar=new Wt,tf=new le,ta=new U,or=new U,ea=new U,Nl=new Wt,uo=new Wt,Fl=new Wt;class ef extends be{constructor(t=new Wc){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new Qe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sd(e,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new Ea(n,3,0,!1)),vs.setAttribute("uv",new Ea(n,2,3,!1))}this.geometry=vs,this.material=t,this.center=new Wt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),tf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-Ss.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;na(ta.set(-.5,-.5,0),Ss,a,Ms,s,r),na(or.set(.5,-.5,0),Ss,a,Ms,s,r),na(ea.set(.5,.5,0),Ss,a,Ms,s,r),Nl.set(0,0),uo.set(1,0),Fl.set(1,1);let o=t.ray.intersectTriangle(ta,or,ea,!1,rr);if(o===null&&(na(or.set(-.5,.5,0),Ss,a,Ms,s,r),uo.set(0,1),o=t.ray.intersectTriangle(ta,ea,or,!1,rr),o===null))return;const l=t.ray.origin.distanceTo(rr);l<t.near||l>t.far||e.push({distance:l,point:rr.clone(),uv:In.getInterpolation(rr,ta,or,ea,Nl,uo,Fl,new Wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function na(i,t,e,n,s,r){ys.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ar.x=r*ys.x-s*ys.y,ar.y=s*ys.x+r*ys.y):ar.copy(ys),i.copy(t),i.x+=ar.x,i.y+=ar.y,i.applyMatrix4(tf)}class rd extends Je{constructor(t=null,e=1,n=1,s,r,a,o,l,c=bn,u=bn,f,p){super(null,a,o,l,c,u,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zl extends En{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const bs=new le,Ol=new le,ia=[],Bl=new is,ad=new le,cr=new pt,lr=new Ir;class hn extends pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ad)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),Bl.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(Bl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ir),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),lr.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),t.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),Ol.multiplyMatrices(n,bs),cr.matrixWorld=Ol,cr.raycast(t,ia);for(let a=0,o=ia.length;a<o;a++){const l=ia[a];l.instanceId=r,l.object=this,e.push(l)}ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rd(new Float32Array(s*this.count),s,this.count,Oc,Zn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const fo=new U,od=new U,cd=new $t;class Hi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=fo.subVectors(n,e).cross(od.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(fo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||cd.getNormalMatrix(t),s=this.coplanarPoint(fo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Oi=new Ir,ld=new Wt(.5,.5),sa=new U;class Xc{constructor(t=new Hi,e=new Hi,n=new Hi,s=new Hi,r=new Hi,a=new Hi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],p=r[6],d=r[7],_=r[8],g=r[9],m=r[10],h=r[11],y=r[12],b=r[13],x=r[14],w=r[15];if(s[0].setComponents(c-a,d-u,h-_,w-y).normalize(),s[1].setComponents(c+a,d+u,h+_,w+y).normalize(),s[2].setComponents(c+o,d+f,h+g,w+b).normalize(),s[3].setComponents(c-o,d-f,h-g,w-b).normalize(),n)s[4].setComponents(l,p,m,x).normalize(),s[5].setComponents(c-l,d-p,h-m,w-x).normalize();else if(s[4].setComponents(c-l,d-p,h-m,w-x).normalize(),e===jn)s[5].setComponents(c+l,d+p,h+m,w+x).normalize();else if(e===ya)s[5].setComponents(l,p,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){Oi.center.set(0,0,0);const e=ld.distanceTo(t.center);return Oi.radius=.7071067811865476+e,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(sa.x=s.normal.x>0?t.max.x:t.min.x,sa.y=s.normal.y>0?t.max.y:t.min.y,sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Dr extends Je{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nf extends Je{constructor(t,e,n=Qi,s,r,a,o=bn,l=bn,c,u=wr,f=1){if(u!==wr&&u!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:f};super(p,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class sf extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ti extends Qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new U,u=new Wt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){const d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[p]/t+1)/2,u.y=(a[p+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(o,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class se extends Qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],p=[],d=[];let _=0;const g=[],m=n/2;let h=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(p,3)),this.setAttribute("uv",new Ee(d,2));function y(){const x=new U,w=new U;let T=0;const A=(e-t)/n;for(let R=0;R<=r;R++){const M=[],v=R/r,I=v*(e-t)+t;for(let C=0;C<=s;C++){const L=C/s,F=L*l+o,k=Math.sin(F),W=Math.cos(F);w.x=I*k,w.y=-v*n+m,w.z=I*W,f.push(w.x,w.y,w.z),x.set(k,A,W).normalize(),p.push(x.x,x.y,x.z),d.push(L,1-v),M.push(_++)}g.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){const v=g[M][R],I=g[M+1][R],C=g[M+1][R+1],L=g[M][R+1];(t>0||M!==0)&&(u.push(v,I,L),T+=3),(e>0||M!==r-1)&&(u.push(I,C,L),T+=3)}c.addGroup(h,T,0),h+=T}function b(x){const w=_,T=new Wt,A=new U;let R=0;const M=x===!0?t:e,v=x===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,m*v,0),p.push(0,v,0),d.push(.5,.5),_++;const I=_;for(let C=0;C<=s;C++){const F=C/s*l+o,k=Math.cos(F),W=Math.sin(F);A.x=M*W,A.y=m*v,A.z=M*k,f.push(A.x,A.y,A.z),p.push(0,v,0),T.x=k*.5+.5,T.y=W*.5*v+.5,d.push(T.x,T.y),_++}for(let C=0;C<s;C++){const L=w+C,F=I+C;x===!0?u.push(F,F+1,L):u.push(F+1,F,L),R+=3}c.addGroup(h,R,x===!0?1:2),h+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new se(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qs extends se{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new qs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Lr extends Qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const b=new U,x=new U,w=new U;for(let T=0;T<e.length;T+=3)d(e[T+0],b),d(e[T+1],x),d(e[T+2],w),l(b,x,w,y)}function l(y,b,x,w){const T=w+1,A=[];for(let R=0;R<=T;R++){A[R]=[];const M=y.clone().lerp(x,R/T),v=b.clone().lerp(x,R/T),I=T-R;for(let C=0;C<=I;C++)C===0&&R===T?A[R][C]=M:A[R][C]=M.clone().lerp(v,C/I)}for(let R=0;R<T;R++)for(let M=0;M<2*(T-R)-1;M++){const v=Math.floor(M/2);M%2===0?(p(A[R][v+1]),p(A[R+1][v]),p(A[R][v])):(p(A[R][v+1]),p(A[R+1][v+1]),p(A[R+1][v]))}}function c(y){const b=new U;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(y),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function u(){const y=new U;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];const x=m(y)/2/Math.PI+.5,w=h(y)/Math.PI+.5;a.push(x,1-w)}_(),f()}function f(){for(let y=0;y<a.length;y+=6){const b=a[y+0],x=a[y+2],w=a[y+4],T=Math.max(b,x,w),A=Math.min(b,x,w);T>.9&&A<.1&&(b<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function d(y,b){const x=y*3;b.x=t[x+0],b.y=t[x+1],b.z=t[x+2]}function _(){const y=new U,b=new U,x=new U,w=new U,T=new Wt,A=new Wt,R=new Wt;for(let M=0,v=0;M<r.length;M+=9,v+=6){y.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),T.set(a[v+0],a[v+1]),A.set(a[v+2],a[v+3]),R.set(a[v+4],a[v+5]),w.copy(y).add(b).add(x).divideScalar(3);const I=m(w);g(T,v+0,y,I),g(A,v+2,b,I),g(R,v+4,x,I)}}function g(y,b,x,w){w<0&&y.x===1&&(a[b]=y.x-1),x.x===0&&x.z===0&&(a[b]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lr(t.vertices,t.indices,t.radius,t.details)}}class Yc extends Lr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yc(t.radius,t.detail)}}class qc extends Lr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qc(t.radius,t.detail)}}class Ur extends Lr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ur(t.radius,t.detail)}}class Ie extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,p=e/l,d=[],_=[],g=[],m=[];for(let h=0;h<u;h++){const y=h*p-a;for(let b=0;b<c;b++){const x=b*f-r;_.push(x,-y,0),g.push(0,0,1),m.push(b/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let y=0;y<o;y++){const b=y+c*h,x=y+c*(h+1),w=y+1+c*(h+1),T=y+1+c*h;d.push(b,x,T),d.push(x,w,T)}this.setIndex(d),this.setAttribute("position",new Ee(_,3)),this.setAttribute("normal",new Ee(g,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ie(t.width,t.height,t.widthSegments,t.heightSegments)}}class hi extends Qe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let f=t;const p=(e-t)/s,d=new U,_=new Wt;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){const h=r+m/n*a;d.x=f*Math.cos(h),d.y=f*Math.sin(h),l.push(d.x,d.y,d.z),c.push(0,0,1),_.x=(d.x/e+1)/2,_.y=(d.y/e+1)/2,u.push(_.x,_.y)}f+=p}for(let g=0;g<s;g++){const m=g*(n+1);for(let h=0;h<n;h++){const y=h+m,b=y,x=y+n+1,w=y+n+2,T=y+1;o.push(b,x,T),o.push(x,w,T)}}this.setIndex(o),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class on extends Qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new U,p=new U,d=[],_=[],g=[],m=[];for(let h=0;h<=n;h++){const y=[],b=h/n;let x=0;h===0&&a===0?x=.5/e:h===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){const T=w/e;f.x=-t*Math.cos(s+T*r)*Math.sin(a+b*o),f.y=t*Math.cos(a+b*o),f.z=t*Math.sin(s+T*r)*Math.sin(a+b*o),_.push(f.x,f.y,f.z),p.copy(f).normalize(),g.push(p.x,p.y,p.z),m.push(T+x,1-b),y.push(c++)}u.push(y)}for(let h=0;h<n;h++)for(let y=0;y<e;y++){const b=u[h][y+1],x=u[h][y],w=u[h+1][y],T=u[h+1][y+1];(h!==0||a>0)&&d.push(b,x,T),(h!==n-1||l<Math.PI)&&d.push(x,w,T)}this.setIndex(d),this.setAttribute("position",new Ee(_,3)),this.setAttribute("normal",new Ee(g,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $s extends Qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],u=new U,f=new U,p=new U;for(let d=0;d<=n;d++)for(let _=0;_<=s;_++){const g=_/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(g),f.y=(t+e*Math.cos(m))*Math.sin(g),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),p.subVectors(f,u).normalize(),l.push(p.x,p.y,p.z),c.push(_/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let _=1;_<=s;_++){const g=(s+1)*d+_-1,m=(s+1)*(d-1)+_-1,h=(s+1)*(d-1)+_,y=(s+1)*d+_;a.push(g,m,y),a.push(m,h,y)}this.setIndex(a),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Re extends Js{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vu,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ud extends Js{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class fd extends Js{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $c extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class hd extends $c{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ho=new le,kl=new U,Gl=new U;class rf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xc,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;kl.setFromMatrixPosition(t.matrixWorld),e.position.copy(kl),Gl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gl),e.updateMatrixWorld(),ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ho,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Hl=new le,ur=new U,po=new U;class dd extends rf{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Wt(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ur.setFromMatrixPosition(t.matrixWorld),n.position.copy(ur),po.copy(n.position),po.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(po),n.updateMatrixWorld(),s.makeTranslation(-ur.x,-ur.y,-ur.z),Hl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hl,n.coordinateSystem,n.reversedDepth)}}class af extends $c{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new dd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class of extends Ju{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class pd extends rf{constructor(){super(new of(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vl extends $c{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new pd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class md extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Wl(i,t,e,n){const s=gd(n);switch(e){case ku:return i*t;case Oc:return i*t/s.components*s.byteLength;case Bc:return i*t/s.components*s.byteLength;case Hu:return i*t*2/s.components*s.byteLength;case kc:return i*t*2/s.components*s.byteLength;case Gu:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case Gc:return i*t*4/s.components*s.byteLength;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wo:case Yo:return Math.max(i,16)*Math.max(t,8)/4;case Vo:case Xo:return Math.max(i,8)*Math.max(t,8)/2;case qo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case uc:case fc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dc:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mc:case gc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gd(i){switch(i){case ei:case Fu:return{byteLength:1,components:1};case br:case zu:case Pr:return{byteLength:2,components:1};case Fc:case zc:return{byteLength:2,components:4};case Qi:case Nc:case Zn:return{byteLength:4,components:1};case Ou:case Bu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uc);function cf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _d(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,_)=>d.start-_.start);let p=0;for(let d=1;d<f.length;d++){const _=f[p],g=f[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,f[p]=g)}f.length=p+1;for(let d=0,_=f.length;d<_;d++){const g=f[d];i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vd=`#ifdef USE_ALPHAHASH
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
#endif`,Md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ed=`#ifdef USE_AOMAP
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
#endif`,wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Td=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ad=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Id=`#ifdef USE_IRIDESCENCE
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
#endif`,Dd=`#ifdef USE_BUMPMAP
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
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Gd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Hd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Vd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$d="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rp=`#ifdef USE_GRADIENTMAP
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
}`,ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,up=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,gp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_p=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ap=`#if defined( USE_POINTS_UV )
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
#endif`,Rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`#ifdef USE_MORPHTARGETS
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
#endif`,Up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kp=`#ifdef USE_NORMALMAP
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
#endif`,Gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,nm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`#include <common>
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
}`,Em=`#if DEPTH_PACKING == 3200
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
}`,wm=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`uniform float scale;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Lm=`#define LAMBERT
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
}`,Um=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Nm=`#define MATCAP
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
}`,Fm=`#define MATCAP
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
}`,zm=`#define NORMAL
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
}`,Om=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bm=`#define PHONG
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
}`,km=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Gm=`#define STANDARD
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
}`,Hm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Vm=`#define TOON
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
}`,Wm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xm=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,$m=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zm=`uniform float rotation;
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
}`,jm=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:xd,alphahash_pars_fragment:vd,alphamap_fragment:Md,alphamap_pars_fragment:Sd,alphatest_fragment:yd,alphatest_pars_fragment:bd,aomap_fragment:Ed,aomap_pars_fragment:wd,batching_pars_vertex:Td,batching_vertex:Ad,begin_vertex:Rd,beginnormal_vertex:Cd,bsdfs:Pd,iridescence_fragment:Id,bumpmap_pars_fragment:Dd,clipping_planes_fragment:Ld,clipping_planes_pars_fragment:Ud,clipping_planes_pars_vertex:Nd,clipping_planes_vertex:Fd,color_fragment:zd,color_pars_fragment:Od,color_pars_vertex:Bd,color_vertex:kd,common:Gd,cube_uv_reflection_fragment:Hd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Wd,displacementmap_vertex:Xd,emissivemap_fragment:Yd,emissivemap_pars_fragment:qd,colorspace_fragment:$d,colorspace_pars_fragment:Zd,envmap_fragment:jd,envmap_common_pars_fragment:Kd,envmap_pars_fragment:Jd,envmap_pars_vertex:Qd,envmap_physical_pars_fragment:up,envmap_vertex:tp,fog_vertex:ep,fog_pars_vertex:np,fog_fragment:ip,fog_pars_fragment:sp,gradientmap_pars_fragment:rp,lightmap_pars_fragment:ap,lights_lambert_fragment:op,lights_lambert_pars_fragment:cp,lights_pars_begin:lp,lights_toon_fragment:fp,lights_toon_pars_fragment:hp,lights_phong_fragment:dp,lights_phong_pars_fragment:pp,lights_physical_fragment:mp,lights_physical_pars_fragment:gp,lights_fragment_begin:_p,lights_fragment_maps:xp,lights_fragment_end:vp,logdepthbuf_fragment:Mp,logdepthbuf_pars_fragment:Sp,logdepthbuf_pars_vertex:yp,logdepthbuf_vertex:bp,map_fragment:Ep,map_pars_fragment:wp,map_particle_fragment:Tp,map_particle_pars_fragment:Ap,metalnessmap_fragment:Rp,metalnessmap_pars_fragment:Cp,morphinstance_vertex:Pp,morphcolor_vertex:Ip,morphnormal_vertex:Dp,morphtarget_pars_vertex:Lp,morphtarget_vertex:Up,normal_fragment_begin:Np,normal_fragment_maps:Fp,normal_pars_fragment:zp,normal_pars_vertex:Op,normal_vertex:Bp,normalmap_pars_fragment:kp,clearcoat_normal_fragment_begin:Gp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:Vp,iridescence_pars_fragment:Wp,opaque_fragment:Xp,packing:Yp,premultiplied_alpha_fragment:qp,project_vertex:$p,dithering_fragment:Zp,dithering_pars_fragment:jp,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:Jp,shadowmap_pars_fragment:Qp,shadowmap_pars_vertex:tm,shadowmap_vertex:em,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:am,specularmap_fragment:om,specularmap_pars_fragment:cm,tonemapping_fragment:lm,tonemapping_pars_fragment:um,transmission_fragment:fm,transmission_pars_fragment:hm,uv_pars_fragment:dm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:_m,background_frag:xm,backgroundCube_vert:vm,backgroundCube_frag:Mm,cube_vert:Sm,cube_frag:ym,depth_vert:bm,depth_frag:Em,distanceRGBA_vert:wm,distanceRGBA_frag:Tm,equirect_vert:Am,equirect_frag:Rm,linedashed_vert:Cm,linedashed_frag:Pm,meshbasic_vert:Im,meshbasic_frag:Dm,meshlambert_vert:Lm,meshlambert_frag:Um,meshmatcap_vert:Nm,meshmatcap_frag:Fm,meshnormal_vert:zm,meshnormal_frag:Om,meshphong_vert:Bm,meshphong_frag:km,meshphysical_vert:Gm,meshphysical_frag:Hm,meshtoon_vert:Vm,meshtoon_frag:Wm,points_vert:Xm,points_frag:Ym,shadow_vert:qm,shadow_frag:$m,sprite_vert:Zm,sprite_frag:jm},lt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Yn={basic:{uniforms:sn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:sn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:sn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:sn([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:sn([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:sn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:sn([lt.points,lt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:sn([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:sn([lt.common,lt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:sn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:sn([lt.sprite,lt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:sn([lt.common,lt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:sn([lt.lights,lt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Yn.physical={uniforms:sn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const ra={r:0,b:0,g:0},Bi=new Un,Km=new le;function Jm(i,t,e,n,s,r,a){const o=new Kt(0);let l=r===!0?0:1,c,u,f=null,p=0,d=null;function _(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?e:t).get(x)),x}function g(b){let x=!1;const w=_(b);w===null?h(o,l):w&&w.isColor&&(h(w,1),x=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,x){const w=_(x);w&&(w.isCubeTexture||w.mapping===Ca)?(u===void 0&&(u=new pt(new Nn(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Ys(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Bi.copy(x.backgroundRotation),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(Bi)),u.material.toneMapped=fe.getTransfer(w.colorSpace)!==_e,(f!==w||p!==w.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=w,p=w.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new pt(new Ie(2,2),new di({name:"BackgroundMaterial",uniforms:Ys(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=fe.getTransfer(w.colorSpace)!==_e,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||p!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=w,p=w.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function h(b,x){b.getRGB(ra,Ku(i)),n.buffers.color.setClear(ra.r,ra.g,ra.b,x,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,x=1){o.set(b),l=x,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,h(o,l)},render:g,addToRenderList:m,dispose:y}}function Qm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,a=!1;function o(v,I,C,L,F){let k=!1;const W=f(L,C,I);r!==W&&(r=W,c(r.object)),k=d(v,L,C,F),k&&_(v,L,C,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(v,I,C,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function f(v,I,C){const L=C.wireframe===!0;let F=n[v.id];F===void 0&&(F={},n[v.id]=F);let k=F[I.id];k===void 0&&(k={},F[I.id]=k);let W=k[L];return W===void 0&&(W=p(l()),k[L]=W),W}function p(v){const I=[],C=[],L=[];for(let F=0;F<e;F++)I[F]=0,C[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:L,object:v,attributes:{},index:null}}function d(v,I,C,L){const F=r.attributes,k=I.attributes;let W=0;const G=C.getAttributes();for(const H in G)if(G[H].location>=0){const it=F[H];let _t=k[H];if(_t===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(_t=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(_t=v.instanceColor)),it===void 0||it.attribute!==_t||_t&&it.data!==_t.data)return!0;W++}return r.attributesNum!==W||r.index!==L}function _(v,I,C,L){const F={},k=I.attributes;let W=0;const G=C.getAttributes();for(const H in G)if(G[H].location>=0){let it=k[H];it===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(it=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(it=v.instanceColor));const _t={};_t.attribute=it,it&&it.data&&(_t.data=it.data),F[H]=_t,W++}r.attributes=F,r.attributesNum=W,r.index=L}function g(){const v=r.newAttributes;for(let I=0,C=v.length;I<C;I++)v[I]=0}function m(v){h(v,0)}function h(v,I){const C=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;C[v]=1,L[v]===0&&(i.enableVertexAttribArray(v),L[v]=1),F[v]!==I&&(i.vertexAttribDivisor(v,I),F[v]=I)}function y(){const v=r.newAttributes,I=r.enabledAttributes;for(let C=0,L=I.length;C<L;C++)I[C]!==v[C]&&(i.disableVertexAttribArray(C),I[C]=0)}function b(v,I,C,L,F,k,W){W===!0?i.vertexAttribIPointer(v,I,C,F,k):i.vertexAttribPointer(v,I,C,L,F,k)}function x(v,I,C,L){g();const F=L.attributes,k=C.getAttributes(),W=I.defaultAttributeValues;for(const G in k){const H=k[G];if(H.location>=0){let K=F[G];if(K===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(K=v.instanceColor)),K!==void 0){const it=K.normalized,_t=K.itemSize,Xt=t.get(K);if(Xt===void 0)continue;const Tt=Xt.buffer,Et=Xt.type,xt=Xt.bytesPerElement,X=Et===i.INT||Et===i.UNSIGNED_INT||K.gpuType===Nc;if(K.isInterleavedBufferAttribute){const $=K.data,ct=$.stride,ut=K.offset;if($.isInstancedInterleavedBuffer){for(let gt=0;gt<H.locationSize;gt++)h(H.location+gt,$.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let gt=0;gt<H.locationSize;gt++)m(H.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let gt=0;gt<H.locationSize;gt++)b(H.location+gt,_t/H.locationSize,Et,it,ct*xt,(ut+_t/H.locationSize*gt)*xt,X)}else{if(K.isInstancedBufferAttribute){for(let $=0;$<H.locationSize;$++)h(H.location+$,K.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let $=0;$<H.locationSize;$++)m(H.location+$);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let $=0;$<H.locationSize;$++)b(H.location+$,_t/H.locationSize,Et,it,_t*xt,_t/H.locationSize*$*xt,X)}}else if(W!==void 0){const it=W[G];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(H.location,it);break;case 3:i.vertexAttrib3fv(H.location,it);break;case 4:i.vertexAttrib4fv(H.location,it);break;default:i.vertexAttrib1fv(H.location,it)}}}}y()}function w(){R();for(const v in n){const I=n[v];for(const C in I){const L=I[C];for(const F in L)u(L[F].object),delete L[F];delete I[C]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;const I=n[v.id];for(const C in I){const L=I[C];for(const F in L)u(L[F].object),delete L[F];delete I[C]}delete n[v.id]}function A(v){for(const I in n){const C=n[I];if(C[v.id]===void 0)continue;const L=C[v.id];for(const F in L)u(L[F].object),delete L[F];delete C[v.id]}}function R(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function t0(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let _=0;_<f;_++)d+=u[_];e.update(d,n,1)}function l(c,u,f,p){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<c.length;_++)a(c[_],u[_],p[_]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g]*p[g];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function e0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Vn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const R=A===Pr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ei&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Zn&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=_>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:w,maxSamples:T}}function n0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Hi,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,d){const _=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,h=i.get(f);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{const y=r?0:n,b=y*4;let x=h.clippingState||null;l.value=x,x=u(_,p,b,d);for(let w=0;w!==b;++w)x[w]=e[w];h.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,d,_){const g=f!==null?f.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const h=d+g*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<h)&&(m=new Float32Array(h));for(let b=0,x=d;b!==g;++b,x+=4)a.copy(f[b]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function i0(i){let t=new WeakMap;function e(a,o){return o===ko?a.mapping=Hs:o===Go&&(a.mapping=Vs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ko||o===Go)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new ed(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ds=4,Xl=[.125,.215,.35,.446,.526,.582],Yi=20,mo=new of,Yl=new Kt;let go=null,_o=0,xo=0,vo=!1;const Vi=(1+Math.sqrt(5))/2,Es=1/Vi,ql=[new U(-Vi,Es,0),new U(Vi,Es,0),new U(-Es,0,Vi),new U(Es,0,Vi),new U(0,Vi,-Es),new U(0,Vi,Es),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],s0=new U;class $l{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=s0}=r;go=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(go,_o,xo),this._renderer.xr.enabled=vo,t.scissorTest=!1,aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),go=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:Pr,format:Vn,colorSpace:Xs,depthBuffer:!1},s=Zl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r0(r)),this._blurMaterial=a0(r,t,e)}return s}_compileMaterial(t){const e=new pt(this._lodPlanes[0],t);this._renderer.compile(e,mo)}_sceneToCubeUV(t,e,n,s,r){const l=new Sn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(Yl),f.toneMapping=Ri,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const g=new ae({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),m=new pt(new Nn,g);let h=!1;const y=t.background;y?y.isColor&&(g.color.copy(y),t.background=null,h=!0):(g.color.copy(Yl),h=!0);for(let b=0;b<6;b++){const x=b%3;x===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):x===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));const w=this._cubeSize;aa(s,x*w,b>2?w:0,w,w),f.setRenderTarget(s),h&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=p,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Hs||t.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new pt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;aa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,mo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ql[(s-r-1)%ql.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new pt(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Yi-1),g=r/_,m=isFinite(r)?1+Math.floor(u*g):Yi;m>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);const h=[];let y=0;for(let A=0;A<Yi;++A){const R=A/g,M=Math.exp(-R*R/2);h.push(M),A===0?y+=M:A<m&&(y+=2*M)}for(let A=0;A<h.length;A++)h[A]=h[A]/y;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=h,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:b}=this;p.dTheta.value=_,p.mipInt.value=b-n;const x=this._sizeLods[s],w=3*x*(s>b-Ds?s-b+Ds:0),T=4*(this._cubeSize-x);aa(e,w,T,3*x,2*x),l.setRenderTarget(e),l.render(f,mo)}}function r0(i){const t=[],e=[],n=[];let s=i;const r=i-Ds+1+Xl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ds?l=Xl[a-i+Ds-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,_=6,g=3,m=2,h=1,y=new Float32Array(g*_*d),b=new Float32Array(m*_*d),x=new Float32Array(h*_*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,R=T>2?0:-1,M=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];y.set(M,g*_*T),b.set(p,m*_*T);const v=[T,T,T,T,T,T];x.set(v,h*_*T)}const w=new Qe;w.setAttribute("position",new En(y,g)),w.setAttribute("uv",new En(b,m)),w.setAttribute("faceIndex",new En(x,h)),t.push(w),s>Ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zl(i,t,e){const n=new es(i,t,e);return n.texture.mapping=Ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function aa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function a0(i,t,e){const n=new Float32Array(Yi),s=new U(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function jl(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Kl(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Zc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function o0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ko||l===Go,u=l===Hs||l===Vs;if(c||u){let f=t.get(o);const p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new $l(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const d=o.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new $l(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function c0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function l0(i,t,e,n){const s={},r=new WeakMap;function a(f){const p=f.target;p.index!==null&&t.remove(p.index);for(const _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",a),delete s[p.id];const d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(f){const p=f.attributes;for(const d in p)t.update(p[d],i.ARRAY_BUFFER)}function c(f){const p=[],d=f.index,_=f.attributes.position;let g=0;if(d!==null){const y=d.array;g=d.version;for(let b=0,x=y.length;b<x;b+=3){const w=y[b+0],T=y[b+1],A=y[b+2];p.push(w,T,T,A,A,w)}}else if(_!==void 0){const y=_.array;g=_.version;for(let b=0,x=y.length/3-1;b<x;b+=3){const w=b+0,T=b+1,A=b+2;p.push(w,T,T,A,A,w)}}else return;const m=new(Xu(p)?ju:Zu)(p,1);m.version=g;const h=r.get(f);h&&t.remove(h),r.set(f,m)}function u(f){const p=r.get(f);if(p){const d=f.index;d!==null&&p.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function u0(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),e.update(d,n,1)}function c(p,d,_){_!==0&&(i.drawElementsInstanced(n,d,r,p*a,_),e.update(d,n,_))}function u(p,d,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,_);let m=0;for(let h=0;h<_;h++)m+=d[h];e.update(m,n,1)}function f(p,d,_,g){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<p.length;h++)c(p[h]/a,d[h],g[h]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,g,0,_);let h=0;for(let y=0;y<_;y++)h+=d[y]*g[y];e.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function f0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function h0(i,t,e){const n=new WeakMap,s=new Se;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let p=n.get(o);if(p===void 0||p.count!==f){let v=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var d=v;p!==void 0&&p.texture.dispose();const _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let x=0;_===!0&&(x=1),g===!0&&(x=2),m===!0&&(x=3);let w=o.attributes.position.count*x,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const A=new Float32Array(w*T*4*f),R=new Yu(A,w,T,f);R.type=Zn,R.needsUpdate=!0;const M=x*4;for(let I=0;I<f;I++){const C=h[I],L=y[I],F=b[I],k=w*T*4*I;for(let W=0;W<C.count;W++){const G=W*M;_===!0&&(s.fromBufferAttribute(C,W),A[k+G+0]=s.x,A[k+G+1]=s.y,A[k+G+2]=s.z,A[k+G+3]=0),g===!0&&(s.fromBufferAttribute(L,W),A[k+G+4]=s.x,A[k+G+5]=s.y,A[k+G+6]=s.z,A[k+G+7]=0),m===!0&&(s.fromBufferAttribute(F,W),A[k+G+8]=s.x,A[k+G+9]=s.y,A[k+G+10]=s.z,A[k+G+11]=F.itemSize===4?s.w:1)}}p={count:f,texture:R,size:new Wt(w,T)},n.set(o,p),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const g=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function d0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const lf=new Je,Jl=new nf(1,1),uf=new Yu,ff=new zh,hf=new Qu,Ql=[],tu=[],eu=new Float32Array(16),nu=new Float32Array(9),iu=new Float32Array(4);function Qs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Ql[s];if(r===void 0&&(r=new Float32Array(s),Ql[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pa(i,t){let e=tu[t];e===void 0&&(e=new Int32Array(t),tu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function p0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function m0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function g0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function _0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function x0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;iu.set(n),i.uniformMatrix2fv(this.addr,!1,iu),He(e,n)}}function v0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;nu.set(n),i.uniformMatrix3fv(this.addr,!1,nu),He(e,n)}}function M0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;eu.set(n),i.uniformMatrix4fv(this.addr,!1,eu),He(e,n)}}function S0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function b0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function E0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function w0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function T0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function A0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function R0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function C0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jl.compareFunction=Wu,r=Jl):r=lf,e.setTexture2D(t||r,s)}function P0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ff,s)}function I0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||hf,s)}function D0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||uf,s)}function L0(i){switch(i){case 5126:return p0;case 35664:return m0;case 35665:return g0;case 35666:return _0;case 35674:return x0;case 35675:return v0;case 35676:return M0;case 5124:case 35670:return S0;case 35667:case 35671:return y0;case 35668:case 35672:return b0;case 35669:case 35673:return E0;case 5125:return w0;case 36294:return T0;case 36295:return A0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return I0;case 36289:case 36303:case 36311:case 36292:return D0}}function U0(i,t){i.uniform1fv(this.addr,t)}function N0(i,t){const e=Qs(t,this.size,2);i.uniform2fv(this.addr,e)}function F0(i,t){const e=Qs(t,this.size,3);i.uniform3fv(this.addr,e)}function z0(i,t){const e=Qs(t,this.size,4);i.uniform4fv(this.addr,e)}function O0(i,t){const e=Qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B0(i,t){const e=Qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function k0(i,t){const e=Qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function G0(i,t){i.uniform1iv(this.addr,t)}function H0(i,t){i.uniform2iv(this.addr,t)}function V0(i,t){i.uniform3iv(this.addr,t)}function W0(i,t){i.uniform4iv(this.addr,t)}function X0(i,t){i.uniform1uiv(this.addr,t)}function Y0(i,t){i.uniform2uiv(this.addr,t)}function q0(i,t){i.uniform3uiv(this.addr,t)}function $0(i,t){i.uniform4uiv(this.addr,t)}function Z0(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||lf,r[a])}function j0(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ff,r[a])}function K0(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||hf,r[a])}function J0(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||uf,r[a])}function Q0(i){switch(i){case 5126:return U0;case 35664:return N0;case 35665:return F0;case 35666:return z0;case 35674:return O0;case 35675:return B0;case 35676:return k0;case 5124:case 35670:return G0;case 35667:case 35671:return H0;case 35668:case 35672:return V0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return Y0;case 36295:return q0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return J0}}class tg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L0(e.type)}}class eg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q0(e.type)}}class ng{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Mo=/(\w+)(\])?(\[|\.)?/g;function su(i,t){i.seq.push(t),i.map[t.id]=t}function ig(i,t,e){const n=i.name,s=n.length;for(Mo.lastIndex=0;;){const r=Mo.exec(n),a=Mo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){su(e,c===void 0?new tg(o,i,t):new eg(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new ng(o),su(e,f)),e=f}}}class _a{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ig(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function ru(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const sg=37297;let rg=0;function ag(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const au=new $t;function og(i){fe._getMatrix(au,fe.workingColorSpace,i);const t=`mat3( ${au.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Sa:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ou(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ag(i.getShaderSource(t),o)}else return r}function cg(i,t){const e=og(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lg(i,t){let e;switch(t){case hh:e="Linear";break;case dh:e="Reinhard";break;case ph:e="Cineon";break;case Uu:e="ACESFilmic";break;case gh:e="AgX";break;case _h:e="Neutral";break;case mh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const oa=new U;function ug(){fe.getLuminanceCoefficients(oa);const i=oa.x.toFixed(4),t=oa.y.toFixed(4),e=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function hg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function dr(i){return i!==""}function cu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(i){return i.replace(pg,gg)}const mg=new Map;function gg(i,t){let e=jt[t];if(e===void 0){const n=mg.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vc(e)}const _g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(i){return i.replace(_g,xg)}function xg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function vg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Iu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Du?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function Mg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hs:case Vs:t="ENVMAP_TYPE_CUBE";break;case Ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Vs&&(t="ENVMAP_MODE_REFRACTION"),t}function yg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lu:t="ENVMAP_BLENDING_MULTIPLY";break;case uh:t="ENVMAP_BLENDING_MIX";break;case fh:t="ENVMAP_BLENDING_ADD";break}return t}function bg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Eg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=vg(e),c=Mg(e),u=Sg(e),f=yg(e),p=bg(e),d=fg(e),_=hg(r),g=s.createProgram();let m,h,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(dr).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(dr).join(`
`),h.length>0&&(h+=`
`)):(m=[fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),h=[fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?jt.tonemapping_pars_fragment:"",e.toneMapping!==Ri?lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,cg("linearToOutputTexel",e.outputColorSpace),ug(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dr).join(`
`)),a=vc(a),a=cu(a,e),a=lu(a,e),o=vc(o),o=cu(o,e),o=lu(o,e),a=uu(a),o=uu(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",e.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const b=y+m+a,x=y+h+o,w=ru(s,s.VERTEX_SHADER,b),T=ru(s,s.FRAGMENT_SHADER,x);s.attachShader(g,w),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(I){if(i.debug.checkShaderErrors){const C=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(w)||"",F=s.getShaderInfoLog(T)||"",k=C.trim(),W=L.trim(),G=F.trim();let H=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,T);else{const it=ou(s,w,"vertex"),_t=ou(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+it+`
`+_t)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(W===""||G==="")&&(K=!1);K&&(I.diagnostics={runnable:H,programLog:k,vertexShader:{log:W,prefix:m},fragmentShader:{log:G,prefix:h}})}s.deleteShader(w),s.deleteShader(T),R=new _a(s,g),M=dg(s,g)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(g,sg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=T,this}let wg=0;class Tg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ag(t),e.set(t,n)),n}}class Ag{constructor(t){this.id=wg++,this.code=t,this.usedTimes=0}}function Rg(i,t,e,n,s,r,a){const o=new qu,l=new Tg,c=new Set,u=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures;let d=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,I,C,L){const F=C.fog,k=L.geometry,W=M.isMeshStandardMaterial?C.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||W),H=G&&G.mapping===Ca?G.image.height:null,K=_[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const it=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,_t=it!==void 0?it.length:0;let Xt=0;k.morphAttributes.position!==void 0&&(Xt=1),k.morphAttributes.normal!==void 0&&(Xt=2),k.morphAttributes.color!==void 0&&(Xt=3);let Tt,Et,xt,X;if(K){const de=Yn[K];Tt=de.vertexShader,Et=de.fragmentShader}else Tt=M.vertexShader,Et=M.fragmentShader,l.update(M),xt=l.getVertexShaderID(M),X=l.getFragmentShaderID(M);const $=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),ut=L.isInstancedMesh===!0,gt=L.isBatchedMesh===!0,Ht=!!M.map,oe=!!M.matcap,D=!!G,Jt=!!M.aoMap,Ct=!!M.lightMap,Dt=!!M.bumpMap,ft=!!M.normalMap,ce=!!M.displacementMap,vt=!!M.emissiveMap,Vt=!!M.metalnessMap,ze=!!M.roughnessMap,Ne=M.anisotropy>0,P=M.clearcoat>0,S=M.dispersion>0,B=M.iridescence>0,Z=M.sheen>0,J=M.transmission>0,q=Ne&&!!M.anisotropyMap,Lt=P&&!!M.clearcoatMap,at=P&&!!M.clearcoatNormalMap,Rt=P&&!!M.clearcoatRoughnessMap,Pt=B&&!!M.iridescenceMap,st=B&&!!M.iridescenceThicknessMap,mt=Z&&!!M.sheenColorMap,Ot=Z&&!!M.sheenRoughnessMap,It=!!M.specularMap,ht=!!M.specularColorMap,qt=!!M.specularIntensityMap,N=J&&!!M.transmissionMap,rt=J&&!!M.thicknessMap,ot=!!M.gradientMap,yt=!!M.alphaMap,et=M.alphaTest>0,j=!!M.alphaHash,At=!!M.extensions;let Yt=Ri;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Yt=i.toneMapping);const we={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:Tt,fragmentShader:Et,defines:M.defines,customVertexShaderID:xt,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:gt,batchingColor:gt&&L._colorsTexture!==null,instancing:ut,instancingColor:ut&&L.instanceColor!==null,instancingMorph:ut&&L.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Xs,alphaToCoverage:!!M.alphaToCoverage,map:Ht,matcap:oe,envMap:D,envMapMode:D&&G.mapping,envMapCubeUVHeight:H,aoMap:Jt,lightMap:Ct,bumpMap:Dt,normalMap:ft,displacementMap:p&&ce,emissiveMap:vt,normalMapObjectSpace:ft&&M.normalMapType===Sh,normalMapTangentSpace:ft&&M.normalMapType===Vu,metalnessMap:Vt,roughnessMap:ze,anisotropy:Ne,anisotropyMap:q,clearcoat:P,clearcoatMap:Lt,clearcoatNormalMap:at,clearcoatRoughnessMap:Rt,dispersion:S,iridescence:B,iridescenceMap:Pt,iridescenceThicknessMap:st,sheen:Z,sheenColorMap:mt,sheenRoughnessMap:Ot,specularMap:It,specularColorMap:ht,specularIntensityMap:qt,transmission:J,transmissionMap:N,thicknessMap:rt,gradientMap:ot,opaque:M.transparent===!1&&M.blending===Fs&&M.alphaToCoverage===!1,alphaMap:yt,alphaTest:et,alphaHash:j,combine:M.combine,mapUv:Ht&&g(M.map.channel),aoMapUv:Jt&&g(M.aoMap.channel),lightMapUv:Ct&&g(M.lightMap.channel),bumpMapUv:Dt&&g(M.bumpMap.channel),normalMapUv:ft&&g(M.normalMap.channel),displacementMapUv:ce&&g(M.displacementMap.channel),emissiveMapUv:vt&&g(M.emissiveMap.channel),metalnessMapUv:Vt&&g(M.metalnessMap.channel),roughnessMapUv:ze&&g(M.roughnessMap.channel),anisotropyMapUv:q&&g(M.anisotropyMap.channel),clearcoatMapUv:Lt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:at&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:st&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&g(M.sheenRoughnessMap.channel),specularMapUv:It&&g(M.specularMap.channel),specularColorMapUv:ht&&g(M.specularColorMap.channel),specularIntensityMapUv:qt&&g(M.specularIntensityMap.channel),transmissionMapUv:N&&g(M.transmissionMap.channel),thicknessMapUv:rt&&g(M.thicknessMap.channel),alphaMapUv:yt&&g(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ft||Ne),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Ht||yt),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ct,skinning:L.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Xt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Ht&&M.map.isVideoTexture===!0&&fe.getTransfer(M.map.colorSpace)===_e,decodeVideoTextureEmissive:vt&&M.emissiveMap.isVideoTexture===!0&&fe.getTransfer(M.emissiveMap.colorSpace)===_e,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ke,flipSided:M.side===ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:At&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&M.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function h(M){const v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(const I in M.defines)v.push(I),v.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(y(v,M),b(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function y(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function b(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){const v=_[M.type];let I;if(v){const C=Yn[v];I=Kh.clone(C.uniforms)}else I=M.uniforms;return I}function w(M,v){let I;for(let C=0,L=u.length;C<L;C++){const F=u[C];if(F.cacheKey===v){I=F,++I.usedTimes;break}}return I===void 0&&(I=new Eg(i,v,M,r),u.push(I)),I}function T(M){if(--M.usedTimes===0){const v=u.indexOf(M);u[v]=u[u.length-1],u.pop(),M.destroy()}}function A(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:x,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:R}}function Cg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Pg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function hu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function du(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,p,d,_,g,m){let h=i[t];return h===void 0?(h={id:f.id,object:f,geometry:p,material:d,groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},i[t]=h):(h.id=f.id,h.object=f,h.geometry=p,h.material=d,h.groupOrder=_,h.renderOrder=f.renderOrder,h.z=g,h.group=m),t++,h}function o(f,p,d,_,g,m){const h=a(f,p,d,_,g,m);d.transmission>0?n.push(h):d.transparent===!0?s.push(h):e.push(h)}function l(f,p,d,_,g,m){const h=a(f,p,d,_,g,m);d.transmission>0?n.unshift(h):d.transparent===!0?s.unshift(h):e.unshift(h)}function c(f,p){e.length>1&&e.sort(f||Pg),n.length>1&&n.sort(p||hu),s.length>1&&s.sort(p||hu)}function u(){for(let f=t,p=i.length;f<p;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Ig(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new du,i.set(n,[a])):s>=r.length?(a=new du,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Kt};break;case"SpotLight":e={position:new U,direction:new U,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Lg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ug=0;function Ng(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fg(i){const t=new Dg,e=Lg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const s=new U,r=new le,a=new le;function o(c){let u=0,f=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,_=0,g=0,m=0,h=0,y=0,b=0,x=0,w=0,T=0,A=0;c.sort(Ng);for(let M=0,v=c.length;M<v;M++){const I=c[M],C=I.color,L=I.intensity,F=I.distance,k=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=C.r*L,f+=C.g*L,p+=C.b*L;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],L);A++}else if(I.isDirectionalLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const G=I.shadow,H=e.get(I);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=I.shadow.matrix,y++}n.directional[d]=W,d++}else if(I.isSpotLight){const W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(C).multiplyScalar(L),W.distance=F,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[g]=W;const G=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,G.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[g]=G.matrix,I.castShadow){const H=e.get(I);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.spotShadow[g]=H,n.spotShadowMap[g]=k,x++}g++}else if(I.isRectAreaLight){const W=t.get(I);W.color.copy(C).multiplyScalar(L),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=W,m++}else if(I.isPointLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const G=I.shadow,H=e.get(I);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,H.shadowCameraNear=G.camera.near,H.shadowCameraFar=G.camera.far,n.pointShadow[_]=H,n.pointShadowMap[_]=k,n.pointShadowMatrix[_]=I.shadow.matrix,b++}n.point[_]=W,_++}else if(I.isHemisphereLight){const W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(L),W.groundColor.copy(I.groundColor).multiplyScalar(L),n.hemi[h]=W,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;const R=n.hash;(R.directionalLength!==d||R.pointLength!==_||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==h||R.numDirectionalShadows!==y||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==w||R.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=h,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,R.directionalLength=d,R.pointLength=_,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=h,R.numDirectionalShadows=y,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=w,R.numLightProbes=A,n.version=Ug++)}function l(c,u){let f=0,p=0,d=0,_=0,g=0;const m=u.matrixWorldInverse;for(let h=0,y=c.length;h<y;h++){const b=c[h];if(b.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(b.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(b.isRectAreaLight){const x=n.rectArea[_];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){const x=n.point[p];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function pu(i){const t=new Fg(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function zg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new pu(i),t.set(s,[o])):r>=a.length?(o=new pu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function kg(i,t,e){let n=new Xc;const s=new Wt,r=new Wt,a=new Se,o=new ud({depthPacking:Mh}),l=new fd,c={},u=e.maxTextureSize,f={[Di]:ln,[ln]:Di,[Ke]:Ke},p=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Og,fragmentShader:Bg}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const _=new Qe;_.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new pt(_,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Iu;let h=this.type;this.render=function(T,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=i.getRenderTarget(),v=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Ai),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const L=h!==li&&this.type===li,F=h===li&&this.type!==li;for(let k=0,W=T.length;k<W;k++){const G=T[k],H=G.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const K=H.getFrameExtents();if(s.multiply(K),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,H.mapSize.y=r.y)),H.map===null||L===!0||F===!0){const _t=this.type!==li?{minFilter:bn,magFilter:bn}:{};H.map!==null&&H.map.dispose(),H.map=new es(s.x,s.y,_t),H.map.texture.name=G.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const it=H.getViewportCount();for(let _t=0;_t<it;_t++){const Xt=H.getViewport(_t);a.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),C.viewport(a),H.updateMatrices(G,_t),n=H.getFrustum(),x(A,R,H.camera,G,this.type)}H.isPointLightShadow!==!0&&this.type===li&&y(H,R),H.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,I)};function y(T,A){const R=t.update(g);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new es(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,R,p,g,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,R,d,g,null)}function b(T,A,R,M){let v=null;const I=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)v=I;else if(v=R.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const C=v.uuid,L=A.uuid;let F=c[C];F===void 0&&(F={},c[C]=F);let k=F[L];k===void 0&&(k=v.clone(),F[L]=k,A.addEventListener("dispose",w)),v=k}if(v.visible=A.visible,v.wireframe=A.wireframe,M===li?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:f[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const C=i.properties.get(v);C.light=R}return v}function x(T,A,R,M,v){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===li)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const L=t.update(T),F=T.material;if(Array.isArray(F)){const k=L.groups;for(let W=0,G=k.length;W<G;W++){const H=k[W],K=F[H.materialIndex];if(K&&K.visible){const it=b(T,K,M,v);T.onBeforeShadow(i,T,A,R,L,it,H),i.renderBufferDirect(R,null,L,it,T,H),T.onAfterShadow(i,T,A,R,L,it,H)}}}else if(F.visible){const k=b(T,F,M,v);T.onBeforeShadow(i,T,A,R,L,k,null),i.renderBufferDirect(R,null,L,k,T,null),T.onAfterShadow(i,T,A,R,L,k,null)}}const C=T.children;for(let L=0,F=C.length;L<F;L++)x(C[L],A,R,M,v)}function w(T){T.target.removeEventListener("dispose",w);for(const R in c){const M=c[R],v=T.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}const Gg={[Lo]:Uo,[No]:Oo,[Fo]:Bo,[Gs]:zo,[Uo]:Lo,[Oo]:No,[Bo]:Fo,[zo]:Gs};function Hg(i,t){function e(){let N=!1;const rt=new Se;let ot=null;const yt=new Se(0,0,0,0);return{setMask:function(et){ot!==et&&!N&&(i.colorMask(et,et,et,et),ot=et)},setLocked:function(et){N=et},setClear:function(et,j,At,Yt,we){we===!0&&(et*=Yt,j*=Yt,At*=Yt),rt.set(et,j,At,Yt),yt.equals(rt)===!1&&(i.clearColor(et,j,At,Yt),yt.copy(rt))},reset:function(){N=!1,ot=null,yt.set(-1,0,0,0)}}}function n(){let N=!1,rt=!1,ot=null,yt=null,et=null;return{setReversed:function(j){if(rt!==j){const At=t.get("EXT_clip_control");j?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),rt=j;const Yt=et;et=null,this.setClear(Yt)}},getReversed:function(){return rt},setTest:function(j){j?$(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(j){ot!==j&&!N&&(i.depthMask(j),ot=j)},setFunc:function(j){if(rt&&(j=Gg[j]),yt!==j){switch(j){case Lo:i.depthFunc(i.NEVER);break;case Uo:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case Fo:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=j}},setLocked:function(j){N=j},setClear:function(j){et!==j&&(rt&&(j=1-j),i.clearDepth(j),et=j)},reset:function(){N=!1,ot=null,yt=null,et=null,rt=!1}}}function s(){let N=!1,rt=null,ot=null,yt=null,et=null,j=null,At=null,Yt=null,we=null;return{setTest:function(de){N||(de?$(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(de){rt!==de&&!N&&(i.stencilMask(de),rt=de)},setFunc:function(de,ii,Xn){(ot!==de||yt!==ii||et!==Xn)&&(i.stencilFunc(de,ii,Xn),ot=de,yt=ii,et=Xn)},setOp:function(de,ii,Xn){(j!==de||At!==ii||Yt!==Xn)&&(i.stencilOp(de,ii,Xn),j=de,At=ii,Yt=Xn)},setLocked:function(de){N=de},setClear:function(de){we!==de&&(i.clearStencil(de),we=de)},reset:function(){N=!1,rt=null,ot=null,yt=null,et=null,j=null,At=null,Yt=null,we=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},f={},p=new WeakMap,d=[],_=null,g=!1,m=null,h=null,y=null,b=null,x=null,w=null,T=null,A=new Kt(0,0,0),R=0,M=!1,v=null,I=null,C=null,L=null,F=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,G=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=G>=2);let K=null,it={};const _t=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),Tt=new Se().fromArray(_t),Et=new Se().fromArray(Xt);function xt(N,rt,ot,yt){const et=new Uint8Array(4),j=i.createTexture();i.bindTexture(N,j),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<ot;At++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(rt+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return j}const X={};X[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(Gs),Dt(!1),ft(dl),$(i.CULL_FACE),Jt(Ai);function $(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function ct(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function ut(N,rt){return f[N]!==rt?(i.bindFramebuffer(N,rt),f[N]=rt,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=rt),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function gt(N,rt){let ot=d,yt=!1;if(N){ot=p.get(rt),ot===void 0&&(ot=[],p.set(rt,ot));const et=N.textures;if(ot.length!==et.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let j=0,At=et.length;j<At;j++)ot[j]=i.COLOR_ATTACHMENT0+j;ot.length=et.length,yt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,yt=!0);yt&&i.drawBuffers(ot)}function Ht(N){return _!==N?(i.useProgram(N),_=N,!0):!1}const oe={[Xi]:i.FUNC_ADD,[qf]:i.FUNC_SUBTRACT,[$f]:i.FUNC_REVERSE_SUBTRACT};oe[Zf]=i.MIN,oe[jf]=i.MAX;const D={[Kf]:i.ZERO,[Jf]:i.ONE,[Qf]:i.SRC_COLOR,[Io]:i.SRC_ALPHA,[rh]:i.SRC_ALPHA_SATURATE,[ih]:i.DST_COLOR,[eh]:i.DST_ALPHA,[th]:i.ONE_MINUS_SRC_COLOR,[Do]:i.ONE_MINUS_SRC_ALPHA,[sh]:i.ONE_MINUS_DST_COLOR,[nh]:i.ONE_MINUS_DST_ALPHA,[ah]:i.CONSTANT_COLOR,[oh]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[lh]:i.ONE_MINUS_CONSTANT_ALPHA};function Jt(N,rt,ot,yt,et,j,At,Yt,we,de){if(N===Ai){g===!0&&(ct(i.BLEND),g=!1);return}if(g===!1&&($(i.BLEND),g=!0),N!==Yf){if(N!==m||de!==M){if((h!==Xi||x!==Xi)&&(i.blendEquation(i.FUNC_ADD),h=Xi,x=Xi),de)switch(N){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFunc(i.ONE,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ml:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ml:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,b=null,w=null,T=null,A.set(0,0,0),R=0,m=N,M=de}return}et=et||rt,j=j||ot,At=At||yt,(rt!==h||et!==x)&&(i.blendEquationSeparate(oe[rt],oe[et]),h=rt,x=et),(ot!==y||yt!==b||j!==w||At!==T)&&(i.blendFuncSeparate(D[ot],D[yt],D[j],D[At]),y=ot,b=yt,w=j,T=At),(Yt.equals(A)===!1||we!==R)&&(i.blendColor(Yt.r,Yt.g,Yt.b,we),A.copy(Yt),R=we),m=N,M=!1}function Ct(N,rt){N.side===Ke?ct(i.CULL_FACE):$(i.CULL_FACE);let ot=N.side===ln;rt&&(ot=!ot),Dt(ot),N.blending===Fs&&N.transparent===!1?Jt(Ai):Jt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const yt=N.stencilWrite;o.setTest(yt),yt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),vt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(N){v!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),v=N)}function ft(N){N!==Wf?($(i.CULL_FACE),N!==I&&(N===dl?i.cullFace(i.BACK):N===Xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),I=N}function ce(N){N!==C&&(W&&i.lineWidth(N),C=N)}function vt(N,rt,ot){N?($(i.POLYGON_OFFSET_FILL),(L!==rt||F!==ot)&&(i.polygonOffset(rt,ot),L=rt,F=ot)):ct(i.POLYGON_OFFSET_FILL)}function Vt(N){N?$(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function ze(N){N===void 0&&(N=i.TEXTURE0+k-1),K!==N&&(i.activeTexture(N),K=N)}function Ne(N,rt,ot){ot===void 0&&(K===null?ot=i.TEXTURE0+k-1:ot=K);let yt=it[ot];yt===void 0&&(yt={type:void 0,texture:void 0},it[ot]=yt),(yt.type!==N||yt.texture!==rt)&&(K!==ot&&(i.activeTexture(ot),K=ot),i.bindTexture(N,rt||X[N]),yt.type=N,yt.texture=rt)}function P(){const N=it[K];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(N){Tt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Tt.copy(N))}function Ot(N){Et.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Et.copy(N))}function It(N,rt){let ot=c.get(rt);ot===void 0&&(ot=new WeakMap,c.set(rt,ot));let yt=ot.get(N);yt===void 0&&(yt=i.getUniformBlockIndex(rt,N.name),ot.set(N,yt))}function ht(N,rt){const yt=c.get(rt).get(N);l.get(rt)!==yt&&(i.uniformBlockBinding(rt,yt,N.__bindingPointIndex),l.set(rt,yt))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},K=null,it={},f={},p=new WeakMap,d=[],_=null,g=!1,m=null,h=null,y=null,b=null,x=null,w=null,T=null,A=new Kt(0,0,0),R=0,M=!1,v=null,I=null,C=null,L=null,F=null,Tt.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:ct,bindFramebuffer:ut,drawBuffers:gt,useProgram:Ht,setBlending:Jt,setMaterial:Ct,setFlipSided:Dt,setCullFace:ft,setLineWidth:ce,setPolygonOffset:vt,setScissorTest:Vt,activeTexture:ze,bindTexture:Ne,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:B,texImage2D:Pt,texImage3D:st,updateUBOMapping:It,uniformBlockBinding:ht,texStorage2D:at,texStorage3D:Rt,texSubImage2D:Z,texSubImage3D:J,compressedTexSubImage2D:q,compressedTexSubImage3D:Lt,scissor:mt,viewport:Ot,reset:qt}}function Vg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,u=new WeakMap;let f;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,S){return d?new OffscreenCanvas(P,S):ba("canvas")}function g(P,S,B){let Z=1;const J=Ne(P);if((J.width>B||J.height>B)&&(Z=B/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const q=Math.floor(Z*J.width),Lt=Math.floor(Z*J.height);f===void 0&&(f=_(q,Lt));const at=S?_(q,Lt):f;return at.width=q,at.height=Lt,at.getContext("2d").drawImage(P,0,0,q,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+Lt+")."),at}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),P;return P}function m(P){return P.generateMipmaps}function h(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,S,B,Z,J=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=S;if(S===i.RED&&(B===i.FLOAT&&(q=i.R32F),B===i.HALF_FLOAT&&(q=i.R16F),B===i.UNSIGNED_BYTE&&(q=i.R8)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.R8UI),B===i.UNSIGNED_SHORT&&(q=i.R16UI),B===i.UNSIGNED_INT&&(q=i.R32UI),B===i.BYTE&&(q=i.R8I),B===i.SHORT&&(q=i.R16I),B===i.INT&&(q=i.R32I)),S===i.RG&&(B===i.FLOAT&&(q=i.RG32F),B===i.HALF_FLOAT&&(q=i.RG16F),B===i.UNSIGNED_BYTE&&(q=i.RG8)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RG8UI),B===i.UNSIGNED_SHORT&&(q=i.RG16UI),B===i.UNSIGNED_INT&&(q=i.RG32UI),B===i.BYTE&&(q=i.RG8I),B===i.SHORT&&(q=i.RG16I),B===i.INT&&(q=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(q=i.RGB16UI),B===i.UNSIGNED_INT&&(q=i.RGB32UI),B===i.BYTE&&(q=i.RGB8I),B===i.SHORT&&(q=i.RGB16I),B===i.INT&&(q=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),B===i.UNSIGNED_INT&&(q=i.RGBA32UI),B===i.BYTE&&(q=i.RGBA8I),B===i.SHORT&&(q=i.RGBA16I),B===i.INT&&(q=i.RGBA32I)),S===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),S===i.RGBA){const Lt=J?Sa:fe.getTransfer(Z);B===i.FLOAT&&(q=i.RGBA32F),B===i.HALF_FLOAT&&(q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(q=Lt===_e?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(P,S){let B;return P?S===null||S===Qi||S===Er?B=i.DEPTH24_STENCIL8:S===Zn?B=i.DEPTH32F_STENCIL8:S===br&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Qi||S===Er?B=i.DEPTH_COMPONENT24:S===Zn?B=i.DEPTH_COMPONENT32F:S===br&&(B=i.DEPTH_COMPONENT16),B}function w(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==bn&&P.minFilter!==$n?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function T(P){const S=P.target;S.removeEventListener("dispose",T),R(S),S.isVideoTexture&&u.delete(S)}function A(P){const S=P.target;S.removeEventListener("dispose",A),v(S)}function R(P){const S=n.get(P);if(S.__webglInit===void 0)return;const B=P.source,Z=p.get(B);if(Z){const J=Z[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&M(P),Object.keys(Z).length===0&&p.delete(B)}n.remove(P)}function M(P){const S=n.get(P);i.deleteTexture(S.__webglTexture);const B=P.source,Z=p.get(B);delete Z[S.__cacheKey],a.memory.textures--}function v(P){const S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let J=0;J<S.__webglFramebuffer[Z].length;J++)i.deleteFramebuffer(S.__webglFramebuffer[Z][J]);else i.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)i.deleteFramebuffer(S.__webglFramebuffer[Z]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const B=P.textures;for(let Z=0,J=B.length;Z<J;Z++){const q=n.get(B[Z]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(B[Z])}n.remove(P)}let I=0;function C(){I=0}function L(){const P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function F(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function k(P,S){const B=n.get(P);if(P.isVideoTexture&&Vt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){const Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(B,P,S);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}function W(P,S){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){X(B,P,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)}function G(P,S){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){X(B,P,S);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)}function H(P,S){const B=n.get(P);if(P.version>0&&B.__version!==P.version){$(B,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)}const K={[Ws]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},it={[bn]:i.NEAREST,[xh]:i.NEAREST_MIPMAP_NEAREST,[zr]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[ka]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},_t={[yh]:i.NEVER,[Rh]:i.ALWAYS,[bh]:i.LESS,[Wu]:i.LEQUAL,[Eh]:i.EQUAL,[Ah]:i.GEQUAL,[wh]:i.GREATER,[Th]:i.NOTEQUAL};function Xt(P,S){if(S.type===Zn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===$n||S.magFilter===ka||S.magFilter===zr||S.magFilter===Zi||S.minFilter===$n||S.minFilter===ka||S.minFilter===zr||S.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,K[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,K[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,K[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,it[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,it[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,_t[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===bn||S.minFilter!==zr&&S.minFilter!==Zi||S.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Tt(P,S){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",T));const Z=S.source;let J=p.get(Z);J===void 0&&(J={},p.set(Z,J));const q=F(S);if(q!==P.__cacheKey){J[q]===void 0&&(J[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[q].usedTimes++;const Lt=J[P.__cacheKey];Lt!==void 0&&(J[P.__cacheKey].usedTimes--,Lt.usedTimes===0&&M(S)),P.__cacheKey=q,P.__webglTexture=J[q].texture}return B}function Et(P,S,B){return Math.floor(Math.floor(P/B)/S)}function xt(P,S,B,Z){const q=P.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,B,Z,S.data);else{q.sort((st,mt)=>st.start-mt.start);let Lt=0;for(let st=1;st<q.length;st++){const mt=q[Lt],Ot=q[st],It=mt.start+mt.count,ht=Et(Ot.start,S.width,4),qt=Et(mt.start,S.width,4);Ot.start<=It+1&&ht===qt&&Et(Ot.start+Ot.count-1,S.width,4)===ht?mt.count=Math.max(mt.count,Ot.start+Ot.count-mt.start):(++Lt,q[Lt]=Ot)}q.length=Lt+1;const at=i.getParameter(i.UNPACK_ROW_LENGTH),Rt=i.getParameter(i.UNPACK_SKIP_PIXELS),Pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let st=0,mt=q.length;st<mt;st++){const Ot=q[st],It=Math.floor(Ot.start/4),ht=Math.ceil(Ot.count/4),qt=It%S.width,N=Math.floor(It/S.width),rt=ht,ot=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,qt,N,rt,ot,B,Z,S.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,at),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function X(P,S,B){let Z=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=i.TEXTURE_3D);const J=Tt(P,S),q=S.source;e.bindTexture(Z,P.__webglTexture,i.TEXTURE0+B);const Lt=n.get(q);if(q.version!==Lt.__version||J===!0){e.activeTexture(i.TEXTURE0+B);const at=fe.getPrimaries(fe.workingColorSpace),Rt=S.colorSpace===wi?null:fe.getPrimaries(S.colorSpace),Pt=S.colorSpace===wi||at===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let st=g(S.image,!1,s.maxTextureSize);st=ze(S,st);const mt=r.convert(S.format,S.colorSpace),Ot=r.convert(S.type);let It=b(S.internalFormat,mt,Ot,S.colorSpace,S.isVideoTexture);Xt(Z,S);let ht;const qt=S.mipmaps,N=S.isVideoTexture!==!0,rt=Lt.__version===void 0||J===!0,ot=q.dataReady,yt=w(S,st);if(S.isDepthTexture)It=x(S.format===Tr,S.type),rt&&(N?e.texStorage2D(i.TEXTURE_2D,1,It,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,It,st.width,st.height,0,mt,Ot,null));else if(S.isDataTexture)if(qt.length>0){N&&rt&&e.texStorage2D(i.TEXTURE_2D,yt,It,qt[0].width,qt[0].height);for(let et=0,j=qt.length;et<j;et++)ht=qt[et],N?ot&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ht.width,ht.height,mt,Ot,ht.data):e.texImage2D(i.TEXTURE_2D,et,It,ht.width,ht.height,0,mt,Ot,ht.data);S.generateMipmaps=!1}else N?(rt&&e.texStorage2D(i.TEXTURE_2D,yt,It,st.width,st.height),ot&&xt(S,st,mt,Ot)):e.texImage2D(i.TEXTURE_2D,0,It,st.width,st.height,0,mt,Ot,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){N&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,It,qt[0].width,qt[0].height,st.depth);for(let et=0,j=qt.length;et<j;et++)if(ht=qt[et],S.format!==Vn)if(mt!==null)if(N){if(ot)if(S.layerUpdates.size>0){const At=Wl(ht.width,ht.height,S.format,S.type);for(const Yt of S.layerUpdates){const we=ht.data.subarray(Yt*At/ht.data.BYTES_PER_ELEMENT,(Yt+1)*At/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Yt,ht.width,ht.height,1,mt,we)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,st.depth,mt,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,It,ht.width,ht.height,st.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,st.depth,mt,Ot,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,It,ht.width,ht.height,st.depth,0,mt,Ot,ht.data)}else{N&&rt&&e.texStorage2D(i.TEXTURE_2D,yt,It,qt[0].width,qt[0].height);for(let et=0,j=qt.length;et<j;et++)ht=qt[et],S.format!==Vn?mt!==null?N?ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,ht.width,ht.height,mt,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,et,It,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ot&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ht.width,ht.height,mt,Ot,ht.data):e.texImage2D(i.TEXTURE_2D,et,It,ht.width,ht.height,0,mt,Ot,ht.data)}else if(S.isDataArrayTexture)if(N){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,It,st.width,st.height,st.depth),ot)if(S.layerUpdates.size>0){const et=Wl(st.width,st.height,S.format,S.type);for(const j of S.layerUpdates){const At=st.data.subarray(j*et/st.data.BYTES_PER_ELEMENT,(j+1)*et/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,st.width,st.height,1,mt,Ot,At)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,mt,Ot,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,st.width,st.height,st.depth,0,mt,Ot,st.data);else if(S.isData3DTexture)N?(rt&&e.texStorage3D(i.TEXTURE_3D,yt,It,st.width,st.height,st.depth),ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,mt,Ot,st.data)):e.texImage3D(i.TEXTURE_3D,0,It,st.width,st.height,st.depth,0,mt,Ot,st.data);else if(S.isFramebufferTexture){if(rt)if(N)e.texStorage2D(i.TEXTURE_2D,yt,It,st.width,st.height);else{let et=st.width,j=st.height;for(let At=0;At<yt;At++)e.texImage2D(i.TEXTURE_2D,At,It,et,j,0,mt,Ot,null),et>>=1,j>>=1}}else if(qt.length>0){if(N&&rt){const et=Ne(qt[0]);e.texStorage2D(i.TEXTURE_2D,yt,It,et.width,et.height)}for(let et=0,j=qt.length;et<j;et++)ht=qt[et],N?ot&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,mt,Ot,ht):e.texImage2D(i.TEXTURE_2D,et,It,mt,Ot,ht);S.generateMipmaps=!1}else if(N){if(rt){const et=Ne(st);e.texStorage2D(i.TEXTURE_2D,yt,It,et.width,et.height)}ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Ot,st)}else e.texImage2D(i.TEXTURE_2D,0,It,mt,Ot,st);m(S)&&h(Z),Lt.__version=q.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function $(P,S,B){if(S.image.length!==6)return;const Z=Tt(P,S),J=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+B);const q=n.get(J);if(J.version!==q.__version||Z===!0){e.activeTexture(i.TEXTURE0+B);const Lt=fe.getPrimaries(fe.workingColorSpace),at=S.colorSpace===wi?null:fe.getPrimaries(S.colorSpace),Rt=S.colorSpace===wi||Lt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Pt=S.isCompressedTexture||S.image[0].isCompressedTexture,st=S.image[0]&&S.image[0].isDataTexture,mt=[];for(let j=0;j<6;j++)!Pt&&!st?mt[j]=g(S.image[j],!0,s.maxCubemapSize):mt[j]=st?S.image[j].image:S.image[j],mt[j]=ze(S,mt[j]);const Ot=mt[0],It=r.convert(S.format,S.colorSpace),ht=r.convert(S.type),qt=b(S.internalFormat,It,ht,S.colorSpace),N=S.isVideoTexture!==!0,rt=q.__version===void 0||Z===!0,ot=J.dataReady;let yt=w(S,Ot);Xt(i.TEXTURE_CUBE_MAP,S);let et;if(Pt){N&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,qt,Ot.width,Ot.height);for(let j=0;j<6;j++){et=mt[j].mipmaps;for(let At=0;At<et.length;At++){const Yt=et[At];S.format!==Vn?It!==null?N?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,0,0,Yt.width,Yt.height,It,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,qt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,0,0,Yt.width,Yt.height,It,ht,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,qt,Yt.width,Yt.height,0,It,ht,Yt.data)}}}else{if(et=S.mipmaps,N&&rt){et.length>0&&yt++;const j=Ne(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,qt,j.width,j.height)}for(let j=0;j<6;j++)if(st){N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,mt[j].width,mt[j].height,It,ht,mt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,qt,mt[j].width,mt[j].height,0,It,ht,mt[j].data);for(let At=0;At<et.length;At++){const we=et[At].image[j].image;N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,0,0,we.width,we.height,It,ht,we.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,qt,we.width,we.height,0,It,ht,we.data)}}else{N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,It,ht,mt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,qt,It,ht,mt[j]);for(let At=0;At<et.length;At++){const Yt=et[At];N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,0,0,It,ht,Yt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,qt,It,ht,Yt.image[j])}}}m(S)&&h(i.TEXTURE_CUBE_MAP),q.__version=J.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ct(P,S,B,Z,J,q){const Lt=r.convert(B.format,B.colorSpace),at=r.convert(B.type),Rt=b(B.internalFormat,Lt,at,B.colorSpace),Pt=n.get(S),st=n.get(B);if(st.__renderTarget=S,!Pt.__hasExternalTextures){const mt=Math.max(1,S.width>>q),Ot=Math.max(1,S.height>>q);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,q,Rt,mt,Ot,S.depth,0,Lt,at,null):e.texImage2D(J,q,Rt,mt,Ot,0,Lt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),vt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,J,st.__webglTexture,0,ce(S)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,J,st.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(P,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){const Z=S.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,q=x(S.stencilBuffer,J),Lt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=ce(S);vt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,q,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,P)}else{const Z=S.textures;for(let J=0;J<Z.length;J++){const q=Z[J],Lt=r.convert(q.format,q.colorSpace),at=r.convert(q.type),Rt=b(q.internalFormat,Lt,at,q.colorSpace),Pt=ce(S);B&&vt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Rt,S.width,S.height):vt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,Rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);const J=Z.__webglTexture,q=ce(S);if(S.depthTexture.format===wr)vt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(S.depthTexture.format===Tr)vt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ht(P){const S=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const Z=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){const J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=Z}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const Z=P.texture.mipmaps;Z&&Z.length>0?gt(S.__webglFramebuffer[0],P):gt(S.__webglFramebuffer,P)}else if(B){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=i.createRenderbuffer(),ut(S.__webglDepthbuffer[Z],P,!1);else{const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,q)}}else{const Z=P.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ut(S.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(P,S,B){const Z=n.get(P);S!==void 0&&ct(Z.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ht(P)}function D(P){const S=P.texture,B=n.get(P),Z=n.get(S);P.addEventListener("dispose",A);const J=P.textures,q=P.isWebGLCubeRenderTarget===!0,Lt=J.length>1;if(Lt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=S.version,a.memory.textures++),q){B.__webglFramebuffer=[];for(let at=0;at<6;at++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[at]=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)B.__webglFramebuffer[at][Rt]=i.createFramebuffer()}else B.__webglFramebuffer[at]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let at=0;at<S.mipmaps.length;at++)B.__webglFramebuffer[at]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let at=0,Rt=J.length;at<Rt;at++){const Pt=n.get(J[at]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&vt(P)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let at=0;at<J.length;at++){const Rt=J[at];B.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[at]);const Pt=r.convert(Rt.format,Rt.colorSpace),st=r.convert(Rt.type),mt=b(Rt.internalFormat,Pt,st,Rt.colorSpace,P.isXRRenderTarget===!0),Ot=ce(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,mt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,B.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,S);for(let at=0;at<6;at++)if(S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)ct(B.__webglFramebuffer[at][Rt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt);else ct(B.__webglFramebuffer[at],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(S)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let at=0,Rt=J.length;at<Rt;at++){const Pt=J[at],st=n.get(Pt);let mt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,st.__webglTexture),Xt(mt,Pt),ct(B.__webglFramebuffer,P,Pt,i.COLOR_ATTACHMENT0+at,mt,0),m(Pt)&&h(mt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,Z.__webglTexture),Xt(at,S),S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)ct(B.__webglFramebuffer[Rt],P,S,i.COLOR_ATTACHMENT0,at,Rt);else ct(B.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,at,0);m(S)&&h(at),e.unbindTexture()}P.depthBuffer&&Ht(P)}function Jt(P){const S=P.textures;for(let B=0,Z=S.length;B<Z;B++){const J=S[B];if(m(J)){const q=y(P),Lt=n.get(J).__webglTexture;e.bindTexture(q,Lt),h(q),e.unbindTexture()}}}const Ct=[],Dt=[];function ft(P){if(P.samples>0){if(vt(P)===!1){const S=P.textures,B=P.width,Z=P.height;let J=i.COLOR_BUFFER_BIT;const q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(P),at=S.length>1;if(at)for(let Pt=0;Pt<S.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);const Rt=P.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Pt=0;Pt<S.length;Pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);const st=n.get(S[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,B,Z,0,0,B,Z,J,i.NEAREST),l===!0&&(Ct.length=0,Dt.length=0,Ct.push(i.COLOR_ATTACHMENT0+Pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ct.push(q),Dt.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Pt=0;Pt<S.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);const st=n.get(S[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ce(P){return Math.min(s.maxSamples,P.samples)}function vt(P){const S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Vt(P){const S=a.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function ze(P,S){const B=P.colorSpace,Z=P.format,J=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==Xs&&B!==wi&&(fe.getTransfer(B)===_e?(Z!==Vn||J!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function Ne(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=C,this.setTexture2D=k,this.setTexture2DArray=W,this.setTexture3D=G,this.setTextureCube=H,this.rebindTextures=oe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=vt}function Wg(i,t){function e(n,s=wi){let r;const a=fe.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fu)return i.BYTE;if(n===zu)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===Nc)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Pr)return i.HALF_FLOAT;if(n===ku)return i.ALPHA;if(n===Gu)return i.RGB;if(n===Vn)return i.RGBA;if(n===wr)return i.DEPTH_COMPONENT;if(n===Tr)return i.DEPTH_STENCIL;if(n===Oc)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===Hu)return i.RG;if(n===kc)return i.RG_INTEGER;if(n===Gc)return i.RGBA_INTEGER;if(n===da||n===pa||n===ma||n===ga)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Wo||n===Xo||n===Yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qo||n===$o||n===Zo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qo||n===$o)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jo||n===Ko||n===Jo||n===Qo||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===cc||n===lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uc||n===fc||n===hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uc)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===pc||n===mc||n===gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yg=`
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

}`;class qg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new sf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new di({vertexShader:Xg,fragmentShader:Yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pt(new Ie(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $g extends Ks{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,p=null,d=null,_=null;const g=typeof XRWebGLBinding<"u",m=new qg,h={},y=e.getContextAttributes();let b=null,x=null;const w=[],T=[],A=new Wt;let R=null;const M=new Sn;M.viewport=new Se;const v=new Sn;v.viewport=new Se;const I=[M,v],C=new md;let L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let $=w[X];return $===void 0&&($=new lo,w[X]=$),$.getTargetRaySpace()},this.getControllerGrip=function(X){let $=w[X];return $===void 0&&($=new lo,w[X]=$),$.getGripSpace()},this.getHand=function(X){let $=w[X];return $===void 0&&($=new lo,w[X]=$),$.getHandSpace()};function k(X){const $=T.indexOf(X.inputSource);if($===-1)return;const ct=w[$];ct!==void 0&&(ct.update(X.inputSource,X.frame,c||a),ct.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",G);for(let X=0;X<w.length;X++){const $=T[X];$!==null&&(T[X]=null,w[X].disconnect($))}L=null,F=null,m.reset();for(const X in h)delete h[X];t.setRenderTarget(b),d=null,p=null,f=null,s=null,x=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",W),s.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,ut=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=y.stencil?Tr:wr,ut=y.stencil?Er:Qi);const Ht={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Ht),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),x=new es(p.textureWidth,p.textureHeight,{format:Vn,type:ei,depthTexture:new nf(p.textureWidth,p.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new es(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(X){for(let $=0;$<X.removed.length;$++){const ct=X.removed[$],ut=T.indexOf(ct);ut>=0&&(T[ut]=null,w[ut].disconnect(ct))}for(let $=0;$<X.added.length;$++){const ct=X.added[$];let ut=T.indexOf(ct);if(ut===-1){for(let Ht=0;Ht<w.length;Ht++)if(Ht>=T.length){T.push(ct),ut=Ht;break}else if(T[Ht]===null){T[Ht]=ct,ut=Ht;break}if(ut===-1)break}const gt=w[ut];gt&&gt.connect(ct)}}const H=new U,K=new U;function it(X,$,ct){H.setFromMatrixPosition($.matrixWorld),K.setFromMatrixPosition(ct.matrixWorld);const ut=H.distanceTo(K),gt=$.projectionMatrix.elements,Ht=ct.projectionMatrix.elements,oe=gt[14]/(gt[10]-1),D=gt[14]/(gt[10]+1),Jt=(gt[9]+1)/gt[5],Ct=(gt[9]-1)/gt[5],Dt=(gt[8]-1)/gt[0],ft=(Ht[8]+1)/Ht[0],ce=oe*Dt,vt=oe*ft,Vt=ut/(-Dt+ft),ze=Vt*-Dt;if($.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ze),X.translateZ(Vt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),gt[10]===-1)X.projectionMatrix.copy($.projectionMatrix),X.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Ne=oe+Vt,P=D+Vt,S=ce-ze,B=vt+(ut-ze),Z=Jt*D/P*Ne,J=Ct*D/P*Ne;X.projectionMatrix.makePerspective(S,B,Z,J,Ne,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function _t(X,$){$===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices($.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let $=X.near,ct=X.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),C.near=v.near=M.near=$,C.far=v.far=M.far=ct,(L!==C.near||F!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,F=C.far),C.layers.mask=X.layers.mask|6,M.layers.mask=C.layers.mask&3,v.layers.mask=C.layers.mask&5;const ut=X.parent,gt=C.cameras;_t(C,ut);for(let Ht=0;Ht<gt.length;Ht++)_t(gt[Ht],ut);gt.length===2?it(C,M,v):C.projectionMatrix.copy(M.projectionMatrix),Xt(X,C,ut)};function Xt(X,$,ct){ct===null?X.matrix.copy($.matrixWorld):(X.matrix.copy(ct.matrixWorld),X.matrix.invert(),X.matrix.multiply($.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy($.projectionMatrix),X.projectionMatrixInverse.copy($.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=xc*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(X){return h[X]};let Tt=null;function Et(X,$){if(u=$.getViewerPose(c||a),_=$,u!==null){const ct=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let ut=!1;ct.length!==C.cameras.length&&(C.cameras.length=0,ut=!0);for(let D=0;D<ct.length;D++){const Jt=ct[D];let Ct=null;if(d!==null)Ct=d.getViewport(Jt);else{const ft=f.getViewSubImage(p,Jt);Ct=ft.viewport,D===0&&(t.setRenderTargetTextures(x,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(x))}let Dt=I[D];Dt===void 0&&(Dt=new Sn,Dt.layers.enable(D),Dt.viewport=new Se,I[D]=Dt),Dt.matrix.fromArray(Jt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Jt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),D===0&&(C.matrix.copy(Dt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ut===!0&&C.cameras.push(Dt)}const gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();const D=f.getDepthInformation(ct[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(gt&&gt.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let D=0;D<ct.length;D++){const Jt=ct[D].camera;if(Jt){let Ct=h[Jt];Ct||(Ct=new sf,h[Jt]=Ct);const Dt=f.getCameraImage(Jt);Ct.sourceTexture=Dt}}}}for(let ct=0;ct<w.length;ct++){const ut=T[ct],gt=w[ct];ut!==null&&gt!==void 0&&gt.update(ut,$,c||a)}Tt&&Tt(X,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),_=null}const xt=new cf;xt.setAnimationLoop(Et),this.setAnimationLoop=function(X){Tt=X},this.dispose=function(){}}}const ki=new Un,Zg=new le;function jg(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Ku(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,y,b,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),f(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h)):h.isMeshStandardMaterial?(r(m,h),p(m,h),h.isMeshPhysicalMaterial&&d(m,h,x)):h.isMeshMatcapMaterial?(r(m,h),_(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),g(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,y,b):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===ln&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===ln&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const y=t.get(h),b=y.envMap,x=y.envMapRotation;b&&(m.envMap.value=b,ki.copy(x),ki.x*=-1,ki.y*=-1,ki.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),m.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(ki)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,y,b){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*y,m.scale.value=b*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function p(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function d(m,h,y){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ln&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,h){h.matcap&&(m.matcap.value=h.matcap)}function g(m,h){const y=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Kg(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const x=b.program;n.uniformBlockBinding(y,x)}function c(y,b){let x=s[y.id];x===void 0&&(_(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",m));const w=b.program;n.updateUBOMapping(y,w);const T=t.render.frame;r[y.id]!==T&&(p(y),r[y.id]=T)}function u(y){const b=f();y.__bindingPointIndex=b;const x=i.createBuffer(),w=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,x),x}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const b=s[y.id],x=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,A=x.length;T<A;T++){const R=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,v=R.length;M<v;M++){const I=R[M];if(d(I,T,M,w)===!0){const C=I.__offset,L=Array.isArray(I.value)?I.value:[I.value];let F=0;for(let k=0;k<L.length;k++){const W=L[k],G=g(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,C+F,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,F),F+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,b,x,w){const T=y.value,A=b+"_"+x;if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:w[A]=T.clone(),!0;{const R=w[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return w[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function _(y){const b=y.uniforms;let x=0;const w=16;for(let A=0,R=b.length;A<R;A++){const M=Array.isArray(b[A])?b[A]:[b[A]];for(let v=0,I=M.length;v<I;v++){const C=M[v],L=Array.isArray(C.value)?C.value:[C.value];for(let F=0,k=L.length;F<k;F++){const W=L[F],G=g(W),H=x%w,K=H%G.boundary,it=H+K;x+=K,it!==0&&w-it<G.storage&&(x+=w-it),C.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=G.storage}}}const T=x%w;return T>0&&(x+=w-T),y.__size=x,y.__cache={},this}function g(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){const b=y.target;b.removeEventListener("dispose",m);const x=a.indexOf(b.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function h(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:h}}class Jg{constructor(t={}){const{canvas:e=Ph(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,h=null;const y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let w=!1;this._outputColorSpace=We;let T=0,A=0,R=null,M=-1,v=null;const I=new Se,C=new Se;let L=null;const F=new Kt(0);let k=0,W=e.width,G=e.height,H=1,K=null,it=null;const _t=new Se(0,0,W,G),Xt=new Se(0,0,W,G);let Tt=!1;const Et=new Xc;let xt=!1,X=!1;const $=new le,ct=new U,ut=new Se,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function oe(){return R===null?H:1}let D=n;function Jt(E,z){return e.getContext(E,z)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Uc}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",et,!1),D===null){const z="webgl2";if(D=Jt(z,E),D===null)throw Jt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ct,Dt,ft,ce,vt,Vt,ze,Ne,P,S,B,Z,J,q,Lt,at,Rt,Pt,st,mt,Ot,It,ht,qt;function N(){Ct=new c0(D),Ct.init(),It=new Wg(D,Ct),Dt=new e0(D,Ct,t,It),ft=new Hg(D,Ct),Dt.reversedDepthBuffer&&p&&ft.buffers.depth.setReversed(!0),ce=new f0(D),vt=new Cg,Vt=new Vg(D,Ct,ft,vt,Dt,It,ce),ze=new i0(x),Ne=new o0(x),P=new _d(D),ht=new Qm(D,P),S=new l0(D,P,ce,ht),B=new d0(D,S,P,ce),st=new h0(D,Dt,Vt),at=new n0(vt),Z=new Rg(x,ze,Ne,Ct,Dt,ht,at),J=new jg(x,vt),q=new Ig,Lt=new zg(Ct),Pt=new Jm(x,ze,Ne,ft,B,d,l),Rt=new kg(x,B,Dt),qt=new Kg(D,ce,Dt,ft),mt=new t0(D,Ct,ce),Ot=new u0(D,Ct,ce),ce.programs=Z.programs,x.capabilities=Dt,x.extensions=Ct,x.properties=vt,x.renderLists=q,x.shadowMap=Rt,x.state=ft,x.info=ce}N();const rt=new $g(x,D);this.xr=rt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=Ct.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ct.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(W,G,!1))},this.getSize=function(E){return E.set(W,G)},this.setSize=function(E,z,V=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,G=z,e.width=Math.floor(E*H),e.height=Math.floor(z*H),V===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(W*H,G*H).floor()},this.setDrawingBufferSize=function(E,z,V){W=E,G=z,H=V,e.width=Math.floor(E*V),e.height=Math.floor(z*V),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(_t)},this.setViewport=function(E,z,V,Y){E.isVector4?_t.set(E.x,E.y,E.z,E.w):_t.set(E,z,V,Y),ft.viewport(I.copy(_t).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Xt)},this.setScissor=function(E,z,V,Y){E.isVector4?Xt.set(E.x,E.y,E.z,E.w):Xt.set(E,z,V,Y),ft.scissor(C.copy(Xt).multiplyScalar(H).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(E){ft.setScissorTest(Tt=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){it=E},this.getClearColor=function(E){return E.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,V=!0){let Y=0;if(E){let O=!1;if(R!==null){const nt=R.texture.format;O=nt===Gc||nt===kc||nt===Bc}if(O){const nt=R.texture.type,dt=nt===ei||nt===Qi||nt===br||nt===Er||nt===Fc||nt===zc,wt=Pt.getClearColor(),Mt=Pt.getClearAlpha(),zt=wt.r,Gt=wt.g,Ut=wt.b;dt?(_[0]=zt,_[1]=Gt,_[2]=Ut,_[3]=Mt,D.clearBufferuiv(D.COLOR,0,_)):(g[0]=zt,g[1]=Gt,g[2]=Ut,g[3]=Mt,D.clearBufferiv(D.COLOR,0,g))}else Y|=D.COLOR_BUFFER_BIT}z&&(Y|=D.DEPTH_BUFFER_BIT),V&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),Pt.dispose(),q.dispose(),Lt.dispose(),vt.dispose(),ze.dispose(),Ne.dispose(),B.dispose(),ht.dispose(),qt.dispose(),Z.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Xn),rt.removeEventListener("sessionend",ol),Li.stop()};function ot(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const E=ce.autoReset,z=Rt.enabled,V=Rt.autoUpdate,Y=Rt.needsUpdate,O=Rt.type;N(),ce.autoReset=E,Rt.enabled=z,Rt.autoUpdate=V,Rt.needsUpdate=Y,Rt.type=O}function et(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function j(E){const z=E.target;z.removeEventListener("dispose",j),At(z)}function At(E){Yt(E),vt.remove(E)}function Yt(E){const z=vt.get(E).programs;z!==void 0&&(z.forEach(function(V){Z.releaseProgram(V)}),E.isShaderMaterial&&Z.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,V,Y,O,nt){z===null&&(z=gt);const dt=O.isMesh&&O.matrixWorld.determinant()<0,wt=Of(E,z,V,Y,O);ft.setMaterial(Y,dt);let Mt=V.index,zt=1;if(Y.wireframe===!0){if(Mt=S.getWireframeAttribute(V),Mt===void 0)return;zt=2}const Gt=V.drawRange,Ut=V.attributes.position;let ne=Gt.start*zt,ge=(Gt.start+Gt.count)*zt;nt!==null&&(ne=Math.max(ne,nt.start*zt),ge=Math.min(ge,(nt.start+nt.count)*zt)),Mt!==null?(ne=Math.max(ne,0),ge=Math.min(ge,Mt.count)):Ut!=null&&(ne=Math.max(ne,0),ge=Math.min(ge,Ut.count));const Ue=ge-ne;if(Ue<0||Ue===1/0)return;ht.setup(O,Y,wt,V,Mt);let Ae,ye=mt;if(Mt!==null&&(Ae=P.get(Mt),ye=Ot,ye.setIndex(Ae)),O.isMesh)Y.wireframe===!0?(ft.setLineWidth(Y.wireframeLinewidth*oe()),ye.setMode(D.LINES)):ye.setMode(D.TRIANGLES);else if(O.isLine){let Ft=Y.linewidth;Ft===void 0&&(Ft=1),ft.setLineWidth(Ft*oe()),O.isLineSegments?ye.setMode(D.LINES):O.isLineLoop?ye.setMode(D.LINE_LOOP):ye.setMode(D.LINE_STRIP)}else O.isPoints?ye.setMode(D.POINTS):O.isSprite&&ye.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ct.get("WEBGL_multi_draw"))ye.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ft=O._multiDrawStarts,Ce=O._multiDrawCounts,ue=O._multiDrawCount,pn=Mt?P.get(Mt).bytesPerElement:1,rs=vt.get(Y).currentProgram.getUniforms();for(let mn=0;mn<ue;mn++)rs.setValue(D,"_gl_DrawID",mn),ye.render(Ft[mn]/pn,Ce[mn])}else if(O.isInstancedMesh)ye.renderInstances(ne,Ue,O.count);else if(V.isInstancedBufferGeometry){const Ft=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ce=Math.min(V.instanceCount,Ft);ye.renderInstances(ne,Ue,Ce)}else ye.render(ne,Ue)};function we(E,z,V){E.transparent===!0&&E.side===Ke&&E.forceSinglePass===!1?(E.side=ln,E.needsUpdate=!0,Fr(E,z,V),E.side=Di,E.needsUpdate=!0,Fr(E,z,V),E.side=Ke):Fr(E,z,V)}this.compile=function(E,z,V=null){V===null&&(V=E),h=Lt.get(V),h.init(z),b.push(h),V.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(h.pushLight(O),O.castShadow&&h.pushShadow(O))}),E!==V&&E.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(h.pushLight(O),O.castShadow&&h.pushShadow(O))}),h.setupLights();const Y=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const nt=O.material;if(nt)if(Array.isArray(nt))for(let dt=0;dt<nt.length;dt++){const wt=nt[dt];we(wt,V,O),Y.add(wt)}else we(nt,V,O),Y.add(nt)}),h=b.pop(),Y},this.compileAsync=function(E,z,V=null){const Y=this.compile(E,z,V);return new Promise(O=>{function nt(){if(Y.forEach(function(dt){vt.get(dt).currentProgram.isReady()&&Y.delete(dt)}),Y.size===0){O(E);return}setTimeout(nt,10)}Ct.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let de=null;function ii(E){de&&de(E)}function Xn(){Li.stop()}function ol(){Li.start()}const Li=new cf;Li.setAnimationLoop(ii),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(E){de=E,rt.setAnimationLoop(E),E===null?Li.stop():Li.start()},rt.addEventListener("sessionstart",Xn),rt.addEventListener("sessionend",ol),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(z),z=rt.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,z,R),h=Lt.get(E,b.length),h.init(z),b.push(h),$.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Et.setFromProjectionMatrix($,jn,z.reversedDepth),X=this.localClippingEnabled,xt=at.init(this.clippingPlanes,X),m=q.get(E,y.length),m.init(),y.push(m),rt.enabled===!0&&rt.isPresenting===!0){const nt=x.xr.getDepthSensingMesh();nt!==null&&Oa(nt,z,-1/0,x.sortObjects)}Oa(E,z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(K,it),Ht=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Ht&&Pt.addToRenderList(m,E),this.info.render.frame++,xt===!0&&at.beginShadows();const V=h.state.shadowsArray;Rt.render(V,E,z),xt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,O=m.transmissive;if(h.setupLights(),z.isArrayCamera){const nt=z.cameras;if(O.length>0)for(let dt=0,wt=nt.length;dt<wt;dt++){const Mt=nt[dt];ll(Y,O,E,Mt)}Ht&&Pt.render(E);for(let dt=0,wt=nt.length;dt<wt;dt++){const Mt=nt[dt];cl(m,E,Mt,Mt.viewport)}}else O.length>0&&ll(Y,O,E,z),Ht&&Pt.render(E),cl(m,E,z);R!==null&&A===0&&(Vt.updateMultisampleRenderTarget(R),Vt.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(x,E,z),ht.resetDefaultState(),M=-1,v=null,b.pop(),b.length>0?(h=b[b.length-1],xt===!0&&at.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Oa(E,z,V,Y){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)h.pushLight(E),E.castShadow&&h.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Et.intersectsSprite(E)){Y&&ut.setFromMatrixPosition(E.matrixWorld).applyMatrix4($);const dt=B.update(E),wt=E.material;wt.visible&&m.push(E,dt,wt,V,ut.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Et.intersectsObject(E))){const dt=B.update(E),wt=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ut.copy(E.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),ut.copy(dt.boundingSphere.center)),ut.applyMatrix4(E.matrixWorld).applyMatrix4($)),Array.isArray(wt)){const Mt=dt.groups;for(let zt=0,Gt=Mt.length;zt<Gt;zt++){const Ut=Mt[zt],ne=wt[Ut.materialIndex];ne&&ne.visible&&m.push(E,dt,ne,V,ut.z,Ut)}}else wt.visible&&m.push(E,dt,wt,V,ut.z,null)}}const nt=E.children;for(let dt=0,wt=nt.length;dt<wt;dt++)Oa(nt[dt],z,V,Y)}function cl(E,z,V,Y){const O=E.opaque,nt=E.transmissive,dt=E.transparent;h.setupLightsView(V),xt===!0&&at.setGlobalState(x.clippingPlanes,V),Y&&ft.viewport(I.copy(Y)),O.length>0&&Nr(O,z,V),nt.length>0&&Nr(nt,z,V),dt.length>0&&Nr(dt,z,V),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function ll(E,z,V,Y){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Y.id]===void 0&&(h.state.transmissionRenderTarget[Y.id]=new es(1,1,{generateMipmaps:!0,type:Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float")?Pr:ei,minFilter:Zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const nt=h.state.transmissionRenderTarget[Y.id],dt=Y.viewport||I;nt.setSize(dt.z*x.transmissionResolutionScale,dt.w*x.transmissionResolutionScale);const wt=x.getRenderTarget(),Mt=x.getActiveCubeFace(),zt=x.getActiveMipmapLevel();x.setRenderTarget(nt),x.getClearColor(F),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),Ht&&Pt.render(V);const Gt=x.toneMapping;x.toneMapping=Ri;const Ut=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),h.setupLightsView(Y),xt===!0&&at.setGlobalState(x.clippingPlanes,Y),Nr(E,V,Y),Vt.updateMultisampleRenderTarget(nt),Vt.updateRenderTargetMipmap(nt),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ge=0,Ue=z.length;ge<Ue;ge++){const Ae=z[ge],ye=Ae.object,Ft=Ae.geometry,Ce=Ae.material,ue=Ae.group;if(Ce.side===Ke&&ye.layers.test(Y.layers)){const pn=Ce.side;Ce.side=ln,Ce.needsUpdate=!0,ul(ye,V,Y,Ft,Ce,ue),Ce.side=pn,Ce.needsUpdate=!0,ne=!0}}ne===!0&&(Vt.updateMultisampleRenderTarget(nt),Vt.updateRenderTargetMipmap(nt))}x.setRenderTarget(wt,Mt,zt),x.setClearColor(F,k),Ut!==void 0&&(Y.viewport=Ut),x.toneMapping=Gt}function Nr(E,z,V){const Y=z.isScene===!0?z.overrideMaterial:null;for(let O=0,nt=E.length;O<nt;O++){const dt=E[O],wt=dt.object,Mt=dt.geometry,zt=dt.group;let Gt=dt.material;Gt.allowOverride===!0&&Y!==null&&(Gt=Y),wt.layers.test(V.layers)&&ul(wt,z,V,Mt,Gt,zt)}}function ul(E,z,V,Y,O,nt){E.onBeforeRender(x,z,V,Y,O,nt),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(x,z,V,Y,E,nt),O.transparent===!0&&O.side===Ke&&O.forceSinglePass===!1?(O.side=ln,O.needsUpdate=!0,x.renderBufferDirect(V,z,Y,O,E,nt),O.side=Di,O.needsUpdate=!0,x.renderBufferDirect(V,z,Y,O,E,nt),O.side=Ke):x.renderBufferDirect(V,z,Y,O,E,nt),E.onAfterRender(x,z,V,Y,O,nt)}function Fr(E,z,V){z.isScene!==!0&&(z=gt);const Y=vt.get(E),O=h.state.lights,nt=h.state.shadowsArray,dt=O.state.version,wt=Z.getParameters(E,O.state,nt,z,V),Mt=Z.getProgramCacheKey(wt);let zt=Y.programs;Y.environment=E.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(E.isMeshStandardMaterial?Ne:ze).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",j),zt=new Map,Y.programs=zt);let Gt=zt.get(Mt);if(Gt!==void 0){if(Y.currentProgram===Gt&&Y.lightsStateVersion===dt)return hl(E,wt),Gt}else wt.uniforms=Z.getUniforms(E),E.onBeforeCompile(wt,x),Gt=Z.acquireProgram(wt,Mt),zt.set(Mt,Gt),Y.uniforms=wt.uniforms;const Ut=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ut.clippingPlanes=at.uniform),hl(E,wt),Y.needsLights=kf(E),Y.lightsStateVersion=dt,Y.needsLights&&(Ut.ambientLightColor.value=O.state.ambient,Ut.lightProbe.value=O.state.probe,Ut.directionalLights.value=O.state.directional,Ut.directionalLightShadows.value=O.state.directionalShadow,Ut.spotLights.value=O.state.spot,Ut.spotLightShadows.value=O.state.spotShadow,Ut.rectAreaLights.value=O.state.rectArea,Ut.ltc_1.value=O.state.rectAreaLTC1,Ut.ltc_2.value=O.state.rectAreaLTC2,Ut.pointLights.value=O.state.point,Ut.pointLightShadows.value=O.state.pointShadow,Ut.hemisphereLights.value=O.state.hemi,Ut.directionalShadowMap.value=O.state.directionalShadowMap,Ut.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ut.spotShadowMap.value=O.state.spotShadowMap,Ut.spotLightMatrix.value=O.state.spotLightMatrix,Ut.spotLightMap.value=O.state.spotLightMap,Ut.pointShadowMap.value=O.state.pointShadowMap,Ut.pointShadowMatrix.value=O.state.pointShadowMatrix),Y.currentProgram=Gt,Y.uniformsList=null,Gt}function fl(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=_a.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function hl(E,z){const V=vt.get(E);V.outputColorSpace=z.outputColorSpace,V.batching=z.batching,V.batchingColor=z.batchingColor,V.instancing=z.instancing,V.instancingColor=z.instancingColor,V.instancingMorph=z.instancingMorph,V.skinning=z.skinning,V.morphTargets=z.morphTargets,V.morphNormals=z.morphNormals,V.morphColors=z.morphColors,V.morphTargetsCount=z.morphTargetsCount,V.numClippingPlanes=z.numClippingPlanes,V.numIntersection=z.numClipIntersection,V.vertexAlphas=z.vertexAlphas,V.vertexTangents=z.vertexTangents,V.toneMapping=z.toneMapping}function Of(E,z,V,Y,O){z.isScene!==!0&&(z=gt),Vt.resetTextureUnits();const nt=z.fog,dt=Y.isMeshStandardMaterial?z.environment:null,wt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Xs,Mt=(Y.isMeshStandardMaterial?Ne:ze).get(Y.envMap||dt),zt=Y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Gt=!!V.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ut=!!V.morphAttributes.position,ne=!!V.morphAttributes.normal,ge=!!V.morphAttributes.color;let Ue=Ri;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ue=x.toneMapping);const Ae=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ye=Ae!==void 0?Ae.length:0,Ft=vt.get(Y),Ce=h.state.lights;if(xt===!0&&(X===!0||E!==v)){const tn=E===v&&Y.id===M;at.setState(Y,E,tn)}let ue=!1;Y.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Ce.state.version||Ft.outputColorSpace!==wt||O.isBatchedMesh&&Ft.batching===!1||!O.isBatchedMesh&&Ft.batching===!0||O.isBatchedMesh&&Ft.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ft.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ft.instancing===!1||!O.isInstancedMesh&&Ft.instancing===!0||O.isSkinnedMesh&&Ft.skinning===!1||!O.isSkinnedMesh&&Ft.skinning===!0||O.isInstancedMesh&&Ft.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ft.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ft.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ft.instancingMorph===!1&&O.morphTexture!==null||Ft.envMap!==Mt||Y.fog===!0&&Ft.fog!==nt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==at.numPlanes||Ft.numIntersection!==at.numIntersection)||Ft.vertexAlphas!==zt||Ft.vertexTangents!==Gt||Ft.morphTargets!==Ut||Ft.morphNormals!==ne||Ft.morphColors!==ge||Ft.toneMapping!==Ue||Ft.morphTargetsCount!==ye)&&(ue=!0):(ue=!0,Ft.__version=Y.version);let pn=Ft.currentProgram;ue===!0&&(pn=Fr(Y,z,O));let rs=!1,mn=!1,tr=!1;const Pe=pn.getUniforms(),Tn=Ft.uniforms;if(ft.useProgram(pn.program)&&(rs=!0,mn=!0,tr=!0),Y.id!==M&&(M=Y.id,mn=!0),rs||v!==E){ft.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Pe.setValue(D,"projectionMatrix",E.projectionMatrix),Pe.setValue(D,"viewMatrix",E.matrixWorldInverse);const un=Pe.map.cameraPosition;un!==void 0&&un.setValue(D,ct.setFromMatrixPosition(E.matrixWorld)),Dt.logarithmicDepthBuffer&&Pe.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Pe.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,mn=!0,tr=!0)}if(O.isSkinnedMesh){Pe.setOptional(D,O,"bindMatrix"),Pe.setOptional(D,O,"bindMatrixInverse");const tn=O.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Pe.setValue(D,"boneTexture",tn.boneTexture,Vt))}O.isBatchedMesh&&(Pe.setOptional(D,O,"batchingTexture"),Pe.setValue(D,"batchingTexture",O._matricesTexture,Vt),Pe.setOptional(D,O,"batchingIdTexture"),Pe.setValue(D,"batchingIdTexture",O._indirectTexture,Vt),Pe.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&Pe.setValue(D,"batchingColorTexture",O._colorsTexture,Vt));const An=V.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&st.update(O,V,pn),(mn||Ft.receiveShadow!==O.receiveShadow)&&(Ft.receiveShadow=O.receiveShadow,Pe.setValue(D,"receiveShadow",O.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Tn.envMap.value=Mt,Tn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(Tn.envMapIntensity.value=z.environmentIntensity),mn&&(Pe.setValue(D,"toneMappingExposure",x.toneMappingExposure),Ft.needsLights&&Bf(Tn,tr),nt&&Y.fog===!0&&J.refreshFogUniforms(Tn,nt),J.refreshMaterialUniforms(Tn,Y,H,G,h.state.transmissionRenderTarget[E.id]),_a.upload(D,fl(Ft),Tn,Vt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(_a.upload(D,fl(Ft),Tn,Vt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Pe.setValue(D,"center",O.center),Pe.setValue(D,"modelViewMatrix",O.modelViewMatrix),Pe.setValue(D,"normalMatrix",O.normalMatrix),Pe.setValue(D,"modelMatrix",O.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const tn=Y.uniformsGroups;for(let un=0,Ba=tn.length;un<Ba;un++){const Ui=tn[un];qt.update(Ui,pn),qt.bind(Ui,pn)}}return pn}function Bf(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function kf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,z,V){const Y=vt.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),vt.get(E.texture).__webglTexture=z,vt.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:V,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const V=vt.get(E);V.__webglFramebuffer=z,V.__useDefaultFramebuffer=z===void 0};const Gf=D.createFramebuffer();this.setRenderTarget=function(E,z=0,V=0){R=E,T=z,A=V;let Y=!0,O=null,nt=!1,dt=!1;if(E){const Mt=vt.get(E);if(Mt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(Mt.__webglFramebuffer===void 0)Vt.setupRenderTarget(E);else if(Mt.__hasExternalTextures)Vt.rebindTextures(E,vt.get(E.texture).__webglTexture,vt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ut=E.depthTexture;if(Mt.__boundDepthTexture!==Ut){if(Ut!==null&&vt.has(Ut)&&(E.width!==Ut.image.width||E.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(E)}}const zt=E.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(dt=!0);const Gt=vt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Gt[z])?O=Gt[z][V]:O=Gt[z],nt=!0):E.samples>0&&Vt.useMultisampledRTT(E)===!1?O=vt.get(E).__webglMultisampledFramebuffer:Array.isArray(Gt)?O=Gt[V]:O=Gt,I.copy(E.viewport),C.copy(E.scissor),L=E.scissorTest}else I.copy(_t).multiplyScalar(H).floor(),C.copy(Xt).multiplyScalar(H).floor(),L=Tt;if(V!==0&&(O=Gf),ft.bindFramebuffer(D.FRAMEBUFFER,O)&&Y&&ft.drawBuffers(E,O),ft.viewport(I),ft.scissor(C),ft.setScissorTest(L),nt){const Mt=vt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,Mt.__webglTexture,V)}else if(dt){const Mt=z;for(let zt=0;zt<E.textures.length;zt++){const Gt=vt.get(E.textures[zt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+zt,Gt.__webglTexture,V,Mt)}}else if(E!==null&&V!==0){const Mt=vt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mt.__webglTexture,V)}M=-1},this.readRenderTargetPixels=function(E,z,V,Y,O,nt,dt,wt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&dt!==void 0&&(Mt=Mt[dt]),Mt){ft.bindFramebuffer(D.FRAMEBUFFER,Mt);try{const zt=E.textures[wt],Gt=zt.format,Ut=zt.type;if(!Dt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Y&&V>=0&&V<=E.height-O&&(E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+wt),D.readPixels(z,V,Y,O,It.convert(Gt),It.convert(Ut),nt))}finally{const zt=R!==null?vt.get(R).__webglFramebuffer:null;ft.bindFramebuffer(D.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,z,V,Y,O,nt,dt,wt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&dt!==void 0&&(Mt=Mt[dt]),Mt)if(z>=0&&z<=E.width-Y&&V>=0&&V<=E.height-O){ft.bindFramebuffer(D.FRAMEBUFFER,Mt);const zt=E.textures[wt],Gt=zt.format,Ut=zt.type;if(!Dt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ne),D.bufferData(D.PIXEL_PACK_BUFFER,nt.byteLength,D.STREAM_READ),E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+wt),D.readPixels(z,V,Y,O,It.convert(Gt),It.convert(Ut),0);const ge=R!==null?vt.get(R).__webglFramebuffer:null;ft.bindFramebuffer(D.FRAMEBUFFER,ge);const Ue=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ih(D,Ue,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ne),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,nt),D.deleteBuffer(ne),D.deleteSync(Ue),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,V=0){const Y=Math.pow(2,-V),O=Math.floor(E.image.width*Y),nt=Math.floor(E.image.height*Y),dt=z!==null?z.x:0,wt=z!==null?z.y:0;Vt.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,dt,wt,O,nt),ft.unbindTexture()};const Hf=D.createFramebuffer(),Vf=D.createFramebuffer();this.copyTextureToTexture=function(E,z,V=null,Y=null,O=0,nt=null){nt===null&&(O!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=O,O=0):nt=0);let dt,wt,Mt,zt,Gt,Ut,ne,ge,Ue;const Ae=E.isCompressedTexture?E.mipmaps[nt]:E.image;if(V!==null)dt=V.max.x-V.min.x,wt=V.max.y-V.min.y,Mt=V.isBox3?V.max.z-V.min.z:1,zt=V.min.x,Gt=V.min.y,Ut=V.isBox3?V.min.z:0;else{const An=Math.pow(2,-O);dt=Math.floor(Ae.width*An),wt=Math.floor(Ae.height*An),E.isDataArrayTexture?Mt=Ae.depth:E.isData3DTexture?Mt=Math.floor(Ae.depth*An):Mt=1,zt=0,Gt=0,Ut=0}Y!==null?(ne=Y.x,ge=Y.y,Ue=Y.z):(ne=0,ge=0,Ue=0);const ye=It.convert(z.format),Ft=It.convert(z.type);let Ce;z.isData3DTexture?(Vt.setTexture3D(z,0),Ce=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Vt.setTexture2DArray(z,0),Ce=D.TEXTURE_2D_ARRAY):(Vt.setTexture2D(z,0),Ce=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);const ue=D.getParameter(D.UNPACK_ROW_LENGTH),pn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),rs=D.getParameter(D.UNPACK_SKIP_PIXELS),mn=D.getParameter(D.UNPACK_SKIP_ROWS),tr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ae.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ae.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,zt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Gt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ut);const Pe=E.isDataArrayTexture||E.isData3DTexture,Tn=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const An=vt.get(E),tn=vt.get(z),un=vt.get(An.__renderTarget),Ba=vt.get(tn.__renderTarget);ft.bindFramebuffer(D.READ_FRAMEBUFFER,un.__webglFramebuffer),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ba.__webglFramebuffer);for(let Ui=0;Ui<Mt;Ui++)Pe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(E).__webglTexture,O,Ut+Ui),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(z).__webglTexture,nt,Ue+Ui)),D.blitFramebuffer(zt,Gt,dt,wt,ne,ge,dt,wt,D.DEPTH_BUFFER_BIT,D.NEAREST);ft.bindFramebuffer(D.READ_FRAMEBUFFER,null),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||vt.has(E)){const An=vt.get(E),tn=vt.get(z);ft.bindFramebuffer(D.READ_FRAMEBUFFER,Hf),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vf);for(let un=0;un<Mt;un++)Pe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,An.__webglTexture,O,Ut+un):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,An.__webglTexture,O),Tn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,nt,Ue+un):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,nt),O!==0?D.blitFramebuffer(zt,Gt,dt,wt,ne,ge,dt,wt,D.COLOR_BUFFER_BIT,D.NEAREST):Tn?D.copyTexSubImage3D(Ce,nt,ne,ge,Ue+un,zt,Gt,dt,wt):D.copyTexSubImage2D(Ce,nt,ne,ge,zt,Gt,dt,wt);ft.bindFramebuffer(D.READ_FRAMEBUFFER,null),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Tn?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(Ce,nt,ne,ge,Ue,dt,wt,Mt,ye,Ft,Ae.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(Ce,nt,ne,ge,Ue,dt,wt,Mt,ye,Ae.data):D.texSubImage3D(Ce,nt,ne,ge,Ue,dt,wt,Mt,ye,Ft,Ae):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,nt,ne,ge,dt,wt,ye,Ft,Ae.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,nt,ne,ge,Ae.width,Ae.height,ye,Ae.data):D.texSubImage2D(D.TEXTURE_2D,nt,ne,ge,dt,wt,ye,Ft,Ae);D.pixelStorei(D.UNPACK_ROW_LENGTH,ue),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,rs),D.pixelStorei(D.UNPACK_SKIP_ROWS,mn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,tr),nt===0&&z.generateMipmaps&&D.generateMipmap(Ce),ft.unbindTexture()},this.initRenderTarget=function(E){vt.get(E).__webglFramebuffer===void 0&&Vt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Vt.setTextureCube(E,0):E.isData3DTexture?Vt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Vt.setTexture2DArray(E,0):Vt.setTexture2D(E,0),ft.unbindTexture()},this.resetState=function(){T=0,A=0,R=null,ft.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const fr=new U;function Cn(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;fr.copy(t),fr[n]=0,fr.normalize();const c=.5*a/(a+o),u=1-fr.angleTo(i)/l;return Math.sign(fr[e])===1?u*c:o/(a+o)+c+c*(1-u)}class Te extends Nn{constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new U,c=new U,u=new U(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,_=f.length/6,g=new U,m=.5/a;for(let h=0,y=0;h<f.length;h+=3,y+=2)switch(l.fromArray(f,h),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[h+0]=u.x*Math.sign(l.x)+c.x*r,f[h+1]=u.y*Math.sign(l.y)+c.y*r,f[h+2]=u.z*Math.sign(l.z)+c.z*r,p[h+0]=c.x,p[h+1]=c.y,p[h+2]=c.z,Math.floor(h/_)){case 0:g.set(1,0,0),d[y+0]=Cn(g,c,"z","y",r,n),d[y+1]=1-Cn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),d[y+0]=1-Cn(g,c,"z","y",r,n),d[y+1]=1-Cn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),d[y+0]=1-Cn(g,c,"x","z",r,t),d[y+1]=Cn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),d[y+0]=1-Cn(g,c,"x","z",r,t),d[y+1]=1-Cn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),d[y+0]=1-Cn(g,c,"x","y",r,t),d[y+1]=1-Cn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),d[y+0]=Cn(g,c,"x","y",r,t),d[y+1]=1-Cn(g,c,"y","x",r,e);break}}static fromJSON(t){return new Te(t.width,t.height,t.depth,t.segments,t.radius)}}function Rr(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Qe;let c=0;for(let u=0;u<i.length;++u){const f=i[u];let p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0;const f=[];for(let p=0;p<i.length;++p){const d=i[p].index;for(let _=0;_<d.count;++_)f.push(d.getX(_)+u);u+=i[p].attributes.position.count}l.setIndex(f)}for(const u in r){const f=mu(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in a){const f=a[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<f;++p){const d=[];for(let g=0;g<a[u].length;++g)d.push(a[u][g][p]);const _=mu(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}return l}function mu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),o=new En(a,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const f=l/e;for(let p=0,d=u.count;p<d;p++)for(let _=0;_<e;_++){const g=u.getComponent(p,_);o.setComponent(p+f,_,g)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}function gu(i){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d");if(i==="bottle"){const s=e.createLinearGradient(0,0,0,256);s.addColorStop(0,"#f7fdff"),s.addColorStop(1,"#c9f0ff"),e.fillStyle=s,e.fillRect(0,0,512,256),e.fillStyle="#1388c9",e.beginPath(),e.moveTo(0,150),e.bezierCurveTo(90,110,150,190,250,150),e.bezierCurveTo(350,110,420,180,512,140),e.lineTo(512,256),e.lineTo(0,256),e.closePath(),e.fill(),e.fillStyle="#0b6a9c",e.beginPath(),e.moveTo(0,182),e.bezierCurveTo(110,150,170,220,280,180),e.bezierCurveTo(380,146,440,210,512,176),e.lineTo(512,256),e.lineTo(0,256),e.closePath(),e.fill(),e.fillStyle="#0a5d86",e.font='900 62px "DejaVu Sans", Arial, sans-serif',e.textAlign="center",e.fillText("WODA",256,88),e.font='900 40px "DejaVu Sans", Arial, sans-serif',e.fillStyle="#ffd23f",e.fillText("50 gr",256,134)}else{const s=e.createLinearGradient(0,0,512,0);s.addColorStop(0,"#ff7a4f"),s.addColorStop(.5,"#ff4d4d"),s.addColorStop(1,"#ff7a4f"),e.fillStyle=s,e.fillRect(0,0,512,256),e.fillStyle="#fff7e6",e.beginPath(),e.moveTo(0,84),e.bezierCurveTo(140,40,200,120,330,78),e.bezierCurveTo(410,52,460,78,512,62),e.lineTo(512,114),e.bezierCurveTo(420,140,340,100,230,136),e.bezierCurveTo(130,168,60,120,0,142),e.closePath(),e.fill(),e.fillStyle="#ffffff",e.font='900 70px "DejaVu Sans", Arial, sans-serif',e.textAlign="center",e.fillText("ORANŻADA",256,196),e.fillStyle="#ffd23f",e.font='900 34px "DejaVu Sans", Arial, sans-serif',e.fillText("50 gr",256,236)}const n=new Dr(t);return n.colorSpace=We,n.anisotropy=4,n}let ca=null;function Qg(){if(ca)return ca;const i=new Re({color:8840191,roughness:.12,metalness:.08,transparent:!0,opacity:.9,emissive:876434,emissiveIntensity:.32}),t=new Re({color:1534424,roughness:.35,metalness:.25}),e=new Re({map:gu("bottle"),roughness:.55}),n=new Re({map:gu("can"),roughness:.3,metalness:.35}),s=new Re({color:15331058,roughness:.22,metalness:.85}),r=new Re({color:2503224,roughness:.5,metalness:.4}),a=new Re({color:16765503,roughness:.16,metalness:.82,emissive:10839808,emissiveIntensity:.55}),o=new Re({color:16773280,roughness:.18,metalness:.88,emissive:10248704,emissiveIntensity:.4}),l=new Re({color:16762670,roughness:.22,metalness:.76,emissive:9196032,emissiveIntensity:.45}),c=new Re({color:9064960,roughness:.35,metalness:.7});return ca={gold:{bottleBody:a,bottleCap:o,bottleLabel:l,canLabel:l,canMetal:o,canDark:c},bottle:{bodyGeo:new se(.195,.225,.54,18),shoulderGeo:new se(.095,.2,.17,18),neckGeo:new se(.092,.092,.2,14),capGeo:new se(.115,.115,.1,16),labelGeo:new se(.231,.231,.27,20,1,!0),body:i,cap:t,label:e},can:{bodyGeo:new se(.208,.208,.56,20,1,!0),labelGeo:new se(.212,.212,.44,20,1,!0),rimGeo:new se(.197,.197,.05,20),topGeo:new se(.168,.168,.014,20),holeGeo:new se(.055,.055,.017,14),label:n,metal:s,dark:r}},ca}function Ia(i="bottle",t=1){const e=Qg(),n=String(i),s=n.endsWith("-gold"),r=s?n.slice(0,-5):n,a=new pe;if(a.name=`packaging-${n}`,a.userData.type=r,a.userData.golden=s,r==="bottle"){const o=e.bottle,l=e.gold,c=s?l.bottleBody:o.body,u=s?l.bottleCap:o.cap,f=s?l.bottleLabel:o.label,p=new pt(o.bodyGeo,c);p.position.y=.33;const d=new pt(o.shoulderGeo,c);d.position.y=.685;const _=new pt(o.neckGeo,c);_.position.y=.855;const g=new pt(o.capGeo,u);g.position.y=.995;const m=new pt(o.labelGeo,f);m.position.y=.34;for(const h of[p,d,_,g,m])h.castShadow=!0,a.add(h)}else{const o=e.can,l=e.gold,c=s?l.canLabel:o.label,u=s?l.canMetal:o.metal,f=s?l.canDark:o.dark,p=new pt(o.bodyGeo,c);p.position.y=.33;const d=new pt(o.labelGeo,c);d.position.y=.33;const _=new pt(o.rimGeo,u);_.position.y=.035;const g=new pt(o.rimGeo,u);g.position.y=.615;const m=new pt(o.topGeo,u);m.position.y=.645;const h=new pt(o.holeGeo,f);h.position.set(.045,.648,.02);for(const y of[p,_,g,m,h])y.castShadow=!0,a.add(y);d.scale.set(1.005,1,1.005),a.add(d)}return a.scale.setScalar(t),a}function t_(i="bottle",t=.6){return Ia(i,t)}const df="kauca-rush-save-v3",Wi=[4,7,11,16,22,30],Rs=[1.35,1.95,2.55,3.15,3.75],Cs=[50,60,70,80],pr=.1,e_=7.1,pf=.46,Ps=[0,.12,.22,.34,.48],Is=[0,4.4,5.2,6.2],mr=[0,4,6,8],n_=6,i_=15,Da=[{id:"backpack",name:"Większy plecak",short:"Pojemność",description:"Upchnij więcej butelek i puszek w jednym kursie do kauciomatu.",costs:[200,500,1e3,2e3,3500],valueLabel:i=>`Mieści ${Wi[i]} ${mf(i===0?1:Wi[i],"sztukę","sztuki","sztuk")}`,effectLabel:i=>i>=Wi.length-1?`Pojemność: ${Wi[i]} szt. (maksimum)`:`Pojemność: ${Wi[i]} → ${Wi[i+1]} szt.`},{id:"shoes",name:"Szybkie buty",short:"Szybkość",description:"Lekkie trampki z turkusową podeszwą. Szybciej zwiedzisz całe osiedle.",costs:[300,700,1400,2800,5e3],valueLabel:i=>`Szybkość +${Math.round(i*pr*100)}%`,effectLabel:i=>i>=5?`Szybkość: +${Math.round(i*pr*100)}% (maksimum)`:`Szybkość: +${Math.round(i*pr*100)}% → +${Math.round((i+1)*pr*100)}%`},{id:"magnet",name:"Magnes na surowce",short:"Zasięg",description:"Butelki i puszki same hop-siup wskakują do plecaka, gdy tylko je wyminiesz.",costs:[400,900,1800,3500],valueLabel:i=>`Zasięg ${la(Rs[i])}`,effectLabel:i=>i>=Rs.length-1?`Zasięg zbierania: ${la(Rs[i])} (maksimum)`:`Zasięg zbierania: ${la(Rs[i])} → ${la(Rs[i+1])}`},{id:"premium",name:"Kaucja premium",short:"Kaucja",description:"Negocjujesz lepszą stawkę w kauciomacie. Każde opakowanie warte jest więcej!",costs:[800,2e3,4500],valueLabel:i=>`${Cs[i]} gr / szt.`,effectLabel:i=>i>=Cs.length-1?`Kaucja: ${Cs[i]} gr za sztukę (maksimum)`:`Kaucja: ${Cs[i]} gr → ${Cs[i+1]} gr za sztukę`},{id:"lucky",name:"Szczęśliwy kauciomat",short:"Szansa ×2",description:"Kauciomat ma coraz większą szansę nabić podwójną kaucję — cała wypłata za kurs robi się ×2!",costs:[600,1500,3200,6e3],valueLabel:i=>`Szansa na ×2: ${Math.round(Ps[i]*100)}%`,effectLabel:i=>i>=Ps.length-1?`Szansa na podwójną wypłatę: ${Math.round(Ps[i]*100)}% (maksimum)`:`Szansa na ×2: ${Math.round(Ps[i]*100)}% → ${Math.round(Ps[i+1]*100)}%`},{id:"robot",name:"Robot sprzątający",short:"Robot",description:"Mały robot jeździ po Sosnowcu, zbiera butelki i puszki, a potem sam oddaje je w kauciomacie za Ciebie.",costs:[1200,2600,4800],valueLabel:i=>i<=0?"Robot jeszcze nie pracuje":`Robot: ${Is[i].toFixed(1)} m/s • kosz ${mr[i]} szt.`,effectLabel:i=>i>=Is.length-1?`Robot pracuje na maksa: ${Is[i].toFixed(1)} m/s, kosz ${mr[i]} szt.`:i<=0?"Kup robota, aby zbierał i oddawał opakowania automatycznie":`Robot: ${Is[i].toFixed(1)} → ${Is[i+1].toFixed(1)} m/s • kosz ${mr[i]} → ${mr[i+1]} szt.`}],s_=Object.fromEntries(Da.map(i=>[i.id,i]));function La(i){return i.costs.length}function mf(i,t,e,n){if(i===1)return t;const s=i%10,r=i%100;return s>=2&&s<=4&&!(r>=12&&r<=14)?e:n}function dn(i){return`${(i/100).toFixed(2).replace(".",",")} zł`}function Mc(i){return`${i} gr`}function la(i){return`${i.toFixed(2).replace(".",",")} m`}function Sc(){return{money:0,upgrades:{backpack:0,shoes:0,magnet:0,premium:0,lucky:0,robot:0},stats:{collected:0,deposited:0,bottles:0,cans:0,earned:0,bestBag:0,golden:0,robotDeposited:0},muted:!1,seenIntro:!1}}function Ln(i){return Wi[i.upgrades.backpack]}function Fn(i){return Cs[i.upgrades.premium]}function gf(i){return Rs[i.upgrades.magnet]}function _f(i){return e_*(1+i.upgrades.shoes*pr)}function yc(i){return Ps[i.upgrades.lucky]||0}function jc(i){return Is[i.upgrades.robot]||0}function Kc(i){return mr[i.upgrades.robot]||0}function xf(i){let t=i;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ve(i,t,e,n,s,r){const a=Math.min(r,Math.abs(n)/2,Math.abs(s)/2);i.beginPath(),i.moveTo(t+a,e),i.arcTo(t+n,e,t+n,e+s,a),i.arcTo(t+n,e+s,t,e+s,a),i.arcTo(t,e+s,t,e,a),i.arcTo(t,e,t+n,e,a),i.closePath()}function wn(i,t,{repeat:e=null}={}){const n=new Dr(i);return n.colorSpace=We,n.anisotropy=t,e&&(n.wrapS=Ws,n.wrapT=Ws,n.repeat.set(e[0],e[1])),n}function vf(i,t,e,n,s){i.save(),i.translate(t,e),i.strokeStyle=s,i.fillStyle=s,i.lineCap="round",i.lineJoin="round";for(let r=0;r<3;r++)i.save(),i.rotate(r*Math.PI*2/3+Math.PI/6),i.lineWidth=n*.15,i.beginPath(),i.moveTo(-n*.34,n*.28),i.lineTo(-n*.07,-n*.36),i.lineTo(n*.27,-n*.27),i.stroke(),i.beginPath(),i.moveTo(n*.17,-n*.5),i.lineTo(n*.5,-n*.2),i.lineTo(n*.13,-n*.08),i.closePath(),i.fill(),i.restore();i.beginPath(),i.arc(0,n*.03,n*.12,0,Math.PI*2),i.fill(),i.restore()}function r_(i){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d"),n=xf(11);e.fillStyle="#77c85a",e.fillRect(0,0,512,512);const s=["#6fbf53","#82d064","#72c457","#8ad56c","#68b84f"];for(let r=0;r<520;r++){e.globalAlpha=.16+n()*.2,e.fillStyle=s[Math.floor(n()*s.length)];const a=n()*512,o=n()*512,l=5+n()*24;e.beginPath(),e.ellipse(a,o,l,l*(.45+n()*.4),n()*Math.PI,0,Math.PI*2),e.fill()}e.globalAlpha=.28,e.strokeStyle="#4fa33e",e.lineWidth=2;for(let r=0;r<380;r++){const a=n()*512,o=n()*512;e.beginPath(),e.moveTo(a,o),e.lineTo(a+(n()-.5)*7,o-5-n()*8),e.stroke()}return e.globalAlpha=1,wn(t,i,{repeat:[17,17]})}function a_(i){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d"),n=xf(22);e.fillStyle="#c9b590",e.fillRect(0,0,512,512);const s=5,r=512/s,a=["#f5ecd8","#efe2c9","#f8f0df","#f1e5cf","#ecdfc4"];for(let o=0;o<s;o++)for(let l=0;l<s;l++){const c=o*r+4,u=l*r+4;e.fillStyle=a[Math.floor(n()*a.length)],ve(e,c,u,r-8,r-8,11),e.fill(),e.strokeStyle="rgba(255,255,255,0.4)",e.lineWidth=3,e.beginPath(),e.moveTo(c+12,u+r-16),e.lineTo(c+12,u+12),e.lineTo(c+r-16,u+12),e.stroke();for(let f=0;f<10;f++){e.fillStyle=n()>.5?"rgba(150,126,92,0.16)":"rgba(255,255,255,0.35)";const p=c+14+n()*(r-32),d=u+14+n()*(r-32);e.beginPath(),e.arc(p,d,1.5+n()*2.5,0,Math.PI*2),e.fill()}}return wn(t,i,{repeat:[6.12,5.24]})}function o_(i){const t=document.createElement("canvas");t.width=256,t.height=64;const e=t.getContext("2d");e.fillStyle="#ddd7c8",e.fillRect(0,0,256,64),e.fillStyle="rgba(255,255,255,0.25)";for(let n=0;n<256;n+=64)e.fillRect(n+2,0,3,64);e.fillStyle="#b9b09e";for(let n=0;n<256;n+=64)e.fillRect(n,0,4,64);e.fillStyle="rgba(120,110,95,0.2)";for(let n=0;n<24;n++)e.beginPath(),e.arc(n*47%256,n*29%64,2,0,Math.PI*2),e.fill();return wn(t,i,{repeat:[24,1]})}function c_(i){const t=document.createElement("canvas");t.width=t.height=1024;const e=t.getContext("2d");e.clearRect(0,0,1024,1024);const n=512,s=512;return e.fillStyle="rgba(70,55,35,0.18)",e.beginPath(),e.arc(n,s+8,488,0,Math.PI*2),e.fill(),e.fillStyle="#0f5b60",e.beginPath(),e.arc(n,s,480,0,Math.PI*2),e.fill(),e.strokeStyle="#c8f23c",e.lineWidth=18,e.setLineDash([46,26]),e.lineCap="round",e.beginPath(),e.arc(n,s,438,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.fillStyle="#f8efdb",e.beginPath(),e.arc(n,s,390,0,Math.PI*2),e.fill(),e.strokeStyle="#d9c8a6",e.lineWidth=8,e.beginPath(),e.arc(n,s,350,0,Math.PI*2),e.stroke(),vf(e,n,438,270,"#12867d"),e.fillStyle="#0f5b60",e.font='900 94px "DejaVu Sans", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("KAUCA RUSH",n,788),wn(t,i)}function l_(i){const t=document.createElement("canvas");t.width=1024,t.height=180;const e=t.getContext("2d");e.clearRect(0,0,1024,180);const n=e.createLinearGradient(0,0,0,180);return n.addColorStop(0,"#ffe06a"),n.addColorStop(1,"#ffbf2f"),e.fillStyle=n,ve(e,6,6,1012,168,44),e.fill(),e.strokeStyle="#0b4a4f",e.lineWidth=12,ve(e,12,12,1e3,156,40),e.stroke(),e.fillStyle="#0b4a4f",e.font='900 112px "DejaVu Sans", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("KAUCA RUSH",530,95),vf(e,96,91,88,"#0b4a4f"),wn(t,i)}function u_(i){const t=document.createElement("canvas");t.width=900,t.height=190;const e=t.getContext("2d");e.fillStyle="#fff6de",ve(e,4,4,892,182,46),e.fill(),e.strokeStyle="#123f43",e.lineWidth=12,ve(e,10,10,880,170,40),e.stroke(),e.fillStyle="#123f43",e.font='900 92px "DejaVu Sans", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("ULEPSZENIA",450,100),e.fillStyle="#ffb02e";for(const[n,s,r]of[[110,95,26],[792,78,30],[762,132,16]])e.beginPath(),e.moveTo(n,s-r),e.quadraticCurveTo(n+r*.2,s-r*.2,n+r,s),e.quadraticCurveTo(n+r*.2,s+r*.2,n,s+r),e.quadraticCurveTo(n-r*.2,s+r*.2,n-r,s),e.quadraticCurveTo(n-r*.2,s-r*.2,n,s-r),e.fill();return wn(t,i)}function f_(i){const t=document.createElement("canvas");t.width=640,t.height=580;const e=t.getContext("2d");return e.fillStyle="#fff8e8",ve(e,0,0,640,580,28),e.fill(),e.fillStyle="#123f43",e.textAlign="center",e.textBaseline="middle",e.font='900 62px "DejaVu Sans", Arial, sans-serif',e.fillText("Ulepszaj się!",320,64),[{bg:"#ff7a66",label:"WIĘKSZY PLECAK",draw:"bag"},{bg:"#4d9ef7",label:"SZYBSZE BUTY",draw:"bolt"},{bg:"#19b3a3",label:"LEPSZY MAGNES",draw:"magnet"},{bg:"#ffc433",label:"WYŻSZA KAUCJA",draw:"coin"}].forEach((s,r)=>{const a=120+r*100;e.fillStyle="#f0e2c7",ve(e,34,a,572,84,24),e.fill(),e.fillStyle=s.bg,ve(e,46,a+8,94,68,20),e.fill(),e.fillStyle="#ffffff",s.draw==="bag"?(ve(e,75,a+26,36,38,8),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=6,e.beginPath(),e.arc(93,a+28,12,Math.PI,0),e.stroke()):s.draw==="bolt"?(e.beginPath(),e.moveTo(100,a+15),e.lineTo(74,a+46),e.lineTo(92,a+46),e.lineTo(84,a+70),e.lineTo(112,a+38),e.lineTo(94,a+38),e.closePath(),e.fill()):s.draw==="magnet"?(e.lineWidth=13,e.strokeStyle="#ffffff",e.lineCap="round",e.beginPath(),e.arc(93,a+40,20,Math.PI,0,!0),e.lineTo(113,a+60),e.moveTo(73,a+40),e.lineTo(73,a+60),e.stroke()):(e.fillStyle="#123f43",e.beginPath(),e.arc(93,a+42,25,0,Math.PI*2),e.fill(),e.fillStyle="#ffc433",e.font='900 24px "DejaVu Sans", Arial, sans-serif',e.fillText("50",93,a+44)),e.fillStyle="#123f43",e.font='900 33px "DejaVu Sans", Arial, sans-serif',e.textAlign="left",e.fillText(s.label,158,a+44),e.textAlign="center"}),e.fillStyle="#5c6f6b",e.font='700 23px "DejaVu Sans", Arial, sans-serif',e.fillText("Wciśnij U lub podejdź i wybierz E",320,548),wn(t,i)}function h_(i){const t=document.createElement("canvas");t.width=1024,t.height=560;const e=t.getContext("2d");e.clearRect(0,0,1024,560);function n(r,a,o,l){e.fillStyle="#fff4d8",ve(e,r-14,a-14,o+28,l+28,20),e.fill(),e.strokeStyle="#123f43",e.lineWidth=10,ve(e,r-14,a-14,o+28,l+28,20),e.stroke();const c=e.createLinearGradient(r,a,r+o,a+l);c.addColorStop(0,"#1c6f85"),c.addColorStop(.55,"#2c9cb2"),c.addColorStop(1,"#185a70"),e.fillStyle=c,ve(e,r,a,o,l,8),e.fill(),e.save(),ve(e,r,a,o,l,8),e.clip(),e.fillStyle="rgba(255,255,255,0.14)",e.beginPath(),e.moveTo(r+o*.08,a),e.lineTo(r+o*.34,a),e.lineTo(r+o*.04,a+l),e.lineTo(r-o*.2,a+l),e.closePath(),e.fill(),e.beginPath(),e.moveTo(r+o*.55,a),e.lineTo(r+o*.66,a),e.lineTo(r+o*.36,a+l),e.lineTo(r+o*.25,a+l),e.closePath(),e.fill();const u=[a+l*.38,a+l*.68];for(const f of u){e.fillStyle="rgba(10,40,48,0.6)",e.fillRect(r+10,f,o-20,8);for(let p=0;p<9;p++){const d=r+30+p*((o-60)/8),_=["#ffd23f","#ff7a66","#7fe3d4","#ffe9b0","#ff9f2f"];e.fillStyle=_[(p+Math.floor(f))%_.length],e.globalAlpha=.85,ve(e,d-8,f-34,16,34,5),e.fill(),e.fillRect(d-4,f-42,8,10),e.globalAlpha=1}}e.restore(),e.strokeStyle="#fff4d8",e.lineWidth=10,e.beginPath(),e.moveTo(r+o/2,a),e.lineTo(r+o/2,a+l),e.stroke()}n(36,190,330,320),n(662,190,330,320),e.fillStyle="#fff4d8",ve(e,402,150,218,392,22),e.fill(),e.strokeStyle="#123f43",e.lineWidth=12,ve(e,402,150,218,392,22),e.stroke();const s=e.createLinearGradient(0,170,0,500);s.addColorStop(0,"#2c9cb2"),s.addColorStop(1,"#165268"),e.fillStyle=s,ve(e,424,180,174,338,12),e.fill(),e.fillStyle="rgba(255,255,255,0.16)",e.beginPath(),e.moveTo(440,180),e.lineTo(492,180),e.lineTo(440,470),e.lineTo(424,500),e.lineTo(424,240),e.closePath(),e.fill(),e.fillStyle="#ffd23f",ve(e,566,340,14,62,7),e.fill(),e.save(),e.translate(511,258),e.rotate(-.05),e.fillStyle="#c8f23c",ve(e,-75,-28,150,56,16),e.fill(),e.strokeStyle="#123f43",e.lineWidth=6,ve(e,-75,-28,150,56,16),e.stroke(),e.fillStyle="#123f43",e.font='900 32px "DejaVu Sans", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("OTWARTE",0,2),e.restore(),e.save(),e.translate(92,488),e.rotate(-.06),e.fillStyle="#ffd23f",ve(e,-64,-48,128,96,18),e.fill(),e.strokeStyle="#123f43",e.lineWidth=7,ve(e,-64,-48,128,96,18),e.stroke(),e.fillStyle="#123f43",e.textAlign="center",e.textBaseline="middle",e.font='900 21px "DejaVu Sans", Arial, sans-serif',e.fillText("KAUCJA",0,-22),e.font='900 34px "DejaVu Sans", Arial, sans-serif',e.fillText("+50 gr",0,14),e.restore(),e.fillStyle="#c97445",ve(e,884,486,54,44,10),e.fill(),e.fillStyle="#3fa65a";for(const[r,a,o]of[[-10,-12,24],[12,-24,26],[0,-44,22],[26,-6,20]])e.beginPath(),e.ellipse(911+r,486+a,o,o*.72,.4,0,Math.PI*2),e.fill();return wn(t,i)}function d_(i){const t=document.createElement("canvas");t.width=1024,t.height=160;const e=t.getContext("2d");return e.clearRect(0,0,1024,160),e.fillStyle="#123f43",ve(e,0,0,1024,160,28),e.fill(),e.strokeStyle="#ffd23f",e.lineWidth=8,ve(e,8,8,1008,144,22),e.stroke(),e.fillStyle="#fff5dd",e.font='900 86px "DejaVu Sans", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("SKLEP OSIEDLOWY",512,84),wn(t,i)}function p_(i){const t=document.createElement("canvas");t.width=256,t.height=64;const e=t.getContext("2d"),n=8;for(let r=0;r<n;r++)e.fillStyle=r%2===0?"#1c9b90":"#fff3d8",e.fillRect(r*256/n,0,256/n+1,64);const s=wn(t,i);return s.wrapS=Ws,s.repeat.set(2,1),s}function m_(i){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createRadialGradient(108,92,12,128,128,128);return n.addColorStop(0,"#fff3a8"),n.addColorStop(.6,"#ffd23f"),n.addColorStop(1,"#f2a51f"),e.fillStyle=n,e.fillRect(0,0,256,256),e.strokeStyle="#d18b14",e.lineWidth=14,e.beginPath(),e.arc(128,128,104,0,Math.PI*2),e.stroke(),e.strokeStyle="#fff6c8",e.lineWidth=5,e.beginPath(),e.arc(128,128,86,0,Math.PI*2),e.stroke(),e.fillStyle="#0b4a4f",e.textAlign="center",e.textBaseline="middle",e.font='900 102px "DejaVu Sans", Arial, sans-serif',e.fillText("50",128,118),e.font='900 40px "DejaVu Sans", Arial, sans-serif',e.fillText("GR",128,182),wn(t,i)}function g_(i){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createRadialGradient(128,128,4,128,128,126);return n.addColorStop(0,"rgba(255,252,230,1)"),n.addColorStop(.16,"rgba(255,246,200,0.98)"),n.addColorStop(.3,"rgba(255,230,150,0.55)"),n.addColorStop(.58,"rgba(255,214,130,0.18)"),n.addColorStop(1,"rgba(255,214,130,0)"),e.fillStyle=n,e.fillRect(0,0,256,256),wn(t,i)}function __(i){const t=document.createElement("canvas");t.width=256,t.height=320;const e=t.getContext("2d");return e.fillStyle="#ffd23f",ve(e,8,8,240,304,24),e.fill(),e.strokeStyle="#123f43",e.lineWidth=10,ve(e,14,14,228,292,20),e.stroke(),e.fillStyle="#123f43",e.textAlign="center",e.textBaseline="middle",e.font='900 38px "DejaVu Sans", Arial, sans-serif',e.fillText("KAUCJA",128,78),e.fillStyle="#e04f3e",e.font='900 78px "DejaVu Sans", Arial, sans-serif',e.fillText("+50",128,160),e.fillStyle="#123f43",e.font='900 60px "DejaVu Sans", Arial, sans-serif',e.fillText("gr / szt.",128,238),wn(t,i)}function x_(i){const t=document.createElement("canvas");t.width=1024,t.height=420;const e=t.getContext("2d"),n=new Dr(t);n.colorSpace=We,n.anisotropy=i;function s({perItem:a=50,status:o="idle",amount:l=0,count:c=0,lastTotal:u=0}={}){const f=e.createLinearGradient(0,0,0,420);f.addColorStop(0,"#07363a"),f.addColorStop(1,"#0b4d50"),e.fillStyle=f,e.fillRect(0,0,1024,420),e.fillStyle="rgba(255,255,255,0.035)";for(let b=0;b<420;b+=8)e.fillRect(0,b,1024,2);const p=e.createRadialGradient(820,180,10,820,180,280);p.addColorStop(0,"rgba(200,242,60,0.16)"),p.addColorStop(1,"rgba(200,242,60,0)"),e.fillStyle=p,e.fillRect(0,0,1024,420),e.textBaseline="middle",e.textAlign="left",e.fillStyle=o==="busy"?"#ffd23f":"#c8f23c",e.beginPath(),e.arc(54,48,12,0,Math.PI*2),e.fill(),e.fillStyle="#d9fbf3",e.font='900 34px "DejaVu Sans", Arial, sans-serif',e.fillText("KAUCIOMAT",82,50),e.textAlign="right",e.fillStyle="rgba(217,251,243,0.55)",e.font='700 25px "DejaVu Sans", Arial, sans-serif',e.fillText("BUTELKA • PUSZKA",972,50),e.fillStyle="rgba(200,242,60,0.28)",e.fillRect(40,82,944,3),e.textAlign="left",e.fillStyle="#ffd23f",e.font='900 164px "Fredoka", "DejaVu Sans", Arial, sans-serif';const d=`${a} gr`;e.fillText(d,52,202);const _=e.measureText(d).width,g=Math.max(470,64+_+34);e.fillStyle="#f4fff8",e.font='700 40px "Fredoka", "DejaVu Sans", Arial, sans-serif',e.fillText("za każde",g,172),e.fillText("opakowanie",g,220);let m,h="#c8f23c",y="#083a3d";o==="busy"?(m=`PRZYJMUJĘ... ${c} szt.  +${r(l)}`,h="#ffd23f"):o==="paid"?(m=`DZIĘKUJEMY!  +${r(u)}  •  ${c} szt.`,h="#ffd23f"):m="WRZUĆ OPAKOWANIA  •  WCIŚNIJ E PRZY AUTOMACIE",e.fillStyle=h,ve(e,40,326,944,64,24),e.fill(),e.fillStyle=y,e.textAlign="center",e.font='900 31px "DejaVu Sans", Arial, sans-serif',e.fillText(m,512,360),n.needsUpdate=!0}function r(a){return`${(a/100).toFixed(2).replace(".",",")} zł`}return s({}),{canvas:t,ctx:e,texture:n,draw:s}}function v_(i=4){return{grass:r_(i),pavers:a_(i),sidewalk:o_(i),medallion:c_(i),header:l_(i),kioskHeader:u_(i),kioskPoster:f_(i),shopFacade:h_(i),shopSign:d_(i),awning:p_(i),coin:m_(i),sun:g_(i),crateSign:__(i)}}const Nt={minX:-112,maxX:112,minZ:-90,maxZ:94},_u={x:0,z:-9.2},Ls={x:0,z:-6.45,radius:2.75},xu={x:8.2,z:-7.1},Us={x:8.2,z:-4.95,radius:2.1},So={x:0,y:2.05,z:-8.27},Pi={x:0,z:9.3,facing:Math.PI},he={x:0,z:2,w:30.6,d:26.2},yo={x:17.2,z:11.2,r:3.02},qi={vertical:[-84,-56,-28,0,28,56,84],horizontal:[-72,-46,-24,24,48,72],halfWidth:2.4,mainHalfWidth:2.7},xr=[{x:0,z:-50.75,w:5.4,d:78.5},{x:0,z:54.75,w:5.4,d:78.5},{x:0,z:2,w:224,d:5},...[-84,-56,-28,28,56,84].map(i=>({x:i,z:2,w:4.8,d:184})),...[-72,-46,-24,24,48,72].map(i=>({x:0,z:i,w:224,d:4.8}))],Jc=[[-42,-35],[42,-35],[-42,36],[42,36]],Gn=[{wall:15190434,accent:9263676,roof:7031354},{wall:12082759,accent:15850688,roof:6044977},{wall:15851704,accent:10447406,roof:7360831},{wall:11128775,accent:2583142,roof:5074027},{wall:14922657,accent:9259844,roof:6965570},{wall:15521162,accent:8215583,roof:7297588},{wall:12964052,accent:4940139,roof:5003875},{wall:14264415,accent:7160612,roof:6243890},{wall:16052194,accent:8089438,roof:7168599},{wall:13209466,accent:5782068,roof:5521723}];function bo(i){let t=i+1831565813>>>0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}const Qc=[];let M_=1;function nn(i,t,e,n,s,r,a=0){const o=i+r,l=t-r,c=1.5,u=Math.max(5,(l-o-c)/2);for(let f=0;f<2;f++){const p=M_++,d=bo(p*3.1+7),_=bo(p*5.7+13),g=bo(p*7.3+29),m=3+Math.floor(d*3),h=4+(m-1)*2.8+a+Math.floor(_*3)*.25,y=s*(.92+g*.12),b=o+u/2+f*(u+c),x=n>0?e-r-y/2:e+r+y/2,w=Math.floor(_*Gn.length)%Gn.length;Qc.push({x:Number(b.toFixed(2)),z:Number(x.toFixed(2)),w:Number(u.toFixed(2)),d:Number(y.toFixed(2)),h:Number(h.toFixed(2)),rot:n>0?0:Math.PI,floors:m,palette:w,seed:p,shop:g>.62})}}(function(){const t=[[-109.2,-87.8],[-81.6,-58.4],[-53.6,-30.4],[-25.6,-2.7],[2.7,25.6],[30.4,53.6],[58.4,81.6],[87.8,109.2]],e=new Set(["2,1","5,1","2,4","5,4"]);t.forEach(([n,s])=>nn(n,s,-74.4,1,7.2,1.2,.2)),t.forEach(([n,s])=>{nn(n,s,-69.4,-1,8.4,1.1),nn(n,s,-48.6,1,8.4,1.1)}),t.forEach(([n,s],r)=>{e.has(`${r},1`)||(nn(n,s,-43.4,-1,7.2,.95),nn(n,s,-26.6,1,7.2,.95))}),t.forEach(([n,s],r)=>{r===3||r===4||(nn(n,s,-21.4,-1,8.2,1.1,.25),nn(n,s,-.5,1,8.2,1.1),nn(n,s,4.5,-1,6.8,1),nn(n,s,21.4,1,6.8,1))}),t.forEach(([n,s],r)=>{e.has(`${r},4`)||(nn(n,s,26.6,-1,8,1.1),nn(n,s,45.4,1,8,1.1))}),t.forEach(([n,s])=>{nn(n,s,50.6,-1,8,1.1),nn(n,s,69.4,1,8,1.1)}),t.forEach(([n,s])=>{nn(n,s,74.6,-1,8,1.2,.2),nn(n,s,94,1,7.6,1)})})();const S_=[[-5.5,-4.8],[4.8,-4.1],[-7.8,.5],[6.2,0],[-2.8,2.6],[3.4,5.1],[-6,7.8],[5.8,8.4],[.4,9.2],[-3.4,12.4],[4.1,12.7],[-11.4,-3.8],[10.6,-1.6],[10.8,6.9],[1.8,14.4],[-7,14.2],[-18.4,-3.2],[-18.8,4.8],[-16,10.2],[-19,16],[-12.6,16.1],[16.3,-3.2],[19.2,1.4],[15.2,5.2],[19.3,14.8],[11.2,14.8],[10.9,10.2],[13.2,8.2],[22.4,1.8],[22.6,15.6],[-6.4,-6.8],[4.4,-5.2],[10.2,-3.8],[-9.8,9.5],[-23,-5.8],[-23,8.2],[-22.6,19.8],[-23,-12.8],[-22.6,24.8],[22.2,-4.8],[26.6,-3.2],[22.4,8.6],[22.2,20.2]];function y_(){const i=[],t=qi.horizontal,e=qi.vertical;for(const n of t)for(let s=-106;s<=106;s+=6.4)i.push([Number((s+Math.sin((s+n)*.13)*.9).toFixed(2)),Number((n+Math.cos(s*.21)*.45).toFixed(2))]);for(const n of e)for(let s=-86;s<=90;s+=6.4)i.push([Number((n+Math.sin(s*.17)*.45).toFixed(2)),Number((s+Math.cos((n+s)*.11)*.9).toFixed(2))]);for(const[n,s]of Jc)for(let r=0;r<8;r++){const a=r/8*Math.PI*2+.3;i.push([Number((n+Math.cos(a)*7).toFixed(2)),Number((s+Math.sin(a)*5.4).toFixed(2))])}return i}const b_=[...S_,...y_()],vu=new Set,E_=b_.filter(([i,t])=>{const e=`${Math.round(i*2)},${Math.round(t*2)}`;return vu.has(e)?!1:(vu.add(e),!0)}),$e=new U(_u.x,0,_u.z),Eo=new U(xu.x,0,xu.z),tl=new U(So.x,0+So.y,So.z),bc=[],Mf=[],Sf=[];for(const[i,t]of Jc){bc.push({x:i,z:t,r:1.5,n:16});for(const e of[-1,1])for(const n of[-1,1])bc.push({x:i+e*5,z:t+n*3.9,r:.92,n:9}),Sf.push([i+e*6.8,t+n*2.4]);Mf.push([i,t-4.5,0],[i,t+4.5,Math.PI],[i-5.6,t,Math.PI/2],[i+5.6,t,-Math.PI/2])}const w_=[{x:-11.9,z:6.1,r:1.35,n:15},{x:4.8,z:15.9,r:1.15,n:12},{x:-16.6,z:11.8,r:1.1,n:11},...bc],T_=[[-11.7,2.2,Math.PI/2],[12.6,3.7,-Math.PI/2],[12.8,14.2,Math.PI/2],[17.2,7.1,0],[17.2,15.3,Math.PI],...Mf],yf=[[-15.4,-7.6],[15.4,-7.9],[-9.4,14.9],[9.4,14.9],[-20,9.3],[20,13.6],...Sf];qi.vertical.forEach((i,t)=>{qi.horizontal.forEach((e,n)=>{const s=(t+n)%2===0?1:-1,r=t%2===0?1:-1,a=i===0?qi.mainHalfWidth:qi.halfWidth;yf.push([Number((i+s*(a+.75)).toFixed(2)),Number((e+r*(qi.halfWidth+.75)).toFixed(2))])})});const Mu=new Map;function St(i,t={}){const e=Object.keys(t).sort(),n=`${i}|${e.map(r=>`${r}:${t[r]}`).join("|")}`;let s=Mu.get(n);return s||(s=new Re({color:i,roughness:.82,metalness:.02,...t}),Mu.set(n,s)),s}function vn(i,t,e,n=.1,s=3){const r=Math.max(.005,Math.min(n,Math.min(i,t,e)*.45));return new Te(i,t,e,s,r)}function el(i){i.updateMatrixWorld(!0);const t=new le().copy(i.matrixWorld).invert(),e=new Map,n=new le;i.traverse(s=>{if(!s.isMesh||s.isInstancedMesh||s.isSprite)return;for(let c=s;c&&c!==i;c=c.parent)if(c.userData.noMerge)return;if(s.userData.noMerge)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();n.multiplyMatrices(t,s.matrixWorld),r.applyMatrix4(n),r.morphAttributes={},r.groups.length&&r.clearGroups();for(const c of Object.keys(r.attributes))c!=="position"&&c!=="normal"&&c!=="uv"&&r.deleteAttribute(c);const a=Object.keys(r.attributes).sort().join(","),o=`${s.material.uuid}|${a}|${s.castShadow?1:0}${s.receiveShadow?1:0}|${s.renderOrder}`;let l=e.get(o);l||(l={material:s.material,castShadow:s.castShadow,receiveShadow:s.receiveShadow,renderOrder:s.renderOrder,geos:[],objs:[]},e.set(o,l)),l.geos.push(r),l.objs.push(s)});for(const s of e.values()){if(s.objs.length<2){s.geos.forEach(o=>o.dispose());continue}const r=Rr(s.geos,!1);if(!r){s.geos.forEach(o=>o.dispose());continue}for(const o of s.objs)o.parent?.remove(o);const a=new pt(r,s.material);a.castShadow=s.castShadow,a.receiveShadow=s.receiveShadow,a.renderOrder=s.renderOrder,i.add(a),s.geos.forEach(o=>o.dispose())}}function kt(i,t,e,n=0,s=0,r=0,{cast:a=!0,receive:o=!1}={}){const l=new pt(t,e);return l.position.set(n,s,r),l.castShadow=a,l.receiveShadow=o,i.add(l),l}function De(i,t,e,n,s,r,a,o,l={}){return kt(i,new Nn(t,e,n),s,r,a,o,l)}function ee(i,t,e,n,s,r,a,o,l,c={}){return kt(i,vn(t,e,n,s,c.segments??3),r,a,o,l,c)}function A_(){const i=[],t=[];return{circles:i,boxes:t,addCircle(e,n,s){i.push({x:e,z:n,r:s})},addBox(e,n,s,r){t.push({minX:e,maxX:n,minZ:s,maxZ:r})},isFree(e,n,s=.6){if(e<Nt.minX+s||e>Nt.maxX-s||n<Nt.minZ+s||n>Nt.maxZ-s)return!1;for(const r of i){const a=e-r.x,o=n-r.z;if(a*a+o*o<(r.r+s)*(r.r+s))return!1}for(const r of t)if(e>r.minX-s&&e<r.maxX+s&&n>r.minZ-s&&n<r.maxZ+s)return!1;return!0},resolve(e,n){e.x=Math.max(Nt.minX,Math.min(Nt.maxX,e.x)),e.z=Math.max(Nt.minZ,Math.min(Nt.maxZ,e.z));for(let s=0;s<2;s++){for(const r of i){const a=e.x-r.x,o=e.z-r.z,l=r.r+n,c=a*a+o*o;if(c<l*l){const u=Math.sqrt(c)||1e-4;e.x=r.x+a/u*l,e.z=r.z+o/u*l}}for(const r of t){const a=Math.max(r.minX,Math.min(r.maxX,e.x)),o=Math.max(r.minZ,Math.min(r.maxZ,e.z));let l=e.x-a,c=e.z-o;const u=l*l+c*c;if(u<n*n)if(u>1e-6){const f=Math.sqrt(u);e.x=a+l/f*n,e.z=o+c/f*n}else{const f=e.x-r.minX,p=r.maxX-e.x,d=e.z-r.minZ,_=r.maxZ-e.z,g=Math.min(f,p,d,_);g===f?e.x=r.minX-n:g===p?e.x=r.maxX+n:g===d?e.z=r.minZ-n:e.z=r.maxZ+n}}e.x=Math.max(Nt.minX,Math.min(Nt.maxX,e.x)),e.z=Math.max(Nt.minZ,Math.min(Nt.maxZ,e.z))}return e}}}function R_(i,t){const e=new pt(new on(190,36,22),new di({side:ln,depthWrite:!1,fog:!1,uniforms:{top:{value:new Kt(2389736)},mid:{value:new Kt(7324927)},horizon:{value:new Kt(14218239)},low:{value:new Kt(16771002)}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec3 vDir;
        uniform vec3 top;
        uniform vec3 mid;
        uniform vec3 horizon;
        uniform vec3 low;
        void main() {
          float h = normalize(vDir).y;
          vec3 c;
          if (h > 0.0) {
            c = mix(horizon, mid, smoothstep(0.0, 0.24, h));
            c = mix(c, top, smoothstep(0.2, 0.78, h));
          } else {
            c = mix(horizon, low, smoothstep(0.0, -0.32, h));
          }
          gl_FragColor = vec4(c, 1.0);
        }
      `}));e.renderOrder=-10,e.frustumCulled=!1,i.add(e);const n=new ef(new Wc({map:t.sun,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,blending:Po}));return n.position.set(-48,52,-105),n.scale.set(46,46,1),i.add(n),e}function C_(i){const t=new ae({color:16777215,fog:!1,transparent:!0,opacity:.96}),e=new ae({color:14938879,fog:!1,transparent:!0,opacity:.9}),n=new on(1,12,9),s=[],r=[[-78,24,-68,1.5],[-42,27,-82,1.3],[-8,23,-62,1.4],[30,26,-76,1.55],[68,22,-60,1.25],[-96,20,-22,1.15],[-36,24,4,1.35],[44,21,18,1.2],[92,23,-8,1.3],[-64,25,66,1.4],[-12,28,84,1.5],[46,24,72,1.25],[96,22,54,1.2],[4,31,-98,1.65]];for(const[a,o,l,c]of r){const u=new pe;u.position.set(a,o,l);const f=[[-2.6,0,0,2,.85,1.3,e],[-1,.45,.1,2.3,1.15,1.5,t],[1.1,.3,0,2.1,1.05,1.4,t],[2.8,-.05,.1,1.7,.8,1.2,e],[.4,-.25,.7,2.4,.75,1.3,e]];for(const[p,d,_,g,m,h,y]of f){const b=new pt(n,y);b.position.set(p,d,_),b.scale.set(g,m,h),u.add(b)}u.scale.setScalar(c),el(u),i.add(u),s.push({group:u,speed:.25+Math.random()*.35,startX:a})}return s}function P_(i,t){t.grass.repeat.set(96,84);const e=new Re({map:t.grass,roughness:1,metalness:0}),n=kt(i,new Ie(480,420),e,0,0,2,{cast:!1,receive:!0});n.rotation.x=-Math.PI/2;const s=new Re({map:t.pavers,roughness:.95,metalness:0}),r=kt(i,new Ie(he.w,he.d),s,he.x,.03,he.z,{cast:!1,receive:!0});r.rotation.x=-Math.PI/2;const a=St(15127470,{roughness:.9}),o=he.z-he.d/2-.05,l=he.z+he.d/2+.05,c=he.d+.25,u=new pe;De(u,he.w+.4,.1,.26,a,he.x,.05,o,{cast:!1,receive:!0}),De(u,he.w+.4,.1,.26,a,he.x,.05,l,{cast:!1,receive:!0}),De(u,.26,.1,c,a,he.x-he.w/2-.06,.05,he.z,{cast:!1,receive:!0}),De(u,.26,.1,c,a,he.x+he.w/2+.06,.05,he.z,{cast:!1,receive:!0}),el(u),i.add(u);const f=St(13222061,{roughness:.95}),p=St(4608346,{roughness:.96}),d=[],_=[];xr.forEach((G,H)=>{const K=new Ie(G.w+1.8,G.d+1.8);K.rotateX(-Math.PI/2),K.translate(G.x,.018+H*8e-4,G.z),d.push(K.toNonIndexed()),K.dispose();const it=new Ie(G.w,G.d);it.rotateX(-Math.PI/2),it.translate(G.x,.042+H*.001,G.z),_.push(it.toNonIndexed()),it.dispose()});const g=kt(i,Rr(d,!1),f,0,0,0,{cast:!1,receive:!0});g.frustumCulled=!1;const m=kt(i,Rr(_,!1),p,0,0,0,{cast:!1,receive:!0});m.frustumCulled=!1,d.forEach(G=>G.dispose()),_.forEach(G=>G.dispose());const h=new Ie(.16,2.4);h.rotateX(-Math.PI/2);const y=new ae({color:15391142,toneMapped:!1}),b=[],x=(G,H)=>Math.abs(G-he.x)<he.w/2+1&&Math.abs(H-he.z)<he.d/2+1;for(const G of xr)if(G.d>G.w)for(let K=G.z-G.d/2+3;K<G.z+G.d/2-2;K+=7.2)x(G.x,K)||b.push([G.x,.055,K,0]);else if(Math.abs(G.z-2)>.01)for(let K=G.x-G.w/2+3;K<G.x+G.w/2-2;K+=7.2)x(K,G.z)||b.push([K,.055,G.z,Math.PI/2]);if(b.length){const G=new hn(h,y,b.length),H=new be;b.forEach(([K,it,_t,Xt],Tt)=>{H.position.set(K,it,_t),H.rotation.set(0,Xt,0),H.updateMatrix(),G.setMatrixAt(Tt,H.matrix)}),G.instanceMatrix.needsUpdate=!0,G.frustumCulled=!1,i.add(G)}const w=kt(i,new Ie(6.7,6.7),new ae({map:t.medallion,transparent:!0,depthWrite:!1,toneMapped:!1}),0,.06,4,{cast:!1});w.rotation.x=-Math.PI/2,w.renderOrder=1;const T=Nt.maxX*2+56,A=Nt.maxZ+7.6;t.sidewalk.repeat.set(62,1);const R=new Re({map:t.sidewalk,roughness:.95}),M=kt(i,new Ie(T,2.4),R,0,.022,Nt.maxZ+2,{cast:!1,receive:!0});M.rotation.x=-Math.PI/2,De(i,T,.16,.28,St(12893353),0,.08,Nt.maxZ+.85,{cast:!1,receive:!0});const v=St(4015957,{roughness:.96}),I=kt(i,new Ie(T,9.2),v,0,.012,A,{cast:!1});I.rotation.x=-Math.PI/2;const C=new ae({color:15984839,toneMapped:!1}),L=new Ie(2.8,.18);L.rotateX(-Math.PI/2);const F=Math.floor(T/6.2),k=new hn(L,C,F),W=new be;for(let G=0;G<F;G++)W.position.set(-T/2+3.1+G*6.2,.025,A),W.updateMatrix(),k.setMatrixAt(G,W.matrix);k.instanceMatrix.needsUpdate=!0,k.frustumCulled=!1,i.add(k),De(i,T,.14,.22,St(12037786),0,.07,Nt.maxZ+12.5,{cast:!1})}function I_(i){const t=St(16774882,{roughness:.8}),e=new Nn(.16,1,.09),n=Nt.maxZ+.65,s=2.5,r=Nt.minX-.6,a=Nt.maxX+.6,o=[];for(let g=r;g<=-s;g+=.48)o.push(g);for(let g=s;g<=a;g+=.48)o.push(g);const l=new hn(e,t,o.length),c=new be;o.forEach((g,m)=>{c.position.set(g,.56,n),c.updateMatrix(),l.setMatrixAt(m,c.matrix)}),l.castShadow=!0,l.receiveShadow=!0,i.add(l);for(const[g,m]of[[r-.25,-s+.2],[s-.2,a+.25]]){const h=(g+m)/2,y=m-g;De(i,y,.12,.08,t,h,.38,n-.06,{cast:!0}),De(i,y,.12,.08,t,h,.82,n-.06,{cast:!0})}const u=[];for(let g=r-.25;g<-s+.2;g+=4.55)u.push(g);u.push(-s+.2);for(let g=s-.2;g<a+.25;g+=4.55)u.push(g);u.push(a+.25);const f=vn(.26,1.26,.26,.06,2),p=vn(.36,.12,.36,.05,2),d=new hn(f,t,u.length),_=new hn(p,t,u.length);u.forEach((g,m)=>{c.position.set(g,.64,n-.02),c.rotation.set(0,0,0),c.scale.set(1,1,1),c.updateMatrix(),d.setMatrixAt(m,c.matrix),c.position.set(g,1.3,n-.02),c.updateMatrix(),_.setMatrixAt(m,c.matrix)}),d.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,d.castShadow=!0,d.receiveShadow=!0,_.castShadow=!0,i.add(d,_)}function D_(i){const t=St(3379028,{roughness:.95}),e=St(4893025,{roughness:.95}),n=St(2587209,{roughness:.95}),s=Nt.minZ-.85,r=Nt.maxX+.9,a=Nt.maxZ+.85-s,o=(Nt.maxZ+.85+s)/2,l=[],c=7,f=r*2/c;for(let h=0;h<c;h++)l.push([-r+f*(h+.5),s,f+.02,1.5,1.6]);l.push([-r,o,1.5,a,1.5],[r,o,1.5,a,1.5]);const p=new pe;for(const[h,y,b,x,w]of l)ee(p,b,w,x,.3,t,h,w/2,y,{receive:!0,segments:3}),ee(p,b*.94,.2,x*.7,.1,e,h,w+.05,y,{receive:!0,segments:2}),De(p,b*.96,.18,x*.96,n,h,.14,y,{receive:!0,cast:!1});el(p),i.add(p);const d=new qc(.72,1),_=[];for(let h=-r+2.4;h<=r-2.4;h+=4.25)_.push([h,1.42+Math.round(h*7)%5*.012,s]);for(let h=s+3.2;h<=Nt.maxZ+.4;h+=5.3)_.push([-r,1.41+Math.round(h*5)%4*.015,h]),_.push([r,1.43+Math.round(h*3)%4*.015,h]);const g=new hn(d,e,_.length),m=new be;_.forEach(([h,y,b],x)=>{m.position.set(h,y,b),m.scale.set(1.3,.62,1.05),m.rotation.set(0,h*1.7,0),m.updateMatrix(),g.setMatrixAt(x,m.matrix)}),g.instanceMatrix.needsUpdate=!0,g.receiveShadow=!0,i.add(g)}function L_(i,t){const e=w_,n=[[16739194,16765503,16777215,16752451,12616956],[16765503,16743014,16777215,16731533],[10189823,16765503,16743014,16777215],[16743014,16765503,16777215,12616956],[16765503,16739194,16777215,10189823],[16777215,16752451,16739194,16765503]],s=St(9067835,{roughness:1}),r=St(15127986,{roughness:.9}),a=St(4168526,{roughness:.9}),o=new Re({color:16777215,roughness:.65,metalness:0});let l=0;for(const x of e)l+=x.n;const c=new se(.028,.035,.36,6),u=new on(.16,9,7),f=new hn(c,a,l),p=new hn(u,o,l);f.castShadow=!0,p.castShadow=!0;const d=new se(1,1.03,.13,28),_=new $s(1,.085,8,36),g=new hn(d,s,e.length),m=new hn(_,r,e.length);g.receiveShadow=!0,m.castShadow=!0,m.receiveShadow=!0;const h=new be,y=new Kt;let b=0;e.forEach((x,w)=>{const T=n[w%n.length];h.position.set(x.x,.065,x.z),h.rotation.set(0,0,0),h.scale.set(x.r,1,x.r),h.updateMatrix(),g.setMatrixAt(w,h.matrix),h.position.set(x.x,.1,x.z),h.rotation.set(Math.PI/2,0,0),h.scale.set(x.r,x.r,1),h.updateMatrix(),m.setMatrixAt(w,h.matrix);for(let A=0;A<x.n;A++){const R=A/x.n*Math.PI*2+w*.7+A%3*.14,M=x.r*(.22+A*37%10/15),v=x.x+Math.cos(R)*M,I=x.z+Math.sin(R)*M,C=.34+A*13%7*.025;h.position.set(v,.12+C/2,I),h.rotation.set(0,0,0),h.scale.set(1,C/.36,1),h.updateMatrix(),f.setMatrixAt(b,h.matrix),h.position.set(v,.12+C+.06,I),h.rotation.set(A%5*.25,A,0),h.scale.set(1,.82,1),h.updateMatrix(),p.setMatrixAt(b,h.matrix),y.setHex(T[A%T.length]),p.setColorAt(b,y),b++}t.addCircle(x.x,x.z,x.r+.08)}),g.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,p.instanceColor.needsUpdate=!0,i.add(g,m,f,p)}function U_(i,t,e){const n=St(13143122,{roughness:.86}),s=St(10907453,{roughness:.9}),r=St(2181966,{roughness:.55,metalness:.35}),a=[{geo:vn(.12,.76,.62,.04,2),mat:r,forSide:!0,pos:g=>[g*.88,.4,.04],rx:0},{geo:vn(.11,1.02,.12,.04,2),mat:r,forSide:!0,pos:g=>[g*.9,.98,-.35],rx:-.13},{geo:vn(.13,.1,.7,.04,2),mat:r,forSide:!0,pos:g=>[g*.93,1.04,0],rx:0},{geo:vn(.08,.3,.08,.03,2),mat:r,forSide:!0,pos:g=>[g*.93,.91,.27],rx:0},{geo:vn(2.2,.1,.25,.035,2),mat:n,forSide:!1,pos:()=>[0,.8,-.08],rx:0},{geo:vn(2.2,.1,.25,.035,2),mat:n,forSide:!1,pos:()=>[0,.8,.2],rx:0},{geo:vn(2.2,.19,.085,.035,2),mat:s,forSide:!1,pos:()=>[0,1.12,-.36],rx:-.13},{geo:vn(2.2,.19,.085,.035,2),mat:s,forSide:!1,pos:()=>[0,1.4,-.39],rx:-.13}],o=new le,l=new le,c=new ts,u=new ts,f=new Un,p=new U,d=new U(1,1,1),_=a.map(()=>[]);for(const[g,m,h=0]of e){c.setFromEuler(f.set(0,h,0)),o.compose(p.set(g,0,m),c,d),a.forEach((R,M)=>{const v=R.forSide?[-1,1]:[0];for(const I of v){const[C,L,F]=R.pos(I);u.setFromEuler(f.set(R.rx,0,0)),l.compose(p.set(C,L,F),u,d).premultiply(o),_[M].push(l.clone())}});const y=Math.abs(Math.cos(h)),b=Math.abs(Math.sin(h)),x=1.18,w=.5,T=y*x+b*w,A=b*x+y*w;t.addBox(g-T,g+T,m-A,m+A)}a.forEach((g,m)=>{const h=new hn(g.geo,g.mat,_[m].length);_[m].forEach((y,b)=>h.setMatrixAt(b,y)),h.instanceMatrix.needsUpdate=!0,h.castShadow=!0,h.receiveShadow=!1,i.add(h)})}function N_(i,t,e,n){const s=St(1985100,{roughness:.55,metalness:.35}),r=[{geo:new se(.27,.34,.32,12),mat:s,y:.16,cast:!0,rotY:0},{geo:new se(.09,.15,4.5,10),mat:s,y:2.4,cast:!0,rotY:0},{geo:new se(.16,.12,.2,10),mat:s,y:4.62,cast:!0,rotY:0},{geo:vn(.36,.42,.36,.08,2),mat:n,y:4.88,cast:!1,rotY:0},{geo:vn(.52,.1,.52,.04,2),mat:s,y:5.12,cast:!0,rotY:0},{geo:new qs(.4,.32,4),mat:s,y:5.32,cast:!0,rotY:Math.PI/4}],a=new be;for(const o of r){const l=new hn(o.geo,o.mat,e.length);e.forEach(([c,u],f)=>{a.position.set(c,o.y,u),a.rotation.set(0,o.rotY,0),a.scale.set(1,1,1),a.updateMatrix(),l.setMatrixAt(f,a.matrix)}),l.instanceMatrix.needsUpdate=!0,l.castShadow=o.cast,l.receiveShadow=!1,i.add(l)}for(const[o,l]of e)t.addCircle(o,l,.32)}function F_(i,t){const s=new Re({color:3914216,roughness:.16,metalness:.12,transparent:!0,opacity:.9,emissive:745353,emissiveIntensity:.22}),r=St(14274491,{roughness:.92}),a=kt(i,new hi(2.42,2.98,56),r,17.2,.035,11.2,{cast:!1,receive:!0});a.rotation.x=-Math.PI/2;const o=kt(i,new ti(2.46,56),s,17.2,.07,11.2,{cast:!1,receive:!0});o.rotation.x=-Math.PI/2;const l=new Yc(.3,0),c=[St(14208959,{roughness:.95}),St(12892324,{roughness:.95}),St(15130061,{roughness:.95})];for(let b=0;b<18;b++){const x=b/18*Math.PI*2,w=kt(i,l,c[b%3],17.2+Math.cos(x)*2.72,.16,11.2+Math.sin(x)*2.72);w.scale.set(1.25+b%3*.1,.62,.92),w.rotation.set(b*.4,x*1.7,b*.25)}const u=St(4764764,{roughness:.8}),f=[[17.2-1.25,11.2+.75,.42],[17.2+.95,11.2+1.15,.36],[17.2+1.5,11.2-.75,.3],[17.2-.4,11.2-1.3,.34]];for(const[b,x,w]of f){const T=kt(i,new se(w,w,.035,18,1,!1,.3,Math.PI*1.82),u,b,.095,x,{cast:!1});T.rotation.y=b*2.3}const p=kt(i,new on(.14,9,7),St(16748469,{roughness:.6}),17.2-1.2,.19,11.2+.76);p.scale.y=.8;const d=[],_=St(16776693,{roughness:.75}),g=St(16760878,{roughness:.6}),m=St(2372406,{roughness:.4});for(let b=0;b<2;b++){const x=new pe;kt(x,new on(.3,14,10),_,0,.16,0).scale.set(1.35,.9,1);const T=kt(x,new qs(.13,.3,8),_,-.4,.27,0);T.rotation.z=.8,kt(x,new on(.21,14,10),_,.27,.39,0);const A=kt(x,new qs(.085,.22,8),g,.5,.36,0);A.rotation.z=-Math.PI/2;for(const R of[-1,1])kt(x,new on(.03,8,6),m,.35,.45,R*.16,{cast:!1}).scale.set(1,1,.6);x.traverse(R=>{R.isMesh&&(R.castShadow=!1)}),i.add(x),d.push({group:x,phase:b*Math.PI+.4,radius:b===0?1.15:.75,speed:b===0?.22:-.3,cy:.11})}const h=[],y=new ae({color:14087935,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1});for(let b=0;b<5;b++){const x=kt(i,new hi(.16+b*.02,.2+b*.02,20),y,16.599999999999998+b*.3,.085,10.799999999999999+b%2*.5,{cast:!1});x.rotation.x=-Math.PI/2,h.push({mesh:x,phase:b*1.2})}return i.add(new pe),t.addCircle(17.2,11.2,3.02),{water:o,waterMat:s,ducks:d,bubbles:h,center:{x:17.2,z:11.2}}}function z_(i,t,e){const n=[{x:-9.8,y:.26,z:-8.72,color:1998788,rot:.06,fill:!0},{x:-10.98,y:.26,z:-8.66,color:16747069,rot:-.08,fill:!1},{x:-9.82,y:.79,z:-8.74,color:1354138,rot:-.04,fill:!0}],s=new ae({color:668213}),r=[St(16777215,{roughness:.6})];n.forEach((u,f)=>{const p=new pe;p.position.set(u.x,u.y,u.z),p.rotation.y=u.rot;const d=St(u.color,{roughness:.65});ee(p,1.04,.54,.72,.09,d,0,0,0,{segments:3}),De(p,.9,.045,.62,s,0,.265,0,{cast:!1});for(const _ of[-1,1])ee(p,.07,.4,.06,.02,r[0],_*.36,.05,.365,{segments:2});u.fill&&(f===0?["bottle","can","bottle","bottle","can","bottle"]:["can","bottle","can","bottle","bottle","can","can"]).forEach((g,m)=>{const h=Ia(g,.5);h.traverse(x=>{x.isMesh&&(x.castShadow=!1)});const y=m%4,b=Math.floor(m/4);h.position.set(-.38+y*.25,.1+m%2*.02,-.17+b*.24),h.rotation.y=m*.8,p.add(h)}),i.add(p)}),t.addBox(-11.62,-9.22,-9.17,-8.25);const a=new pe;a.position.set(-8.42,0,-8.45),a.rotation.y=.22;const o=kt(a,new Ie(.88,1.1),new ae({map:e.crateSign,side:Ke,toneMapped:!1}),0,.66,.17,{cast:!1});o.rotation.x=-.2;const l=St(15918018,{roughness:.85}),c=ee(a,.08,1.2,.08,.025,l,-.4,.6,.07,{segments:2});c.rotation.x=0,ee(a,.08,1.2,.08,.025,l,.4,.6,.07,{segments:2}),ee(a,.88,.08,.3,.03,l,0,.04,0,{segments:2}),i.add(a),t.addCircle(-8.42,-8.45,.48)}function O_(i,t,e,n){const s=new pe;s.position.set(-13.6,0,-12.4);const r=St(16769700,{roughness:.88}),a=St(1208172,{roughness:.8}),o=St(874587,{roughness:.8}),l=St(16774360,{roughness:.85});ee(s,9.2,6.6,6.2,.22,r,0,3.3,0,{segments:3,receive:!0}),ee(s,9.27,1.28,6.27,.14,a,0,.64,0,{segments:3}),ee(s,9.72,.46,6.72,.14,o,0,6.82,0,{segments:3}),ee(s,9.86,.16,6.86,.06,l,0,6.62,0,{segments:2});const c=kt(s,new Ie(8.66,4.74),new ae({map:n.shopFacade,transparent:!0,toneMapped:!1,depthWrite:!1}),0,3.08,3.156,{cast:!1});c.renderOrder=2,ee(s,8,1.22,.3,.12,St(803912,{roughness:.7}),0,5.99,3.18,{segments:3}),kt(s,new Ie(7.5,1.17),new ae({map:n.shopSign,toneMapped:!1}),0,5.99,3.335,{cast:!1});const u=St(16777215,{map:n.awning,roughness:.86}),f=ee(s,8.86,.15,1.62,.06,u,0,5.25,3.72,{segments:2});f.rotation.x=.3;const p=De(s,8.86,.28,.07,u,0,4.92,4.49);p.rotation.x=0;for(const g of[-4.05,4.05]){const m=kt(s,new se(.035,.035,1.5,8),l,g,5.12,3.75);m.rotation.x=1.15}ee(s,1.45,.68,1.05,.1,St(14147040,{roughness:.6,metalness:.25}),-3.05,7.38,-1.1),De(s,.06,.45,.8,St(9214624,{roughness:.6}),-2.3,7.38,-1.1),kt(s,new se(.36,.36,.55,14),St(12963282,{roughness:.6,metalness:.2}),3.1,7.32,-1.4),De(s,.1,.34,5.4,St(16765503,{roughness:.8}),4.61,1.78,0,{cast:!1});const d=De(s,.08,1.5,2.2,St(2789285,{roughness:.2,metalness:.2,emissive:803416,emissiveIntensity:.3}),4.63,3.55,.3,{cast:!1});De(s,.1,1.66,2.36,l,4.58,3.55,.3,{cast:!1}),d.position.x=4.65,ee(s,2.2,.3,.42,.08,St(3115619,{roughness:.8}),2.15,1.13,3.45);for(let g=0;g<7;g++){const m=kt(s,new on(.14,8,6),St([16739194,16765503,16777215][g%3]),1.35+g*.28,1.36+g%2*.05,3.46+g%2*.06);m.castShadow=!1}i.add(s);const _={minX:-18.3,maxX:-8.95,minZ:-15.55,maxZ:-9.2};t.addBox(_.minX,_.maxX,_.minZ,_.maxZ),e.push(_)}function B_(i,t,e){const n=i/2+.28,s=t/2+.28,r=[-n,0,s,n,0,s,n,e,0,-n,0,s,n,e,0,-n,e,0,n,0,-s,-n,0,-s,-n,e,0,n,0,-s,-n,e,0,n,e,0,-n,0,s,-n,e,0,-n,0,-s,n,0,s,n,0,-s,n,e,0],a=new Qe;return a.setAttribute("position",new Ee(r,3)),a.setAttribute("uv",new Ee(new Float32Array(r.length/3*2),2)),a.computeVertexNormals(),a}function bf(i,t){if(t.index){const e=t.toNonIndexed();t.dispose(),i.push(e)}else i.push(t)}function Gi(i,t,e,n,s,r,a,o=0,l=0,c=0){const u=new Nn(t,e,n);(o||l||c)&&u.applyMatrix4(new le().makeRotationFromEuler(new Un(o,l,c))),u.translate(s,r,a),bf(i,u)}function k_(i,t,e){const n=Gn.map(()=>[]),s=Gn.map(()=>[]),r=Gn.map(()=>[]),a=Gn.map(R=>St(R.wall,{roughness:.9})),o=Gn.map(R=>St(R.accent,{roughness:.86})),l=Gn.map(R=>St(R.roof,{roughness:.86,side:Ke})),c=[],u=[],f=[],p=[],d=new be,_=[11131112,16769696,8830420,16764787,10408675,16771517],g=new Kt,m=16181970;function h(R,M,v,I,C,L){d.position.set(R,M,v),d.rotation.set(0,0,0),d.scale.set(I+.26,C+.28,.12),d.updateMatrix(),c.push(d.matrix.clone()),d.position.set(R,M,v+.03),d.scale.set(I,C,.14),d.updateMatrix(),u.push(d.matrix.clone()),g.setHex(L),f.push(g.clone())}for(const R of Qc){const M=Math.max(0,Math.min(Gn.length-1,R.palette)),v=n[M],I=s[M],C=r[M],{x:L,z:F,w:k,d:W,h:G,floors:H,seed:K}=R,it=R.rot===0?1:-1;Gi(v,k,G,W,L,G/2,F),Gi(I,k+.14,1.05,W+.14,L,.52,F),Gi(I,k+.34,.3,W+.34,L,G+.14,F);const _t=1.4+K%3*.22,Xt=B_(k,W,_t);Xt.translate(L,G+.28,F),bf(C,Xt);const Tt=L+(K*7%5/5-.5)*k*.55,Et=F+(K%2===0?1:-1)*W*.18;Gi(C,.56,1.35,.56,Tt,G+.28+_t*.62,Et),Gi(C,.74,.16,.74,Tt,G+.28+_t*.62+.72,Et);const xt=Math.max(2,Math.min(5,Math.floor((k-1.4)/1.8))),X=(k-1.7)/xt,$=-((k-1.7)/2)+X*.5,ct=Math.max(1,H-1),ut=(G-3.5)/ct,gt=Math.min(1.55,ut*.56),Ht=K%xt;for(let D=0;D<2;D++){const Jt=D===0?it:-it,Ct=F+Jt*(W/2),Dt=D===0;for(let ft=0;ft<xt;ft++){const ce=L+$+ft*X,vt=_[(K*3+ft*5+D*7+M)%_.length];if(Dt&&ft===Ht)d.position.set(ce,1.12,Ct+Jt*.04),d.rotation.set(0,0,0),d.scale.set(.92,2.05,.16),d.updateMatrix(),p.push(d.matrix.clone()),d.position.set(ce,1.16,Ct+Jt*.02),d.scale.set(.92+.26,2.05+.28,.12),d.updateMatrix(),c.push(d.matrix.clone());else{const Vt=R.shop&&Dt?1.72:1.55;h(ce,1.86,Ct+Jt*.03,1.08,Vt,vt)}}for(let ft=1;ft<H;ft++){const ce=3.05+(ft-.5)*ut;for(let vt=0;vt<xt;vt++){const Vt=L+$+vt*X,ze=_[(K*5+ft*7+vt*3+D+M)%_.length];h(Vt,ce,Ct+Jt*.03,1,gt,ze)}}}if(R.shop){const D=F+it*(W/2+.62);Gi(I,k*.78,.16,1.22,L,3.02,D,it*.26,0,0),Gi(C,k*.7,.46,.14,L,3.56,F+it*(W/2+.09))}const oe={minX:L-k/2,maxX:L+k/2,minZ:F-W/2,maxZ:F+W/2};t.addBox(oe.minX,oe.maxX,oe.minZ,oe.maxZ),e.push(oe)}const y=(R,M)=>{if(!R.length)return;const v=Rr(R,!1);if(R.forEach(C=>C.dispose()),!v)return;const I=new pt(v,M);I.castShadow=!0,I.receiveShadow=!0,i.add(I)};n.forEach((R,M)=>y(R,a[M])),s.forEach((R,M)=>y(R,o[M])),r.forEach((R,M)=>y(R,l[M]));const b=new Nn(1,1,1),x=new Re({color:m,roughness:.72}),w=new Re({color:16777215,roughness:.22,metalness:.16,emissive:2367513,emissiveIntensity:.18}),T=new Re({color:7028524,roughness:.7}),A=(R,M,v=null,I=!1)=>{if(!M.length)return;const C=new hn(b,R,M.length);M.forEach((L,F)=>{C.setMatrixAt(F,L),v&&C.setColorAt(F,v[F])}),C.instanceMatrix.needsUpdate=!0,v&&C.instanceColor&&(C.instanceColor.needsUpdate=!0),C.castShadow=I,C.receiveShadow=!0,C.frustumCulled=!1,i.add(C)};A(x,c),A(w,u,f),A(T,p)}function G_(i){const t=new on(1,22,14),e=[[-110,-5,-128,58,18,24,7126136],[-20,-4.5,-136,68,20,26,6271347],[86,-5,-126,58,18,24,7652223],[155,-4,-10,36,15,52,6534517],[-155,-4,12,36,15,52,6928504],[40,-4,142,72,17,30,7388796],[-70,-4,138,56,15,26,6731639]];for(const[n,s,r,a,o,l,c]of e)kt(i,t,St(c,{roughness:1}),n,s,r,{cast:!1}).scale.set(a,o,l)}function ws(i,{vehicle:t="car",color:e=16765503,x:n=0,z:s=25,velocity:r=6}){const a=new pe;a.position.set(n,.02,s),a.rotation.y=r>=0?0:Math.PI;const o=St(e,{roughness:.5,metalness:.2}),l=St(2311770,{roughness:.18,metalness:.35,emissive:798271,emissiveIntensity:.3}),c=St(2107181,{roughness:.8}),u=new ae({color:16774072,toneMapped:!1}),f=new ae({color:16735562,toneMapped:!1}),p=new se(.38,.38,.26,14);let d=3.1;t==="van"?(d=3.9,ee(a,d,1.15,1.72,.28,o,0,.98,0,{cast:!1,segments:2}),ee(a,d*.82,.78,1.64,.24,o,-.18,1.76,0,{cast:!1,segments:2}),ee(a,1.05,.56,1.68,.16,l,1.12,1.78,0,{cast:!1,segments:2}),De(a,.08,.56,1.3,l,-.95,1.8,0,{cast:!1}),ee(a,d*.86,.12,1.6,.05,St(16777215,{roughness:.6}),-.18,2.16,0,{cast:!1,segments:2})):(ee(a,d,.72,1.62,.3,o,0,.86,0,{cast:!1,segments:3}),ee(a,1.72,.64,1.4,.28,o,-.16,1.42,0,{cast:!1,segments:3}),ee(a,1.5,.44,1.44,.16,l,-.12,1.46,0,{cast:!1,segments:2}),De(a,.12,.08,1.46,o,2,.48,0,{cast:!1}));const _=d*.31;for(const g of[-_,_])for(const m of[-.82,.82]){const h=kt(a,p,c,g,.4,m,{cast:!1});h.rotation.x=Math.PI/2;const y=kt(a,new se(.17,.17,.28,12),St(13358040,{roughness:.4,metalness:.5}),g,.4,m,{cast:!1});y.rotation.x=Math.PI/2}for(const g of[-.52,.52])De(a,.08,.2,.32,u,d/2+.02,.9,g,{cast:!1}),De(a,.08,.18,.28,f,-d/2-.02,.9,g,{cast:!1});return a.traverse(g=>{g.isMesh&&(g.castShadow=!1,g.receiveShadow=!1)}),i.add(a),{group:a,velocity:r}}function H_(i){return[ws(i,{vehicle:"van",color:16765503,x:-38,z:-23.2,velocity:-6.2}),ws(i,{vehicle:"car",color:5086967,x:24,z:-24.8,velocity:6.8}),ws(i,{vehicle:"car",color:16743014,x:10,z:23.2,velocity:-7.4}),ws(i,{vehicle:"car",color:1684387,x:66,z:24.8,velocity:6}),ws(i,{vehicle:"van",color:16752451,x:-72,z:47.2,velocity:-5.4}),ws(i,{vehicle:"car",color:12616956,x:18,z:48.8,velocity:7.1})]}function Ef(i,t,e,n,s,r){const a=new pe;a.position.set(t,.075,e);const o=_=>new ae({color:n,transparent:!0,opacity:_,side:Ke,depthWrite:!1,toneMapped:!1}),l=o(.9),c=o(.35),u=o(.7),f=kt(a,new hi(s-.15,s,64),l,0,0,0,{cast:!1});f.rotation.x=-Math.PI/2;const p=kt(a,new hi(s-.34,s-.29,64),c,0,.001,0,{cast:!1});p.rotation.x=-Math.PI/2;const d=kt(a,new hi(r-.06,r,64),u,0,.002,0,{cast:!1});d.rotation.x=-Math.PI/2;for(let _=0;_<4;_++){const g=kt(a,new Ie(.1,.24),l,0,.003,0,{cast:!1}),m=_*Math.PI/2;g.position.set(Math.sin(m)*(s+.18),.003,Math.cos(m)*(s+.18)),g.rotation.set(-Math.PI/2,0,-m)}return a.renderOrder=3,a.traverse(_=>{_.isMesh&&(_.renderOrder=3)}),i.add(a),{group:a,outerMat:l,middleMat:c,innerMat:u,ringOuter:f,ringInner:d,outer:s}}function V_(i,t,e,n){const s=new pe;s.name="kauciomat",s.position.copy($e);const r=St(1009772,{roughness:.48,metalness:.14}),a=St(673355,{roughness:.55,metalness:.12}),o=St(9171165,{roughness:.42,metalness:.1}),l=St(16763962,{roughness:.36,metalness:.25}),c=St(13169212,{emissive:9423880,emissiveIntensity:.7,roughness:.4}),u=St(7599330,{emissive:4516564,emissiveIntensity:1.3,roughness:.35}),f=new ae({color:203292,toneMapped:!1});ee(s,4.6,.54,2.4,.14,a,0,.27,0,{segments:3,receive:!0}),ee(s,3.9,4.5,1.8,.26,r,0,2.7,0,{segments:4}),ee(s,4.2,.26,2.05,.12,a,0,5.06,0,{segments:3});for(const L of[-1,1])ee(s,.34,4.2,.46,.12,o,L*1.72,2.7,.86,{segments:3}),De(s,.065,3.05,.05,u,L*1.72,2.82,1.1,{cast:!1});for(const L of[-1,1]){for(let F=0;F<3;F++)De(s,.05,.11,.95,a,L*1.958,1.45+F*.24,-.25,{cast:!1});De(s,.05,2.7,.2,l,L*1.96,2.55,.4,{cast:!1})}ee(s,3.25,1.47,.12,.08,a,0,3.86,.9,{segments:3});const p=x_(8),d=kt(s,new Ie(3.04,1.25),new ae({map:p.texture,toneMapped:!1}),0,3.86,.968,{cast:!1});d.renderOrder=2;const _=kt(s,new ti(.82,40),St(539455,{roughness:.55}),0,2.06,.907,{cast:!1}),g=kt(s,new ti(.42,36),f,0,2.06,.912,{cast:!1}),m=new Re({color:13169212,emissive:10214412,emissiveIntensity:1,roughness:.35,metalness:.1}),h=kt(s,new $s(.53,.105,14,44),m,0,2.06,.955);h.name="intake-ring";const y=kt(s,new $s(.69,.026,10,48),new Re({color:9171165,emissive:3726533,emissiveIntensity:.9,roughness:.4}),0,2.06,.92,{cast:!1});_.position.z=.907,g.position.z=.913;for(let L=0;L<8;L++){const F=L/8*Math.PI*2+Math.PI/8;kt(s,new ti(.045,10),new ae({color:13169212,toneMapped:!1}),Math.cos(F)*.74,2.06+Math.sin(F)*.74,.925,{cast:!1})}ee(s,1.3,.2,.42,.07,a,0,1.5,1,{segments:3}),ee(s,1.1,.05,.3,.025,o,0,1.615,1.01,{segments:2});const b=(()=>{const L=document.createElement("canvas");L.width=768,L.height=150;const F=L.getContext("2d");F.clearRect(0,0,768,150),F.fillStyle="#0a464b",X_(F,4,4,760,142,34),F.fill(),F.fillStyle="#d9fbf3",F.font='900 62px "DejaVu Sans", Arial, sans-serif',F.textAlign="center",F.textBaseline="middle",F.fillText("BUTELKA  •  PUSZKA",384,76);const k=new Dr(L);return k.colorSpace=We,k.anisotropy=8,k})();kt(s,new Ie(1.78,.35),new ae({map:b,transparent:!0,toneMapped:!1}),0,1.2,.91,{cast:!1}),ee(s,3.86,.74,.36,.12,l,0,5.44,.7,{segments:3}),kt(s,new Ie(3.62,.64),new ae({map:n.header,toneMapped:!1}),0,5.44,.886,{cast:!1});for(const L of[-1,1])kt(s,new on(.09,12,10),c,L*1.96,5.44,.74,{cast:!1});const x=new pe;x.position.set(0,6.4,.18);const w=new ae({map:n.coin,toneMapped:!1}),T=[l,w,w],A=new pt(new se(.55,.55,.17,40),T);A.rotation.x=Math.PI/2,A.castShadow=!0,x.add(A),s.add(x),kt(s,new se(.2,.28,.16,14),l,0,5.86,.18);for(const L of[-1,1]){const F=kt(s,new se(.13,.13,.05,16),l,L*1.72,4.95,1.09,{cast:!1});F.rotation.x=Math.PI/2}i.add(s);const R=Ef(i,Ls.x,Ls.z,13169212,1.22,.86),M=new af(8320482,5,9,2);M.position.set($e.x,3.3,$e.z+2.2),i.add(M);const v={minX:-2.3,maxX:2.3,minZ:-10.45,maxZ:-8};t.addBox(v.minX,v.maxX,v.minZ,v.maxZ),e.push(v);let I={perItem:50,status:"idle",amount:0,count:0,lastTotal:0};return{group:s,pad:R,ring:h,ringMat:m,ringThin:y,coinGroup:x,light:M,screen:p,pulse:0,lastPayload:I,setScreen(L){I={...I,...L},p.draw(I)},refresh(){p.draw(I)}}}function W_(i,t,e,n){const s=new pe;s.name="ulepszarnia",s.position.copy(Eo);const r=St(16751407,{roughness:.55,metalness:.05}),a=St(14249746,{roughness:.65}),o=St(1195843,{roughness:.6,metalness:.1}),l=St(16774878,{roughness:.78}),c=St(13169212,{roughness:.4,emissive:8896264,emissiveIntensity:.45}),u=St(16763962,{roughness:.36,metalness:.25});ee(s,2.95,.42,1.52,.12,o,0,.21,0,{segments:3,receive:!0}),ee(s,2.5,3.1,1.2,.24,r,0,2,0,{segments:4}),ee(s,2.38,.28,1.2,.1,a,0,.58,0,{segments:3});for(const m of[-1,1])ee(s,.2,2.95,.2,.07,l,m*1.1,2.06,.54,{segments:3});ee(s,2.24,2,.1,.1,l,0,1.96,.585,{segments:3}),kt(s,new Ie(2.08,1.84),new ae({map:n.kioskPoster,toneMapped:!1}),0,1.96,.638,{cast:!1}),ee(s,2.72,.68,.28,.12,l,0,3.58,.5,{segments:3}),kt(s,new Ie(2.52,.6),new ae({map:n.kioskHeader,toneMapped:!1}),0,3.58,.648,{cast:!1});for(const m of[-1,1])De(s,.05,.9,.6,a,m*1.258,2.2,-.05,{cast:!1}),kt(s,new se(.22,.22,.06,20),u,m*1.25,3.05,-.05,{cast:!1}).rotation.z=Math.PI/2;const f=new pe;f.position.set(0,4.08,.05),ee(f,.27,.55,.27,.08,c,0,.28,0,{segments:3});const p=kt(f,new qs(.38,.46,4),c,0,.79,0);p.rotation.y=Math.PI/4,s.add(f),i.add(s);const d=Ef(i,Us.x,Us.z,16756782,1.08,.76),_=new af(16758090,4,7,2);_.position.set(Eo.x,2.8,Eo.z+1.9),i.add(_);const g={minX:6.78,maxX:9.62,minZ:-7.86,maxZ:-6.42};return t.addBox(g.minX,g.maxX,g.minZ,g.maxZ),e.push(g),{group:s,pad:d,arrow:f,light:_}}function X_(i,t,e,n,s,r){const a=Math.min(r,n/2,s/2);i.beginPath(),i.moveTo(t+a,e),i.arcTo(t+n,e,t+n,e+s,a),i.arcTo(t+n,e+s,t,e+s,a),i.arcTo(t,e+s,t,e,a),i.arcTo(t,e,t+n,e,a),i.closePath()}function Y_(i){const t=new Jg({canvas:i,antialias:!0,powerPreference:"high-performance"});t.setClearColor(10148351,1),t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),t.outputColorSpace=We,t.toneMapping=Uu,t.toneMappingExposure=1.06,t.shadowMap.enabled=!0,t.shadowMap.type=Du;const e=new id;e.fog=new Vc(12707839,54,155);const n=new Sn(52,1,.1,360),s=Math.min(8,t.capabilities.getMaxAnisotropy()),r=v_(s),a=A_(),o=[],l=new hd(14480639,9421677,1.02);e.add(l);const c=new Vl(16773328,2.5);c.position.set(-22,34,24),c.target.position.set(0,0,0),c.castShadow=!0,c.shadow.mapSize.set(2048,2048),c.shadow.camera.left=-39,c.shadow.camera.right=39,c.shadow.camera.top=39,c.shadow.camera.bottom=-39,c.shadow.camera.near=4,c.shadow.camera.far=104,c.shadow.bias=-4e-4,c.shadow.normalBias=.035,e.add(c,c.target);const u=new Vl(11132159,.32);u.position.set(14,12,-18),e.add(u),R_(e,r);const f=C_(e);P_(e,r),I_(e),D_(e),k_(e,a,o),L_(e,a),U_(e,a,T_);const p=new Re({color:16773823,emissive:16764514,emissiveIntensity:1.15,roughness:.4});N_(e,a,yf,p);const d=F_(e,a);z_(e,a,r),O_(e,a,o,r),G_(e);const _=H_(e),g=V_(e,a,o,r),m=W_(e,a,o,r),h=E_.map(([w,T])=>({x:w,z:T})).filter(w=>a.isFree(w.x,w.z,.7));function y(w,T,A={}){const{machineActive:R=!1,kioskActive:M=!1}=A;for(const C of f)C.group.position.x+=C.speed*T,C.group.position.x>Nt.maxX+10&&(C.group.position.x=Nt.minX-10);g.coinGroup.rotation.y=Math.sin(w*.85)*.62,g.coinGroup.position.y=6.4+Math.sin(w*1.8)*.05,g.pulse=Math.max(0,g.pulse-T*1.35);const v=.5+.5*Math.sin(w*4.2);g.ringMat.emissiveIntensity=.85+v*.35+g.pulse*2.6,g.ring.scale.setScalar(1+v*.035+g.pulse*.1),g.ringThin.rotation.z=w*.5,g.light.intensity=4.2+g.pulse*22+v*.8;const I=(C,L,F)=>{const k=.5+.5*Math.sin(w*3.2+F);C.outerMat.opacity=(L?.95:.62)+k*.12,C.middleMat.opacity=L?.58:.28,C.innerMat.opacity=L?.88:.5,C.group.scale.setScalar((L?1.05:1)+k*.03)};I(g.pad,R,0),I(m.pad,M,1.3),m.arrow.position.y=4.08+Math.sin(w*2.7)*.11,m.arrow.rotation.y=w*.9,m.light.intensity=3.4+(M?2.6:0)+Math.sin(w*2.2)*.35,d.water.position.y=.07+Math.sin(w*1.4)*.008;for(const C of d.ducks){const L=C.phase+w*C.speed,F=d.center.x+Math.cos(L)*C.radius,k=d.center.z+Math.sin(L)*C.radius*.78;C.group.position.set(F,C.cy+Math.sin(w*2.4+C.phase)*.025,k);const W=-Math.sin(L)*C.radius*C.speed,G=Math.cos(L)*C.radius*.78*C.speed;C.group.rotation.y=Math.atan2(-G,W)}for(const C of d.bubbles){const L=.5+.5*Math.sin(w*1.7+C.phase);C.mesh.scale.setScalar(.7+L*.55)}for(const C of _)C.group.position.x+=C.velocity*T,C.group.position.x>Nt.maxX+8&&(C.group.position.x=Nt.minX-8),C.group.position.x<Nt.minX-8&&(C.group.position.x=Nt.maxX+8)}function b(w,T){t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),t.setSize(w,T,!1),n.aspect=w/T,n.updateProjectionMatrix()}function x(w,T,A=.45){for(const R of o)if(w>R.minX-A&&w<R.maxX+A&&T>R.minZ-A&&T<R.maxZ+A)return!0;return!1}return{renderer:t,scene:e,camera:n,textures:r,clouds:f,pond:d,traffic:_,machine:g,kiosk:m,spawnPoints:h,cameraBlockers:o,isFree:(w,T,A=.6)=>a.isFree(w,T,A),resolveCollisions:(w,T)=>a.resolve(w,T),cameraBlockedAt:x,updateEnvironment:y,resize:b}}function xn(i,t={}){return new Re({color:i,roughness:.72,metalness:.02,...t})}function q_(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.clearRect(0,0,256,256),t.fillStyle="#c8f23c",t.beginPath(),t.arc(128,128,118,0,Math.PI*2),t.fill(),t.strokeStyle="#0b4a4f",t.lineWidth=14,t.lineCap="round",t.lineJoin="round";for(let n=0;n<3;n++)t.save(),t.translate(128,132),t.rotate(n*Math.PI*2/3+Math.PI/6),t.beginPath(),t.moveTo(-42,34),t.lineTo(-8,-48),t.lineTo(38,-36),t.stroke(),t.fillStyle="#0b4a4f",t.beginPath(),t.moveTo(25,-64),t.lineTo(66,-28),t.lineTo(20,-12),t.closePath(),t.fill(),t.restore();t.fillStyle="#0b4a4f",t.beginPath(),t.arc(128,132,17,0,Math.PI*2),t.fill();const e=new Dr(i);return e.colorSpace=We,e.anisotropy=4,e}function Su(i){let t;i<=1?t=1:i<=2||i<=4?t=2:i<=9?t=3:i<=12?t=4:t=5;const e=Math.ceil(i/t);return{cols:t,rows:e,spacingX:.255,spacingZ:.2,packW:Math.max(1.22,t*.255+.3),packD:Math.max(.56,e*.2+.26)}}function $_(i){const t={hoodie:xn(1353879),hoodieDark:xn(752754),pants:xn(2506603),shoe:xn(16775402),sole:xn(15919055),accent:xn(13169212),skin:xn(16765092,{roughness:.62}),hair:xn(4926752,{roughness:.85}),eye:xn(1844521,{roughness:.35}),white:xn(16777215,{roughness:.25}),blush:new ae({color:16747130,transparent:!0,opacity:.55}),pack:xn(877160,{roughness:.6}),packDark:xn(542540,{roughness:.65}),gold:xn(16763709,{metalness:.35,roughness:.32}),smile:new ae({color:5974815}),packOpening:new ae({color:339763}),badge:new ae({map:q_(),transparent:!0})},e=new pe;e.name="player";const n=new pe;e.add(n);const s=new pt(new Te(1.26,1.42,.72,4,.14),t.hoodie);s.position.y=1.95,n.add(s);const r=new pt(new Te(.74,.34,.1,3,.05),t.hoodieDark);r.position.set(0,1.72,.35),n.add(r);const a=new pt(new Nn(.035,1.16,.025),t.accent);a.position.set(0,2.03,.37),n.add(a);for(const Tt of[-1,1]){const Et=new pt(new se(.022,.022,.28,8),t.white);Et.position.set(Tt*.16,2.47,.38),Et.rotation.z=Tt*.12,n.add(Et);const xt=new pt(new se(.036,.036,.06,10),t.accent);xt.position.set(Tt*.175,2.32,.38),n.add(xt)}const o=new pt(new se(.16,.16,.04,24),t.gold);o.rotation.x=Math.PI/2,o.position.set(.43,2.26,.375),n.add(o);const l=new pt(new se(.085,.085,.05,20),t.hoodieDark);l.rotation.x=Math.PI/2,l.position.set(.43,2.26,.385),n.add(l);const c=new Te(.46,1.22,.56,3,.14),u=new Te(.4,.32,.48,3,.1),f=new Te(.48,.12,.58,2,.045);function p(Tt){const Et=new pe;Et.position.set(Tt*.85,2.56,0);const xt=new pt(c,t.hoodie);xt.position.y=-.57;const X=new pt(f,t.hoodieDark);X.position.y=-1.05;const $=new pt(u,t.skin);return $.position.y=-1.24,Et.add(xt,X,$),Et.rotation.z=Tt*.07,n.add(Et),Et}const d=p(-1),_=p(1),g=new Te(.5,1.12,.6,3,.12),m=new Te(.54,.26,.78,3,.1),h=new Te(.56,.08,.8,2,.035),y=new Nn(.56,.07,.12);function b(Tt){const Et=new pe;Et.position.set(Tt*.335,1.3,0);const xt=new pt(g,t.pants);xt.position.y=-.56;const X=new pt(m,t.shoe);X.position.set(0,-1.12,.08);const $=new pt(h,t.sole);$.position.set(0,-1.245,.09);const ct=new pt(y,t.accent);return ct.position.set(0,-1.07,.26),Et.add(xt,X,$,ct),n.add(Et),Et}const x=b(-1),w=b(1),T=new pe;T.position.y=3.2,n.add(T);const A=new pt(new Te(1,.95,.94,4,.18),t.skin);T.add(A);const R=new pt(new Te(1.06,.3,.98,3,.12),t.hair);R.position.set(0,.385,-.02),T.add(R);const M=new pt(new Te(1.04,.52,.24,3,.1),t.hair);M.position.set(0,.17,-.4),T.add(M);const v=new pt(new Te(.5,.2,.22,2,.08),t.hair);v.position.set(-.14,.37,.4),v.rotation.z=.12,T.add(v);for(const Tt of[-1,1]){const Et=new pt(new Te(.1,.34,.42,2,.04),t.hair);Et.position.set(Tt*.49,.15,-.07),T.add(Et);const xt=new pt(new on(.085,14,12),t.eye);xt.scale.set(1,1.35,.6),xt.position.set(Tt*.22,.05,.462),T.add(xt);const X=new pt(new on(.026,10,8),t.white);X.position.set(Tt*.195,.095,.513),T.add(X);const $=new pt(new ti(.075,16),t.blush);$.scale.y=.6,$.position.set(Tt*.345,-.045,.472),T.add($)}const I=new pt(new $s(.13,.028,8,22,Math.PI),t.smile);I.rotation.z=Math.PI,I.position.set(0,-.035,.478),T.add(I);const C=new pe;n.add(C);const L=new pe;C.add(L);let F={capacity:1,...Su(1),centerZ:-.365-.56/2},k=0;function W(Tt,Et=[]){for(;C.children.length;){const Ct=C.children[0];C.remove(Ct),Ct!==L&&Ct.geometry?.dispose?.()}for(;L.children.length;)L.remove(L.children[0]);const xt=Su(Tt),X=-.365-xt.packD/2;F={capacity:Tt,...xt,centerZ:X};const $=1.12,ct=2.72-$/2,ut=X-xt.packD/2,gt=new pt(new Te(xt.packW,$,xt.packD,4,.16),t.pack);gt.position.set(0,ct,X),gt.castShadow=!0,C.add(gt);const Ht=new pt(new Ie(xt.packW*.84,xt.packD*.8),t.packOpening);Ht.rotation.x=-Math.PI/2,Ht.position.set(0,2.725,X),C.add(Ht);const oe=new pt(new Te(xt.packW*.64,.42,.12,3,.055),t.packDark);oe.position.set(0,1.93,ut-.045),oe.castShadow=!0,C.add(oe);const D=new pt(new Te(xt.packW*.64,.065,.04,2,.02),t.accent);D.position.set(0,2.07,ut-.11),C.add(D);const Jt=new pt(new ti(.185,28),t.badge);Jt.position.set(0,2.48,ut-.012),Jt.rotation.y=Math.PI,C.add(Jt);for(const Ct of[-1,1]){const Dt=new pt(new Te(.11,.16,.06,2,.02),t.accent);Dt.position.set(Ct*xt.packW*.34,2.62,ut-.025),C.add(Dt)}C.add(L),H(Et,-1)}function G(Tt){const{cols:Et,rows:xt,spacingX:X,spacingZ:$,centerZ:ct}=F,ut=Math.floor(Tt/Et),gt=Tt%Et,Ht=ut===xt-1?F.capacity-Et*(xt-1):Et,oe=(gt-(Ht-1)/2)*X,D=ct-F.packD/2+.2+ut*$;return{x:oe,z:D}}function H(Tt=[],Et=-1){for(;L.children.length;)L.remove(L.children[0]);Tt.forEach((xt,X)=>{const ct=String(xt).startsWith("bottle")?.64:.74,ut=t_(xt,ct);ut.traverse(oe=>{oe.castShadow=!1});const{x:gt,z:Ht}=G(X);ut.position.set(gt,2.545,Ht),ut.rotation.y=(X%2===0?1:-1)*.45,ut.userData.targetScale=ct,ut.userData.popAt=X===Et?k:-10,X===Et&&ut.scale.setScalar(.001),L.add(ut)})}n.traverse(Tt=>{Tt.isMesh&&(Tt.castShadow=!0)}),i.add(e);const K=new ae({color:1260591,transparent:!0,opacity:.24,depthWrite:!1}),it=new pt(new ti(.86,28),K);it.rotation.x=-Math.PI/2,it.position.y=.035,it.renderOrder=1,i.add(it);const _t={cycle:0,moveBlend:0};function Xt(Tt,Et,{moving:xt=!1,speed:X=0,grounded:$=!0}={}){k+=Tt;const ct=xt&&$?1:0;_t.moveBlend+=(ct-_t.moveBlend)*Math.min(1,Tt*11),xt&&(_t.cycle+=Tt*X*1.72);const ut=_t.moveBlend,gt=Math.sin(_t.cycle)*ut;x.rotation.x=gt*.86,w.rotation.x=-gt*.86,d.rotation.x=-gt*.7,_.rotation.x=gt*.7;const Ht=Math.sin(Et*2.1)*(1-ut);d.rotation.z=-.07-Ht*.025,_.rotation.z=.07+Math.sin(Et*2.1+.4)*.025*(1-ut),$||(x.rotation.x=-.42,w.rotation.x=.34,d.rotation.x=-.85,_.rotation.x=-.85,d.rotation.z=-.34,_.rotation.z=.34),n.position.y=Math.abs(Math.sin(_t.cycle))*.075*ut+Math.sin(Et*2.2)*.022*(1-ut),n.rotation.x=.06*ut,n.rotation.z=Math.sin(_t.cycle)*.025*ut,C.rotation.z=-Math.sin(_t.cycle)*.035*ut,T.rotation.y=Math.sin(Et*.65)*.09*(1-ut),T.rotation.z=Math.sin(Et*1.15)*.02;for(const Jt of L.children){const Ct=k-Jt.userData.popAt,Dt=Jt.userData.targetScale||.65;if(!(Ct<0))if(Ct<.3){const ft=Ct/.3,ce=1.70158,Vt=1+(ce+1)*Math.pow(ft-1,3)+ce*Math.pow(ft-1,2);Jt.scale.setScalar(Math.max(.001,Dt*(.25+.75*Vt)*Math.min(1,.3+ft*2.4)))}else Jt.scale.setScalar(Dt)}it.position.x=e.position.x,it.position.z=e.position.z;const oe=Math.max(0,e.position.y),D=Math.max(.62,1-oe*.16);it.scale.setScalar(D),K.opacity=Math.max(.08,.24-oe*.06)}return W(1,[]),{root:e,rig:n,packGroup:C,packItems:L,blob:it,setBag:H,rebuildPack:W,update:Xt}}function bi(i,t={}){return new Re({color:i,roughness:.55,metalness:.12,...t})}function Z_(i){const t=new pe;t.name="robot-sprzatajacy",t.visible=!1;const e=new pe;t.add(e);const n=bi(1484951),s=bi(749419),r=bi(16775142,{roughness:.45}),a=bi(2372666,{roughness:.7}),o=bi(13169212,{emissive:9359112,emissiveIntensity:.9,roughness:.35}),l=bi(16763709,{metalness:.55,roughness:.28}),c=new ae({color:10484976,toneMapped:!1}),u=new ae({color:9171165,transparent:!0,opacity:.34,depthWrite:!1,side:Ke,toneMapped:!1}),f=new pt(new Te(.94,.28,.78,3,.11),s);f.position.y=.34,e.add(f);const p=new pt(new Te(1,.5,.82,4,.2),n);p.position.y=.66,e.add(p);const d=new pt(new Te(1.02,.12,.84,2,.05),o);d.position.y=.66,e.add(d);const _=new pe;_.position.set(0,1.08,.05);const g=new pt(new Te(.72,.5,.64,4,.17),r);_.add(g);const m=new pt(new Te(.56,.22,.1,3,.08),a);m.position.set(0,.03,.3),_.add(m);for(const C of[-1,1]){const L=new pt(new ti(.055,14),c);L.position.set(C*.14,.03,.358),_.add(L)}const h=new pt(new se(.025,.025,.34,8),a);h.position.set(.2,.38,0),_.add(h);const y=new pt(new on(.075,12,10),o);y.position.set(.2,.57,0),_.add(y),e.add(_);const b=new pt(new Te(.74,.38,.46,3,.08),s);b.position.set(0,.72,-.55),e.add(b);const x=[];for(let C=0;C<3;C++){const L=new pt(new se(.085,.095,.28,10),C===2?l:C===0?bi(8378866,{metalness:.1}):bi(16751194));L.position.set(-.22+C*.22,.92,-.55),L.visible=!1,e.add(L),x.push(L)}const w=[],T=new se(.2,.2,.15,16),A=new se(.09,.09,.17,12);for(const C of[-1,1])for(const L of[-1,1]){const F=new pe;F.position.set(C*.5,.24,L*.27);const k=new pt(T,a);k.rotation.z=Math.PI/2;const W=new pt(A,l);W.rotation.z=Math.PI/2,F.add(k,W),e.add(F),w.push(F)}const R=new pt(new hi(.52,.72,32),u);R.rotation.x=-Math.PI/2,R.position.y=.045,i.add(R),e.traverse(C=>{C.isMesh&&(C.castShadow=!0)}),i.add(t);function M(C){x.forEach((L,F)=>{L.visible=F<Math.min(3,Math.ceil(C/2))})}function v(C){t.visible=C,R.visible=C,C||M(0)}function I(C,L,{moving:F=!1,speed:k=0}={}){if(!t.visible)return;const W=F?k:0;for(const H of w)H.rotation.x-=W*C*2.4;e.position.y=Math.sin(L*6.5)*.018*(F?1:.35),y.material.emissiveIntensity=.75+.35*Math.sin(L*6),u.opacity=.28+.08*Math.sin(L*3.4),R.position.x=t.position.x,R.position.z=t.position.z;const G=1+.04*Math.sin(L*4);R.scale.setScalar(G),_.rotation.y=Math.sin(L*1.8)*.16}return{root:t,rig:e,setCargo:M,setActive:v,update:I}}function j_(i){return 1+2.70158*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2)}const K_=3590399,J_=16747085;function ua(i){const t=Ia(i,1);t.updateMatrixWorld(!0);const e=new Map;return t.traverse(n=>{if(!n.isMesh)return;const s=n.geometry.clone();s.applyMatrix4(n.matrixWorld);const r=e.get(n.material)||[];r.push(s),e.set(n.material,r)}),[...e.entries()].map(([n,s])=>{const r=s.length>1?Rr(s,!1):s[0];return s.length>1&&s.forEach(a=>a.dispose?.()),{material:n,geometry:r||s[0]}})}class Q_{constructor(t,e,{activeCount:n=22,world:s,avoid:r=null}={}){this.scene=t,this.spawnPoints=e,this.world=s,this.avoid=r,this.activeCount=Math.min(n,Math.max(0,e.length-2)),this.slots=[],this.pending=[],this.time=0,this.restocked=0,this.spawnCount=0;const a=new hi(.56,.7,44);a.rotateX(-Math.PI/2);const o=new ae({color:K_,transparent:!0,opacity:.8,side:Ke,depthWrite:!1,toneMapped:!1}),l=new ae({color:J_,transparent:!0,opacity:.8,side:Ke,depthWrite:!1,toneMapped:!1}),c=new ae({color:16765503,transparent:!0,opacity:.95,side:Ke,depthWrite:!1,toneMapped:!1}),u=new ae({color:16775113,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}),f=new Ur(.085,0),p=(d,_,g=0)=>{const m=new hn(d,_,this.activeCount),h=new le().makeScale(0,0,0);for(let y=0;y<this.activeCount;y++)m.setMatrixAt(y,h);return m.instanceMatrix.needsUpdate=!0,m.frustumCulled=!1,m.castShadow=!1,m.receiveShadow=!1,m.renderOrder=g,t.add(m),m};this.bottleParts=ua("bottle").map(({geometry:d,material:_})=>p(d,_)),this.canParts=ua("can").map(({geometry:d,material:_})=>p(d,_)),this.bottleGoldParts=ua("bottle-gold").map(({geometry:d,material:_})=>p(d,_)),this.canGoldParts=ua("can-gold").map(({geometry:d,material:_})=>p(d,_)),this.ringBottle=p(a,o,2),this.ringCan=p(a,l,2),this.ringGold=p(a,c,2),this.spark=p(f,u,0),this.dummy=new be,this.zeroMatrix=new le().makeScale(0,0,0),this.allParts=[...this.bottleParts,...this.canParts,...this.bottleGoldParts,...this.canGoldParts,this.ringBottle,this.ringCan,this.ringGold,this.spark];for(let d=0;d<this.activeCount;d++){const _=new be;_.visible=!1,_.name=`pickup-${d}`,this.slots.push({index:d,root:_,active:!1,type:"bottle",golden:!1,phase:d*1.37,spawnedAt:-99,pointIndex:-1,scaleBottle:1.16,scaleCan:1.3})}this.shufflePoints();for(const d of this.slots)this.placeInitial(d);this.syncInstances()}shufflePoints(){this.pointOrder=this.spawnPoints.map((t,e)=>e);for(let t=this.pointOrder.length-1;t>0;t--){const e=Math.floor(Math.random()*(t+1));[this.pointOrder[t],this.pointOrder[e]]=[this.pointOrder[e],this.pointOrder[t]]}}jitter(t){if(!this.world)return{x:t.x,z:t.z};for(let e=0;e<16;e++){const n=e===0?.25:.72,s=t.x+(Math.random()*2-1)*n,r=t.z+(Math.random()*2-1)*n;if(this.world.isFree(s,r,.62))return{x:s,z:r}}return{x:t.x,z:t.z}}usedPoints(){const t=new Set;for(const e of this.slots)e.active&&t.add(e.pointIndex);return t}choosePoint(t=null,e=0){const n=this.usedPoints(),s=this.pointOrder.filter(r=>{if(n.has(r))return!1;if(!t)return!0;const a=this.spawnPoints[r],o=a.x-t.x,l=a.z-t.z;return o*o+l*l>e*e});if(!s.length)return-1;if(t&&s.length>3)for(let r=0;r<4;r++){const a=s[Math.floor(Math.random()*s.length)],o=this.spawnPoints[a],l=o.x-t.x,c=o.z-t.z;if(l*l+c*c>(e+2.5)*(e+2.5))return a}return s[Math.floor(Math.random()*s.length)]}spawnSlot(t,e,n,s=!1){const r=this.spawnPoints[e],a=this.jitter(r);this.spawnCount+=1,t.pointIndex=e,t.root.position.set(a.x,0,a.z),t.type=Math.random()<.54?"bottle":"can",t.golden=this.spawnCount%n_===0,t.root.visible=!0,t.active=!0,t.spawnedAt=s?-10:n,t.phase=Math.random()*Math.PI*2}placeInitial(t){const e=this.choosePoint(this.avoid,this.avoid?.radius||0);e>=0&&this.spawnSlot(t,e,0,!0)}collect(t,e){if(!t.active)return null;const n=t.type,s=t.golden,r=t.root.position.clone();return t.active=!1,t.root.visible=!1,this.pending.push({slot:t,at:e+2.1+Math.random()*2.1}),{type:n,golden:s,position:r}}findNearest(t,e){let n=null,s=e*e;for(const r of this.slots){if(!r.active)continue;const a=r.root.position.x-t.x,o=r.root.position.z-t.z,l=a*a+o*o;l<s&&(s=l,n=r)}return n}countNear(t,e){let n=0;const s=e*e;for(const r of this.slots){if(!r.active)continue;const a=r.root.position.x-t.x,o=r.root.position.z-t.z;a*a+o*o<s&&n++}return n}setMatrix(t,e,n,s,r,a,o){const l=this.dummy;l.position.set(n,s,r),l.rotation.set(0,a,0),l.scale.setScalar(o),l.updateMatrix(),t.setMatrixAt(e,l.matrix)}syncInstances(){const t=this.time,e=this.zeroMatrix;for(const n of this.slots){const s=n.index,r=n.type==="bottle";if(!n.active){for(const y of this.allParts)y.setMatrixAt(s,e);continue}const a=n.golden,o=n.root.position.x,l=n.root.position.z,c=t-n.spawnedAt,u=c<.34?Math.max(.01,j_(Math.max(0,c/.34))):1,f=(r?n.scaleBottle:n.scaleCan)*(a?1.14:1),p=Math.sin(t*2.3+n.phase)*.11,d=t*(a?1.8:1.3)+n.phase,_=r?a?this.bottleGoldParts:this.bottleParts:a?this.canGoldParts:this.canParts;for(const y of this.allParts)_.includes(y)||y.setMatrixAt(s,e);for(const y of _)this.setMatrix(y,s,o,.56+p,l,d,f*u);const g=a?this.ringGold:r?this.ringBottle:this.ringCan,m=(a?1.18:.94)+.09*Math.sin(t*(a?4.4:3.1)+n.phase);this.setMatrix(g,s,o,.055,l,0,m);const h=(a?1.15:.85)+.25*Math.sin(t*4+n.phase);this.setMatrix(this.spark,s,o,(a?2.35:1.98)+Math.sin(t*2.8+n.phase*1.7)*.1,l,t*2+n.phase,h)}for(const n of this.allParts)n.instanceMatrix.needsUpdate=!0}update(t,e,n){this.time=t;for(let s=this.pending.length-1;s>=0;s--){const r=this.pending[s];if(t<r.at)continue;const a=this.choosePoint(n,4);if(a<0){r.at=t+.35;continue}this.spawnSlot(r.slot,a,t,!1),this.restocked++,this.pending.splice(s,1)}this.syncInstances()}}class tx{constructor(t=!1){this.muted=t,this.ctx=null,this.master=null}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{this.ctx=new t;const e=this.ctx.createDynamicsCompressor();e.threshold.value=-16,e.knee.value=18,e.ratio.value=6,this.master=this.ctx.createGain(),this.master.gain.value=.5,this.master.connect(e),e.connect(this.ctx.destination),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{this.ctx=null}}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:.5,this.ctx.currentTime,.02)}tone(t,{to:e=t,dur:n=.16,type:s="sine",vol:r=.15,delay:a=0}={}){if(!this.ctx||this.muted)return;const o=this.ctx.currentTime+a,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=s,l.frequency.setValueAtTime(t,o),e!==t&&l.frequency.exponentialRampToValueAtTime(Math.max(30,e),o+n),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(r,o+.012),c.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(c),c.connect(this.master),l.start(o),l.stop(o+n+.03)}noise({dur:t=.08,vol:e=.08,freq:n=1800,q:s=.8,delay:r=0}={}){if(!this.ctx||this.muted)return;const a=this.ctx.currentTime+r,o=Math.max(1,Math.floor(this.ctx.sampleRate*t)),l=this.ctx.createBuffer(1,o,this.ctx.sampleRate),c=l.getChannelData(0);for(let d=0;d<o;d++)c[d]=(Math.random()*2-1)*(1-d/o);const u=this.ctx.createBufferSource();u.buffer=l;const f=this.ctx.createBiquadFilter();f.type="bandpass",f.frequency.value=n,f.Q.value=s;const p=this.ctx.createGain();p.gain.setValueAtTime(e,a),p.gain.exponentialRampToValueAtTime(1e-4,a+t),u.connect(f),f.connect(p),p.connect(this.master),u.start(a)}play(t){if(!(!this.ctx||this.muted))switch(t){case"pickup-bottle":this.tone(760,{to:1180,dur:.11,type:"triangle",vol:.13}),this.tone(1560,{dur:.09,type:"sine",vol:.07,delay:.045});break;case"pickup-can":this.tone(520,{to:820,dur:.09,type:"triangle",vol:.13}),this.noise({dur:.07,vol:.07,freq:2600,q:1.4,delay:.02});break;case"full":this.tone(430,{dur:.09,type:"triangle",vol:.12}),this.tone(310,{dur:.14,type:"triangle",vol:.12,delay:.09});break;case"machine-start":this.tone(150,{to:95,dur:.22,type:"sawtooth",vol:.07}),this.noise({dur:.22,vol:.04,freq:700,q:.7});break;case"clink":this.tone(940,{to:610,dur:.1,type:"triangle",vol:.11}),this.noise({dur:.05,vol:.06,freq:2400,q:1.2});break;case"coin":this.tone(1318,{dur:.13,type:"triangle",vol:.1}),this.tone(1760,{dur:.22,type:"triangle",vol:.1,delay:.075});break;case"upgrade":[523,659,784,1046].forEach((e,n)=>this.tone(e,{dur:.18,type:"triangle",vol:.12,delay:n*.085})),this.tone(1318,{dur:.34,type:"sine",vol:.08,delay:.34});break;case"error":this.tone(190,{to:145,dur:.18,type:"square",vol:.06});break;case"jump":this.tone(300,{to:560,dur:.14,type:"sine",vol:.09});break;case"click":this.tone(620,{to:760,dur:.05,type:"triangle",vol:.06});break;case"open":this.tone(520,{dur:.07,type:"triangle",vol:.08}),this.tone(780,{dur:.09,type:"triangle",vol:.08,delay:.06});break;case"close":this.tone(620,{to:420,dur:.08,type:"triangle",vol:.07});break}}}const te=i=>document.getElementById(i),tt={canvas:te("game-canvas"),moneyCard:te("money-card"),moneyValue:te("money-value"),rateLabel:te("rate-label"),bagCard:te("bag-card"),bagCount:te("bag-count"),bagFill:te("bag-fill"),bagSub:te("bag-sub"),toasts:te("toasts"),summaryBanner:te("summary-banner"),summaryItems:te("summary-items"),summaryAmount:te("summary-amount"),floatLayer:te("float-layer"),prompt:te("interact-prompt"),soundBtn:te("sound-btn"),soundBtnTouch:te("sound-btn-touch"),upgradeBtn:te("upgrade-btn"),upgradeDot:te("upgrade-dot"),touchAction:te("touch-action"),touchActionMain:te("touch-action-main"),touchActionSub:te("touch-action-sub"),joystick:te("joystick"),joystickKnob:te("joystick-knob"),jumpBtn:te("jump-btn"),modal:te("modal"),modalBody:te("modal-body"),modalMoney:te("modal-money"),modalRate:te("modal-rate"),upgradeGrid:te("upgrade-grid"),modalStats:te("modal-stats"),resetBtn:te("reset-btn"),loader:te("loader"),errorScreen:te("error-screen"),errorText:te("error-text"),minimap:te("minimap"),minimapCanvas:te("minimap-canvas"),minimapCount:te("minimap-count")},ex={backpack:"bag",shoes:"bolt",magnet:"magnet",premium:"coin",lucky:"lucky",robot:"robot"};window.matchMedia("(max-width: 820px)");function wf(){const i=Sc(),t={state:i,inventory:[],hasProgress:!1};try{const e=localStorage.getItem(df);if(!e)return t;const n=JSON.parse(e);if(!n||typeof n!="object")return t;const s=(r,a=0)=>Number.isFinite(Number(r))?Math.max(0,Math.floor(Number(r))):a;i.money=s(n.money,0);for(const r of Da)i.upgrades[r.id]=Math.min(La(r),s(n.upgrades?.[r.id],0));if(i.stats.collected=s(n.stats?.collected),i.stats.deposited=s(n.stats?.deposited),i.stats.bottles=s(n.stats?.bottles),i.stats.cans=s(n.stats?.cans),i.stats.earned=s(n.stats?.earned),i.stats.bestBag=s(n.stats?.bestBag),i.stats.golden=s(n.stats?.golden),i.stats.robotDeposited=s(n.stats?.robotDeposited),i.muted=!!n.muted,t.hasProgress=i.money>0||i.stats.collected>0||i.stats.deposited>0||Object.values(i.upgrades).some(r=>r>0)||Array.isArray(n.inventory)&&n.inventory.length>0,Array.isArray(n.inventory)){const r=Ln(i);t.inventory=n.inventory.filter(a=>["bottle","can","bottle-gold","can-gold"].includes(a)).slice(0,r)}}catch{return{state:Sc(),inventory:[],hasProgress:!1}}return t}const nl=wf();let Q=nl.state,Os=0,Ec=!1;function Kn(){if(!Le){Os&&(window.clearTimeout(Os),Os=0),Ec=!1;try{localStorage.setItem(df,JSON.stringify({...Q,inventory:Me.slice()}))}catch{}}}function wc(i=220){Ec=!0,!Os&&(Os=window.setTimeout(()=>{Os=0,Ec&&Kn()},i))}function Ua(i){return String(i).endsWith("-gold")}function Tf(i){return String(i).startsWith("bottle")?"bottle":"can"}function Tc(i,t){return t?`${i}-gold`:i}function il(i){return Fn(Q)*(Ua(i)?i_:1)}function Af(i=Me){let t=0;for(const e of i)t+=il(e);return t}let Ii="",Zs="",Dn=null,ke=!1,Le=!1;function Na(i,t,e,n){return mf(i,t,e,n)}function Rf(i=!1){tt.moneyValue.textContent=dn(Q.money),tt.rateLabel.textContent=Q.upgrades.premium>0?`${Mc(Fn(Q))} za opakowanie (bazowo 50 gr)`:"50 gr za opakowanie",tt.modalMoney.textContent=dn(Q.money),tt.modalRate.textContent=Mc(Fn(Q)),i&&(tt.moneyCard.classList.remove("bump"),tt.moneyCard.offsetWidth,tt.moneyCard.classList.add("bump"))}function sl(){const i=Ln(Q),t=Me.length;tt.bagCount.textContent=`${t} / ${i}`,tt.bagFill.style.width=`${Math.min(100,t/i*100)}%`;const e=t>=i;if(tt.bagCard.classList.toggle("full",e),t===0)tt.bagSub.textContent="Zbieraj butelki i puszki";else if(e)tt.bagSub.textContent="Pełny! Czas na kauciomat";else{const n=i-t;tt.bagSub.textContent=`Jeszcze ${n} ${Na(n,"miejsce","miejsca","miejsc")} w plecaku`}}function nx(){return Da.some(i=>{const t=Q.upgrades[i.id];return t<La(i)&&Q.money>=i.costs[t]})}function ix(){tt.upgradeDot.classList.toggle("hidden",!nx())}function ns(i=!1){Rf(i),sl(),ix()}function Cf(){document.body.classList.toggle("muted",Q.muted);const i=Q.muted?"Włącz dźwięk":"Wycisz dźwięk";for(const t of[tt.soundBtn,tt.soundBtnTouch])t.setAttribute("aria-label",i),t.setAttribute("title",`${i} (M)`)}function pi(i,t="",e="check",n=2700){const s=document.createElement("div");for(s.className=`toast ${t}`.trim(),s.innerHTML=`<span class="toast-icon"><svg><use href="#i-${e}"/></svg></span><span>${i}</span>`,tt.toasts.appendChild(s);tt.toasts.children.length>3;)tt.toasts.firstElementChild.remove();window.setTimeout(()=>{s.classList.add("out"),window.setTimeout(()=>s.remove(),260)},n)}function sx(i,t,{doubled:e=!1}={}){const n=tt.summaryBanner.querySelector(".summary-copy small");n&&(n.textContent=e?"SZCZĘŚLIWY KAUCIOMAT • WYPŁATA ×2!":"WRZUCONO DO KAUCIOMATU"),tt.summaryBanner.classList.toggle("doubled",e),tt.summaryItems.textContent=`${i} ${Na(i,"opakowanie","opakowania","opakowań")}`,tt.summaryAmount.textContent=e?`+${dn(t)} ×2`:`+${dn(t)}`,tt.summaryBanner.classList.remove("show"),tt.summaryBanner.offsetWidth,tt.summaryBanner.classList.add("show")}function js(i,t,e=""){if(!bt.camera)return;const n=i.clone().project(bt.camera);if(n.z>1)return;const s=(n.x*.5+.5)*window.innerWidth,r=(-n.y*.5+.5)*window.innerHeight,a=document.createElement("div");for(a.className=`float-text ${e}`.trim(),a.textContent=t,a.style.left=`${Math.max(50,Math.min(window.innerWidth-50,s))}px`,a.style.top=`${Math.max(90,Math.min(window.innerHeight-60,r))}px`,tt.floatLayer.appendChild(a);tt.floatLayer.children.length>26;)tt.floatLayer.firstElementChild.remove();window.setTimeout(()=>a.remove(),1100)}function Ts(i,t,e){if(i===Ii)return;const n=Ii!=="";Ii=i,tt.prompt.className=`prompt ${t}`,tt.prompt.innerHTML=e,n&&(tt.prompt.classList.remove("bump"),tt.prompt.offsetWidth,tt.prompt.classList.add("bump"))}function yu(i,t,e,n){i!==Zs&&(Zs=i,tt.touchActionMain.textContent=e,tt.touchActionSub.textContent=n,tt.touchAction.className=t)}function gr(){Zs&&(Zs="",tt.touchAction.className="hidden")}function rx(){return'<span class="prompt-icons"><svg><use href="#i-bottle"/></svg><svg><use href="#i-can"/></svg></span>'}function Fa(){if(Le){Ts("busy","prompt-action",'<span class="prompt-icons"><svg><use href="#i-recycle"/></svg></span><span>Kauciomat przyjmuje opakowania…</span>'),gr();return}if(Dn==="machine"){if(Me.length>0){const t=Me.length,e=Af(),n=Me.filter(Ua).length,s=n>0?` <b>(${n} złote ×15)</b>`:"";Ts(`machine-${t}-${e}-${n}`,"prompt-action",`<kbd>E</kbd><span>Oddaj <b>${t}</b> ${Na(t,"opakowanie","opakowania","opakowań")}${s} <span class="prompt-money">+${dn(e)}</span></span>`),yu(`machine-${t}-${e}-${n}`,"action-machine","ODDAJ",`+${dn(e)}`)}else Ts("machine-empty","prompt-idle",'<span class="prompt-icons"><svg><use href="#i-recycle"/></svg></span><span>Kauciomat czeka — wróć z butelkami i puszkami</span>'),gr();return}if(Dn==="kiosk"){Ts("kiosk","prompt-action prompt-kiosk","<kbd>E</kbd><span>Otwórz <b>ulepszenia</b> i rozbuduj swój ekwipunek</span>"),yu("kiosk","action-kiosk","ULEPSZ","EKWIPUNEK");return}const i=Ln(Q);if(Me.length>=i){Ts("full","prompt-full",'<span class="prompt-icons"><svg><use href="#i-bag"/></svg></span><span>Plecak pełny — oddaj opakowania w kauciomacie!</span>'),gr();return}Ts("idle","prompt-idle",`${rx()}<span>Zbieraj butelki i puszki — podejdź do kauciomatu, aby je oddać</span>`),gr()}let Ac=!1,Rc=0;function za(){Ac=!1,Rc++,tt.resetBtn.classList.remove("confirm"),tt.resetBtn.querySelector("span").textContent="Nowa gra"}function Pf({boughtId:i=null}={}){const t=tt.modalBody.scrollTop;tt.modalMoney.textContent=dn(Q.money),tt.modalRate.textContent=Mc(Fn(Q)),tt.upgradeGrid.innerHTML=Da.map(e=>{const n=Q.upgrades[e.id],s=La(e),r=n>=s,a=r?0:e.costs[n],o=!r&&Q.money>=a,l=Array.from({length:s},(f,p)=>`<span class="pip ${p<n?"filled":""}"></span>`).join("");let c;return r?c='<button class="buy-btn maxed" type="button" disabled><span class="max-check"><svg><use href="#i-check"/></svg></span>Maksymalny poziom</button>':o?c=`<button class="buy-btn affordable" type="button" data-buy="${e.id}"><span>Ulepsz</span><span class="price"><svg><use href="#i-coin"/></svg>${dn(a)}</span></button>`:c=`<button class="buy-btn locked" type="button" disabled><span>Brakuje ${dn(a-Q.money)}</span></button>`,`
      <article class="${["upgrade-card",`theme-${e.id}`,r?"maxed":"",o?"can-buy":"",i===e.id?"just-bought":""].filter(Boolean).join(" ")}" data-card="${e.id}">
        <div class="upgrade-head">
          <div class="upgrade-icon"><svg><use href="#i-${ex[e.id]}"/></svg></div>
          <div class="upgrade-title">
            <h3>${e.name}</h3>
            <div class="level-row"><span class="upgrade-level">Poziom ${n} / ${s}</span><span class="pips">${l}</span></div>
          </div>
        </div>
        <p class="upgrade-desc">${e.description}</p>
        <div class="upgrade-effect">${e.effectLabel(n)}</div>
        ${c}
      </article>`}).join(""),tt.modalStats.innerHTML=`
    <span class="stat-chip"><svg><use href="#i-recycle"/></svg>Oddane: <b>${Q.stats.deposited}</b></span>
    <span class="stat-chip"><svg><use href="#i-coin"/></svg>Zarobione: <b>${dn(Q.stats.earned)}</b></span>
    <span class="stat-chip"><svg><use href="#i-bottle"/></svg>Butelki: <b>${Q.stats.bottles}</b></span>
    <span class="stat-chip"><svg><use href="#i-can"/></svg>Puszki: <b>${Q.stats.cans}</b></span>
    <span class="stat-chip"><svg><use href="#i-bag"/></svg>Rekord plecaka: <b>${Q.stats.bestBag}</b></span>
    <span class="stat-chip"><svg><use href="#i-lucky"/></svg>Złote sztuki: <b>${Q.stats.golden||0}</b></span>
    <span class="stat-chip"><svg><use href="#i-robot"/></svg>Robot oddał: <b>${Q.stats.robotDeposited||0}</b></span>`,tt.modalBody.scrollTop=t}function wa(){ke||Le||(ke=!0,Mn.clear(),Ra(),za(),Pf(),tt.modal.classList.remove("hidden"),Qt.unlock(),Qt.play("open"),window.requestAnimationFrame(()=>{tt.modal.querySelector(".modal-close")?.focus({preventScroll:!0})}))}function xa(){ke&&(ke=!1,tt.modal.classList.add("hidden"),za(),Qt.play("close"),Ii="",Zs="",ns())}function ax(i){if(!ke)return;const t=s_[i];if(!t)return;const e=Q.upgrades[i],n=La(t);if(e>=n)return;const s=t.costs[e];if(Qt.unlock(),Q.money<s){Qt.play("error");return}Q.money-=s,Q.upgrades[i]=e+1,i==="backpack"&&Xe.rebuildPack(Ln(Q),Me),i==="premium"&&bt.machine.setScreen({perItem:Fn(Q)}),i==="robot"&&(rl(),e===0&&pi("Robot sprzątający wyrusza na miasto!","gold","robot",3200)),Qt.play("upgrade"),ns(),Rf(!0),Kn(),Pf({boughtId:i});const r=tt.upgradeGrid.querySelector(`[data-card="${i}"] .buy-btn.affordable`);r&&r.focus({preventScroll:!0})}function ox(){za(),ke=!1,tt.modal.classList.add("hidden");const i=Q.muted,t=Sc();t.muted=i,Q=t,Me.length=0,Le=!1,Bs=0,Ns.length=0,mx(),_x(),Mr=0,Nf(),ss=!1,Zt.set(Pi.x,0,Pi.z),Pn=0,ji=0,Ti=!0,Hn=Pi.facing,Xe.root.position.set(Zt.x,0,Zt.z),Xe.root.rotation.y=Hn,Xe.rebuildPack(Ln(Q),[]),Xe.setBag([],-1),Jn=0;const e=hx();Qn=e.pitch,Wn=e.dist,vr=Wn,Dc(),bt.machine.setScreen({perItem:Fn(Q),status:"idle",amount:0,count:0,lastTotal:0}),bt.machine.pulse=0,Dn=null,Ii="",Zs="",ns(),Kn(),Qt.play("upgrade"),pi("Nowa gra rozpoczęta — miłego zbierania!","gold","star",3200)}let bt=null,Xe=null,qe=null,Qt=null,cn=!1;const Me=nl.inventory.slice(),Zt=new U(Pi.x,0,Pi.z),Be=new U;let Pn=0,ji=0,Ti=!0,Hn=Pi.facing,Jn=0,Qn=.42,Wn=10.8,vr=10.8;const Ei=new U(Pi.x,2.05,Pi.z);let Fe=0,Bs=0,Mr=0,va=0;const Mn=new Set,Ns=[],ks=[],Ki=[];let me=null,mi=!1;const Bt=new U(0,0,4.5);let ui=Math.PI;const an=[];let ie=null,Ye=[],fn=0,hr=0,fa={x:0,z:0},As=0,ss=!1,Ji=[],Cr=null,Ma=0,Cc=0,Ta=0,_r=0,Sr={x:-1.8,z:-4.4},Aa=null;const cx=.4,lx=2.2;let wo=null,To=null;const yn={active:!1,pointerId:null,x:0,y:0},ux=27,fx=9.4;function hx(){return{pitch:.42,dist:10.8}}function ni(i,t,e){return Math.max(t,Math.min(e,i))}function Pc(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function bu(i,t){Ns.push({at:Fe+i,fn:t})}function dx(){if(!Ns.length)return;const i=Ns.filter(t=>t.at<=Fe).sort((t,e)=>t.at-e.at);if(i.length){for(const t of i){const e=Ns.indexOf(t);e>=0&&Ns.splice(e,1)}for(const t of i)t.fn()}}let yr=null;const Eu=new U;function If(i,t=null){yr||(yr=new Ur(1,0));const e=Ia(i,.7),n=t?t.clone():new U(Zt.x+(Math.random()-.5)*.5,Pn+2.75,Zt.z+(Math.random()-.5)*.35);e.position.copy(n),e.rotation.set(Math.random()*.6,Math.random()*Math.PI,Math.random()*.5),e.traverse(a=>{a.isMesh&&(a.castShadow=!1)}),bt.scene.add(e);const s=tl.clone();ks.push({mesh:e,start:n,end:s,t:0,dur:.5,arc:1.35+Math.random()*.55,mid:n.clone().lerp(s,.5).add(new U((Math.random()-.5)*1.8,1.2,.6)),spinX:(Math.random()-.5)*10,spinY:(Math.random()-.5)*12})}function px(i){for(let t=ks.length-1;t>=0;t--){const e=ks[t];e.t+=i/e.dur;const n=Math.min(1,e.t),s=n*n*(3-2*n),r=(1-s)*(1-s),a=2*(1-s)*s,o=s*s;e.mesh.position.set(r*e.start.x+a*e.mid.x+o*e.end.x,r*e.start.y+a*e.mid.y+o*e.end.y,r*e.start.z+a*e.mid.z+o*e.end.z),e.mesh.rotation.x+=e.spinX*i,e.mesh.rotation.y+=e.spinY*i;const l=.7*(n>.72?Math.max(.05,1-(n-.72)/.28):1);e.mesh.scale.setScalar(l),n>=1&&(bt.scene.remove(e.mesh),ks.splice(t,1),gi(tl.clone(),13169212,5,2.6),bt.machine.pulse=Math.max(bt.machine.pulse,.9))}}function mx(){for(const i of ks)bt?.scene.remove(i.mesh);ks.length=0}function gi(i,t=13169212,e=8,n=3.6){if(bt){yr||(yr=new Ur(1,0));for(let s=0;s<e;s++){const r=new ae({color:t,transparent:!0,opacity:1,toneMapped:!1}),a=new pt(yr,r),o=.07+Math.random()*.08;a.scale.setScalar(o),a.position.copy(i),a.position.x+=(Math.random()-.5)*.35,a.position.z+=(Math.random()-.5)*.35,bt.scene.add(a);const l=Math.random()*Math.PI*2,c=n*(.35+Math.random()*.65);Ki.push({mesh:a,mat:r,kind:"spark",vel:new U(Math.cos(l)*c,2.2+Math.random()*n,Math.sin(l)*c*.7),gravity:9,age:0,life:.55+Math.random()*.35,baseScale:o,spin:(Math.random()-.5)*12})}}}function Df(i){if(!bt)return;const t=new U($e.x,3.2,$e.z+1.35),e=ni(6+Math.round(i/180),7,14);for(let n=0;n<e;n++){const s=new Wc({map:bt.textures.coin,transparent:!0,depthWrite:!1,toneMapped:!1}),r=new ef(s),a=.42+Math.random()*.22;r.scale.setScalar(a),r.position.copy(t),r.position.x+=(Math.random()-.5)*1.6,bt.scene.add(r),Ki.push({mesh:r,mat:s,kind:"coin",vel:new U((Math.random()-.5)*5.2,4.2+Math.random()*4.2,.8+Math.random()*3.6),gravity:10.5,age:0,life:1.15+Math.random()*.5,baseScale:a,spin:(Math.random()-.5)*5})}gi(t.clone(),16765503,12,5.2),gi(tl.clone(),13169212,9,4.2)}function gx(i){for(let t=Ki.length-1;t>=0;t--){const e=Ki[t];e.age+=i;const n=e.age/e.life;if(n>=1){bt.scene.remove(e.mesh),e.mat.dispose(),Ki.splice(t,1);continue}e.vel.y-=e.gravity*i,e.mesh.position.addScaledVector(e.vel,i),e.mesh.rotation.z+=e.spin*i,e.mesh.rotation.x+=e.spin*i*.6;const s=n>.62?Math.max(0,1-(n-.62)/.38):1;e.kind==="coin"?(e.mat.opacity=s,e.mesh.scale.setScalar(e.baseScale*(1-.25*n))):(e.mat.opacity=s,e.mesh.scale.setScalar(e.baseScale*(1-.65*n)))}}function _x(){for(const i of Ki)bt?.scene.remove(i.mesh),i.mat.dispose();Ki.length=0}function xx(i){px(i),gx(i)}function Lf(){if(Le||Me.length===0)return;Le=!0,Mn.clear(),Ra(),Be.set(0,0),gr();const i=Me.slice(),t=i.length,e=Fn(Q),n=Af(i);let s=0;Hn=Math.atan2($e.x-Zt.x,$e.z-Zt.z),Qt.unlock(),Qt.play("machine-start"),bt.machine.pulse=1.2,bt.machine.setScreen({perItem:e,status:"busy",amount:0,count:0,lastTotal:0}),Ii="",Fa();const r=.16,a=Math.max(.045,Math.min(.11,.85/t)),o=Math.max(1,Math.ceil(t/8));i.forEach((l,c)=>{bu(r+c*a,()=>{if(!Le)return;const u=Me.pop();if(!u)return;s+=il(u),If(u),c%o===0&&Qt.play("clink"),bt.machine.pulse=Math.max(bt.machine.pulse,.8);const f=c+1,p=s;bt.machine.setScreen({perItem:e,status:"busy",amount:p,count:f,lastTotal:0}),Xe.setBag(Me,-1),sl()})}),bu(r+t*a+.24,()=>vx(i,n,e))}function vx(i,t,e){if(!Le)return;const n=i.length;let s=0,r=0,a=0;for(const c of i)Tf(c)==="bottle"?s++:r++,Ua(c)&&a++;Me.length=0,Le=!1;const o=yc(Q)>0&&Math.random()<yc(Q),l=o?t*2:t;Q.money+=l,Q.stats.earned+=l,Q.stats.deposited+=n,Q.stats.bottles+=s,Q.stats.cans+=r,Q.stats.golden+=a,Q.stats.bestBag=Math.max(Q.stats.bestBag||0,n),bt.machine.setScreen({perItem:e,status:"paid",amount:l,count:n,lastTotal:l}),bt.machine.pulse=1.5,Bs=Fe+4.6,Mr=Fe+1.2,Xe.setBag([],-1),Xe.rebuildPack(Ln(Q),[]),ns(!0),Kn(),Qt.play("coin"),Df(l),sx(n,l,{doubled:o}),js(new U($e.x,6.9,$e.z+.9),o?`+${dn(l)} ×2!`:`+${dn(l)}`,"money"),o&&(setTimeout(()=>Qt.play("coin"),160),pi("Szczęśliwy kauciomat! Podwójna wypłata ×2!","gold","lucky",3200)),Ii="",Fa()}function wu(){!cn||ke||Le||!Ti||(Ti=!1,ji=fx,Qt.unlock(),Qt.play("jump"),gi(new U(Zt.x,.15,Zt.z),16774084,4,1.6))}function Mx(i){let t=0,e=0;!ke&&!Le&&((Mn.has("KeyW")||Mn.has("ArrowUp"))&&(t+=1),(Mn.has("KeyS")||Mn.has("ArrowDown"))&&(t-=1),(Mn.has("KeyD")||Mn.has("ArrowRight"))&&(e+=1),(Mn.has("KeyA")||Mn.has("ArrowLeft"))&&(e-=1),t-=yn.y,e+=yn.x);const n=Math.hypot(t,e);n>1&&(t/=n,e/=n);const s=-Math.sin(Jn),r=-Math.cos(Jn),a=Math.cos(Jn),o=-Math.sin(Jn);let l=s*t+a*e,c=r*t+o*e;const u=_f(Q)*(Le?0:1),f=l*u,p=c*u,d=1-Math.exp(-i*(n>.05?15:12));if(Be.x+=(f-Be.x)*d,Be.z+=(p-Be.z)*d,Math.abs(Be.x)<.01&&(Be.x=0),Math.abs(Be.z)<.01&&(Be.z=0),Le?(Be.set(0,0),Hn=Pc(Hn,Math.atan2($e.x-Zt.x,$e.z-Zt.z),1-Math.exp(-i*12))):(Zt.x+=Be.x*i,Zt.z+=Be.z*i,bt.resolveCollisions(Zt,pf)),!Ti||Pn>0){if(ji-=ux*i,Pn+=ji*i,Pn<=0){const g=Math.min(1,Math.abs(ji)/14);Pn=0,ji=0,Ti=!0,g>.25&&(gi(new U(Zt.x,.12,Zt.z),16050898,4,1.4),Qt.play("click"))}}else Pn=0;const _=Math.hypot(Be.x,Be.z)>.35&&(n>.05||!Ti);if(_&&!Le){const g=Math.atan2(Be.x,Be.z);Hn=Pc(Hn,g,1-Math.exp(-i*14))}Xe.root.position.set(Zt.x,Pn,Zt.z),Xe.root.rotation.y=Hn,Xe.update(i,Fe,{moving:_,speed:_?Math.hypot(Be.x,Be.z):0,grounded:Ti})}function Sx(i){qe.update(Fe,i,Zt),!Le&&Bs&&Fe>=Bs&&(Bs=0,bt.machine.setScreen({perItem:Fn(Q),status:"idle",amount:0,count:0,lastTotal:0}));const t=Zt.x-Ls.x,e=Zt.z-Ls.z,n=Zt.x-Us.x,s=Zt.z-Us.z;if(t*t+e*e<=Ls.radius*Ls.radius?Dn="machine":n*n+s*s<=Us.radius*Us.radius?Dn="kiosk":Dn=null,Le||ke)return;if(Dn==="machine"&&Me.length>0){Lf();return}const r=Ln(Q),a=gf(Q);let o=!1;for(let l=0;l<5&&!(Me.length>=r);l++){const c=qe.findNearest(Zt,a);if(!c)break;const u=qe.collect(c,Fe);if(!u)break;Me.push(Tc(u.type,u.golden)),Q.stats.collected++,u.golden&&Q.stats.golden++,Xe.setBag(Me,Me.length-1),u.golden?(Qt.play("coin"),gi(u.position.clone().setY(1.15),16765503,12,3.8),js(u.position.clone().setY(2.35),`ZŁOTA ${u.type==="bottle"?"butelka":"puszka"} ×15!`,"money")):(Qt.play(u.type==="bottle"?"pickup-bottle":"pickup-can"),gi(u.position.clone().setY(1.15),u.type==="bottle"?4903935:16751194,6,2.8),js(u.position.clone().setY(2.25),u.type==="bottle"?"+1 butelka":"+1 puszka",`item-${u.type}`)),o=!0}o?(sl(),wc(140),Me.length>=r&&(Qt.play("full"),pi("Plecak pełny! Czas na kauciomat.","coral","bag",2400),Mr=Fe+5)):Me.length>=r&&Fe>Mr&&qe.countNear(Zt,a)>0&&(Qt.play("full"),pi("Plecak pełny — oddaj opakowania w kauciomacie!","coral","bag",2300),Mr=Fe+5)}function Ic(){if(!(!cn||ke||Le))if(Qt.unlock(),Dn==="machine"){if(Me.length===0){Qt.play("error");return}Lf()}else Dn==="kiosk"&&wa()}function Uf(){if(Aa)return;const i=lx,t=Math.ceil((Nt.maxX-Nt.minX)/i),e=Math.ceil((Nt.maxZ-Nt.minZ)/i),n=new Uint8Array(t*e);for(let s=0;s<e;s++)for(let r=0;r<t;r++){const a=Nt.minX+(r+.5)*i,o=Nt.minZ+(s+.5)*i;n[s*t+r]=bt.isFree(a,o,.62)?1:0}Aa={cell:i,cols:t,rows:e,walkable:n}}function yx(){const i=[[-1.8,-4.4],[1.8,-4.4],[0,-3.9],[-2.8,-4.8],[2.8,-4.8],[-1.8,-3.6],[1.8,-3.6],[0,-5.1],[-3.4,-4.1],[3.4,-4.1]];for(const[t,e]of i)if(bt.isFree(t,e,.56))return{x:t,z:e};return{x:0,z:-4.2}}function Tu(i,t){const e=Aa;if(!e)return null;const n=ni(Math.floor((i-Nt.minX)/e.cell),0,e.cols-1),s=ni(Math.floor((t-Nt.minZ)/e.cell),0,e.rows-1);let r=-1,a=1/0;for(let o=0;o<=12;o++){const l=Math.max(0,n-o),c=Math.min(e.cols-1,n+o),u=Math.max(0,s-o),f=Math.min(e.rows-1,s+o);for(let p=u;p<=f;p++)for(let d=l;d<=c;d++){if(o>0&&d>l&&d<c&&p>u&&p<f)continue;const _=p*e.cols+d;if(!e.walkable[_])continue;const g=Nt.minX+(d+.5)*e.cell,m=Nt.minZ+(p+.5)*e.cell,h=(g-i)*(g-i)+(m-t)*(m-t);h<a&&(a=h,r=_)}if(r>=0&&o>=1)break}return r}function Au(i,t,e,n){const s=e-i,r=n-t,a=Math.hypot(s,r);if(a<.9)return!0;const o=Math.ceil(a/.4);for(let l=1;l<o;l++){const c=l/o;if(!bt.isFree(i+s*c,t+r*c,.44))return!1}return!0}function Ao(i,t,e,n){if(Au(i,t,e,n))return[{x:e,z:n}];Uf();const s=Aa,r=Tu(i,t),a=Tu(e,n);if(r==null||a==null||r<0||a<0)return[{x:e,z:n}];const o=s.cols*s.rows,l=new Float32Array(o).fill(1/0),c=new Int32Array(o).fill(-1),u=new Uint8Array(o),f=[],p=(w,T)=>{f.push({idx:w,f:T});let A=f.length-1;for(;A>0;){const R=A-1>>1;if(f[R].f<=f[A].f)break;[f[R],f[A]]=[f[A],f[R]],A=R}},d=()=>{const w=f[0],T=f.pop();if(f.length){f[0]=T;let A=0;for(;;){const R=A*2+1,M=R+1;let v=A;if(R<f.length&&f[R].f<f[v].f&&(v=R),M<f.length&&f[M].f<f[v].f&&(v=M),v===A)break;[f[v],f[A]]=[f[A],f[v]],A=v}}return w},_=w=>{const T=w%s.cols,A=w/s.cols|0,R=a%s.cols,M=a/s.cols|0,v=Math.abs(T-R),I=Math.abs(A-M);return Math.max(v,I)+.4142*Math.min(v,I)};l[r]=0,p(r,_(r));let g=!1;for(;f.length;){const{idx:w}=d();if(u[w])continue;if(w===a){g=!0;break}u[w]=1;const T=w%s.cols,A=w/s.cols|0;for(let R=-1;R<=1;R++)for(let M=-1;M<=1;M++){if(!M&&!R)continue;const v=T+M,I=A+R;if(v<0||I<0||v>=s.cols||I>=s.rows)continue;const C=I*s.cols+v;if(!s.walkable[C]||u[C]||M&&R&&(!s.walkable[A*s.cols+v]||!s.walkable[I*s.cols+T]))continue;const L=M&&R?1.4142:1,F=l[w]+L;F<l[C]&&(l[C]=F,c[C]=w,p(C,F+_(C)))}}if(!g)return[{x:e,z:n}];const m=[];for(let w=a;w!==-1;w=c[w])m.push(w);m.reverse();const h=[{x:i,z:t}];for(const w of m){const T=w%s.cols,A=w/s.cols|0;h.push({x:Nt.minX+(T+.5)*s.cell,z:Nt.minZ+(A+.5)*s.cell})}bt.isFree(e,n,.42)&&h.push({x:e,z:n});const y=[];let b=h[0],x=1;for(;x<h.length;){let w=x;for(let T=h.length-1;T>x;T--)if(Au(b.x,b.z,h[T].x,h[T].z)){w=T;break}b=h[w],y.push(b),x=w+1}return y}function Ru(){if(!mi)return null;const i=Kc(Q);if(an.length>=i)return{kind:"machine",x:Sr.x,z:Sr.z};let t=null,e=1/0;for(const n of qe.slots){if(!n.active)continue;const s=n.root.position.x-Bt.x,r=n.root.position.z-Bt.z,a=s*s+r*r;a<e&&(e=a,t=n)}return t?{kind:"pickup",slot:t,x:t.root.position.x,z:t.root.position.z}:null}function rl(){if(jc(Q)<=0||!me)return!1;if(Uf(),Sr=yx(),!mi){let t=Zt.x+2.1,e=Zt.z+1.2;bt.isFree(t,e,.55)||(t=Sr.x,e=Sr.z),Bt.set(t,0,e),ui=Math.atan2($e.x-t,$e.z-e),an.length=0,ss=!1,Ji=[],Cr=null,ie=null,Ye=[],fn=0,mi=!0}return me.setActive(!0),me.root.position.set(Bt.x,0,Bt.z),me.root.rotation.y=ui,me.setCargo(an.length),!0}function Nf(){mi=!1,ss=!1,an.length=0,Ji=[],Cr=null,ie=null,Ye=[],fn=0,me?.setCargo(0),me?.setActive(!1)}function Cu(){an.length&&(Cr=an.slice(),Ji=an.slice(),an.length=0,me.setCargo(0),ss=!0,Ma=0,Cc=0,Ta=0,_r=0,ie=null,Ye=[],bt.machine.pulse=Math.max(bt.machine.pulse,.9))}function bx(){const i=Cr||[],t=Ta;if(ss=!1,Cr=null,Ji=[],!i.length)return;const e=i.length;let n=0,s=0,r=0;for(const c of i)Tf(c)==="bottle"?n++:s++,Ua(c)&&r++;const a=yc(Q),o=a>0&&Math.random()<a,l=o?t*2:t;Q.money+=l,Q.stats.earned+=l,Q.stats.deposited+=e,Q.stats.bottles+=n,Q.stats.cans+=s,Q.stats.golden+=r,Q.stats.robotDeposited=(Q.stats.robotDeposited||0)+e,bt.machine.pulse=1.4,Le||(bt.machine.setScreen({perItem:Fn(Q),status:"paid",amount:l,count:e,lastTotal:l}),Bs=Fe+4.2),ns(!0),Kn(),Qt.play("coin"),Df(l),js(new U($e.x,6.9,$e.z+.9),`Robot: +${dn(l)}${o?" ×2!":""}`,"money"),o?pi("Robot trafił na szczęśliwy kauciomat — wypłata ×2!","gold","lucky",3400):r>0&&pi(`Robot oddał ${r} ${Na(r,"złotą sztukę","złote sztuki","złotych sztuk")} ×15!`,"gold","robot",3e3)}function Ex(i){if(!me)return;const t=jc(Q);if(t<=0){mi&&Nf();return}if(!mi&&!rl())return;if(ss){if(Ma-=i,Ji.length&&Ma<=0){const m=Ji.shift();Ma=.13,_r+=1,Ta+=il(m),If(m,new U(Bt.x,1.08,Bt.z)),(_r===1||_r%2===0)&&Qt.play("clink"),bt.machine.pulse=Math.max(bt.machine.pulse,.85),Le||bt.machine.setScreen({perItem:Fn(Q),status:"busy",amount:Ta,count:_r,lastTotal:0})}Ji.length||(Cc+=i,Cc>.3&&bx()),me.root.position.set(Bt.x,0,Bt.z),me.root.rotation.y=ui,me.update(i,Fe,{moving:!1,speed:0});return}const e=Kc(Q);if(an.length>=e?(!ie||ie.kind!=="machine")&&(ie=Ru(),Ye=[],fn=0):ie?.kind==="machine"&&(ie=null,Ye=[]),ie?.kind==="pickup"&&(!ie.slot||!ie.slot.active)&&(ie=null,Ye=[]),ie||(ie=Ru(),Ye=[],fn=0,hr=0,As=0,fa={x:Bt.x,z:Bt.z}),!ie){me.root.position.set(Bt.x,0,Bt.z),me.root.rotation.y=ui,me.update(i,Fe,{moving:!1,speed:0});return}const n=ie.x-Bt.x,s=ie.z-Bt.z,r=Math.hypot(n,s);if(ie.kind==="pickup"&&r<.95){const m=qe.collect(ie.slot,Fe);if(m){const h=Tc(m.type,m.golden);an.push(h),Q.stats.collected++,m.golden?(Q.stats.golden++,Qt.play("coin"),gi(m.position.clone().setY(1.1),16765503,10,3.4),js(m.position.clone().setY(2.3),`ROBOT: złota ${m.type==="bottle"?"butelka":"puszka"} ×15!`,"money")):gi(m.position.clone().setY(1),m.type==="bottle"?4903935:16751194,5,2.2),me.setCargo(an.length),wc(500)}ie=null,Ye=[],fn=0,hr=0,As=0,me.root.position.set(Bt.x,0,Bt.z),me.root.rotation.y=ui,me.update(i,Fe,{moving:!1,speed:0});return}if(ie.kind==="machine"&&r<1.05){Cu();return}(!Ye.length||fn>=Ye.length)&&(Ye=Ao(Bt.x,Bt.z,ie.x,ie.z),fn=0);let a=Ye[fn];a||(a={x:ie.x,z:ie.z});let o=a.x-Bt.x,l=a.z-Bt.z,c=Math.hypot(o,l);for(;c<.5&&fn<Ye.length-1;)fn++,a=Ye[fn],o=a.x-Bt.x,l=a.z-Bt.z,c=Math.hypot(o,l);if(c<.02){if(ie.kind==="pickup"&&r<1.25){const m=qe.collect(ie.slot,Fe);if(m){const h=Tc(m.type,m.golden);an.push(h),Q.stats.collected++,m.golden&&(Q.stats.golden++,Qt.play("coin"),js(m.position.clone().setY(2.3),`ROBOT: złota ${m.type==="bottle"?"butelka":"puszka"} ×15!`,"money")),me.setCargo(an.length),wc(500)}ie=null,Ye=[],fn=0}else if(ie.kind==="machine"&&r<1.3){Cu();return}else Ye=Ao(Bt.x,Bt.z,ie.x,ie.z),fn=0;me.root.position.set(Bt.x,0,Bt.z),me.root.rotation.y=ui,me.update(i,Fe,{moving:!1,speed:0});return}const u=Math.min(c,t*i),f=o/c,p=l/c,d=Bt.x,_=Bt.z;Bt.x+=f*u,Bt.z+=p*u,bt.resolveCollisions(Bt,cx),hr+=i,hr>=.8&&(Math.hypot(Bt.x-fa.x,Bt.z-fa.z)<Math.max(.18,t*.14)?(As++,Ye=Ao(Bt.x,Bt.z,ie.x,ie.z),fn=0,As>4&&ie.kind==="pickup"&&ie.slot&&(ie=null,As=0)):As=0,hr=0,fa={x:Bt.x,z:Bt.z});const g=Math.hypot(Bt.x-d,Bt.z-_);if(g>5e-4){const m=Math.atan2(Bt.x-d,Bt.z-_);ui=Pc(ui,m,1-Math.exp(-i*12))}me.root.position.set(Bt.x,0,Bt.z),me.root.rotation.y=ui,me.update(i,Fe,{moving:g>.001,speed:t})}function rn(i,t,e,n){return{x:(i-Nt.minX)/(Nt.maxX-Nt.minX)*e,y:(t-Nt.minZ)/(Nt.maxZ-Nt.minZ)*n}}function wx(){const i=document.createElement("canvas");i.width=tt.minimapCanvas?.width||448,i.height=tt.minimapCanvas?.height||368;const t=i.getContext("2d"),e=i.width,n=i.height,s=e/(Nt.maxX-Nt.minX),r=n/(Nt.maxZ-Nt.minZ);t.fillStyle="#8bc96c",t.fillRect(0,0,e,n);for(const[c,u]of Jc){const f=rn(c,u,e,n);t.fillStyle="#75bd5c",t.beginPath(),t.ellipse(f.x,f.y,10.5*s,8.5*r,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(54, 112, 55, 0.35)",t.lineWidth=1.5,t.stroke()}const a=rn(he.x-he.w/2,he.z-he.d/2,e,n);t.fillStyle="#e7d9bf",t.fillRect(a.x,a.y,he.w*s,he.d*r);const o=rn(he.x,he.z,e,n);t.strokeStyle="rgba(150, 118, 72, 0.45)",t.lineWidth=1.5,t.beginPath(),t.arc(o.x,o.y,5.2*s,0,Math.PI*2),t.stroke(),t.fillStyle="#d7cdb8";for(const c of xr){const u=rn(c.x-c.w/2,c.z-c.d/2,e,n);t.fillRect(u.x-1*s,u.y-1*r,(c.w+2)*s,(c.d+2)*r)}t.fillStyle="#4e5b64";for(const c of xr){const u=rn(c.x-c.w/2,c.z-c.d/2,e,n);t.fillRect(u.x,u.y,c.w*s,c.d*r)}t.strokeStyle="rgba(245, 231, 190, 0.55)",t.lineWidth=1,t.setLineDash([3,4]);for(const c of xr)if(c.w>c.d){const u=rn(c.x-c.w/2+1.2,c.z,e,n),f=rn(c.x+c.w/2-1.2,c.z,e,n);t.beginPath(),t.moveTo(u.x,u.y),t.lineTo(f.x,f.y),t.stroke()}else{const u=rn(c.x,c.z-c.d/2+1.2,e,n),f=rn(c.x,c.z+c.d/2-1.2,e,n);t.beginPath(),t.moveTo(u.x,u.y),t.lineTo(f.x,f.y),t.stroke()}t.setLineDash([]);const l=rn(yo.x,yo.z,e,n);t.fillStyle="#5bb6e0",t.strokeStyle="rgba(255, 255, 255, 0.65)",t.lineWidth=1.5,t.beginPath(),t.arc(l.x,l.y,yo.r*s,0,Math.PI*2),t.fill(),t.stroke();for(const c of Qc){const u=Gn[Math.max(0,Math.min(Gn.length-1,c.palette))],f=rn(c.x-c.w/2,c.z-c.d/2,e,n);t.fillStyle=`#${u.wall.toString(16).padStart(6,"0")}`,t.fillRect(f.x,f.y,c.w*s,c.d*r),t.strokeStyle="rgba(48, 43, 36, 0.5)",t.lineWidth=1,t.strokeRect(f.x+.5,f.y+.5,Math.max(1,c.w*s-1),Math.max(1,c.d*r-1))}return i}function Ff(){if(!tt.minimapCanvas)return;To||(To=tt.minimapCanvas.getContext("2d")),wo||(wo=wx());const i=To,t=tt.minimapCanvas.width,e=tt.minimapCanvas.height;i.clearRect(0,0,t,e),i.drawImage(wo,0,0);let n=0;if(qe)for(const l of qe.slots){if(!l.active)continue;n++;const c=rn(l.root.position.x,l.root.position.z,t,e),u=l.golden,f=u?"#ffd23f":l.type==="bottle"?"#34c7ff":"#ff8a4d";u?(i.save(),i.shadowColor="#ffd23f",i.shadowBlur=10,i.fillStyle=f,i.beginPath(),i.arc(c.x,c.y,5.2,0,Math.PI*2),i.fill(),i.restore(),i.strokeStyle="#5a3a00",i.lineWidth=1.6,i.stroke()):(i.fillStyle=f,i.beginPath(),i.arc(c.x,c.y,3.1,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(8, 45, 48, 0.85)",i.lineWidth=1.3,i.stroke())}const s=rn($e.x,$e.z,t,e);if(i.save(),i.translate(s.x,s.y),i.rotate(Math.PI/4),i.fillStyle="#c8f23c",i.strokeStyle="#083f43",i.lineWidth=2.4,i.fillRect(-7,-7,14,14),i.strokeRect(-7,-7,14,14),i.restore(),i.fillStyle="#083f43",i.beginPath(),i.arc(s.x,s.y,2.4,0,Math.PI*2),i.fill(),mi&&me){const l=rn(Bt.x,Bt.z,t,e);i.fillStyle="#20c2ae",i.strokeStyle="#053f3f",i.lineWidth=2.2,i.beginPath(),i.arc(l.x,l.y,5.4,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle="#fff8e7",i.beginPath(),i.arc(l.x,l.y,1.9,0,Math.PI*2),i.fill()}const r=rn(Zt.x,Zt.z,t,e),a=Math.sin(Hn),o=Math.cos(Hn);if(i.save(),i.translate(r.x,r.y),i.rotate(Math.atan2(o,a)+Math.PI/2),i.fillStyle="#fff8e7",i.strokeStyle="#083f43",i.lineWidth=2.4,i.beginPath(),i.moveTo(0,-11),i.lineTo(7.2,7),i.lineTo(0,3.4),i.lineTo(-7.2,7),i.closePath(),i.fill(),i.stroke(),i.restore(),i.fillStyle="#083f43",i.beginPath(),i.arc(r.x,r.y,3.2,0,Math.PI*2),i.fill(),i.fillStyle="#c8f23c",i.beginPath(),i.arc(r.x,r.y,1.8,0,Math.PI*2),i.fill(),tt.minimapCount&&qe){const l=mi?` • R${an.length}`:"";tt.minimapCount.textContent=`${n} / ${qe.slots.length}${l}`}}function al(i,t=!1){Qn=ni(Qn,.28,1.2),Wn=ni(Wn,6,14.5),Eu.set(Zt.x,2.05+Pn*.45,Zt.z),Ei.lerp(Eu,t?1:1-Math.exp(-i*10)),vr+=(Wn-vr)*(t?1:1-Math.exp(-i*9));const e=Math.cos(Qn),n=Math.sin(Qn),s=Math.sin(Jn),r=Math.cos(Jn);let a=vr,o=Ei.x+s*e*a,l=Ei.z+r*e*a;for(let u=0;u<14&&bt.cameraBlockedAt(o,l,.34);u++)a*=.88,o=Ei.x+s*e*a,l=Ei.z+r*e*a;const c=Math.max(1.15,Ei.y+n*a);bt.camera.position.set(o,c,l),bt.camera.lookAt(Ei)}function Dc(){Ei.set(Zt.x,2.05+Pn*.45,Zt.z),vr=Wn,al(.016,!0)}function Lc(){if(!bt)return;const i=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);bt.resize(i,t)}function Ro(){Q.muted=!Q.muted,Qt.setMuted(Q.muted),Cf(),Kn(),Q.muted||(Qt.unlock(),Qt.play("click"))}function Pu(i){const t=tt.joystick.getBoundingClientRect(),e=t.left+t.width/2,n=t.top+t.height/2,s=t.width*.3;let r=i.clientX-e,a=i.clientY-n;const o=Math.hypot(r,a);o>s&&(r=r/o*s,a=a/o*s),yn.x=r/s,yn.y=a/s,tt.joystickKnob.style.transform=`translate(${r.toFixed(1)}px, ${a.toFixed(1)}px)`}function Ra(){yn.active=!1,yn.pointerId=null,yn.x=0,yn.y=0,tt.joystickKnob&&(tt.joystickKnob.style.transform="translate(0px, 0px)")}let Co=0;function Tx(){window.addEventListener("keydown",e=>{if(e.code==="KeyM"&&!e.repeat){Qt.unlock(),Ro();return}if(e.code==="Escape"){ke&&(e.preventDefault(),xa());return}if(e.code==="KeyU"&&!e.repeat){if(e.preventDefault(),Qt.unlock(),!cn)return;ke?xa():wa();return}if(!ke){if(Qt.unlock(),e.code==="KeyE"&&!e.repeat){Ic();return}if(e.code==="Space"){e.preventDefault(),e.repeat||wu();return}["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&(e.preventDefault(),cn&&Mn.add(e.code))}}),window.addEventListener("keyup",e=>{Mn.delete(e.code)}),window.addEventListener("blur",()=>{Mn.clear(),kn=null,Ra(),ke||Be.set(0,0)}),tt.canvas.addEventListener("pointerdown",e=>{if(!(ke||!cn)&&!(e.pointerType==="mouse"&&e.button!==0)){kn={id:e.pointerId,x:e.clientX,y:e.clientY};try{tt.canvas.setPointerCapture(e.pointerId)}catch{}Qt.unlock()}}),tt.canvas.addEventListener("pointermove",e=>{if(!kn||kn.id!==e.pointerId)return;const n=e.clientX-kn.x,s=e.clientY-kn.y;kn.x=e.clientX,kn.y=e.clientY,Jn-=n*.0052,Qn=ni(Qn+s*.0042,.28,1.2)});const i=e=>{kn&&kn.id===e.pointerId&&(kn=null)};tt.canvas.addEventListener("pointerup",i),tt.canvas.addEventListener("pointercancel",i),tt.canvas.addEventListener("lostpointercapture",i),tt.canvas.addEventListener("wheel",e=>{ke||(e.preventDefault(),Wn=ni(Wn+e.deltaY*.0038,6,14.5))},{passive:!1}),tt.canvas.addEventListener("contextmenu",e=>e.preventDefault()),tt.joystick.addEventListener("pointerdown",e=>{if(!(ke||Le)){e.preventDefault(),Qt.unlock(),yn.active=!0,yn.pointerId=e.pointerId;try{tt.joystick.setPointerCapture(e.pointerId)}catch{}Pu(e)}}),tt.joystick.addEventListener("pointermove",e=>{!yn.active||yn.pointerId!==e.pointerId||(e.preventDefault(),Pu(e))});const t=e=>{yn.pointerId===e.pointerId&&Ra()};tt.joystick.addEventListener("pointerup",t),tt.joystick.addEventListener("pointercancel",t),tt.joystick.addEventListener("lostpointercapture",t),tt.jumpBtn.addEventListener("pointerdown",e=>{e.preventDefault(),wu()}),tt.touchAction.addEventListener("click",e=>{e.preventDefault(),Ic()}),tt.upgradeBtn.addEventListener("click",()=>{Qt.unlock(),wa()}),tt.soundBtn.addEventListener("click",()=>{Qt.unlock(),Ro()}),tt.soundBtnTouch.addEventListener("click",()=>{Qt.unlock(),Ro()}),tt.modal.addEventListener("click",e=>{const n=e.target instanceof Element?e.target:null;if(!n)return;if(n.closest("[data-close-modal]")){xa();return}const s=n.closest("[data-buy]");s&&ax(s.getAttribute("data-buy"))}),tt.resetBtn.addEventListener("click",()=>{if(Qt.unlock(),!Ac){Ac=!0;const e=++Rc;tt.resetBtn.classList.add("confirm"),tt.resetBtn.querySelector("span").textContent="Kliknij ponownie",Qt.play("open"),window.clearTimeout(Co),Co=window.setTimeout(()=>{Rc===e&&za()},3200);return}window.clearTimeout(Co),ox()}),window.addEventListener("resize",Lc),window.addEventListener("orientationchange",()=>window.setTimeout(Lc,120)),window.addEventListener("pagehide",Kn),window.addEventListener("beforeunload",Kn),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&Kn()}),window.setInterval(()=>{cn&&!ke&&!Le&&Kn()},8e3),tt.canvas.addEventListener("webglcontextlost",e=>{e.preventDefault(),bt?.renderer.setAnimationLoop(null),tt.errorText.textContent="Kontekst graficzny został utracony. Odśwież stronę, aby wrócić do gry.",zf(new Error("WebGL context lost"))})}let kn=null;const ha={frames:0,scheduled:!1};function Ax(){cn||(cn=!0,tt.loader.classList.add("loader-done"),document.body.dataset.ready="true",Ii="",Fa(),window.setTimeout(()=>{cn&&(pi(`Plecak: ${Ln(Q)} szt. • Podejdź do kauciomatu, aby oddać opakowania!`,"gold","bag",4200),nl.hasProgress&&window.setTimeout(()=>{cn&&pi(`Wczytano postęp: ${dn(Q.money)} • plecak ${Me.length}/${Ln(Q)}`,"gold","check",4200)},650))},1500))}function zf(i){console.error(i),cn=!1,tt.loader.classList.add("loader-done"),tt.errorScreen.classList.remove("hidden"),document.body.dataset.ready="error"}function Rx(i){const t=va?ni((i-va)/1e3,.001,.1):.016;va=i,Fe+=t,dx(),cn&&(Mx(t),Sx(t),Ex(t),Fa(),Ff()),bt.updateEnvironment(Fe,t,{machineActive:Dn==="machine"||Le,kioskActive:Dn==="kiosk"}),xx(t),al(t),bt.renderer.render(bt.scene,bt.camera),!cn&&!ha.scheduled&&(ha.frames++,ha.frames>=2&&(ha.scheduled=!0,window.setTimeout(Ax,280)))}function Cx(){try{bt=Y_(tt.canvas),Qt=new tx(Q.muted),Cf(),Xe=$_(bt.scene),Xe.rebuildPack(Ln(Q),Me),Xe.root.position.set(Zt.x,0,Zt.z),Xe.root.rotation.y=Hn,me=Z_(bt.scene),me.setActive(!1),qe=new Q_(bt.scene,bt.spawnPoints,{activeCount:46,world:bt,avoid:{x:Zt.x,z:Zt.z,radius:3.4}}),bt.machine.setScreen({perItem:Fn(Q),status:"idle",amount:0,count:0,lastTotal:0}),Tx(),Lc(),ns(),jc(Q)>0&&rl(),Dc(),bt.updateEnvironment(0,.016,{}),Xe.update(.016,0,{}),Ff(),bt.renderer.render(bt.scene,bt.camera),va=0,bt.renderer.setAnimationLoop(Rx),window.__kauca={get ready(){return cn},snapshot(){return{ready:cn,money:Q.money,upgrades:{...Q.upgrades},stats:{...Q.stats},muted:Q.muted,inventory:Me.slice(),capacity:Ln(Q),itemValue:Fn(Q),pickupRadius:gf(Q),speed:_f(Q),nearTarget:Dn,depositing:Le,modalOpen:ke,player:{x:Number(Zt.x.toFixed(2)),z:Number(Zt.z.toFixed(2)),y:Number(Pn.toFixed(2))},camera:{yaw:Number(Jn.toFixed(2)),pitch:Number(Qn.toFixed(2)),dist:Number(Wn.toFixed(2))},restocked:qe.restocked,pendingRespawns:qe.pending.length,spawnPoints:qe.spawnPoints.length,goldenPickups:qe.slots.filter(i=>i.active&&i.golden).length,robot:{active:mi,level:Q.upgrades.robot,x:Number(Bt.x.toFixed(2)),z:Number(Bt.z.toFixed(2)),cargo:an.length,capacity:Kc(Q),unloading:ss},activePickups:qe.slots.filter(i=>i.active).map(i=>({type:i.type,golden:i.golden,x:Number(i.root.position.x.toFixed(2)),z:Number(i.root.position.z.toFixed(2))}))}},teleport(i,t){Zt.set(i,0,t),bt.resolveCollisions(Zt,pf),Be.set(0,0),Pn=0,ji=0,Ti=!0,Dc()},interact(){Ic()},openUpgrades(){wa()},closeUpgrades(){xa()},setCamera(i,t=Qn,e=Wn){Jn=i,Qn=ni(t,.28,1.2),Wn=ni(e,6,14.5),al(.016,!0)},renderInfo(){const i=bt?.renderer.info;return i?{calls:i.render.calls,triangles:i.render.triangles,geometries:i.memory.geometries,textures:i.memory.textures}:null},refreshState(){const i=wf();Q=i.state,Me.length=0,Me.push(...i.inventory),Xe?.rebuildPack(Ln(Q),Me),ns()}}}catch(i){zf(i)}}Cx();
