(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e,t,n,r,i,a,o,s,c,l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,T=1016,E=1017,D=1018,O=1020,k=35902,A=35899,j=1021,M=1022,N=1023,ee=1026,P=1027,te=1028,ne=1029,re=1030,ie=1031,ae=1033,F=33776,oe=33777,se=33778,ce=33779,le=35840,ue=35841,de=35842,fe=35843,pe=36196,me=37492,he=37496,ge=37488,_e=37489,ve=37490,ye=37491,be=37808,xe=37809,Se=37810,Ce=37811,we=37812,Te=37813,Ee=37814,et=37815,tt=37816,nt=37817,rt=37818,it=37819,at=37820,ot=37821,st=36492,ct=36494,lt=36495,I=36283,ut=36284,dt=36285,ft=36286,L=2300,pt=2301,mt=2302,ht=2303,gt=2400,_t=2401,vt=2402,yt=3200,bt=`srgb`,xt=`srgb-linear`,St=`linear`,Ct=`srgb`,wt=7680,Tt=35044,Et=2e3;function en(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var tn={};function nn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function rn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=rn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function an(...e){e=rn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function on(...e){let t=e.join(` `);t in tn||(tn[t]=!0,R(...e))}var sn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ln=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),un=1234567,dn=Math.PI/180,fn=180/Math.PI;function pn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ln[e&255]+ln[e>>8&255]+ln[e>>16&255]+ln[e>>24&255]+`-`+ln[t&255]+ln[t>>8&255]+`-`+ln[t>>16&15|64]+ln[t>>24&255]+`-`+ln[n&63|128]+ln[n>>8&255]+`-`+ln[n>>16&255]+ln[n>>24&255]+ln[r&255]+ln[r>>8&255]+ln[r>>16&255]+ln[r>>24&255]).toLowerCase()}function mn(e,t,n){return Math.max(t,Math.min(n,e))}function hn(e,t){return(e%t+t)%t}function gn(e,t,n){return(1-n)*e+n*t}function _n(e){return 2**Math.floor(Math.log2(e))}function vn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function yn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=vn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function bn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=vn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var xn={DEG2RAD:dn,RAD2DEG:fn,generateUUID:pn,clamp:mn,euclideanModulo:hn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:gn,damp:function(e,t,n,r){return gn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(hn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(un=e);let t=un+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*dn},radToDeg:function(e){return e*fn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:_n,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:bn,denormalize:yn};o=Symbol.iterator;var z=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mn(this.x,e.x,t.x),this.y=mn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mn(this.x,e,t),this.y=mn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[o](){yield this.x,yield this.y}};e=z,e.prototype.isVector2=!0;var Sn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};s=Symbol.iterator;var B=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mn(this.x,e.x,t.x),this.y=mn(this.y,e.y,t.y),this.z=mn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mn(this.x,e,t),this.y=mn(this.y,e,t),this.z=mn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cn.copy(this).projectOnVector(e),this.sub(Cn)}reflect(e){return this.sub(Cn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[s](){yield this.x,yield this.y,yield this.z}};t=B,t.prototype.isVector3=!0;var Cn=new B,wn=new Sn,Tn=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return on(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(En.makeScale(e,t)),this}rotate(e){return on(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(En.makeRotation(-e)),this}translate(e,t){return on(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(En.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=Tn,n.prototype.isMatrix3=!0;var En=new Tn,er=new Tn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tr=new Tn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),nr=function(){let e={enabled:!0,workingColorSpace:xt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=rr(e.r),e.g=rr(e.g),e.b=rr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ir(e.r),e.g=ir(e.g),e.b=ir(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?St:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[xt]:{primaries:t,whitePoint:r,transfer:St,toXYZ:er,fromXYZ:tr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:t,whitePoint:r,transfer:Ct,toXYZ:er,fromXYZ:tr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),e}();function rr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ir(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ar,or=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=en(`canvas`)),ar.width=e.width,ar.height=e.height;let t=ar.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=en(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=rr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(rr(t[e]/255)*255):t[e]=rr(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},sr=0,cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sr++}),this.uuid=pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(lr(r[t].image)):e.push(lr(r[t]))}else e=lr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function lr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?or.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var ur=0,dr=new B,fr=class e extends cn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=N,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ur++}),this.uuid=pn(),this.name=``,this.source=new cr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dr).x}get height(){return this.source.getSize(dr).y}get depth(){return this.source.getSize(dr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fr.DEFAULT_IMAGE=null,fr.DEFAULT_MAPPING=300,fr.DEFAULT_ANISOTROPY=1,c=Symbol.iterator;var pr=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mn(this.x,e.x,t.x),this.y=mn(this.y,e.y,t.y),this.z=mn(this.z,e.z,t.z),this.w=mn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mn(this.x,e,t),this.y=mn(this.y,e,t),this.z=mn(this.z,e,t),this.w=mn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[c](){yield this.x,yield this.y,yield this.z,yield this.w}};r=pr,r.prototype.isVector4=!0;var mr=class extends cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pr(0,0,e,t),this.scissorTest=!1,this.viewport=new pr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new fr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},hr=class extends mr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gr=class extends fr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_r=class extends fr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},vr=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/yr.setFromMatrixColumn(e,0).length(),i=1/yr.setFromMatrixColumn(e,1).length(),a=1/yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xr,e,Sr)}lookAt(e,t,n){let r=this.elements;return Tr.subVectors(e,t),Tr.lengthSq()===0&&(Tr.z=1),Tr.normalize(),Cr.crossVectors(n,Tr),Cr.lengthSq()===0&&(Math.abs(n.z)===1?Tr.x+=1e-4:Tr.z+=1e-4,Tr.normalize(),Cr.crossVectors(n,Tr)),Cr.normalize(),wr.crossVectors(Tr,Cr),r[0]=Cr.x,r[4]=wr.x,r[8]=Tr.x,r[1]=Cr.y,r[5]=wr.y,r[9]=Tr.y,r[2]=Cr.z,r[6]=wr.z,r[10]=Tr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=yr.set(r[0],r[1],r[2]).length(),o=yr.set(r[4],r[5],r[6]).length(),s=yr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),br.copy(this);let c=1/a,l=1/o,u=1/s;return br.elements[0]*=c,br.elements[1]*=c,br.elements[2]*=c,br.elements[4]*=l,br.elements[5]*=l,br.elements[6]*=l,br.elements[8]*=u,br.elements[9]*=u,br.elements[10]*=u,t.setFromRotationMatrix(br),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Et,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Et,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};i=vr,i.prototype.isMatrix4=!0;var yr=new B,br=new vr,xr=new B(0,0,0),Sr=new B(1,1,1),Cr=new B,wr=new B,Tr=new B,Er=new vr,ei=new Sn,ti=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-mn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(mn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-mn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(mn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Er.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Er,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ei.setFromEuler(this),this.setFromQuaternion(ei,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER=`XYZ`;var ni=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ri=0,ii=new B,ai=new Sn,oi=new vr,si=new B,ci=new B,li=new B,ui=new Sn,di=new B(1,0,0),fi=new B(0,1,0),pi=new B(0,0,1),mi={type:`added`},hi={type:`removed`},gi={type:`childadded`,child:null},_i={type:`childremoved`,child:null},vi=!0,yi=!0,bi=class e extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ri++}),this.uuid=pn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new ti,r=new Sn,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new vr},normalMatrix:{value:new Tn}}),this.matrix=new vr,this.matrixWorld=new vr,this.matrixAutoUpdate=vi,this.matrixWorldAutoUpdate=yi,this.matrixWorldNeedsUpdate=!1,this.layers=new ni,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ai.setFromAxisAngle(e,t),this.quaternion.multiply(ai),this}rotateOnWorldAxis(e,t){return ai.setFromAxisAngle(e,t),this.quaternion.premultiply(ai),this}rotateX(e){return this.rotateOnAxis(di,e)}rotateY(e){return this.rotateOnAxis(fi,e)}rotateZ(e){return this.rotateOnAxis(pi,e)}translateOnAxis(e,t){return ii.copy(e).applyQuaternion(this.quaternion),this.position.add(ii.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(di,e)}translateY(e){return this.translateOnAxis(fi,e)}translateZ(e){return this.translateOnAxis(pi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?si.copy(e):si.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ci.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(ci,si,this.up):oi.lookAt(si,ci,this.up),this.quaternion.setFromRotationMatrix(oi),r&&(oi.extractRotation(r.matrixWorld),ai.setFromRotationMatrix(oi),this.quaternion.premultiply(ai.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?an(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mi),gi.child=e,this.dispatchEvent(gi),gi.child=null):an(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hi),_i.child=e,this.dispatchEvent(_i),_i.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mi),gi.child=e,this.dispatchEvent(gi),gi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ci,e,li),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ci,ui,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return on(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),vi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){on(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),vi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return on(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),yi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){on(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),yi=e}};bi.DEFAULT_UP=new B(0,1,0);var V=class extends bi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},xi={type:`move`},Si=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new V,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new V,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new V,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new V;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ci={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},wi={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function Ei(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nr.workingColorSpace){return this.r=e,this.g=t,this.b=n,nr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nr.workingColorSpace){if(e=hn(e,1),t=mn(t,0,1),n=mn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ei(i,r,e+1/3),this.g=Ei(i,r,e),this.b=Ei(i,r,e-1/3)}return nr.colorSpaceToWorking(this,r),this}setStyle(e,t=bt){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Ci[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return nr.workingToColorSpace(ea.copy(this),e),Math.round(mn(ea.r*255,0,255))*65536+Math.round(mn(ea.g*255,0,255))*256+Math.round(mn(ea.b*255,0,255))}getHexString(e=bt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nr.workingColorSpace){nr.workingToColorSpace(ea.copy(this),t);let n=ea.r,r=ea.g,i=ea.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=nr.workingColorSpace){return nr.workingToColorSpace(ea.copy(this),t),e.r=ea.r,e.g=ea.g,e.b=ea.b,e}getStyle(e=bt){nr.workingToColorSpace(ea.copy(this),e);let t=ea.r,n=ea.g,r=ea.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Ti),wi.s===0&&(wi.h=Ti.h),Ti.s===0&&(Ti.h=wi.h);let n=gn(wi.h,Ti.h,t),r=gn(wi.s,Ti.s,t),i=gn(wi.l,Ti.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ea=new H;H.NAMES=Ci;var ta=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new H(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},na=class extends bi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ra=new B,ia=new B,aa=new B,oa=new B,sa=new B,ca=new B,la=new B,ua=new B,da=new B,fa=new B,pa=new pr,ma=new pr,ha=new pr,ga=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ra.subVectors(e,t),r.cross(ra);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ra.subVectors(r,t),ia.subVectors(n,t),aa.subVectors(e,t);let a=ra.dot(ra),o=ra.dot(ia),s=ra.dot(aa),c=ia.dot(ia),l=ia.dot(aa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,oa)!==null&&oa.x>=0&&oa.y>=0&&oa.x+oa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,oa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,oa.x),s.addScaledVector(a,oa.y),s.addScaledVector(o,oa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return pa.setScalar(0),ma.setScalar(0),ha.setScalar(0),pa.fromBufferAttribute(e,t),ma.fromBufferAttribute(e,n),ha.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(pa,i.x),a.addScaledVector(ma,i.y),a.addScaledVector(ha,i.z),a}static isFrontFacing(e,t,n,r){return ra.subVectors(n,t),ia.subVectors(e,t),ra.cross(ia).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ra.subVectors(this.c,this.b),ia.subVectors(this.a,this.b),ra.cross(ia).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;sa.subVectors(r,n),ca.subVectors(i,n),ua.subVectors(e,n);let s=sa.dot(ua),c=ca.dot(ua);if(s<=0&&c<=0)return t.copy(n);da.subVectors(e,r);let l=sa.dot(da),u=ca.dot(da);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(sa,a);fa.subVectors(e,i);let f=sa.dot(fa),p=ca.dot(fa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ca,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return la.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(la,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(sa,a).addScaledVector(ca,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_a=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ya.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ya.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ya.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ya):ya.fromBufferAttribute(r,t),ya.applyMatrix4(e.matrixWorld),this.expandByPoint(ya);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ya),ya.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(eo),to.subVectors(this.max,eo),xa.subVectors(e.a,eo),Sa.subVectors(e.b,eo),Ca.subVectors(e.c,eo),!ao(io,xa,Sa,Ca,to)))return!1;wa.subVectors(Sa,xa),Ta.subVectors(Ca,Sa),Ea.subVectors(xa,Ca);let t=[0,-wa.z,wa.y,0,-Ta.z,Ta.y,0,-Ea.z,Ea.y,wa.z,0,-wa.x,Ta.z,0,-Ta.x,Ea.z,0,-Ea.x,-wa.y,wa.x,0,-Ta.y,Ta.x,0,-Ea.y,Ea.x,0];return ao(t,xa,Sa,Ca,to)?(no.crossVectors(wa,Ta),t=[no.x,no.y,no.z],ao(t,xa,Sa,Ca,to)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ya).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ya).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(va)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},va=[new B,new B,new B,new B,new B,new B,new B,new B],ya=new B,ba=new _a,xa=new B,Sa=new B,Ca=new B,wa=new B,Ta=new B,Ea=new B,eo=new B,to=new B,no=new B,ro=new B,io=[1,0,0,0,1,0,0,0,1];function ao(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ro.fromArray(e,a);let o=i.x*Math.abs(ro.x)+i.y*Math.abs(ro.y)+i.z*Math.abs(ro.z),s=t.dot(ro),c=n.dot(ro),l=r.dot(ro);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var oo=new B,so=new z,co=0,lo=class extends cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:co++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Tt,this.updateRanges=[],this.gpuType=w,this.version=0,this._normalizationScale=e===void 0?void 0:vn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix4(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyNormalMatrix(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.transformDirection(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?bn(e,this.array):Math.round(e*t)}},uo=class extends lo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},fo=class extends lo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},po=class extends lo{constructor(e,t,n){super(new Float32Array(e),t,n)}},mo=new _a,ho=new B,go=new B,_o=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?mo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ho,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(go)),this.expandByPoint(ho.copy(e.center).sub(go)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vo=0,yo=new vr,bo=new bi,xo=new B,So=new _a,Co=new _a,wo=new B,To=new B,Eo=new B,es=class e extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vo++}),this.uuid=pn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?fo:uo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Tn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yo.makeRotationFromQuaternion(e),this.applyMatrix4(yo),this}rotateX(e){return yo.makeRotationX(e),this.applyMatrix4(yo),this}rotateY(e){return yo.makeRotationY(e),this.applyMatrix4(yo),this}rotateZ(e){return yo.makeRotationZ(e),this.applyMatrix4(yo),this}translate(e,t,n){return yo.makeTranslation(e,t,n),this.applyMatrix4(yo),this}scale(e,t,n){return yo.makeScale(e,t,n),this.applyMatrix4(yo),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new po(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _a);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)an(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];So.setFromBufferAttribute(n),this.morphTargetsRelative?(To.addVectors(this.boundingBox.min,So.min),Eo.addVectors(this.boundingBox.max,So.max),this.boundingBox.expandByPoint(To),this.boundingBox.expandByPoint(Eo)):(this.boundingBox.expandByPoint(So.min),this.boundingBox.expandByPoint(So.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&an(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _o);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)an(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(So.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Co.setFromBufferAttribute(n),this.morphTargetsRelative?(To.addVectors(So.min,Co.min),Eo.addVectors(So.max,Co.max),So.expandByPoint(To),So.expandByPoint(Eo)):(So.expandByPoint(Co.min),So.expandByPoint(Co.max))}So.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)wo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(wo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)wo.fromBufferAttribute(a,t),o&&(xo.fromBufferAttribute(e,t),wo.add(xo)),r=Math.max(r,n.distanceToSquared(wo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&an(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){an(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new lo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new lo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wo.fromBufferAttribute(e,t),wo.normalize(),e.setXYZ(t,wo.x,wo.y,wo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new lo(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Tt,this.updateRanges=[],this.version=0,this.uuid=pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ns(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ns(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ns(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=pn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var rs=new B,is=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:vn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyMatrix4(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyNormalMatrix(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.transformDirection(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){nn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new lo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){nn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?bn(e,this.data.array):Math.round(e*t)}},as=new B,os=new B,ss=new Tn,cs=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=as.subVectors(n,t).cross(os.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(as),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ss.getNormalMatrix(e),r=this.coplanarPoint(as).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ls=0,us=class extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ls++}),this.uuid=pn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wt,this.stencilZFail=wt,this.stencilZPass=wt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new cs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ds=class extends us{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fs,ps=new B,ms=new B,hs=new B,gs=new z,_s=new z,vs=new vr,ys=new B,bs=new B,xs=new B,Ss=new z,Cs=new z,ws=new z,Ts=class extends bi{constructor(e=new ds){if(super(),this.isSprite=!0,this.type=`Sprite`,fs===void 0){fs=new es;let e=new ts(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute(`position`,new is(e,3,0,!1)),fs.setAttribute(`uv`,new is(e,2,3,!1))}this.geometry=fs,this.material=e,this.center=new z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&an(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ms.setFromMatrixScale(this.matrixWorld),vs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-hs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Es(ys.set(-.5,-.5,0),hs,a,ms,r,i),Es(bs.set(.5,-.5,0),hs,a,ms,r,i),Es(xs.set(.5,.5,0),hs,a,ms,r,i),Ss.set(0,0),Cs.set(1,0),ws.set(1,1);let o=e.ray.intersectTriangle(ys,bs,xs,!1,ps);if(o===null&&(Es(bs.set(-.5,.5,0),hs,a,ms,r,i),Cs.set(0,1),(o=e.ray.intersectTriangle(ys,xs,bs,!1,ps))===null))return;let s=e.ray.origin.distanceTo(ps);s<e.near||s>e.far||t.push({distance:s,point:ps.clone(),uv:ga.getInterpolation(ps,ys,bs,xs,Ss,Cs,ws,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Es(e,t,n,r,i,a){gs.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?_s.copy(gs):(_s.x=a*gs.x-i*gs.y,_s.y=i*gs.x+a*gs.y),e.copy(t),e.x+=_s.x,e.y+=_s.y,e.applyMatrix4(vs)}var ec=new B,tc=new B,nc=new B,rc=new B,ic=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ec)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ec.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ec.copy(this.origin).addScaledVector(this.direction,t),ec.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){tc.copy(e).add(t).multiplyScalar(.5),nc.copy(t).sub(e).normalize(),rc.copy(this.origin).sub(tc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(nc),o=rc.dot(this.direction),s=-rc.dot(nc),c=rc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(tc).addScaledVector(nc,d),f}intersectSphere(e,t){if(e.radius<0)return null;ec.subVectors(e.center,this.origin);let n=ec.dot(this.direction),r=ec.dot(ec)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ec)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,ne=T-ee*D,re=E-P*D,ie=O-ee*A,ae=k-P*A,F=j-ee*N,oe=M-P*N,se=F*ae-oe*ie,ce=ne*oe-re*F,le=ie*re-ae*ne;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=te*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ac=class extends us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},oc=new vr,sc=new ic,cc=new _o,lc=new B,uc=new B,dc=new B,fc=new B,pc=new B,mc=new B,hc=new B,gc=new z,_c=new z,vc=new z,yc=new pr,bc=new pr,xc=new B,Sc=new B,Cc=class extends bi{constructor(e=new es,t=new ac){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){bc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(yc.fromBufferAttribute(a[e],t),o?bc.addScaledVector(yc,r):bc.addScaledVector(yc.sub(n),r))}n.add(bc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(i),sc.copy(e.ray).recast(e.near),cc.containsPoint(sc.origin)===!1&&(sc.intersectSphere(cc,lc)===null||sc.origin.distanceToSquared(lc)>(e.far-e.near)**2)||(oc.copy(i).invert(),sc.copy(e.ray).applyMatrix4(oc),(n.boundingBox===null||sc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,sc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=wc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=wc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=wc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=wc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function wc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,uc),e.getVertexAttribute(`position`,c,dc),e.getVertexAttribute(`position`,l,fc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Sc.copy(s),Sc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Sc);return c<n.near||c>n.far?null:{distance:c,point:Sc.clone(),object:e}}(e,t,n,r,uc,dc,fc,xc);if(u){let t=new B;ga.getBarycoord(xc,uc,dc,fc,t),i&&(e.getVertexAttribute(`uv`,s,gc),e.getVertexAttribute(`uv`,c,_c),e.getVertexAttribute(`uv`,l,vc),u.uv=new z().addScaledVector(gc,t.x).addScaledVector(_c,t.y).addScaledVector(vc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,gc),e.getVertexAttribute(`uv1`,c,_c),e.getVertexAttribute(`uv1`,l,vc),u.uv1=new z().addScaledVector(gc,t.x).addScaledVector(_c,t.y).addScaledVector(vc,t.z)),o&&(e.getVertexAttribute(`normal`,s,pc),e.getVertexAttribute(`normal`,c,mc),e.getVertexAttribute(`normal`,l,hc),u.normal=new B().addScaledVector(pc,t.x).addScaledVector(mc,t.y).addScaledVector(hc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};ga.getNormal(uc,dc,fc,n.normal),u.face=n,u.barycoord=t}return u}var Tc=class extends fr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ec=class extends lo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},el=new vr,tl=new vr,nl=[],rl=new _a,il=new vr,al=new Cc,ol=new _o,sl=class extends Cc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ec(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,il)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _a),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,el),rl.copy(e.boundingBox).applyMatrix4(el),this.boundingBox.union(rl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _o),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,el),ol.copy(e.boundingSphere).applyMatrix4(el),this.boundingSphere.union(ol)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(al.geometry=this.geometry,al.material=this.material,al.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ol.copy(this.boundingSphere),ol.applyMatrix4(n),e.ray.intersectsSphere(ol)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,el),tl.multiplyMatrices(n,el),al.matrixWorld=tl,al.raycast(e,nl);for(let e=0,n=nl.length;e<n;e++){let n=nl[e];n.instanceId=i,n.object=this,t.push(n)}nl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ec(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tc(new Float32Array(r*this.count),r,this.count,te,w));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cl=new _o,ll=new z(.5,.5),ul=new B,dl=class{constructor(e=new cs,t=new cs,n=new cs,r=new cs,i=new cs,a=new cs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Et,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cl)}intersectsSprite(e){return cl.center.set(0,0,0),cl.radius=.7071067811865476+ll.distanceTo(e.center),cl.applyMatrix4(e.matrixWorld),this.intersectsSphere(cl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ul.x=r.normal.x>0?e.max.x:e.min.x,ul.y=r.normal.y>0?e.max.y:e.min.y,ul.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fl=new vr,pl=class e{constructor(){this.coordinateSystem=Et,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];fl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new dl),n[e].setFromProjectionMatrix(fl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new dl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ml=class extends us{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hl=new B,gl=new B,_l=new vr,vl=new ic,yl=new _o,bl=new B,xl=new B,Sl=class extends bi{constructor(e=new es,t=new ml){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)hl.fromBufferAttribute(t,e-1),gl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=hl.distanceTo(gl);e.setAttribute(`lineDistance`,new po(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(r),yl.radius+=i,e.ray.intersectsSphere(yl)===!1)return;_l.copy(r).invert(),vl.copy(e.ray).applyMatrix4(_l);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Cl(this,e,vl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Cl(this,e,vl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Cl(this,e,vl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Cl(this,e,vl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Cl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(hl.fromBufferAttribute(s,i),gl.fromBufferAttribute(s,a),n.distanceSqToSegment(hl,gl,bl,xl)>r)return;bl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(bl);if(!(c<t.near||c>t.far))return{distance:c,point:xl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var wl=new B,Tl=new B,El=class extends Sl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)wl.fromBufferAttribute(t,e),Tl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+wl.distanceTo(Tl);e.setAttribute(`lineDistance`,new po(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},eu=class extends us{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tu=new vr,nu=new ic,ru=new _o,iu=new B,au=class extends bi{constructor(e=new es,t=new eu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ru.copy(n.boundingSphere),ru.applyMatrix4(r),ru.radius+=i,e.ray.intersectsSphere(ru)===!1)return;tu.copy(r).invert(),nu.copy(e.ray).applyMatrix4(tu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);iu.fromBufferAttribute(l,n),ou(iu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)iu.fromBufferAttribute(l,a),ou(iu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ou(e,t,n,r,i,a,o){let s=nu.distanceSqToPoint(e);if(s<n){let n=new B;nu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var su=class extends fr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cu=class extends fr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lu=class extends fr{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=ee,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},uu=class extends lu{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=ee){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},du=class extends fr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fu=class e extends es{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new po(c,3)),this.setAttribute(`normal`,new po(l,3)),this.setAttribute(`uv`,new po(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pu=class e extends es{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new po(a,3)),this.setAttribute(`normal`,new po(o,3)),this.setAttribute(`uv`,new po(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mu=class e extends es{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new po(u,3)),this.setAttribute(`normal`,new po(d,3)),this.setAttribute(`uv`,new po(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hu=class e extends mu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gu=class e extends es{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new po(i,3)),this.setAttribute(`normal`,new po(i.slice(),3)),this.setAttribute(`uv`,new po(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},_u=class e extends gu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},vu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new z:new B);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new vr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(mn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(mn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yu=class extends vu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bu=class extends yu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function xu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Su=new B,Cu=new B,wu=new xu,Tu=new xu,Eu=new xu,ed=class extends vu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(Cu.subVectors(n[0],n[1]).add(n[0]),s=Cu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(Su.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Su),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),wu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),Tu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),Eu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(wu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),Tu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),Eu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(wu.calc(o),Tu.calc(o),Eu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function td(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function nd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function rd(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var id=class extends vu{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(rd(e,n.x,r.x,i.x,a.x),rd(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ad=class extends vu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(rd(e,n.x,r.x,i.x,a.x),rd(e,n.y,r.y,i.y,a.y),rd(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},od=class extends vu{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sd=class extends vu{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cd=class extends vu{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2;return t.set(nd(e,n.x,r.x,i.x),nd(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ld=class extends vu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(nd(e,n.x,r.x,i.x),nd(e,n.y,r.y,i.y),nd(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ud=Object.freeze({__proto__:null,ArcCurve:bu,CatmullRomCurve3:ed,CubicBezierCurve:id,CubicBezierCurve3:ad,EllipseCurve:yu,LineCurve:od,LineCurve3:sd,QuadraticBezierCurve:cd,QuadraticBezierCurve3:ld,SplineCurve:class extends vu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(td(a,o.x,s.x,c.x,l.x),td(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}}}),dd=class e extends gu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},fd=class e extends gu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},pd=class e extends es{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new po(p,3)),this.setAttribute(`normal`,new po(m,3)),this.setAttribute(`uv`,new po(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},md=class e extends es{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new po(s,3)),this.setAttribute(`normal`,new po(c,3)),this.setAttribute(`uv`,new po(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},hd=class e extends es{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new po(p,3)),this.setAttribute(`normal`,new po(m,3)),this.setAttribute(`uv`,new po(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},gd=class e extends es{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new po(c,3)),this.setAttribute(`normal`,new po(l,3)),this.setAttribute(`uv`,new po(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},_d=class e extends es{constructor(e=new ld(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,s=new B,c=new z,l=new B,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new po(u,3)),this.setAttribute(`normal`,new po(d,3)),this.setAttribute(`uv`,new po(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ud[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function vd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(bd(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(bd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function yd(e){let t={};for(let n=0;n<e.length;n++){let r=vd(e[n]);for(let e in r)t[e]=r[e]}return t}function bd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:nr.workingColorSpace}var Sd={clone:vd,merge:yd},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Td=class extends us{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new pr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Tn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new vr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ed=class extends Td{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ef=class extends us{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tf=class extends us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=yt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nf=class extends us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function af(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var of=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sf=class extends of{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gt,endingEnd:gt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _t:i=e,o=2*t-n;break;case vt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case _t:a=e,s=2*n-t;break;case vt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},lf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},uf=class extends of{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=pf(n,t,g,y,r);i[p]=df(x,o,_,b,m)}return i}};function df(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ff(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function pf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=df(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ff(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var mf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=rf(t,this.TimeBufferType),this.values=rf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rf(e.times,Array),values:rf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),af(e.settings)&&(n.settings={inTangents:rf(e.settings.inTangents,Array),outTangents:rf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new uf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case L:t=this.InterpolantFactoryMethodDiscrete;break;case pt:t=this.InterpolantFactoryMethodLinear;break;case mt:t=this.InterpolantFactoryMethodSmooth;break;case ht:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return L;case this.InterpolantFactoryMethodLinear:return pt;case this.InterpolantFactoryMethodSmooth:return mt;case this.InterpolantFactoryMethodBezier:return ht}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;af(this.settings)&&(hf(this.settings.inTangents,e),hf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;af(this.settings)&&(gf(this.settings.inTangents,e),gf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(an(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(an(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){an(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){an(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){an(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===mt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,af(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}mf.prototype.ValueTypeName=``,mf.prototype.TimeBufferType=Float32Array,mf.prototype.ValueBufferType=Float32Array,mf.prototype.DefaultInterpolation=pt;var _f=class extends mf{constructor(e,t,n){super(e,t,n)}};_f.prototype.ValueTypeName=`bool`,_f.prototype.ValueBufferType=Array,_f.prototype.DefaultInterpolation=L,_f.prototype.InterpolantFactoryMethodLinear=void 0,_f.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};vf.prototype.ValueTypeName=`color`;var yf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};yf.prototype.ValueTypeName=`number`;var bf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Sn.slerpFlat(i,0,a,c-o,a,c,s);return i}},xf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bf(this.times,this.values,this.getValueSize(),e)}};xf.prototype.ValueTypeName=`quaternion`,xf.prototype.InterpolantFactoryMethodSmooth=void 0;var Sf=class extends mf{constructor(e,t,n){super(e,t,n)}};Sf.prototype.ValueTypeName=`string`,Sf.prototype.ValueBufferType=Array,Sf.prototype.DefaultInterpolation=L,Sf.prototype.InterpolantFactoryMethodLinear=void 0,Sf.prototype.InterpolantFactoryMethodSmooth=void 0;var Cf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};Cf.prototype.ValueTypeName=`vector`;var wf=class extends bi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Tf=class extends wf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(bi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ef=new vr,ep=new B,tp=new B,np=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=v,this.map=null,this.mapPass=null,this.matrix=new vr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dl,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new pr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ep.setFromMatrixPosition(e.matrixWorld),t.position.copy(ep),tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ef.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ef,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rp=new B,ip=new Sn,ap=new B,op=class extends bi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new vr,this.projectionMatrix=new vr,this.projectionMatrixInverse=new vr,this.coordinateSystem=Et,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rp,ip,ap),ap.x===1&&ap.y===1&&ap.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rp,ip,ap.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(rp,ip,ap),ap.x===1&&ap.y===1&&ap.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rp,ip,ap.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},sp=new B,cp=new z,lp=new z,up=class extends op{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fn*2*Math.atan(Math.tan(dn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sp.x,sp.y).multiplyScalar(-e/sp.z),sp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sp.x,sp.y).multiplyScalar(-e/sp.z)}getViewSize(e,t){return this.getViewBounds(e,cp,lp),t.subVectors(lp,cp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dp=class extends np{constructor(){super(new up(90,1,.5,500)),this.isPointLightShadow=!0}},fp=class extends wf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new dp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},pp=class extends op{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mp=class extends np{constructor(){super(new pp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hp=class extends wf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(bi.DEFAULT_UP),this.updateMatrix(),this.target=new bi,this.shadow=new mp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},gp=class extends wf{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},_p=-90,vp=1,yp=class extends bi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new up(_p,vp,e,t);r.layers=this.layers,this.add(r);let i=new up(_p,vp,e,t);i.layers=this.layers,this.add(i);let a=new up(_p,vp,e,t);a.layers=this.layers,this.add(a);let o=new up(_p,vp,e,t);o.layers=this.layers,this.add(o);let s=new up(_p,vp,e,t);s.layers=this.layers,this.add(s);let c=new up(_p,vp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},bp=class extends up{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},xp=RegExp(`[\\[\\]\\.:\\/]`,`g`),Sp=`[^\\[\\]\\.:\\/]`,Cp=`((?:WC+[\\/:])*)`.replace(`WC`,Sp),wp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Sp),Tp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Sp),Ep=RegExp(`^`+Cp+`([^\\[\\]:\\/]+)?`+wp+Tp+`$`),em=[`material`,`materials`,`bones`,`map`],tm=[`__proto__`,`constructor`,`prototype`],nm=class{constructor(e,t,n){let r=n||rm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(xp,``)}static parseTrackName(e){let t=Ep.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);em.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(tm.includes(r)||tm.includes(n.objectIndex)||tm.includes(i)||tm.includes(a)){an(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){an(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){an(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){an(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){an(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){an(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){an(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){an(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){an(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){an(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){an(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){an(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rm.Composite=nm,rm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},rm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},rm.prototype.GetterByBindingType=[rm.prototype._getValue_direct,rm.prototype._getValue_array,rm.prototype._getValue_arrayElement,rm.prototype._getValue_toArray],rm.prototype.SetterByBindingTypeAndVersioning=[[rm.prototype._setValue_direct,rm.prototype._setValue_direct_setNeedsUpdate,rm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rm.prototype._setValue_array,rm.prototype._setValue_array_setNeedsUpdate,rm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rm.prototype._setValue_arrayElement,rm.prototype._setValue_arrayElement_setNeedsUpdate,rm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rm.prototype._setValue_fromArray,rm.prototype._setValue_fromArray_setNeedsUpdate,rm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var im=new vr,am=class{constructor(e,t,n=0,r=1/0){this.ray=new ic(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ni,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):an(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return im.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(im),this}intersectObject(e,t=!0,n=[]){return sm(e,this,n,t),n.sort(om),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)sm(e[r],this,n,t);return n.sort(om),n}};function om(e,t){return e.distance-t.distance}function sm(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)sm(r[e],t,n,!0)}}function cm(e,t,n,r){let i=function(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case T:return{byteLength:2,components:1};case E:case D:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case k:case A:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case j:return e*t;case te:case ne:return e*t/i.components*i.byteLength;case re:case ie:return e*t*2/i.components*i.byteLength;case M:return e*t*3/i.components*i.byteLength;case N:case ae:return e*t*4/i.components*i.byteLength;case F:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:case fe:return Math.max(e,16)*Math.max(t,8)/4;case le:case de:return Math.max(e,8)*Math.max(t,8)/2;case pe:case me:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case he:case ve:case ye:case be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case at:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ot:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case st:case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case I:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*8;case dt:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}a=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},a.prototype.isMatrix2=!0,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function lm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function um(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var dm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},fm=class extends hr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new su(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fu(5,5,5),i=new Td({name:`CubemapFromEquirect`,uniforms:vd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Cc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new yp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},pm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new yp(1,10,null),this._boxMesh=new Cc(new fu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_m(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_m(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mm(e,t,n){return new fm(e,{minFilter:_,generateMipmaps:t,type:T,colorSpace:xt,depthBuffer:n})}function hm(e,t,n){return new Td({name:e,uniforms:t,vertexShader:dm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gm(e){return hm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function _m(e){return hm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vm=256,ym=256,bm=512,xm=class{constructor(e){this._cubeMapGenerator=new pm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(_n(6/i),16),vm),o=Math.min(2*a,ym),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=mm(a,!1,!1),n.texture.minFilter=h);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_n(n),ym),bm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},U={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tn},alphaMap:{value:null},alphaMapTransform:{value:new Tn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tn}},envmap:{envMap:{value:null},envMapRotation:{value:new Tn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tn},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tn},alphaTest:{value:0},uvTransform:{value:new Tn}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tn},alphaMap:{value:null},alphaMapTransform:{value:new Tn},alphaTest:{value:0}}},Sm={basic:{uniforms:yd([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:dm.meshbasic_vert,fragmentShader:dm.meshbasic_frag},lambert:{uniforms:yd([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:dm.meshlambert_vert,fragmentShader:dm.meshlambert_frag},phong:{uniforms:yd([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dm.meshphong_vert,fragmentShader:dm.meshphong_frag},standard:{uniforms:yd([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dm.meshphysical_vert,fragmentShader:dm.meshphysical_frag},toon:{uniforms:yd([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new H(0)}}]),vertexShader:dm.meshtoon_vert,fragmentShader:dm.meshtoon_frag},matcap:{uniforms:yd([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:dm.meshmatcap_vert,fragmentShader:dm.meshmatcap_frag},points:{uniforms:yd([U.points,U.fog]),vertexShader:dm.points_vert,fragmentShader:dm.points_frag},dashed:{uniforms:yd([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dm.linedashed_vert,fragmentShader:dm.linedashed_frag},depth:{uniforms:yd([U.common,U.displacementmap]),vertexShader:dm.depth_vert,fragmentShader:dm.depth_frag},normal:{uniforms:yd([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:dm.meshnormal_vert,fragmentShader:dm.meshnormal_frag},sprite:{uniforms:yd([U.sprite,U.fog]),vertexShader:dm.sprite_vert,fragmentShader:dm.sprite_frag},background:{uniforms:{uvTransform:{value:new Tn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dm.background_vert,fragmentShader:dm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tn}},vertexShader:dm.backgroundCube_vert,fragmentShader:dm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dm.cube_vert,fragmentShader:dm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dm.equirect_vert,fragmentShader:dm.equirect_frag},distance:{uniforms:yd([U.common,U.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dm.distance_vert,fragmentShader:dm.distance_frag},shadow:{uniforms:yd([U.lights,U.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:dm.shadow_vert,fragmentShader:dm.shadow_frag}};Sm.physical={uniforms:yd([Sm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tn},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Tn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tn},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tn},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tn},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tn},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tn}}]),vertexShader:dm.meshphysical_vert,fragmentShader:dm.meshphysical_frag};var Cm={r:0,b:0,g:0},wm=new vr,Tm=new Tn;Tm.set(-1,0,0,0,1,0,0,0,1);function Em(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new xm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Cm,xd(e)),n.buffers.color.setClear(Cm.r,Cm.g,Cm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Cc(new fu(1,1,1),new Td({name:`BackgroundCubeMaterial`,uniforms:vd(Sm.backgroundCube.uniforms),vertexShader:Sm.backgroundCube.vertexShader,fragmentShader:Sm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tm),l.material.toneMapped=nr.getTransfer(i.colorSpace)!==Ct,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Cc(new pd(2,2),new Td({name:`BackgroundMaterial`,uniforms:vd(Sm.background.uniforms),vertexShader:Sm.background.vertexShader,fragmentShader:Sm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=nr.getTransfer(i.colorSpace)!==Ct,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function eh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function th(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function nh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function rh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new cs,s=new Tn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ih=256,ah=3,oh=20,sh=256,ch=16,lh=3,uh=new B,dh=new H,fh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=uh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(dh));let h=new yp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ih,_n(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ih:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mm(e,!1,!1),n=Math.log2(e)-ah;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sh}u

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
	`),this._integrationMaterial=hm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ch}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ch);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-lh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(sh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oh}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ph(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new fh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new fh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new fm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function mh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&on(`WebGLRenderer: `+e+` extension not supported.`),t}}}function hh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?fo:uo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function gh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function _h(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:an(`WebGLInfo: Unknown draw mode:`,r)}}}}function vh(e,t,n){let r=new WeakMap,i=new pr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new gr(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new z(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function yh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var bh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function xh(e,t,n,r,i,a){let o=new hr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new es;u.setAttribute(`position`,new po([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new po([0,2,0,0,2,0],2));let d=new Ed({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Cc(u,d),p=new pp(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new hr(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}),c=new hr(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new lu(t,n),a===!0&&(l.format=P,l.type=O)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},nr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=bh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Sh=new fr,Ch=new lu(1,1),wh=new uu(1),Th=new gr,Eh=new _r,eg=new su,tg=[],ng=[],rg=new Float32Array(16),ig=new Float32Array(9),ag=new Float32Array(4);function og(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=tg[i];if(a===void 0&&(a=new Float32Array(i),tg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function sg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function cg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function lg(e,t){let n=ng[t];n===void 0&&(n=new Int32Array(t),ng[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ug(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sg(n,t))return;e.uniform2fv(this.addr,t),cg(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(sg(n,t))return;e.uniform3fv(this.addr,t),cg(n,t)}}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sg(n,t))return;e.uniform4fv(this.addr,t),cg(n,t)}}function mg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),cg(n,t)}else{if(sg(n,r))return;ag.set(r),e.uniformMatrix2fv(this.addr,!1,ag),cg(n,r)}}function hg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),cg(n,t)}else{if(sg(n,r))return;ig.set(r),e.uniformMatrix3fv(this.addr,!1,ig),cg(n,r)}}function gg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),cg(n,t)}else{if(sg(n,r))return;rg.set(r),e.uniformMatrix4fv(this.addr,!1,rg),cg(n,r)}}function _g(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function vg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sg(n,t))return;e.uniform2iv(this.addr,t),cg(n,t)}}function yg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sg(n,t))return;e.uniform3iv(this.addr,t),cg(n,t)}}function bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sg(n,t))return;e.uniform4iv(this.addr,t),cg(n,t)}}function xg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sg(n,t))return;e.uniform2uiv(this.addr,t),cg(n,t)}}function Cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sg(n,t))return;e.uniform3uiv(this.addr,t),cg(n,t)}}function wg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sg(n,t))return;e.uniform4uiv(this.addr,t),cg(n,t)}}function Tg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Eg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Tg(Ch):Sh,n.setTexture2D(t||a,i)}function e_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Eh,i)}function t_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Tg(wh):eg,n.setTextureCube(t||a,i)}function n_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Th,i)}function r_(e,t){e.uniform1fv(this.addr,t)}function i_(e,t){let n=og(t,this.size,2);e.uniform2fv(this.addr,n)}function a_(e,t){let n=og(t,this.size,3);e.uniform3fv(this.addr,n)}function o_(e,t){let n=og(t,this.size,4);e.uniform4fv(this.addr,n)}function s_(e,t){let n=og(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function c_(e,t){let n=og(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function l_(e,t){let n=og(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function u_(e,t){e.uniform1iv(this.addr,t)}function d_(e,t){e.uniform2iv(this.addr,t)}function f_(e,t){e.uniform3iv(this.addr,t)}function p_(e,t){e.uniform4iv(this.addr,t)}function m_(e,t){e.uniform1uiv(this.addr,t)}function h_(e,t){e.uniform2uiv(this.addr,t)}function g_(e,t){e.uniform3uiv(this.addr,t)}function __(e,t){e.uniform4uiv(this.addr,t)}function v_(e,t,n){let r=this.cache,i=t.length,a=lg(n,i),o;sg(r,a)||(e.uniform1iv(this.addr,a),cg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Tg(Ch):Sh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function y_(e,t,n){let r=this.cache,i=t.length,a=lg(n,i);sg(r,a)||(e.uniform1iv(this.addr,a),cg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Eh,a[e])}function b_(e,t,n){let r=this.cache,i=t.length,a=lg(n,i),o;sg(r,a)||(e.uniform1iv(this.addr,a),cg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Tg(wh):eg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function x_(e,t,n){let r=this.cache,i=t.length,a=lg(n,i);sg(r,a)||(e.uniform1iv(this.addr,a),cg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Th,a[e])}var S_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return hg;case 35676:return gg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return bg;case 5125:return xg;case 36294:return Sg;case 36295:return Cg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return n_}}(t.type)}},C_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return r_;case 35664:return i_;case 35665:return a_;case 35666:return o_;case 35674:return s_;case 35675:return c_;case 35676:return l_;case 5124:case 35670:return u_;case 35667:case 35671:return d_;case 35668:case 35672:return f_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return h_;case 36295:return g_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return x_}}(t.type)}},w_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},T_=/(\w+)(\])?(\[|\.)?/g;function E_(e,t){e.seq.push(t),e.map[t.id]=t}function e1(e,t,n){let r=e.name,i=r.length;for(T_.lastIndex=0;;){let a=T_.exec(r),o=T_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){E_(n,l===void 0?new S_(s,e,t):new C_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new w_(s),E_(n,e)),n=e}}}var t1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);e1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function n1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var r1=37297,i1=0,a1=new Tn;function o1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var s1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},c1=new B;function l1(e){return e!==``}function u1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function d1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f1=/^[ \t]*#include +<([\w\d./]+)>/gm;function p1(e){return e.replace(f1,m1)}function m1(e,t){let n=dm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return p1(n)}var h1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g1(e){return e.replace(h1,_1)}function _1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function v1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var y1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},b1={302:`ENVMAP_MODE_REFRACTION`},x1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function S1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return y1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:b1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:x1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(l1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(l1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(l1).join(`
`)).length>0&&(g+=`
`)):(h=[v1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(l1).join(`
`),g=[v1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:dm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=s1[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,dm.colorspace_pars_fragment,function(e,t){let n=function(e){nr._getMatrix(a1,nr.workingColorSpace,e);let t=`mat3( ${a1.elements.map(e=>e.toFixed(4))} )`;switch(nr.getTransfer(e)){case St:return[t,`LinearTransferOETF`];case Ct:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(nr.getLuminanceCoefficients(c1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${c1.x.toFixed(4)}, ${c1.y.toFixed(4)}, ${c1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(l1).join(`
`)),o=p1(o),o=u1(o,n),o=d1(o,n),s=p1(s),s=u1(s,n),s=d1(s,n),o=g1(o),s=g1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=n1(i,i.VERTEX_SHADER,v),x=n1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=o1(i,b,`vertex`),n=o1(i,x,`fragment`);an(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new t1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,r1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=i1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var C1=0,w1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new T1(e),t.set(e,n)),n}},T1=class{constructor(e){this.id=C1++,this.code=e,this.usedTimes=0}};function E1(e,t,n,r,i,a){let o=new ni,s=new w1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Sm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,I=!!i.extensions,ut=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:nr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?dt.length-1:null,envMapSize:re?dt[0].width:null,aoMap:ie,lightMap:ae,bumpMap:F,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:F&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&nr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&nr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:I&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(I&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Sm[t];n=Sd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new S1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function e0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function t0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function r0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||t0),r.length>1&&r.sort(t||n0),i.length>1&&i.sort(t||n0)}}}function i0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new r0,e.set(t,[i])):n>=r.length?(i=new r0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function a0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new H};break;case`SpotLight`:n={position:new B,direction:new B,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}var o0=0;function s0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function c0(e){let t=new a0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new vr,o=new vr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(s0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=o0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function l0(e){let t=new c0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function u0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new l0(e),t.set(n,[a])):r>=i.length?(a=new l0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var d0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f0=`uniform sampler2D shadow_pass;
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
}`,p0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],m0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],h0=new vr,g0=new B,_0=new B;function v0(e,t,n){let r=new dl,i=new z,a=new z,o=new pr,s=new tf,c=new nf,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new Td({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:d0,fragmentShader:f0}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new es;g.setAttribute(`position`,new lo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Cc(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new hr(i.x,i.y,{format:re,type:T,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new lu(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ee,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new fm(i.x),d.map.depthTexture=new uu(i.x,C)):(d.map=new hr(i.x,i.y),d.map.depthTexture=new lu(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ee,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),g0.setFromMatrixPosition(l.matrixWorld),e.position.copy(g0),_0.copy(e.position),_0.add(p0[t]),e.up.copy(m0[t]),e.lookAt(_0),e.updateMatrixWorld(),n.makeTranslation(-g0.x,-g0.y,-g0.z),h0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(h0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new hr(i.x,i.y,{format:re,type:T}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function y0(e,t){let n=new function(){let t=!1,n=new pr,r=null,i=new pr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=sn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new pr().fromArray(P),re=new pr().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),F(e.CULL_FACE),le(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:an(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:an(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:an(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:an(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?F(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){an(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){an(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){an(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){an(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){an(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){an(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){an(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){an(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){an(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){an(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function b0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new z,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):en(`canvas`)}function D(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?St:nr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(t){t.removeEventListener(`dispose`,re),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}let oe=0;function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=pe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=nr.getPrimaries(nr.workingColorSpace),r=o.colorSpace===``?null:nr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ce(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h),C;if(fe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===P,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let le={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},ue={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&on(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=f,s=s!==1003&&s!==1006&&a.mipmaps.length>0?p:f),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),ee(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=pe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=nr.getPrimaries(nr.workingColorSpace),r=o.colorSpace===``?null:nr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=Ce(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);fe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=N(o,r);if(o.isDepthTexture)m=M(o.format===P,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=cm(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=cm(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=we(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=we(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,xe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let u=c.__webglTexture,d=xe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(i.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(nr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):an(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=oe;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),fe(c,a),ge(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function x0(e,t){return{convert:function(n,r=``){let i,a=nr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var S0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C0=`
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

}`,w0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new du(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Td({vertexShader:S0,fragmentShader:C0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Cc(new pd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},T0=class extends cn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new w0,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new z,T=null,E=null,D=new up;D.viewport=new pr;let k=new up;k.viewport=new pr;let A=[D,k],j=new bp,M=null,te=null;function ne(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,te=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Si,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Si,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Si,x[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?P:ee,a=_.stencil?O:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new hr(d.textureWidth,d.textureHeight,{format:N,type:v,depthTexture:new lu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new hr(f.framebufferWidth,f.framebufferHeight,{format:N,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=k.near=D.near=t,j.far=k.far=D.far=n,(M!==j.near||te!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,te=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ae(j,i);for(let e=0;e<a.length;e++)ae(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=fn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let F=null,oe=new lm;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new up,o.layers.enable(n),o.viewport=new pr,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new du,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},E0=new vr,ev=new Tn;ev.set(-1,0,0,0,1,0,0,0,1);function tv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(E0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ev),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,xd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function nv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var rv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),iv=null,av=class{constructor(e={}){let{canvas:t=function(){let e=en(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=v}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let g=p,y=new Set([ae,ie,ne]),b=new Set([v,C,x,O,E,D]),S=new Uint32Array(4),w=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,M=[],N=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,te=!1,F=null,oe=null,se=null,ce=null;this._outputColorSpace=bt;let le=0,ue=0,de=null,fe=-1,pe=null,me=new pr,he=new pr,ge=null,_e=new H(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new pr(0,0,ye,be),Te=new pr(0,0,ye,be),Ee=!1,et=new dl,tt=new pl,nt=!1,rt=!1,it=new vr,at=new B,ot=new pr,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return de===null?xe:1}let I=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,L,pt,mt,ht,gt,_t,vt,yt,xt,St,Ct,wt,Tt,tn,rn,on,sn,cn,ln,un,dn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,mn,!1),t.addEventListener(`webglcontextrestored`,hn,!1),t.addEventListener(`webglcontextcreationerror`,gn,!1),I===null){let t=`webgl2`;if((I=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}fn()}catch(e){throw t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),an(`WebGLRenderer: `+e.message),e}function fn(){dt=new mh(I),dt.init(),ln=new x0(I,dt),ft=new nh(I,dt,e,ln),L=new y0(I,dt),ft.reversedDepthBuffer&&f&&L.buffers.depth.setReversed(!0),oe=I.createFramebuffer(),se=I.createFramebuffer(),ce=I.createFramebuffer(),pt=new _h(I),mt=new e0,ht=new b0(I,dt,L,mt,ft,ln,pt),gt=new ph(P),_t=new um(I),un=new eh(I,_t),vt=new hh(I,_t,pt,un),yt=new yh(I,vt,_t,un,pt),on=new vh(I,ft,ht),Tt=new rh(mt),xt=new E1(P,gt,dt,ft,un,Tt),St=new tv(P,mt),Ct=new i0,wt=new u0(dt),rn=new Em(P,gt,L,yt,m,s),tn=new v0(P,yt,ft),dn=new nv(I,pt,ft,L),sn=new th(I,dt,pt),cn=new gh(I,dt,pt),pt.programs=xt.programs,P.capabilities=ft,P.extensions=dt,P.properties=mt,P.renderLists=Ct,P.shadowMap=tn,P.state=L,P.info=pt}g!==1009&&(ee=new xh(g,t.width,t.height,o,r,i));let pn=new T0(P,I);function mn(e){e.preventDefault(),nn(`WebGLRenderer: Context Lost.`),te=!0}function hn(){nn(`WebGLRenderer: Context Restored.`),te=!1;let e=pt.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;fn(),pt.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function gn(e){an(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _n(e){let t=e.target;t.removeEventListener(`dispose`,_n),function(e){(function(e){let t=mt.get(e).programs;t!==void 0&&(t.forEach(function(e){xt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&xt.releaseShaderCache(e)})(e),mt.remove(e)}(t)}function vn(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),nt===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tr(e,t,r),e.side=0,e.needsUpdate=!0,tr(e,t,r),e.side=2):tr(e,t,r)}this.xr=pn,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&e!==xe&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){pn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)an(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),L.viewport(me.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),L.scissor(he.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){L.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=y.has(t)}if(e){let e=de.texture.type,t=b.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,I.clearBufferuiv(I.COLOR,0,S)):(w[0]=i,w[1]=a,w[2]=o,w[3]=r,I.clearBufferiv(I.COLOR,0,w))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),ee!==null&&ee.dispose(),rn.dispose(),Ct.dispose(),wt.dispose(),ht.dispose(),mt.dispose(),gt.dispose(),yt.dispose(),vt.dispose(),un.dispose(),dn.dispose(),xt.dispose(),pn.dispose(),pn.removeEventListener(`sessionstart`,bn),pn.removeEventListener(`sessionend`,xn),z.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=st),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=de===null?P.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:nr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=gt.get(r.envMap||o,c),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(_=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=mt.get(r),x=j.state.lights;if(nt===!0&&(rt===!0||e!==pe)){let t=e===pe&&r.id===fe;Tt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===l?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Tt.numPlanes||b.numIntersection!==Tt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===er(j.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=mt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=tr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,_):tr(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,w,b));let E=!1,D=!1,O=!1,A=w.getUniforms(),M=b.uniforms;if(L.useProgram(w.program)&&(O=D=E=!0),r.id!==fe&&(fe=r.id,D=!0),E||pe!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,O=D=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,x.state.sunShadowMap,ht),x.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,x.state.directionalShadowMap,ht),x.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,x.state.spotShadowMap,ht),x.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,x.state.pointShadowMap,ht)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,ht),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,ht),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,ht));let N=n.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0)&&on.update(i,n,w),(D||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=(iv===null&&(iv=new Tc(rv,16,16,re,T),iv.name=`DFG_LUT`,iv.minFilter=h,iv.magFilter=h,iv.wrapS=u,iv.wrapT=u,iv.generateMipmaps=!1,iv.needsUpdate=!0),iv)),D){if(A.setValue(I,`toneMappingExposure`,P.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(M,O),a&&r.fog===!0&&St.refreshFogUniforms(M,a),St.refreshMaterialUniforms(M,r,xe,be,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=k,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution,M.probesIntensity.value=e.intensity}t1.upload(I,rr(b),M,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(t1.upload(I,rr(b),M,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dn.update(n,w),dn.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let d=n.drawRange,f=n.attributes.position,p=d.start*l,m=(d.start+d.count)*l;a!==null&&(p=Math.max(p,a.start*l),m=Math.min(m,(a.start+a.count)*l)),c===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,c.count));let g=m-p;if(g<0||g===1/0)return;un.setup(i,r,s,n,c);let _,v=sn;if(c!==null&&(_=_t.get(c),(v=cn).setIndex(_)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*lt()),v.setMode(I.LINES)):v.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*lt()),i.isLineSegments?v.setMode(I.LINES):i.isLineLoop?v.setMode(I.LINE_LOOP):v.setMode(I.LINE_STRIP)}else i.isPoints?v.setMode(I.POINTS):i.isSprite&&v.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=mt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,g,t)}else v.render(p,g)},this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),j=wt.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),F!==null&&F.updateLights(j.state.lightsArray),rt=this.localClippingEnabled,(nt=Tt.init(this.clippingPlanes,rt))===!0&&Tt.setGlobalState(this.clippingPlanes,t),F!==null&&tn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vn(o,n,t,e),r.add(o)}else vn(i,n,t,e),r.add(i)}}),j=N.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=mt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yn=null;function bn(){z.stop()}function xn(){z.start()}let z=new lm;function Sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=yt.update(e),a=e.material;a.visible&&A.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,ot.z,s,t)}}else a.visible&&A.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Sn(i[e],t,n,r)}function Cn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),nt===!0&&Tt.setGlobalState(P.clippingPlanes,n),r&&L.viewport(me.copy(r)),i.length>0&&Tn(i,t,n),a.length>0&&Tn(a,t,n),o.length>0&&Tn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function wn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new hr(1,1,{generateMipmaps:!0,type:e?T:v,minFilter:_,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nr.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(_e),(ve=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),ct&&rn.render(n);let u=P.toneMapping;P.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),nt===!0&&Tt.setGlobalState(P.clippingPlanes,r),Tn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,En(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,l),P.setClearColor(_e,ve),d!==void 0&&(r.viewport=d),P.toneMapping=u}function Tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&En(o,t,n,s,l,c)}}function En(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function er(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function tr(e,t,n){t.isScene!==!0&&(t=st);let r=mt.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=xt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=xt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_n),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ir(e,s),d}else s.uniforms=xt.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,P),d=xt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),ir(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=er(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=t1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ir(e,t){let n=mt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ar(e){let t=mt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}z.setAnimationLoop(function(e){yn&&yn(e)}),typeof self<`u`&&z.setContext(self),this.setAnimationLoop=function(e){yn=e,pn.setAnimationLoop(e),e===null?z.stop():z.start()},pn.addEventListener(`sessionstart`,bn),pn.addEventListener(`sessionend`,xn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){an(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;F!==null&&F.renderStart(e,t);let n=pn.enabled===!0&&pn.isPresenting===!0,r=ee!==null&&(de===null||n)&&ee.begin(P,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pn.enabled===!0&&pn.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(pn.cameraAutoUpdate===!0&&pn.updateCamera(t),t=pn.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,de),j=wt.get(e,N.length),j.init(t),j.state.textureUnits=ht.getTextureUnits(),N.push(j),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,Et,t.reversedDepth),rt=this.localClippingEnabled,nt=Tt.init(this.clippingPlanes,rt),A=Ct.get(e,M.length),A.init(),M.push(A),this.info.render.frame++,pn.enabled===!0&&pn.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&Sn(e,t,-1/0,P.sortObjects)}Sn(e,t,0,P.sortObjects),A.finish(),F!==null&&F.updateLights(j.state.lightsArray),P.sortObjects===!0&&A.sort(Se,Ce),(ct=pn.enabled===!1||pn.isPresenting===!1||pn.hasDepthSensing()===!1)&&rn.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&Tt.beginShadows();let i=j.state.shadowsArray;if(tn.render(i,e,t),nt===!0&&Tt.endShadows(),(r&&ee.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wn(n,r,e,i[t]);ct&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Cn(A,e,n,n.viewport)}}else r.length>0&&wn(n,r,e,t),ct&&rn.render(e),Cn(A,e,t)}de!==null&&ue===0&&(ht.updateMultisampleRenderTarget(de),ht.updateRenderTargetMipmap(de)),r&&ee.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),un.resetDefaultState(),fe=-1,pe=null,N.pop(),N.length>0?(j=N[N.length-1],ht.setTextureUnits(j.state.textureUnits),nt===!0&&Tt.setGlobalState(P.clippingPlanes,j.state.camera)):j=null,M.pop(),A=M.length>0?M[M.length-1]:null,F!==null&&F.renderEnd()},this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=mt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),mt.get(e.texture).__webglTexture=t,mt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=mt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=mt.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,L.viewport(me),L.scissor(he),L.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,mt.get(e.texture).__webglTexture,mt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&mt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=mt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?mt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).round(),he.copy(Te).multiplyScalar(xe).round(),ge=Ee;if(n!==0&&(r=oe),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(me),L.scissor(he),L.setScissorTest(ge),i){let r=mt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=mt.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=mt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}fe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){an(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=ar(o);if(u.__formatReadable===!1){an(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){an(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,ln.convert(c),ln.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=ar(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,ln.convert(u),ln.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ln.convert(t.format),_=ln.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=mt.get(e),r=mt.get(t),h=mt.get(n.__renderTarget),g=mt.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||mt.has(e)){let n=mt.get(e),r=mt.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,se),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){mt.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,L.reset(),un.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Et}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nr._getDrawingBufferColorSpace(e),t.unpackColorSpace=nr._getUnpackColorSpace()}};function ov(e){return Math.round(90*e**1.55)}function sv(e,t,n){return Math.max(t,Math.min(n,e))}function cv(e,t,n){return e+(t-e)*n}function lv(e,t,n){let r=sv((n-e)/(t-e),0,1);return r*r*(3-2*r)}function uv(e){return Math.round(e).toLocaleString(`pl-PL`)}var dv={str:{name:`Siła`,icon:`dumbbell`,desc:`+1,6 ataku · +4 zdrowia`,color:`#f08a5d`},agi:{name:`Zręczność`,icon:`feather`,desc:`+0,8 ataku · +0,5% krytyka`,color:`#83d483`},vit:{name:`Witalność`,icon:`heart-pulse`,desc:`+14 zdrowia · +0,8 obrony`,color:`#ef6b7a`},int:{name:`Inteligencja`,icon:`brain`,desc:`+6 many · +1,2 ataku`,color:`#6ca8ff`}},fv={warrior:{id:`warrior`,name:`Wojownik`,role:`Strażnik frontu`,tagline:`Stal nie pyta. Stal rozstrzyga.`,desc:`Nieustępliwy wojownik z ciężkim ostrzem. Wpada w wir walki, ściąga ciosy na siebie i rozładowuje napięcie potężnym uderzeniem.`,icon:`sword`,color:`#e06646`,color2:`#7d1f1b`,accent:`#ffb07c`,armor:9410463,armorTrim:0xb43b2e,cloth:8265503,cape:0x9d2d22,glow:0xffa25c,weaponType:`sword`,starterWeapon:`starter_warrior`,base:{hp:215,mp:60,atk:17,def:7,crit:.08,range:3.2,speed:7.1,attackTime:.72},per:{hp:38,mp:7,atk:3.6,def:1.9},regen:{hp:.022,mp:.04},basicName:`Cięcie mieczem`,basicFx:`slash`},mage:{id:`mage`,name:`Mag`,role:`Mistrz żywiołów`,tagline:`Rzeczywistość jest tylko sugestią.`,desc:`Kruchy, lecz zabójczo skuteczny na dystans. Ciska kulami ognia, mrozi przeciwników i przywołuje meteory z popiołu.`,icon:`wand-sparkles`,color:`#8b7cf6`,color2:`#32226e`,accent:`#c3b7ff`,armor:4996495,armorTrim:0xd7b65a,cloth:2958181,cape:5193650,glow:0x9b8cff,weaponType:`staff`,starterWeapon:`starter_mage`,base:{hp:130,mp:105,atk:19,def:4,crit:.06,range:16.5,speed:6.5,attackTime:.8},per:{hp:24,mp:15,atk:4.2,def:1},regen:{hp:.016,mp:.065},basicName:`Pocisk arkany`,basicFx:`bolt`},archer:{id:`archer`,name:`Łucznik`,role:`Cień dystansu`,tagline:`Jeden oddech. Jeden strzał. Jeden trup.`,desc:`Zwinny myśliwy władający łukiem i trucizną. Zasypuje wrogów gradem strzał, zanim zdążą podejść o krok bliżej.`,icon:`bow-arrow`,color:`#74c56a`,color2:`#1d4928`,accent:`#b6f09b`,armor:4943941,armorTrim:0xb9945a,cloth:3757370,cape:3103796,glow:0x9be36c,weaponType:`bow`,starterWeapon:`starter_archer`,base:{hp:152,mp:78,atk:17,def:5,crit:.12,range:17.5,speed:7.4,attackTime:.64},per:{hp:28,mp:10,atk:3.9,def:1.2},regen:{hp:.019,mp:.05},basicName:`Strzał z łuku`,basicFx:`arrow`},shaman:{id:`shaman`,name:`Szaman`,role:`Głos przodków`,tagline:`Duchy mówią. Ja tylko słucham.`,desc:`Tajemniczy pośrednik między światem żywych i umarłych. Lecząc sojuszników, razi wrogów gromem i stawia totemy zagłady.`,icon:`flame`,color:`#45c9b3`,color2:`#155a5c`,accent:`#9ff5e4`,armor:3108717,armorTrim:0xd1b063,cloth:2117967,cape:1926242,glow:7141342,weaponType:`totem`,starterWeapon:`starter_shaman`,base:{hp:168,mp:98,atk:16,def:5,crit:.07,range:14.5,speed:6.8,attackTime:.82},per:{hp:31,mp:13,atk:3.7,def:1.35},regen:{hp:.022,mp:.055},basicName:`Iskra przodków`,basicFx:`spirit`}},pv={warrior:[{id:`cleave`,name:`Potężne Cięcie`,unlock:1,mp:8,cd:2.8,mult:1.75,fx:`slash`,icon:`sword`,color:`#ffad5c`,range:4.2,target:`enemy`,desc:`Potężne uderzenie bronią. Zadaje 175% obrażeń i oszałamia na krótką chwilę.`,short:`175% obrażeń`},{id:`whirl`,name:`Wir Ostrzy`,unlock:3,mp:16,cd:8,mult:1.25,fx:`aoe_self`,icon:`tornado`,color:`#ff8c4c`,radius:4.8,target:`self`,desc:`Błyskawiczny obrót z ostrzem. Rani wszystkich wrogów w promieniu 4,8 m za 125% obrażeń.`,short:`125% · obszar 4,8 m`},{id:`warcry`,name:`Okrzyk Wojenny`,unlock:6,mp:22,cd:20,mult:1.3,fx:`buff`,icon:`shield`,color:`#ffd36e`,target:`self`,duration:9,desc:`Budzi w tobie bojowy szał. Zwiększa obrażenia o 30% na 9 sekund.`,short:`+30% obrażeń na 9 s`},{id:`charge`,name:`Szarża Bohatera`,unlock:10,mp:26,cd:14,mult:2.35,fx:`dash`,icon:`chevrons-right`,color:`#ff6b4a`,range:10,target:`enemy`,desc:`Natychmiast dopadasz cel i uderzasz za 235% obrażeń.`,short:`235% · doskok do celu`}],mage:[{id:`fireball`,name:`Kula Ognia`,unlock:1,mp:9,cd:1.35,mult:1.75,fx:`projectile`,icon:`flame`,color:`#ff8a3c`,range:19,target:`enemy`,projectile:`fire`,speed:26,desc:`Wystrzeliwuje kulę płomieni, która exploduje u celu, zadając 175% obrażeń.`,short:`175% obrażeń · dystans`},{id:`icelance`,name:`Lodowa Lanca`,unlock:3,mp:18,cd:5,mult:2.2,fx:`projectile`,icon:`snowflake`,color:`#8ad8ff`,range:20,target:`enemy`,projectile:`ice`,speed:30,slow:.5,slowDur:3,desc:`Lodowa włócznia zadaje 220% obrażeń i zwalnia cel o 50% na 3 sekundy.`,short:`220% · zwolnienie 50%`},{id:`chain`,name:`Łańcuch Piorunów`,unlock:6,mp:27,cd:8,mult:1.55,fx:`chain`,icon:`zap`,color:`#ffe46b`,range:18,target:`enemy`,jumps:4,jumpRange:8,desc:`Piorun przeskakuje między maksymalnie 4 wrogami, rażąc każdego za 155% obrażeń.`,short:`155% · do 4 celów`},{id:`meteor`,name:`Meteor`,unlock:10,mp:46,cd:16,mult:3.4,fx:`meteor`,icon:`orbit`,color:`#ff6b3d`,range:21,target:`enemy`,radius:6.2,delay:.7,desc:`Po krótkiej chwili spada gorejąca skała, zadając 340% obrażeń wszystkim w promieniu 6,2 m.`,short:`340% · obszar 6,2 m`}],archer:[{id:`precise`,name:`Precyzyjny Strzał`,unlock:1,mp:7,cd:1.6,mult:1.8,fx:`arrow`,icon:`crosshair`,color:`#b6f09b`,range:20,target:`enemy`,bonusCrit:.25,desc:`Starannie wymierzony strzał za 180% obrażeń z dodatkowymi 25% szansy na krytyka.`,short:`180% · +25% krytyka`},{id:`volley`,name:`Salwa Strzał`,unlock:3,mp:15,cd:5.5,mult:.8,fx:`multishot`,icon:`chevrons-right`,color:`#e4c66a`,range:19,target:`enemy`,hits:3,hitDelay:.14,desc:`Trzy strzały wystrzelone jeden po drugim, każda za 80% obrażeń.`,short:`3 × 80% obrażeń`},{id:`poison`,name:`Trująca Strzała`,unlock:6,mp:16,cd:8,mult:1.1,fx:`poison`,icon:`skull`,color:`#9be36c`,range:19,target:`enemy`,dotMult:.32,dotTicks:5,dotInterval:1,desc:`Zatruty grot zadaje 110% obrażeń natychmiast i 5 dawek po 32% obrażeń w ciągu 5 sekund.`,short:`110% + trucizna 5×32%`},{id:`arrowrain`,name:`Deszcz Strzał`,unlock:10,mp:34,cd:13,mult:2.05,fx:`arrow_rain`,icon:`cloud-lightning`,color:`#d7e487`,range:21,target:`enemy`,radius:6,delay:.55,desc:`Zasypuje obszar o promieniu 6 m gradem strzał, zadając 205% obrażeń każdemu wrogowi.`,short:`205% · obszar 6 m`}],shaman:[{id:`spark`,name:`Iskra Ducha`,unlock:1,mp:8,cd:1.5,mult:1.7,fx:`projectile`,icon:`sparkles`,color:`#6cf7de`,range:17,target:`enemy`,projectile:`spirit`,speed:24,desc:`Duchowa iskra razi cel za 170% obrażeń.`,short:`170% obrażeń · dystans`},{id:`bless`,name:`Błogosławieństwo`,unlock:3,mp:22,cd:13,fx:`heal`,icon:`heart-pulse`,color:`#8cf5a2`,target:`self`,healPct:.38,desc:`Przywraca 38% maksymalnego zdrowia i usuwa truciznę.`,short:`Leczy 38% zdrowia`},{id:`thunder`,name:`Grom Przodków`,unlock:6,mp:22,cd:6.5,mult:2.3,fx:`stun_bolt`,icon:`cloud-lightning`,color:`#ffe46b`,range:17,target:`enemy`,stunDur:1.8,desc:`Uderza piorunem z jasnego nieba za 230% obrażeń i ogłusza cel na 1,8 sekundy.`,short:`230% · ogłuszenie 1,8 s`},{id:`totem`,name:`Totem Zagłady`,unlock:10,mp:36,cd:17,mult:2.5,fx:`totem`,icon:`flame-kindling`,color:`#ffb14e`,target:`self`,radius:5.8,healPct:.12,desc:`Stawia płonący totem, który rani wrogów w promieniu 5,8 m za 250% obrażeń i leczy cię o 12% zdrowia.`,short:`250% · obszar 5,8 m · +12% HP`}]},mv=(e,t,n,r,i,a,o,s,c)=>({id:e,name:t,slot:`weapon`,cls:n,lvl:r,rarity:i,stats:a,price:o,sell:Math.round(o*.25),desc:s,icon:c||`sword`,stack:!1}),hv={hp_small:{name:`Mikstura zdrowia`,type:`consumable`,rarity:`common`,icon:`flask-conical`,color:`#e35555`,desc:`Przywraca 70 pkt. zdrowia.`,heal:70,price:25,sell:8,stack:!0},hp_large:{name:`Wielka mikstura zdrowia`,type:`consumable`,rarity:`uncommon`,icon:`flask-round`,color:`#ff5a5a`,desc:`Przywraca 200 pkt. zdrowia.`,heal:200,price:70,sell:22,stack:!0},mp_small:{name:`Mikstura many`,type:`consumable`,rarity:`common`,icon:`flask-conical`,color:`#4c8dff`,desc:`Przywraca 50 pkt. many.`,mana:50,price:28,sell:9,stack:!0},mp_large:{name:`Wielka mikstura many`,type:`consumable`,rarity:`uncommon`,icon:`flask-round`,color:`#6c7dff`,desc:`Przywraca 130 pkt. many.`,mana:130,price:65,sell:20,stack:!0},elixir:{name:`Eliksir Aetherii`,type:`consumable`,rarity:`epic`,icon:`flask-round`,color:`#e6b95c`,desc:`Przywraca pełnię zdrowia i many.`,healPct:1,manaPct:1,price:180,sell:60,stack:!0},herb:{name:`Zioło księżycowe`,type:`material`,rarity:`uncommon`,icon:`leaf`,color:`#8fe07f`,desc:`Świeci bladym blaskiem w cieniu lasu. Mistrz Aldric z pewnością wie, do czego służy.`,price:20,sell:10,stack:!0},wolf_pelt:{name:`Wilcza skóra`,type:`material`,rarity:`common`,icon:`layers`,color:`#b49c7c`,desc:`Gęste futro z wilka. Kupiec Borak dobrze płaci za takie trofea.`,price:16,sell:8,stack:!0},wolf_fang:{name:`Kieł wilka`,type:`material`,rarity:`common`,icon:`bone`,color:`#ded4bd`,desc:`Ostry kieł drapieżnika. Amulet z takich kłów chroni podobno od złych snów.`,price:12,sell:6,stack:!0},boar_tusk:{name:`Kieł dzika`,type:`material`,rarity:`common`,icon:`bone`,color:`#e7d4a8`,desc:`Solidny kieł dzika. Twardy jak żelazo.`,price:18,sell:9,stack:!0},goblin_ear:{name:`Ucho goblina`,type:`material`,rarity:`common`,icon:`ear`,color:`#8ebf63`,desc:`Dowód odwagi dla każdego łowcy nagród.`,price:22,sell:11,stack:!0},bone:{name:`Kość szkieletu`,type:`material`,rarity:`common`,icon:`bone`,color:`#e7e2cf`,desc:`Zimna, wysuszona kość. Niektórzy alchemicy płacą za nie bajońskie sumy.`,price:14,sell:7,stack:!0},metin_shard:{name:`Odłamek Metinu`,type:`material`,rarity:`rare`,icon:`gem`,color:`#b09cff`,desc:`Drżący kryształ nasycony mroczną energią. Kowal Grunwald używa go do ulepszania broni.`,price:80,sell:36,stack:!0},shadow_essence:{name:`Esencja cienia`,type:`material`,rarity:`rare`,icon:`droplet`,color:`#9c7bff`,desc:`Gęsta kropla cienia, wciąż pulsująca złowrogim blaskiem.`,price:95,sell:42,stack:!0},dragon_scale:{name:`Łuska Vorthraxa`,type:`material`,rarity:`epic`,icon:`shield`,color:`#ff8559`,desc:`Czarna łuska przesiąknięta żarem. Dowód, że smok Cienia został pokonany.`,price:260,sell:110,stack:!0},spider_venom:{name:`Jad pająka`,type:`material`,rarity:`uncommon`,icon:`droplet`,color:`#9be36c`,desc:`Gęsta, zielonkawa wydzielina jadowitych pająków. Alchemicy płacą za nią sowicie.`,price:26,sell:13,stack:!0},toad_gland:{name:`Gruczoł ropuchy`,type:`material`,rarity:`uncommon`,icon:`droplet`,color:`#b6d86a`,desc:`Śliski gruczoł bagiennej ropuchy. Podstawowy składnik lekarstwa na bagną gorączkę.`,price:30,sell:15,stack:!0},wisp_dust:{name:`Proch ognika`,type:`material`,rarity:`uncommon`,icon:`sparkles`,color:`#a8ffb0`,desc:`Ledwie wyczuwalny pył, który zostaje po zgaszeniu błędnego ognika.`,price:32,sell:16,stack:!0},bandit_seal:{name:`Pieczęć zbója`,type:`material`,rarity:`common`,icon:`gavel`,color:`#c9a06a`,desc:`Mosiężna pieczęć noszona przez wzgórzowych zbójów. Dowód dla łowców nagród.`,price:24,sell:12,stack:!0},iron_ore:{name:`Bryła żelaza`,type:`material`,rarity:`uncommon`,icon:`pickaxe`,color:`#a9b2bd`,desc:`Ciężka bryła rudy żelaza. Harlan potrafi zamienić ją w stal najwyższej próby.`,price:40,sell:20,stack:!0},ember_core:{name:`Żarzące serce`,type:`material`,rarity:`rare`,icon:`flame`,color:`#ff9a4e`,desc:`Płonący rdzeń z piersi ognistego stworzenia. Wciąż parzy przez rękawicę.`,price:85,sell:40,stack:!0},ancient_relic:{name:`Runowy relikt Valdoru`,type:`material`,rarity:`rare`,icon:`gem`,color:`#c7a8ff`,desc:`Kawałek kamienia z wyrytą pieczęcią dawnego Valdoru. Wciąż tli się w nim stara magia.`,price:70,sell:34,stack:!0},fish_boot:{name:`Stary but`,type:`fish`,rarity:`junk`,icon:`footprints`,color:`#9b8f7d`,desc:`Ktoś kiedyś zgubił go w Jeziorze Mgieł. Wciąż lekko śmierdzi wędkarstwem.`,price:3,sell:3,xp:6,stack:!0,minW:.3,maxW:.7},fish_okon:{name:`Okoń`,type:`fish`,rarity:`common`,icon:`fish`,color:`#79b6c9`,desc:`Poskramiacz wód jeziora. Smakuje najlepiej wędzony.`,price:48,sell:48,xp:16,stack:!0,minW:.3,maxW:1.2},fish_szczupak:{name:`Szczupak`,type:`fish`,rarity:`uncommon`,icon:`fish`,color:`#8fcf7c`,desc:`Drapieżnik o zielonych bokach. Wymaga cierpliwości i mocnego kołowrotka.`,price:130,sell:130,xp:28,stack:!0,minW:1.2,maxW:4.8},fish_rak:{name:`Rak błotny`,type:`fish`,rarity:`uncommon`,icon:`fish`,color:`#d19163`,desc:`Wielki rak z Bagna Milczenia. Podobno smakuje lepiej, niż wygląda.`,price:190,sell:190,xp:36,stack:!0,minW:.2,maxW:.9},fish_sum:{name:`Sum`,type:`fish`,rarity:`rare`,icon:`fish`,color:`#9a8cff`,desc:`Wąsaty władca głębin. Miejscowi mówią, że pamięta czasy przed Metinami.`,price:320,sell:320,xp:48,stack:!0,minW:3,maxW:12},fish_wegorz:{name:`Węgorz głębinowy`,type:`fish`,rarity:`rare`,icon:`fish`,color:`#7c9cff`,desc:`Wijący się jak cień węgorz z najciemniejszych odmętów. Prawdziwa nagroda dla wytrawnego wędkarza.`,price:480,sell:480,xp:64,stack:!0,minW:1.5,maxW:5.5},fish_karp:{name:`Złoty Karp`,type:`fish`,rarity:`epic`,icon:`fish`,color:`#ffd15c`,desc:`Legenda Jeziora Mgieł. Podobno spełnia jedno życzenie — jeśli wypuścisz go z powrotem. Nikt jednak nie próbował.`,price:980,sell:980,xp:85,stack:!0,minW:2.5,maxW:9},starter_warrior:mv(`starter_warrior`,`Zardzewiały Miecz`,`warrior`,1,`common`,{atk:4},0,`Pamiątka po ojcu. Wciąż trzyma się kupy — na razie.`,`sword`),starter_mage:mv(`starter_mage`,`Uczniowski Kostur`,`mage`,1,`common`,{atk:4},0,`Drewniany kostur z resztką iskry w czubku.`,`wand-sparkles`),starter_archer:mv(`starter_archer`,`Myśliwski Łuk`,`archer`,1,`common`,{atk:4},0,`Prosty łuk z elastycznego jesionu.`,`bow-arrow`),starter_shaman:mv(`starter_shaman`,`Kostur Przodków`,`shaman`,1,`common`,{atk:4},0,`Kościany kostur, w którym drzemią tysiącletnie duchy.`,`flame`),iron_warrior:mv(`iron_warrior`,`Żelazny Miecz`,`warrior`,3,`uncommon`,{atk:8},320,`Solidne żelaztwo z kuźni Grunwalda. Pewny w dłoni.`,`sword`),iron_mage:mv(`iron_mage`,`Żelazny Kostur`,`mage`,3,`uncommon`,{atk:8},320,`Okuty żelazem kostur wzmacnia przepływ many.`,`wand-sparkles`),iron_archer:mv(`iron_archer`,`Żelazny Łuk`,`archer`,3,`uncommon`,{atk:8},320,`Wzmocniony stalowymi okuciami, mocniej napina cięciwę.`,`bow-arrow`),iron_shaman:mv(`iron_shaman`,`Żelazny Kostur`,`shaman`,3,`uncommon`,{atk:8},320,`Duchy przodków chętniej odpowiadają na wołanie z żelaza.`,`flame`),steel_warrior:mv(`steel_warrior`,`Stalowe Ostrze`,`warrior`,7,`rare`,{atk:16,crit:.02},850,`Klinga z hartowanej stali, lżejsza niż wygląda.`,`sword`),steel_mage:mv(`steel_mage`,`Stalowy Kostur`,`mage`,7,`rare`,{atk:16,crit:.02},850,`Kryształ w czubku wzmacnia zaklęcia i skupia moc.`,`wand-sparkles`),steel_archer:mv(`steel_archer`,`Stalowy Łuk`,`archer`,7,`rare`,{atk:16,crit:.02},850,`Precyzyjne dzieło. Strzały same znajdują słabe punkty.`,`bow-arrow`),steel_shaman:mv(`steel_shaman`,`Stalowy Kostur`,`shaman`,7,`rare`,{atk:16,crit:.02},850,`Żelazo i kość w doskonałej równowadze.`,`flame`),dragon_warrior:mv(`dragon_warrior`,`Smoczy Kieł`,`warrior`,12,`epic`,{atk:28,crit:.05},2600,`Wykuta z łuski Vorthraxa. Wciąż ciepła, wciąż głodna walki.`,`sword`),dragon_mage:mv(`dragon_mage`,`Smocze Serce`,`mage`,12,`epic`,{atk:28,crit:.05},2600,`Kryształ z żarem w środku. Szept Metinów milknie przy jego blasku.`,`wand-sparkles`),dragon_archer:mv(`dragon_archer`,`Smoczy Podmuch`,`archer`,12,`epic`,{atk:28,crit:.05},2600,`Łuk z czarnej łuski. Strzały pozostawiają smugę żaru.`,`bow-arrow`),dragon_shaman:mv(`dragon_shaman`,`Głos Vorthraxa`,`shaman`,12,`epic`,{atk:28,crit:.05},2600,`Kostur, w którym echo smoczego ryku budzi zapomniane duchy.`,`flame`),armor_leather:{name:`Skórzana Zbroja`,type:`armor`,slot:`armor`,rarity:`uncommon`,icon:`shirt`,color:`#b98a54`,lvl:2,stats:{def:4,hp:25},price:260,sell:65,stack:!1,desc:`Utwardzana skóra zapewnia swobodę ruchów i podstawową ochronę.`},armor_guard:{name:`Zbroja Strażnika`,type:`armor`,slot:`armor`,rarity:`rare`,icon:`shield`,color:`#92a5b8`,lvl:6,stats:{def:10,hp:70},price:650,sell:165,stack:!1,desc:`Płyty nabijane na skórę. Noszona przez strażników Valdoru.`},armor_scale:{name:`Smocza Łuska`,type:`armor`,slot:`armor`,rarity:`epic`,icon:`shield-check`,color:`#ff9b62`,lvl:10,stats:{def:18,hp:160,crit:.02},price:1500,sell:380,stack:!1,desc:`Zbroja z łusek pokonanych smoków. Prawie nie do przebicia.`},trinket_wolf:{name:`Kieł Wilczego Boga`,type:`trinket`,slot:`trinket`,rarity:`rare`,icon:`gem`,color:`#c0a7ff`,lvl:4,stats:{atk:3,crit:.03},price:420,sell:100,stack:!1,desc:`Amulet z kłem i odłamkiem Metinu. Wzmacnia cios i czujność.`},trinket_angler:{name:`Wisiorek Głębin`,type:`trinket`,slot:`trinket`,rarity:`rare`,icon:`gem`,color:`#7bd7ff`,lvl:3,stats:{hp:50,mp:25},price:500,sell:125,stack:!1,desc:`Perła z Jeziora Mgieł oprawiona w srebro. Doda ci tchu i wytrzymałości.`},trinket_hills:{name:`Amulet Łowczyni`,type:`trinket`,slot:`trinket`,rarity:`rare`,icon:`gem`,color:`#e6c44f`,lvl:6,stats:{atk:5,crit:.04},price:760,sell:190,stack:!1,desc:`Sokoli szpon na rzemieniu ze Słonecznych Wzgórz. Wyostrza zmysły i pewność ręki.`},trinket_bog:{name:`Bursztyn z Bagien`,type:`trinket`,slot:`trinket`,rarity:`rare`,icon:`gem`,color:`#8fe3a8`,lvl:7,stats:{hp:80,mp:35,def:2},price:700,sell:175,stack:!1,desc:`Zielonkawy bursztyn z Bagna Milczenia. Według Mireny chroni przed gorączką i złą mgłą.`},trinket_titan:{name:`Klejnot Górskiego Tytana`,type:`trinket`,slot:`trinket`,rarity:`epic`,icon:`gem`,color:`#d8b27a`,lvl:11,stats:{atk:8,def:5,hp:90},price:1800,sell:450,stack:!1,desc:`Oprawiony w stal kamień z żyły pod Urwiskami Garra. Dawni górnicy wierzyli, że nie pozwala upaść.`},trinket_ember:{name:`Serce Popiołów`,type:`trinket`,slot:`trinket`,rarity:`epic`,icon:`gem`,color:`#ff8a4c`,lvl:13,stats:{atk:11,crit:.05,mp:40},price:2400,sell:600,stack:!1,desc:`Wiecznie ciepły kryształ z popiołów Ignara. Twój gniew płonie przy nim jaśniej.`}},gv={junk:`Rupieć`,common:`Zwykły`,uncommon:`Niezwykły`,rare:`Rzadki`,epic:`Epicki`,legendary:`Legendarny`},_v={junk:`#8d8a86`,common:`#d8d4cb`,uncommon:`#7ed36c`,rare:`#6aa9ff`,epic:`#c68cff`,legendary:`#ffb347`};function vv(e,t,n){return e===`iron`?`iron_${t}`:e===`steel`?`steel_${t}`:e===`dragon`?`dragon_${t}`:e}function yv(e){let t=hv[e.id];if(!t)return 0;if(t.type===`fish`)return t.sell;let n=e.plus?1+e.plus*.18:1;return Math.max(1,Math.round((t.sell||1)*n))}function bv(e){return e?(e.plus||0)*2.2:0}var xv={nowicjusz:`Nowicjusz Aetherii`,pogromca_wilkow:`Pogromca Wilków`,lowca_metinow:`Łowca Metinów`,pogromca_cienia:`Pogromca Cienia`,mistrz_wedki:`Mistrz Wędki`,kowalski_mistrz:`Mistrz Kowalskiego Młota`,lowca_dzikow:`Łowca Dzików`,straznik_wzgorz:`Stróż Słonecznych Wzgórz`,lowca_pajakow:`Pogromca Jadowitych Pająków`,zielarz_bagien:`Zielarz Bagien`,lowca_ognikow:`Łowca Błędnych Ogników`,gornik_urwisk:`Górnik Urwisk Garra`,pogromca_ignara:`Pogromca Ignara`,wladca:`Władca Aetherii`},Sv={q_wolves:{id:`q_wolves`,title:`Wilczy problem`,giver:`aldric`,level:1,requires:[],auto:!0,category:`main`,summary:`Wilki podchodzą coraz śmielej pod Wilczą Polanę. Mistrz Aldric prosi o przerzedzenie watahy.`,storyStart:`Wilki z Szeptego Lasu zbliżają się do wioski. Upoluj pięć głodnych wilków, zanim zaatakują zagrody. Krążą na zachód od polany.`,storyProgress:`Wilki wciąż wyją wśród drzew. Pięć skór powinno uspokoić watahę.`,storyDone:`Słyszę, że wataha się wycofała. Dobra robota, młody łowco. Wilcza Polana może spać spokojniej.`,objectives:[{type:`kill`,target:`wolf`,count:5,label:`Pokonaj głodne wilki`}],rewards:{xp:180,gold:80,items:[{id:`hp_small`,qty:2}],title:`pogromca_wilkow`},hint:`Wilki krążą na zachód od wioski, przy skraju Szeptego Lasu.`},q_herbs:{id:`q_herbs`,title:`Zioła dla Mistrza`,giver:`aldric`,level:1,requires:[`q_wolves`],category:`main`,summary:`Mistrz Aldric potrzebuje czterech ziół księżycowych na mikstury dla rannych strażników.`,storyStart:`W lesie rosną zioła księżycowe — jedyne, które potrafią ukoić gorączkę po ugryzieniu wilkołaka. Przynieś mi cztery sztuki. Będą lśnić srebrzystym blaskiem.`,storyProgress:`Zioła rosną przy pniach drzew i na polanach. Pochyl się nad nimi i zbierz je — cztery powinny wystarczyć.`,storyDone:`Doskonale! Te zioła uratują niejednego strażnika. Przyjmij tę skórzaną zbroję — należy ci się coś trwalszego niż płótno.`,objectives:[{type:`collect`,item:`herb`,count:4,label:`Zbierz zioła księżycowe`}],rewards:{xp:260,gold:120,items:[{id:`armor_leather`,qty:1}]},hint:`Zbieraj świecące zioła w Szeptym Lesie (klawisz F).`},q_goblins:{id:`q_goblins`,title:`Szept z Urwisk`,giver:`aldric`,level:3,requires:[`q_herbs`],category:`main`,summary:`Goblińscy zwiadowcy kręcą się przy północnym trakcie. Aldric chce, byś ich przegonił.`,storyStart:`Gobliny z północnych urwisk zapuszczają się coraz dalej. Ich zwiadowcy czają się na trakcie wiodącym ku Ruinom Valdoru. Rozpraw się z pięcioma z nich.`,storyProgress:`Gobliny są tchórzliwe, ale w grupie niebezpieczne. Trzymaj się traktu na północ od wioski.`,storyDone:`Znowu możemy odetchnąć. Weź to żelazne ostrze — kupcy przywieźli je z południa, a ja sądzę, że zasłużyłeś na coś porządnego.`,objectives:[{type:`kill`,target:`goblin`,count:5,label:`Pokonaj goblińskich zwiadowców`}],rewards:{xp:360,gold:180,items:[{id:`iron`,classWeapon:!0,qty:1},{id:`metin_shard`,qty:1}]},hint:`Goblinów szukaj na północ od wioski, przy trakcie ku ruinom.`},q_metin:{id:`q_metin`,title:`Skażenie Metinów`,giver:`aldric`,level:5,requires:[`q_goblins`],category:`main`,summary:`W Ruinach Valdoru wyrosły kamienie Metin. Aldric chce, byś zniszczył dwa z nich, zanim ich szept dotrze do wioski.`,storyStart:`W Ruinach Valdoru ziemia rodzi Metiny — kamienie przesiąknięte mroczną energią. Zniszcz dwa z nich, zanim ich szept zbudzi umarłych. Uważaj na szkielety.`,storyProgress:`Metiny pulsują fioletowym światłem. Uderz w nie z całej siły — pękną, gdy zgromadzisz dość determinacji.`,storyDone:`Czuję, że szept przycichł. Weź ten amulet z kłem Wilczego Boga i odłamki — przydadzą się w kuźni Grunwalda.`,objectives:[{type:`kill`,target:`metin`,count:2,label:`Zniszcz kamienie Metin`}],rewards:{xp:620,gold:300,items:[{id:`trinket_wolf`,qty:1},{id:`metin_shard`,qty:2}],title:`lowca_metinow`},hint:`Ruiny Valdoru leżą na północny wschód od wioski.`},q_boss:{id:`q_boss`,title:`Cień nad Cytadelą`,giver:`aldric`,level:9,requires:[`q_metin`],category:`main`,summary:`Vorthrax, Cień Aetherii, powstał w sercu Cytadeli Cienia. To on jest źródłem całego zła.`,storyStart:`Nadszedł czas próby. Vorthrax — smok Cienia — zbudził się w Cytadeli na dalekiej północy. Tylko jego śmierć powstrzyma Metiny. Idź tam i pokonaj go.`,storyProgress:`Cytadela Cienia leży daleko na północy. Vorthrax jest potężny — zabierz ze sobą mikstury i nie daj się otoczyć jego sługom.`,storyDone:`Dokonało się! Cień nad Aetherią rzednie. Jesteś legendą, bohaterze. Niech twoje imię niosą wiatry — przyjmij Smoczy Kieł, broń wykutą z łuski bestii.`,objectives:[{type:`kill`,target:`boss`,count:1,label:`Pokonaj Vorthraxa, Cień Aetherii`}],rewards:{xp:1800,gold:900,items:[{id:`dragon`,classWeapon:!0,qty:1},{id:`hp_large`,qty:3}],title:`pogromca_cienia`},hint:`Cytadela Cienia góruje nad horyzontem na północ od wioski.`},q_fish1:{id:`q_fish1`,title:`Rybacka dola`,giver:`bartosz`,level:1,requires:[],category:`side`,summary:`Rybak Bartosz chce sprawdzić, czy potrafisz utrzymać wędkę. Złów trzy ryby w Jeziorze Mgieł.`,storyStart:`Jezioro Mgieł nie oddaje swoich skarbów byle komu. Zarzuć wędkę z pomostu i złów trzy ryby. Pokaż, że masz cierpliwość wędkarza.`,storyProgress:`Spokojnie... ryba musi najpierw skosztować przynęty. Gdy poczujesz szarpnięcie, zaciągnij i ciągnij do brzegu.`,storyDone:`Nieźle jak na pierwszego dnia! Weź te mikstury i wracaj tu, gdy nabierzesz wprawy — mam dla ciebie wyzwanie godne mistrza.`,objectives:[{type:`fish_any`,count:3,label:`Złap ryby w Jeziorze Mgieł`}],rewards:{xp:240,gold:140,items:[{id:`mp_small`,qty:2}]},hint:`Podejdź do błyszczącego łowiska na jeziorze i naciśnij F.`},q_fish2:{id:`q_fish2`,title:`Legenda Jeziora`,giver:`bartosz`,level:4,requires:[`q_fish1`],category:`side`,summary:`Bartosz opowiada o Sumie Widmie i Złotym Karpie. Złów legendarną rybę Jeziora Mgieł.`,storyStart:`Mówią, że w głębinach pływa Złoty Karp, a obok niego wąsaty Sum tak wielki, że pamięta czasy przed Metinami. Złap jednego z nich — a zostaniesz legendą tego jeziora.`,storyProgress:`Im wyższy poziom wędkarstwa, tym większa szansa na rzadką zdobycz. Łów wytrwale — jezioro w końcu się ugnie.`,storyDone:`Na broń przodków! Prawdziwa legenda z ciebie! Ten wisiorek z perłą należy do ciebie. Niech nikt nie waży się mówić, że w Jeziorze Mgieł nie ma mistrzów.`,objectives:[{type:`fish_rare`,count:1,label:`Złap Suma lub Złotego Karpia`}],rewards:{xp:600,gold:380,items:[{id:`trinket_angler`,qty:1}],title:`mistrz_wedki`},hint:`Rzadkie ryby trafiają się częściej przy wyższym poziomie wędkarstwa.`},q_smith:{id:`q_smith`,title:`Kowalskie rzemiosło`,giver:`grunwald`,level:2,requires:[],category:`side`,summary:`Kowal Grunwald nauczy cię ulepszać broń. Wykuj pierwszy poziom ulepszenia w kuźni.`,storyStart:`Broń bez ulepszenia to jak młot bez trzonka. Przynieś mi swój oręż i odłamek Metinu, a pokażę ci, jak wzmocnić stal. Jedno udane kucie na dobry początek.`,storyProgress:`Rozmawiaj ze mną i wybierz „Kuźnia”. Ulepszenie zwiększa atak broni — kosztuje złoto i odłamki Metinu.`,storyDone:`Widzisz? Słychać, jak stal śpiewa! Weź te odłamki i wracaj, gdy zbierzesz ich więcej. Szczęśliwe kucie!`,objectives:[{type:`upgrade`,count:1,label:`Ulepsz broń w kuźni`}],rewards:{xp:250,gold:160,items:[{id:`metin_shard`,qty:2}],title:`kowalski_mistrz`},hint:`Kowal Grunwald pracuje przy kuźni po zachodniej stronie placu.`},q_boars:{id:`q_boars`,title:`Kły i racice`,giver:`marek`,level:2,requires:[],category:`side`,summary:`Strażnik Marek ma dość dzików wyrywających płoty przy trakcie. Poprosił cię o oczyszczenie leśnych ostępów.`,storyStart:`Dzicze Kły wchodzą nocą do zagród i ryją wszystko, co zasadzimy. Upoluj sześć z nich w Szeptym Lesie, zanim mieszkańcy zostaną bez zapasów na zimę.`,storyProgress:`Dziki trzymają się gęstwiny na zachód od wioski. Są twarde, ale powolne — nie daj się przyprzeć do drzewa.`,storyDone:`Ha! Teraz przynajmniej płoty wytrzymają do wiosny. Weź te mikstury i medal — od dziś jesteś naszym łowcą dzików.`,objectives:[{type:`kill`,target:`boar`,count:6,label:`Pokonaj Dzicze Kły`}],rewards:{xp:320,gold:150,items:[{id:`hp_small`,qty:3}],title:`lowca_dzikow`},hint:`Dzicze Kły krążą w głębi Szeptego Lasu, na zachodzie.`},q_hills1:{id:`q_hills1`,title:`Zbóje ze Wzgórz`,giver:`wanda`,level:5,requires:[],category:`side`,summary:`Wzgórzowi zbóje plądrują karawany na trakcie do Słonecznych Wzgórz. Łowczyni Wanda chce, byś przeciął ten proceder.`,storyStart:`Od tygodnia karawany z południa nie docierają do wioski. Zbóje rozbili obóz na Słonecznych Wzgórzach i ściągają myto od każdego wędrowca. Rozpraw się z sześcioma z nich, a kupcy odetchną.`,storyProgress:`Zbóje nie walczą honorowo — jeden zasłania drugiego. Trzymaj się z dala od ich obozowiska, dopóki nie odzyskasz sił.`,storyDone:`Dobra robota. Zbóje już nie będą się przechwalać przy ognisku. Weź ten mieszek złota — kupcy zrzucili się na nagrodę.`,objectives:[{type:`kill`,target:`bandit`,count:6,label:`Pokonaj wzgórzowych zbójów`}],rewards:{xp:540,gold:280,items:[{id:`hp_large`,qty:2}],title:`straznik_wzgorz`},hint:`Słoneczne Wzgórza leżą na północny wschód od wioski, za Jeziorem Mgieł.`},q_hills2:{id:`q_hills2`,title:`Jad pod słońcem`,giver:`wanda`,level:6,requires:[`q_hills1`],category:`side`,summary:`Na Słonecznych Wzgórzach zalęgły się jadowite pająki. Wanda potrzebuje kłów i jadu, by chronić pasterzy.`,storyStart:`Zbóje zniknęli, ale ich obozowiska zajęły jadowite pająki. Pasterze boją się wypasać owce. Zabij pięć pająków i przynieś mi trzy fiolki jadu — zrobię z nich maść na ukąszenia.`,storyProgress:`Pająki kryją się w wysokiej trawie i przy skałach. Szukaj ich w wysokich zaroślach na wschód od obozu.`,storyDone:`Świetnie! Ten amulet z sokolego szponu będzie cię strzegł lepiej niż jakikolwiek pasterz. Noś go z dumą.`,objectives:[{type:`kill`,target:`spider`,count:5,label:`Pokonaj jadowite pająki`},{type:`collect`,item:`spider_venom`,count:3,label:`Zdobądź jad pająka`}],rewards:{xp:720,gold:320,items:[{id:`trinket_hills`,qty:1}],title:`lowca_pajakow`},hint:`Jad wypada z jadowitych pająków na Słonecznych Wzgórzach.`},q_bog1:{id:`q_bog1`,title:`Bagno Milczenia`,giver:`mirena`,level:6,requires:[],category:`side`,summary:`Bagienne ropuchy zatruwają wodę wokół chaty Mireny. Zielarka poprosiła o ich przetrzebienie.`,storyStart:`Odkąd woda w bagnie zgęstniała, ropuchy rozrosły się do rozmiarów psów i zatruwają każdą kroplę. Zabij sześć z nich, zanim ich jad dotrze do wioski.`,storyProgress:`Ropuchy są powolne, ale ich skóra parzy. Nie stój w miejscu, gdy plują jadem.`,storyDone:`Dziękuję ci. Woda znów zaczyna oddychać. Przyjmij tę miksturę — uwarzyłam ją z ziół, które rosną tylko na bagnie.`,objectives:[{type:`kill`,target:`toad`,count:6,label:`Pokonaj bagienne ropuchy`}],rewards:{xp:660,gold:300,items:[{id:`hp_large`,qty:2},{id:`mp_large`,qty:2}],title:`zielarz_bagien`},hint:`Bagno Milczenia leży na północny zachód od Szeptego Lasu.`},q_bog2:{id:`q_bog2`,title:`Światła nad moczarami`,giver:`mirena`,level:7,requires:[`q_bog1`],category:`side`,summary:`Błędne ogniki zwabiają wędrowców w głąb bagna. Mirena potrzebuje ich prochu do ochronnych amuletów.`,storyStart:`Błędne ogniki to nie dusze — to iskry starej magii, które gasną, gdy je rozproszysz. Zabij sześć ogników i przynieś mi cztery szczypty ich prochu. Będę mogła chronić podróżnych.`,storyProgress:`Ogniki pojawiają się wieczorem nad wodą. Zbierz proch, zanim zdąży się rozwiać.`,storyDone:`Ten bursztyn z bagien chronił moją rodzinę od pokoleń. Teraz należy do ciebie. Niech strzeże cię przed złą mgłą.`,objectives:[{type:`kill`,target:`wisp`,count:6,label:`Rozprosz błędne ogniki`},{type:`collect`,item:`wisp_dust`,count:4,label:`Zdobądź proch ognika`}],rewards:{xp:820,gold:380,items:[{id:`trinket_bog`,qty:1}],title:`lowca_ognikow`},hint:`Proch ognika wypada z błędnych ogników unoszących się nad bagnem.`},q_crags1:{id:`q_crags1`,title:`Żyły Urwisk Garra`,giver:`garrick`,level:9,requires:[],category:`side`,summary:`Ogniste żywiołaki obudziły się w kopalni Garricka. Górnik potrzebuje zarówno czystej drogi, jak i rudy żelaza.`,storyStart:`Kopalnia w Urwiskach Garra była moją żyłą złota, dopóki nie obudziły się ogniste żywiołaki. Rozbij sześć z nich i przynieś mi cztery bryły żelaza — pokażę ci, co znaczy prawdziwa stal.`,storyProgress:`Żywiołaki strzegą żył żelaza wśród skał. Ich żar topi skórę, więc miej oczy szeroko otwarte.`,storyDone:`Ha! Czysta ruda i żaden żywiołak nie stanie na drodze. Weź te mikstury i wracaj do mnie, gdy będziesz gotów na prawdziwe wyzwanie.`,objectives:[{type:`kill`,target:`ember`,count:6,label:`Pokonaj ogniste żywiołaki`},{type:`collect`,item:`iron_ore`,count:4,label:`Zdobądź bryły żelaza`}],rewards:{xp:1020,gold:480,items:[{id:`hp_large`,qty:3}],title:`gornik_urwisk`},hint:`Urwiska Garra leżą na wschód od Ruin Valdoru. Rudę upuszczają żywiołaki i kamienne golemy.`},q_crags2:{id:`q_crags2`,title:`Serce w popiołach`,giver:`garrick`,level:10,requires:[`q_crags1`],category:`side`,summary:`Ignar, Ognisty Tytan, zbudził się w najgłębszej części kopalni. Garrick chce, byś raz na zawsze zgasił jego płomień.`,storyStart:`To Ignar obudził żywiołaki — zapomniany strażnik górskiej żyły. Jego serce wciąż płonie w popiołach. Pokonaj go, a kopalnia znów będzie bezpieczna.`,storyProgress:`Ignar jest ogromny i twardy jak skała. Uważaj na jego ciosy i trzymaj się z dala od rozżarzonych szczelin.`,storyDone:`Nie myślałem, że kiedykolwiek to powiem, ale... dziękuję. Klejnot z jego serca jest twój. Noś go dumnie, bohaterze gór.`,objectives:[{type:`kill`,target:`titan`,count:1,label:`Pokonaj Ignara, Ognistego Tytana`}],rewards:{xp:1500,gold:700,items:[{id:`trinket_titan`,qty:1}],title:`pogromca_ignara`},hint:`Ignar czuwa przy północnej krawędzi Urwisk Garra.`}},Cv=[`q_wolves`,`q_herbs`,`q_goblins`,`q_metin`,`q_boss`,`q_fish1`,`q_fish2`,`q_smith`,`q_boars`,`q_hills1`,`q_hills2`,`q_bog1`,`q_bog2`,`q_crags1`,`q_crags2`],wv=[{id:`aldric`,name:`Mistrz Aldric`,title:`Starszy Kronikarz`,x:-5.2,z:24.6,rot:.15,model:`elder`,color:`#8b7cf6`,accent:`#e7c46a`,quests:[`q_wolves`,`q_herbs`,`q_goblins`,`q_metin`,`q_boss`],greeting:`Witaj w Wilczej Polanie, wędrowcze. Czuję w tobie iskrę przeznaczenia. Aetheria potrzebuje takich jak ty.`},{id:`borak`,name:`Kupiec Borak`,title:`Handlarz z południa`,x:6,z:26.6,rot:Math.PI,model:`merchant`,color:`#c78645`,accent:`#e7c46a`,shop:!0,greeting:`Kupuję wszystko, co błyszczy, i sprzedaję wszystko, czego potrzebujesz! Mikstury, stal, osobliwości — wszystko w uczciwej cenie.`},{id:`grunwald`,name:`Kowal Grunwald`,title:`Mistrz Kuźni`,x:-10.4,z:15.7,rot:2.3,model:`smith`,color:`#8c9299`,accent:`#e0763b`,smith:!0,quests:[`q_smith`],greeting:`Stal nie kłamie. Jeśli twój oręż zawodzi, to znak, że trzeba go wykować na nowo. Pokaż, co nosisz.`},{id:`bartosz`,name:`Rybak Bartosz`,title:`Strażnik Jeziora`,x:15.5,z:17.4,rot:.8,model:`fisher`,color:`#3f8b86`,accent:`#e7c46a`,quests:[`q_fish1`,`q_fish2`],fishing:!0,greeting:`Jezioro Mgieł budzi się o świcie, a zasypia o zmierzchu. Ryby biorą najlepiej, gdy się nie spieszyć. Chcesz spróbować?`},{id:`marek`,name:`Strażnik Marek`,title:`Straż Wilczej Polany`,x:5,z:8.2,rot:Math.PI,model:`guard`,color:`#8b96a8`,accent:`#e7c46a`,quests:[`q_boars`],greeting:`Stój i mów, kim jesteś! ...A, to ty, wędrowcze. Dobrze, że jesteś — dziki z lasu znowu ryją nasze zagrody. Pomożesz?`},{id:`wanda`,name:`Łowczyni Wanda`,title:`Strażniczka Słonecznych Wzgórz`,x:60,z:-6,rot:2.4,model:`hunter`,color:`#7ea24f`,accent:`#e7c46a`,quests:[`q_hills1`,`q_hills2`],greeting:`Wzgórza wyglądają spokojnie, dopóki nie spojrzysz w wysoką trawę. Zbóje, pająki... Powiedz tylko, czego szukasz.`},{id:`mirena`,name:`Mirena`,title:`Zielarka Bagien`,x:-56,z:-32,rot:.6,model:`herbalist`,color:`#4f9a7d`,accent:`#b9e3a0`,quests:[`q_bog1`,`q_bog2`],greeting:`Nie bój się mgły, dziecko. Bagno nie zabija tych, którzy słuchają jego szeptu. Ale ropuchy i ogniki — owszem.`},{id:`garrick`,name:`Garrick`,title:`Górnik Urwisk`,x:61,z:-48,rot:-.7,model:`miner`,color:`#b0703c`,accent:`#f0b25a`,quests:[`q_crags1`,`q_crags2`],greeting:`Hej, ty! Widzisz tę kopalnię? Do wczoraj była moją. Teraz chodzą po niej ogniste bestie. Przydałaby się pomocna dłoń.`}],Tv=[{id:`village`,name:`Wilcza Polana`,sub:`Ostoja spokoju`,x:0,z:20,r:28,rec:`Poziom 1–3`,color:`#e8c170`,desc:`Otoczona lasem wioska, w której zaczyna się każda wielka przygoda. Znajdziesz tu kupca, kowala, mistrza Aldrica i rybaka Bartosza.`},{id:`forest`,name:`Szepty Las`,sub:`Cienie między drzewami`,x:-42,z:4,r:27,rec:`Poziom 2–6`,color:`#78c879`,desc:`Gęsty, wilgotny las pełen wilków, dzików i ziół księżycowych. Mówią, że drzewa szepczą imiona tych, którzy zginęli w ruinach.`},{id:`lake`,name:`Jezioro Mgieł`,sub:`Srebrzysta toń`,x:39,z:20,r:24,rec:`Poziom 1–8`,color:`#6fc4ea`,desc:`Największe jezioro Aetherii. Z pomostu można łowić ryby — od pospolitych okoni po legendarnego Złotego Karpia.`},{id:`ruins`,name:`Ruiny Valdoru`,sub:`Szept Metinów`,x:36,z:-39,r:26,rec:`Poziom 6–11`,color:`#b59aff`,desc:`Zapomniane ruiny miasta, które pochłonęła mroczna energia. Krążą tu szkielety, a kamienie Metin pulsują fioletowym blaskiem.`},{id:`hills`,name:`Słoneczne Wzgórza`,sub:`Złote trawy i zbójnickie szlaki`,x:62,z:-10,r:22,rec:`Poziom 5–8`,color:`#e6b84f`,desc:`Rozległe, złociste wzgórza na wschodzie. Ukrywają się tu wzgórzowi zbóje, jadowite pająki i stara strażnica Łowczyni Wandy.`},{id:`bog`,name:`Bagno Milczenia`,sub:`Mgła, ropuchy i błędne ogniki`,x:-58,z:-36,r:23,rec:`Poziom 6–9`,color:`#5fae8e`,desc:`Mroczne moczary na zachodzie, gdzie woda stoi nieruchomo, a nad trzcinami unoszą się błędne ogniki. W chacie na palach mieszka zielarka Mirena.`},{id:`crags`,name:`Urwiska Garra`,sub:`Kopalnia i żar pod skałą`,x:65,z:-50,r:19,rec:`Poziom 9–13`,color:`#e07b48`,desc:`Poszarpane skalne urwiska na północnym wschodzie. W opuszczonej kopalni Garricka obudziły się ogniste żywiołaki, a wśród popiołów czuwa Ignar.`},{id:`citadel`,name:`Cytadela Cienia`,sub:`Siedlisko Vorthraxa`,x:-8,z:-69,r:29,rec:`Poziom 12–20`,color:`#ff8363`,desc:`Obsydianowe iglice i lawa sącząca się z pękniętej ziemi. To tutaj czai się Vorthrax, Cień Aetherii.`}],Ev={id:`wilds`,name:`Bezkresne Błonia`,sub:`Ziemie niczyje`,rec:`Poziom 1–4`,color:`#c9b37e`,desc:`Rozległe łąki między osadami. Zachowaj czujność — po zmroku nie tylko wilki polują w trawie.`};function ey(e,t){let n=null;for(let r of Tv){let i=Math.hypot(e-r.x,t-r.z);i<=r.r&&(!n||i/r.r<n.ratio)&&(n={zone:r,ratio:i/r.r})}return n?n.zone:Ev}var ty={wolf:{id:`wolf`,name:`Głodny Wilk`,lvl:2,hp:68,atk:11,def:2,xp:32,speed:5,aggro:9,attackRange:2.1,attackCd:1.5,radius:.85,respawn:14,scale:1,kind:`wolf`,level2:4,loot:[{id:`wolf_pelt`,chance:.62,min:1,max:1},{id:`wolf_fang`,chance:.28,min:1,max:1},{id:`hp_small`,chance:.05,min:1,max:1}],gold:[4,9]},boar:{id:`boar`,name:`Dziczy Kieł`,lvl:4,hp:132,atk:17,def:5,xp:56,speed:4.6,aggro:8,attackRange:2.3,attackCd:1.7,radius:.95,respawn:18,scale:1.08,kind:`boar`,loot:[{id:`boar_tusk`,chance:.58,min:1,max:1},{id:`wolf_pelt`,chance:.2,min:1,max:1},{id:`hp_small`,chance:.08,min:1,max:1}],gold:[7,13]},goblin:{id:`goblin`,name:`Gobliński Zwiadowca`,lvl:6,hp:196,atk:23,def:7,xp:86,speed:4.9,aggro:9,attackRange:2.2,attackCd:1.5,radius:.75,respawn:18,scale:.92,kind:`goblin`,loot:[{id:`goblin_ear`,chance:.62,min:1,max:1},{id:`mp_small`,chance:.12,min:1,max:1},{id:`metin_shard`,chance:.04,min:1,max:1}],gold:[9,16]},skeleton:{id:`skeleton`,name:`Szkielet Valdoru`,lvl:8,hp:265,atk:30,def:10,xp:118,speed:4.2,aggro:9,attackRange:2.2,attackCd:1.6,radius:.8,respawn:20,scale:1,kind:`skeleton`,loot:[{id:`bone`,chance:.6,min:1,max:1},{id:`metin_shard`,chance:.09,min:1,max:1},{id:`hp_small`,chance:.1,min:1,max:1}],gold:[13,23]},wraith:{id:`wraith`,name:`Zjaw Cienia`,lvl:11,hp:390,atk:40,def:14,xp:170,speed:4.8,aggro:10,attackRange:2.4,attackCd:1.6,radius:.9,respawn:24,scale:1.05,kind:`wraith`,loot:[{id:`shadow_essence`,chance:.4,min:1,max:1},{id:`metin_shard`,chance:.22,min:1,max:1},{id:`mp_small`,chance:.14,min:1,max:1}],gold:[18,30]},golem:{id:`golem`,name:`Kamienny Strażnik`,lvl:12,elite:!0,hp:920,atk:46,def:20,xp:390,speed:3.2,aggro:8,attackRange:2.8,attackCd:2.1,radius:1.15,respawn:38,scale:1.38,kind:`golem`,loot:[{id:`metin_shard`,chance:1,min:2,max:2},{id:`trinket_wolf`,chance:.25,min:1,max:1},{id:`hp_large`,chance:.35,min:1,max:1},{id:`iron_ore`,chance:.9,min:1,max:2}],gold:[42,65]},spider:{id:`spider`,name:`Jadowity Pająk`,lvl:5,hp:155,atk:18,def:4,xp:68,speed:5.6,aggro:8,attackRange:2,attackCd:1.3,radius:.82,respawn:16,scale:1,kind:`spider`,loot:[{id:`spider_venom`,chance:.72,min:1,max:1},{id:`hp_small`,chance:.06,min:1,max:1}],gold:[7,12]},bandit:{id:`bandit`,name:`Wzgórzowy Zbój`,lvl:6,hp:215,atk:24,def:8,xp:94,speed:4.9,aggro:9,attackRange:2.2,attackCd:1.5,radius:.85,respawn:20,scale:1,kind:`bandit`,loot:[{id:`bandit_seal`,chance:.75,min:1,max:1},{id:`hp_small`,chance:.1,min:1,max:1},{id:`mp_small`,chance:.08,min:1,max:1}],gold:[14,24]},toad:{id:`toad`,name:`Bagienna Ropucha`,lvl:6,hp:240,atk:22,def:8,xp:98,speed:3.4,aggro:8,attackRange:2.3,attackCd:1.9,radius:.95,respawn:20,scale:1.05,kind:`toad`,loot:[{id:`toad_gland`,chance:.72,min:1,max:1},{id:`hp_small`,chance:.08,min:1,max:1}],gold:[10,16]},wisp:{id:`wisp`,name:`Błędny Ognik`,lvl:8,hp:250,atk:31,def:6,xp:132,speed:5.1,aggro:10,attackRange:2.4,attackCd:1.6,radius:.8,respawn:22,scale:1,kind:`wisp`,loot:[{id:`wisp_dust`,chance:.74,min:1,max:1},{id:`mp_small`,chance:.15,min:1,max:1}],gold:[15,24]},ember:{id:`ember`,name:`Ognisty Żywiołak`,lvl:10,hp:430,atk:38,def:12,xp:192,speed:4.3,aggro:9,attackRange:2.4,attackCd:1.7,radius:.9,respawn:26,scale:1.05,kind:`ember`,loot:[{id:`ember_core`,chance:.55,min:1,max:1},{id:`iron_ore`,chance:.62,min:1,max:1},{id:`mp_small`,chance:.12,min:1,max:1}],gold:[20,32]},titan:{id:`titan`,name:`Ignar, Ognisty Tytan`,lvl:12,elite:!0,hp:1150,atk:48,def:18,xp:520,speed:3.4,aggro:10,attackRange:2.9,attackCd:2,radius:1.25,respawn:60,scale:1.35,kind:`titan`,loot:[{id:`ember_core`,chance:1,min:2,max:3},{id:`iron_ore`,chance:1,min:2,max:4},{id:`trinket_titan`,chance:.2,min:1,max:1},{id:`hp_large`,chance:.45,min:1,max:1}],gold:[65,95]},metin:{id:`metin`,name:`Zbrukany Metin`,lvl:7,hp:285,atk:21,def:8,xp:145,speed:0,aggro:0,attackRange:2.6,attackCd:2.4,radius:1.7,respawn:34,scale:1,kind:`metin`,stationary:!0,loot:[{id:`metin_shard`,chance:1,min:1,max:2},{id:`hp_small`,chance:.22,min:1,max:1},{id:`mp_small`,chance:.16,min:1,max:1}],gold:[16,26]},boss:{id:`boss`,name:`Vorthrax, Cień Aetherii`,lvl:14,boss:!0,elite:!0,hp:2500,atk:54,def:18,xp:1500,speed:3.9,aggro:24,attackRange:5.4,attackCd:1.9,radius:2.3,respawn:75,scale:1,kind:`dragon`,loot:[{id:`dragon_scale`,chance:1,min:2,max:3},{id:`metin_shard`,chance:1,min:3,max:4},{id:`elixir`,chance:1,min:1,max:2}],gold:[260,420]}},ny=[[`wolf`,-16,6,5],[`wolf`,-24,13,5],[`wolf`,-31,3,5],[`wolf`,-21,-7,5],[`wolf`,-37,17,5],[`wolf`,-29,-10,5],[`wolf`,-12,-2,4],[`wolf`,-45,22,4],[`boar`,-47,-6,4],[`boar`,-54,9,4],[`boar`,-41,-18,4],[`boar`,-33,26,4],[`boar`,-57,24,4],[`goblin`,-25,-28,5],[`goblin`,-36,-31,5],[`goblin`,-47,-30,4],[`goblin`,-15,-41,4],[`goblin`,-2,-44,5],[`goblin`,9,-35,4],[`skeleton`,28,-33,4],[`skeleton`,42,-30,4],[`skeleton`,46,-43,4],[`skeleton`,32,-47,4],[`skeleton`,23,-44,4],[`wraith`,36,-56,4],[`wraith`,50,-41,4],[`golem`,41,-48,2,`Strażnik Bramy`],[`metin`,34,-38,0],[`metin`,45,-51,0],[`metin`,25,-48,0],[`bandit`,55,-6,4],[`bandit`,57,-14,4],[`bandit`,66,-4,4],[`bandit`,69,-13,4],[`bandit`,62,-18,4],[`bandit`,71,-7,3],[`bandit`,52,-11,3],[`spider`,54,-17,4],[`spider`,59,-21,4],[`spider`,67,-2,4],[`spider`,73,-12,4],[`spider`,65,-22,4],[`spider`,50,-14,3],[`toad`,-52,-30,4],[`toad`,-60,-27,4],[`toad`,-64,-33,4],[`toad`,-55,-40,4],[`toad`,-67,-43,4],[`toad`,-49,-38,3],[`toad`,-62,-45,3],[`wisp`,-63,-38,4],[`wisp`,-52,-44,4],[`wisp`,-68,-29,3],[`wisp`,-46,-27,3],[`wisp`,-67,-48,3],[`wisp`,-48,-46,3],[`ember`,56,-52,4],[`ember`,64,-53,4],[`ember`,68,-48,4],[`ember`,60,-58,4],[`ember`,67,-60,4],[`ember`,52,-48,3],[`golem`,70,-54,2,`Górski Kolos`],[`titan`,65,-59,0,`Ignar, Ognisty Tytan`],[`skeleton`,-18,-63,4,`Sługa Cienia`],[`skeleton`,3,-63,4,`Sługa Cienia`],[`skeleton`,-21,-76,4,`Sługa Cienia`],[`wraith`,4,-78,4,`Herold Cienia`],[`wraith`,-20,-86,3,`Herold Cienia`],[`boss`,-8,-81,0,`Vorthrax, Cień Aetherii`]],ry=[[-26,16],[-33,19],[-39,9],[-27,1],[-44,15],[-36,-8],[-21,-14],[-13,10],[-49,3],[-31,-18],[-53,17],[-19,20],[58,-9],[64,-10],[68,-17],[53,-4],[-59,-29],[-64,-39],[-51,-34],[-61,-47],[57,-49],[63,-46],[68,-56],[55,-57]],iy=[{id:`fs_end`,name:`Głębia przy pomoście`,x:31.6,z:20,level:1},{id:`fs_north`,name:`Trzcinowy Zakątek`,x:30,z:24.6,level:1},{id:`fs_south`,name:`Cień Starego Dębu`,x:30,z:15.4,level:2},{id:`fs_shore`,name:`Zatoczka Rybaka`,x:21,z:30.2,level:1}];function ay(e){var t,n;let r=[0,90,230,460,820,1300,2e3,3e3],i=1;for(let t=1;t<r.length;t++)e>=r[t]&&(i=t+1);let a=(t=r[i])==null?null:t,o=(n=r[i-1])==null?0:n;return{level:i,next:a,progress:a?(e-o)/(a-o):1}}function oy(e=1){let t=e-1,n=[{id:`fish_boot`,w:Math.max(2,7-t*.8),rarity:`junk`},{id:`fish_okon`,w:Math.max(28,54-t*2.6),rarity:`common`},{id:`fish_szczupak`,w:20+t*.5,rarity:`uncommon`},{id:`fish_rak`,w:5+t*1.1,rarity:`uncommon`},{id:`fish_sum`,w:8+t*1.8,rarity:`rare`},{id:`fish_wegorz`,w:1.5+t*1.25,rarity:`rare`},{id:`fish_karp`,w:1.6+t*.75,rarity:`epic`}],r=n.reduce((e,t)=>e+t.w,0),i=Math.random()*r;for(let e of n)if((i-=e.w)<=0)return e;return n[1]}var sy=[{id:`b1`,nick:`Aurelia`,cls:`mage`,level:16,guild:`Straż Nocy`,zone:`ruins`,title:`Łowczyni Metinów`,route:[[24,-28],[33,-31],[41,-36],[37,-46],[27,-43]]},{id:`b2`,nick:`Thorvald`,cls:`warrior`,level:21,guild:`Bractwo Świtu`,zone:`citadel`,title:`Pogromca Cienia`,route:[[-15,-61],[-4,-63],[-10,-73],[1,-69],[-18,-71]]},{id:`b3`,nick:`LeśnaStrzała`,cls:`archer`,level:9,guild:`Leśni Bracia`,zone:`forest`,title:`Myśliwy`,route:[[-22,15],[-33,13],[-44,9],[-38,-3],[-28,2],[-19,9]]},{id:`b4`,nick:`Mira`,cls:`shaman`,level:12,guild:`Córki Mgły`,zone:`village`,title:`Uzdrowicielka`,route:[[-1,29],[7,22],[3,15],[-6,17],[-7,25],[-1,29]]},{id:`b5`,nick:`Kruk`,cls:`warrior`,level:11,guild:`Bractwo Świtu`,zone:`forest`,title:`Wilczy Łowca`,route:[[-17,7],[-27,11],[-36,5],[-28,-5],[-20,1]]},{id:`b6`,nick:`Elara`,cls:`mage`,level:19,guild:`Straż Nocy`,zone:`citadel`,title:`Arcymag`,route:[[-12,-65],[-2,-67],[-8,-78],[-19,-74],[-10,-62]]},{id:`b7`,nick:`Borys`,cls:`warrior`,level:7,guild:`Bractwo Świtu`,zone:`ruins`,title:`Poszukiwacz Przygód`,route:[[14,-28],[23,-31],[27,-40],[17,-37]]},{id:`b8`,nick:`Szept`,cls:`archer`,level:14,guild:`Córki Mgły`,zone:`ruins`,title:`Cień Dystansu`,route:[[29,-42],[38,-36],[45,-41],[39,-50],[30,-47]]},{id:`b9`,nick:`Iskra`,cls:`shaman`,level:8,guild:`Leśni Bracia`,zone:`lake`,title:`Wędrowiec`,route:[[13,25],[17,30],[21,33],[20,15],[14,21]]},{id:`b10`,nick:`Zawisza`,cls:`warrior`,level:17,guild:`Bractwo Świtu`,zone:`citadel`,title:`Rycerz Świtu`,route:[[-17,-66],[-8,-64],[-1,-70],[-7,-77],[-19,-73]]},{id:`b11`,nick:`Nyx`,cls:`mage`,level:10,guild:`Straż Nocy`,zone:`village`,title:`Uczennica Arkany`,route:[[2,28],[9,21],[2,17],[-3,21],[2,28]]},{id:`b12`,nick:`Grom`,cls:`warrior`,level:13,guild:`Bractwo Świtu`,zone:`forest`,title:`Pogromca Bestii`,route:[[-39,-9],[-48,-3],[-55,10],[-45,16],[-37,7]]}],cy=[{ch:`global`,name:`Aurelia`,text:`Ktoś chętny na Metiny w Ruinach? Brakuje jednej osoby do składu.`},{ch:`global`,name:`Borys`,text:`Gdzie respi się Kamienny Strażnik? Szukam go od godziny...`},{ch:`global`,name:`Szept`,text:`Za bramą ruin, obok trzeciego Metinu. Uważaj, ma mocny cios.`},{ch:`global`,name:`Iskra`,text:`W Jeziorze Mgieł wziął mi wczoraj Złoty Karp. Podobno ważył 7 kilo!`},{ch:`global`,name:`Thorvald`,text:`Vorthrax znowu podniósł łeb w Cytadeli. Ktoś odważny? Potrzebujemy 5 osób.`},{ch:`global`,name:`Mira`,text:`Sprzedam tanie mikstury zdrowia, odbiór w Wilczej Polanie.`},{ch:`guild`,name:`Thorvald`,text:`Bractwo, zbiórka przy studni za kwadrans. Idziemy na Cytadelę.`},{ch:`guild`,name:`Mira`,text:`Pamiętajcie o ziołach na drogę. Bez leczenia nie ma co podchodzić do smoka.`},{ch:`global`,name:`Nyx`,text:`Czy ktoś wie, gdzie kupić żelazny kostur? Borak mówi, że dostawa dopiero w przyszłym tygodniu...`},{ch:`global`,name:`LeśnaStrzała`,text:`Wilki na zachód od wioski dają ładne skóry. Dobry zarobek na start.`},{ch:`global`,name:`Zawisza`,text:`Ktoś na wspólne polowanie w Szeptym Lesie? Mam 17 poziom, biorę wszystko.`},{ch:`global`,name:`Elara`,text:`Meteor + Lodowa Lanca to najlepsze combo na grupy szkieletów. Polecam.`}],ly=[`Dobry plan! Spotkajmy się przy studni w Wilczej Polanie.`,`Też tak myślę. Powodzenia na szlaku!`,`Haha, dokładnie! Aetheria nie wybacza nieprzygotowanym.`,`Możesz policzyć na moją pomoc, jeśli będziesz w pobliżu.`,`Uważaj na Metiny — potrafią zaskoczyć, gdy podejdziesz za blisko.`,`Nieźle! Widzę, że znasz się na rzeczy.`,`Właśnie tam poluję. Może wpadniesz na wspólny exp?`,`Niech przodkowie mają cię w opiece, wędrowcze.`],uy={morning:{label:`Poranek`,icon:`sunrise`,skyTop:`#3f6db4`,skyHorizon:`#ffd9a3`,skyMid:`#9fc4e8`,sunColor:`#ffd7a0`,sunIntensity:2.6,hemiSky:`#bcd7ff`,hemiGround:`#6d7a4f`,hemiIntensity:1.05,fogColor:`#e6d2b4`,fogDensity:.0052,sunDir:[.55,.42,-.55],night:0,exposure:1.04,cloudColor:`#fff0dd`,ambient:.25},noon:{label:`Południe`,icon:`sun`,skyTop:`#2c63b8`,skyHorizon:`#bfe0ff`,skyMid:`#7ab4ef`,sunColor:`#fff3d8`,sunIntensity:3.1,hemiSky:`#d7e9ff`,hemiGround:`#708355`,hemiIntensity:1.15,fogColor:`#c6defa`,fogDensity:.0042,sunDir:[.22,.86,-.38],night:0,exposure:1,cloudColor:`#ffffff`,ambient:.3},golden:{label:`Złota godzina`,icon:`sunset`,skyTop:`#2c4380`,skyHorizon:`#ffb267`,skyMid:`#d77c78`,sunColor:`#ffb36f`,sunIntensity:2.9,hemiSky:`#ffd6b5`,hemiGround:`#5e6149`,hemiIntensity:.95,fogColor:`#e8a878`,fogDensity:.0058,sunDir:[-.62,.3,-.5],night:.1,exposure:1.08,cloudColor:`#ffd3ad`,ambient:.22},dusk:{label:`Zmierzch`,icon:`moon-star`,skyTop:`#1c2754`,skyHorizon:`#f28b6b`,skyMid:`#7e5586`,sunColor:`#ff8a66`,sunIntensity:1.8,hemiSky:`#a899cf`,hemiGround:`#333a45`,hemiIntensity:.85,fogColor:`#8f6b86`,fogDensity:.0072,sunDir:[-.72,.14,.36],night:.55,exposure:1.02,cloudColor:`#e8a29f`,ambient:.2},night:{label:`Noc`,icon:`moon`,skyTop:`#080d24`,skyHorizon:`#253565`,skyMid:`#16234d`,sunColor:`#a9c2ff`,sunIntensity:1.15,hemiSky:`#4e66a8`,hemiGround:`#1d2534`,hemiIntensity:.62,fogColor:`#182449`,fogDensity:.008,sunDir:[.38,.5,-.55],night:1,exposure:.95,cloudColor:`#5f74a5`,ambient:.16}},dy={clear:{label:`Bezchmurnie`,icon:`sun`,fogMul:1,rain:0,brightness:1},fog:{label:`Gęsta mgła`,icon:`cloud-fog`,fogMul:2.4,rain:0,brightness:.92},rain:{label:`Deszcz`,icon:`cloud-rain`,fogMul:1.7,rain:1,brightness:.78}},fy={xpMult:1,goldMult:1,dropMult:1,time:`golden`,weather:`clear`,maintenance:!1,chatLocked:!1},py=[[`WSAD / strzałki`,`Ruch postaci`],[`LPM`,`Atak / wybór celu (na ziemi: ruch)`],[`PPM + ruch myszy`,`Obrót kamery`],[`Kółko myszy`,`Przybliżenie`],[`Spacja`,`Atak podstawowy`],[`1 – 4`,`Umiejętności klasy`],[`5 / 6`,`Mikstura zdrowia / many`],[`F`,`Interakcja, zbieranie, łowienie`],[`Tab`,`Następny cel`],[`I / K / L / M`,`Ekwipunek / Postać / Kronika / Mapa`],[`Enter`,`Czat`],[`F8`,`Panel administratora (tylko Kuba)`],[`Esc`,`Zamknij okno`]],my=`kroniki-aetherii-save-v1`,hy=[`str`,`agi`,`vit`,`int`];function gy(e){let t=typeof e==`string`?e:e==null?void 0:e.id;return t&&hv[t]||null}function _y(e){let t=gy(e);return t&&t.slot&&[`weapon`,`armor`,`trinket`].includes(t.slot)?t.slot:null}function vy(e){let t=gy(e);return t?t.slot===`weapon`?`Broń`:t.slot===`armor`?`Zbroja`:t.slot===`trinket`?`Amulet`:t.type===`consumable`?`Mikstura`:t.type===`fish`?`Ryba`:`Materiał`:``}function yy(e){return e===`weapon`?`Broń`:e===`armor`?`Zbroja`:e===`trinket`?`Amulet`:`Puste`}function by(e,t){let n=fv[t]||fv.warrior;return{version:2,nick:e,cls:n.id,level:1,xp:0,gold:60,hp:n.base.hp,mp:n.base.mp,attrs:{str:0,agi:0,vit:0,int:0},attrPoints:0,inventory:[{id:`hp_small`,qty:2,plus:0},{id:`mp_small`,qty:1,plus:0}],equipment:{weapon:{id:n.starterWeapon,qty:1,plus:0},armor:null,trinket:null},quests:{q_wolves:{status:`active`,progress:[0]}},fishing:{xp:0,caught:0,best:null},titles:[`nowicjusz`],activeTitle:`nowicjusz`,pos:{x:0,z:23.5,facing:Math.PI},settings:{sound:!0,volume:.24,quality:`high`,labels:!0},stats:{kills:0,deaths:0,fishCaught:0,questsDone:0,playTime:0},savedAt:Date.now()}}function xy(e){var t;if(!e||typeof e!=`object`||!e.nick||!fv[e.cls])return null;let n=by(String(e.nick).slice(0,16),e.cls);n.level=sv(Math.floor(Number(e.level)||1),1,40),n.xp=Math.max(0,Number(e.xp)||0),n.gold=Math.max(0,Math.round(Number(e.gold)||0)),n.attrPoints=Math.max(0,Math.floor(Number(e.attrPoints)||0));for(let r of hy)n.attrs[r]=Math.max(0,Math.floor(Number((t=e.attrs)==null?void 0:t[r])||0));if(e.inventory&&Array.isArray(e.inventory)&&(n.inventory=e.inventory.filter(e=>e&&hv[e.id]).slice(0,30).map(e=>({id:e.id,qty:Math.max(1,Math.floor(Number(e.qty)||1)),plus:Math.max(0,Math.floor(Number(e.plus)||0))}))),e.equipment&&typeof e.equipment==`object`)for(let t of[`weapon`,`armor`,`trinket`]){let r=e.equipment[t];r&&hv[r.id]?n.equipment[t]={id:r.id,qty:1,plus:Math.max(0,Math.floor(Number(r.plus)||0))}:n.equipment[t]=null}if(n.equipment.weapon||(n.equipment.weapon={id:fv[n.cls].starterWeapon,qty:1,plus:0}),e.quests&&typeof e.quests==`object`){n.quests={};for(let[t,r]of Object.entries(e.quests)){let e=Sv[t];if(!e||!r)continue;let i=Array.isArray(r.progress)?e.objectives.map((e,t)=>sv(Math.floor(Number(r.progress[t])||0),0,e.count)):e.objectives.map(()=>0);n.quests[t]={status:r.status===`done`?`done`:`active`,progress:i}}n.quests.q_wolves||(n.quests.q_wolves={status:`active`,progress:[0]})}if(e.fishing&&(n.fishing={xp:Math.max(0,Number(e.fishing.xp)||0),caught:Math.max(0,Math.floor(Number(e.fishing.caught)||0)),best:e.fishing.best||null}),Array.isArray(e.titles)&&(n.titles=Array.from(new Set([`nowicjusz`,...e.titles.filter(e=>typeof e==`string`)]))),typeof e.activeTitle==`string`&&n.titles.includes(e.activeTitle)&&(n.activeTitle=e.activeTitle),e.pos){let t=Number(e.pos.x),r=Number(e.pos.z);Number.isFinite(t)&&Number.isFinite(r)&&(n.pos={x:t,z:r,facing:Number(e.pos.facing)||0})}if(e.settings){var r;n.settings={sound:e.settings.sound!==!1,volume:sv(Number((r=e.settings.volume)==null?.24:r),0,1),quality:[`low`,`medium`,`high`].includes(e.settings.quality)?e.settings.quality:`high`,labels:e.settings.labels!==!1}}e.stats&&(n.stats={kills:Math.max(0,Math.floor(Number(e.stats.kills)||0)),deaths:Math.max(0,Math.floor(Number(e.stats.deaths)||0)),fishCaught:Math.max(0,Math.floor(Number(e.stats.fishCaught)||0)),questsDone:Math.max(0,Math.floor(Number(e.stats.questsDone)||0)),playTime:Math.max(0,Number(e.stats.playTime)||0)}),n.savedAt=Number(e.savedAt)||Date.now();let i=Sy(n);return n.hp=sv(Number.isFinite(Number(e.hp))?Number(e.hp):i.maxHp,0,i.maxHp)||i.maxHp,n.mp=sv(Number.isFinite(Number(e.mp))?Number(e.mp):i.maxMp,0,i.maxMp),n}function Sy(e){let t=fv[e.cls]||fv.warrior,n=e.level,r=e.attrs||{},i=t.base.hp+t.per.hp*(n-1)+(r.vit||0)*14,a=t.base.mp+t.per.mp*(n-1)+(r.int||0)*6,o=t.base.atk+t.per.atk*(n-1)+(r.str||0)*1.6+(r.agi||0)*.8+(r.int||0)*1.2,s=t.base.def+t.per.def*(n-1)+(r.vit||0)*.8,c=t.base.crit+(r.agi||0)*.005;for(let t of[`weapon`,`armor`,`trinket`]){var l;let n=(l=e.equipment)==null?void 0:l[t],r=gy(n);if(!r)continue;let u=r.stats||{};i+=u.hp||0,a+=u.mp||0,o+=u.atk||0,s+=u.def||0,c+=u.crit||0,t===`weapon`&&(o+=(n.plus||0)*2.2)}return{maxHp:Math.round(i),maxMp:Math.round(a),atk:Math.round(o*10)/10,def:Math.round(s*10)/10,crit:sv(c,0,.75),range:t.base.range,speed:t.base.speed,attackTime:t.base.attackTime,regenHp:t.regen.hp,regenMp:t.regen.mp}}function Cy(e,t=Sy(e)){e.hp=sv(e.hp,0,t.maxHp),e.mp=sv(e.mp,0,t.maxMp)}function wy(e,t){let n=0;for(let r of e.inventory)r.id===t&&(n+=r.qty||1);return n}function Ty(e,t,n=1,r=0){let i=gy(t);if(!i||n<=0)return 0;if(i.stack){let r=e.inventory.find(e=>e.id===t);return r?(r.qty=(r.qty||1)+n,n):e.inventory.length>=30?0:(e.inventory.push({id:t,qty:n,plus:0}),n)}let a=0;for(let i=0;i<n&&!(e.inventory.length>=30);i++)e.inventory.push({id:t,qty:1,plus:r||0}),a++;return a}function Ey(e,t,n=1){let r=n;for(let n=e.inventory.length-1;n>=0&&r>0;n--){let i=e.inventory[n];if(i.id!==t)continue;let a=i.qty||1,o=Math.min(a,r);o>=a?e.inventory.splice(n,1):i.qty=a-o,r-=o}return n-r}function e2(e,t){var n;let r=gy(t);return!r||!_y(t)?{ok:!1,reason:`Tego przedmiotu nie można założyć.`}:(r.lvl||1)>e.level?{ok:!1,reason:`Wymaga poziomu ${r.lvl}.`}:r.slot===`weapon`&&r.cls&&r.cls!==e.cls?{ok:!1,reason:`Broń tylko dla klasy: ${((n=fv[r.cls])==null?void 0:n.name)||r.cls}.`}:{ok:!0}}function t2(e,t){let n=e.quests[t];if(n)return n.status===`done`?`done`:r2(e,t)?`ready`:`active`;let r=Sv[t];return r&&e.level>=r.level&&(r.requires||[]).every(t=>{var n;return((n=e.quests[t])==null?void 0:n.status)===`done`})?`available`:`locked`}function n2(e,t,n,r){let i=e.quests[t.id];if(!i)return 0;let a=i.progress[r]||0;return n.type===`collect`?Math.min(n.count,Math.max(a,wy(e,n.item))):Math.min(n.count,a)}function r2(e,t){let n=Sv[t],r=e.quests[t];return!n||!r||r.status!==`active`?!1:n.objectives.every((t,r)=>n2(e,n,t,r)>=t.count)}function i2(e,t,n=null,r=1){let i=[],a=[];for(let[o,s]of Object.entries(e.quests)){if(s.status!==`active`)continue;let c=Sv[o];if(!c)continue;let l=r2(e,o),u=!1;c.objectives.forEach((e,i)=>{let a=!1;if(t===`kill`?a=e.type===`kill`&&e.target===n:t===`collect`?a=e.type===`collect`&&e.item===n:t===`fish_any`?a=e.type===`fish_any`:t===`fish_rare`?a=e.type===`fish_rare`:t===`upgrade`&&(a=e.type===`upgrade`),!a)return;let o=s.progress[i]||0;o>=e.count||(s.progress[i]=Math.min(e.count,o+r),u=!0)}),u&&(i.push(o),!l&&r2(e,o)&&a.push(o))}return{changed:i,ready:a}}function a2(e,t){let n=Math.max(0,Math.round(t));e.xp+=n;let r=0;for(;e.level<40;){let t=ov(e.level);if(e.xp>=t)e.xp-=t,e.level+=1,e.attrPoints+=3,r+=1;else break}return e.level>=40&&(e.xp=Math.min(e.xp,ov(40))),{gained:n,levels:r}}function o2(e){let t=Math.max(0,Math.floor(e||0));return{gold:40+t*55+Math.floor(t*t*14),shards:1+Math.floor(t/3),chance:Math.max(.35,.95-t*.06)}}var s2=-.3,c2=.5,l2={x:38,z:20},u2={x:0,z:-18,r:88},d2=[{x1:16.4,x2:29.72,z1:18.72,z2:21.28},{x1:26.55,x2:30.02,z1:17.15,z2:22.85}],f2=[[[0,20.5],[-9,19],[-18,16],[-28,10],[-42,4],[-54,9]],[[-1,20.5],[7,20.2],[15,20.2],[19.5,20],[24,20]],[[0,20.5],[-1.5,12],[-2.8,2],[-4.5,-10],[-4,-22],[4,-31],[16,-35],[28,-37.5],[36,-39]],[[-4.5,-10],[-10,-22],[-14,-36],[-12.5,-50],[-8.5,-61],[-8,-70]],[[-3,2],[-12,-12],[-23,-26],[-36,-31],[-48,-31],[-53,-33.5],[-55,-35.5]],[[-20,16],[-28,17],[-36,14],[-44,17],[-53,14]],[[14,-28],[23,-31],[27,-40],[30,-51],[24,-60]],[[16,-35],[26,-32],[36,-27],[44,-21],[50,-15],[55,-10],[57.8,-6.2]],[[36,-39],[43,-42],[49,-44],[54,-45],[58,-46.5]]],p2=[{id:`watchtower`,name:`Strażnica Wandy`,x:63.5,z:-8.5,color:`#e6b84f`},{id:`bandit_camp`,name:`Obóz zbójów`,x:61.5,z:-13.5,color:`#d59a5a`},{id:`bog_hut`,name:`Chata Mireny`,x:-58.8,z:-34.4,color:`#8fe3a8`},{id:`crag_mine`,name:`Kopalnia Garra`,x:64.5,z:-49,color:`#ff9a4e`}];function m2(e,t){for(let n of d2)if(e>=n.x1&&e<=n.x2&&t>=n.z1&&t<=n.z2)return!0;return!1}function h2(e,t){return Math.hypot((e-l2.x)/1.08,t-l2.z)}function W(e,t){let n=Math.sin(e*.05+.3)*Math.cos(t*.045)*1.15+Math.sin(e*.12+1.3)*.4+Math.cos(t*.13+.2)*.35+Math.sin((e+t)*.027)*.7,r=Math.hypot(e-36,t+39);n=cv(-.05,n,lv(9,27,r));let i=Math.hypot((e+8)/1.05,t+69);n=cv(.62+(1-sv(i/18,0,1))*.25,n,lv(17,32,i));let a=Math.hypot(e,t-20);n=cv(.25,n,lv(19,38,a));let o=1-lv(11,21,h2(e,t));n=cv(n,-2.9,o);let s=lv(82,108,Math.hypot(e-u2.x,t-u2.z)),c=21+Math.sin(e*.13+t*.07)*4.5+Math.cos(t*.11-e*.05)*3.5;return n+=s*c}function g2(e,t){return m2(e,t)?c2:W(e,t)}function _2(e,t){if(Math.hypot(e-u2.x,t-u2.z)>89)return!1;if(m2(e,t))return!0;let n=W(e,t);return!(h2(e,t)<21.4&&n<-.32||n>12)}function v2(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function y2(e,t,n){let r=typeof e==`string`?parseInt(e.slice(1),16):e,i=typeof t==`string`?parseInt(t.slice(1),16):t,a=r>>16&255,o=r>>8&255,s=r&255,c=i>>16&255,l=i>>8&255,u=i&255;return[Math.round(cv(a,c,n)),Math.round(cv(o,l,n)),Math.round(cv(s,u,n))]}function b2(e,t,n){let r=v2(e,t),i=v2(e*.37+11,t*.41-7),a=y2(`#5d8942`,`#7ba34e`,sv(r*.75+i*.35,0,1)),o=1-lv(16,34,Math.hypot(e+42,t-4));a=x2(a,y2(`#355d37`,`#4d7740`,r),o*.86);let s=1-lv(20,34,Math.hypot(e,t-20));a=x2(a,y2(`#719a49`,`#8aae54`,i),s*.6);let c=1-lv(13,28,Math.hypot(e-36,t+39));a=x2(a,y2(`#564950`,`#6b5a66`,r*.8+i*.2),c*.92);let l=1-lv(10,24,Math.hypot(e-62,t+10));a=x2(a,y2(`#b3933c`,`#d9b957`,sv(r*.7+i*.4,0,1)),l*.82);let u=1-lv(9,24,Math.hypot(e+58,t+36)),d=y2(`#39483a`,`#565843`,sv(r*.75+i*.35,0,1));i>.62&&(d=y2(`#2f4039`,`#3f5446`,r)),a=x2(a,d,u*.86);let f=1-lv(8,21,Math.hypot(e-65,t+50)),p=y2(`#5d4a41`,`#8a6247`,sv(r*.7+i*.4,0,1));r>.78&&i>.5&&(p=y2(`#8f4a2c`,`#c26a35`,r)),a=x2(a,p,f*.88);let m=1-lv(17,31,Math.hypot((e+8)/1.05,t+69)),h=y2(`#2a2432`,`#443039`,sv(r*.8+i*.3,0,1));r>.72&&i>.45&&(h=y2(`#7c3229`,`#b34a2a`,r*.7)),a=x2(a,h,m*.95);let g=h2(e,t),_=(1-lv(18.3,21.5,g))*lv(17.4,18.8,g);a=x2(a,y2(`#a89466`,`#c0aa78`,r),_*.88);let v=1-lv(15,18.7,g);if(a=x2(a,y2(`#3e4a45`,`#564f43`,i),v*.92),n>4.5){let e=lv(4.2,9.5,n);a=x2(a,y2(`#665f69`,`#8b8389`,r),e*.9),n>15&&(a=x2(a,[222,228,236],lv(15,22,n)*.9))}return a}function x2(e,t,n){return[Math.round(cv(e[0],t[0],n)),Math.round(cv(e[1],t[1],n)),Math.round(cv(e[2],t[2],n))]}var S2=new Map;function C2(e,t,n){if(S2.has(e))return S2.get(e);let r=document.createElement(`canvas`);r.width=r.height=t,n(r.getContext(`2d`),t);let i=new cu(r);return i.colorSpace=bt,i.needsUpdate=!0,S2.set(e,i),i}function w2(e=`#ffffff`){return C2(`glow:${e}`,128,(t,n)=>{let r=t.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.22,e),r.addColorStop(.55,e4(e,.32)),r.addColorStop(1,e4(e,0)),t.fillStyle=r,t.fillRect(0,0,n,n)})}function T2(e=`#b79bff`){return C2(`rune:${e}`,512,(t,n)=>{t.clearRect(0,0,n,n),t.translate(n/2,n/2),t.strokeStyle=e,t.fillStyle=e,t.shadowColor=e,t.shadowBlur=16,[.46,.4,.26].forEach((e,r)=>{t.globalAlpha=r===1?.65:.9,t.lineWidth=r===0?8:4,t.beginPath(),t.arc(0,0,n*e,0,Math.PI*2),t.stroke()}),t.lineWidth=5,t.globalAlpha=.8;for(let e=0;e<2;e++){t.beginPath();for(let r=0;r<6;r++){let i=r*Math.PI*2*(e?2:1)/6-Math.PI/2,a=Math.cos(i)*n*.39,o=Math.sin(i)*n*.39;r===0?t.moveTo(a,o):t.lineTo(a,o)}t.closePath(),t.stroke()}t.globalAlpha=1;for(let e=0;e<16;e++){let r=e/16*Math.PI*2;t.save(),t.rotate(r),t.translate(0,-n*.43),t.lineWidth=4,t.beginPath();let i=e%4;i===0&&(t.moveTo(-10,-12),t.lineTo(0,12),t.lineTo(10,-12)),i===1&&(t.moveTo(0,-12),t.lineTo(0,12),t.moveTo(0,-4),t.lineTo(9,-12),t.moveTo(0,3),t.lineTo(-9,12)),i===2&&(t.moveTo(-9,-10),t.lineTo(9,10),t.moveTo(9,-10),t.lineTo(-9,10)),i===3&&(t.moveTo(-8,10),t.lineTo(-8,-10),t.lineTo(8,0),t.lineTo(-8,10)),t.stroke(),t.restore()}for(let e=0;e<24;e++){let r=e/24*Math.PI*2;t.beginPath(),t.arc(Math.cos(r)*n*.48,Math.sin(r)*n*.48,3,0,Math.PI*2),t.fill()}})}function E2(e=`#4a1f35`,t=`#e7c46a`,n=`✦`){return C2(`banner:${e}:${t}:${n}`,128,(r,i)=>{let a=r.createLinearGradient(0,0,0,i);a.addColorStop(0,e),a.addColorStop(.7,t4(e,-28)),a.addColorStop(1,t4(e,-50)),r.fillStyle=a,r.fillRect(0,0,i,i),r.strokeStyle=t,r.lineWidth=5,r.strokeRect(9,9,i-18,i-18),r.lineWidth=2,r.strokeRect(18,18,i-36,i-36),r.fillStyle=t,r.font=`bold 56px Georgia, serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(n,i/2,i/2+3),r.fillStyle=`rgba(0,0,0,0.3)`,r.beginPath(),r.moveTo(0,i),r.lineTo(i,i),r.lineTo(i,i-14),r.lineTo(i/2,i-26),r.lineTo(0,i-14),r.closePath(),r.fill()})}function e4(e,t){let n=e.replace(`#`,``),r=parseInt(n.length===3?n.split(``).map(e=>e+e).join(``):n,16);return`rgba(${r>>16&255},${r>>8&255},${r&255},${t})`}function t4(e,t){let n=e.replace(`#`,``),r=parseInt(n.length===3?n.split(``).map(e=>e+e).join(``):n,16);return`rgb(${Math.max(0,Math.min(255,(r>>16&255)+t))},${Math.max(0,Math.min(255,(r>>8&255)+t))},${Math.max(0,Math.min(255,(r&255)+t))})`}var G={sphere:new hd(1,10,8),sphereLow:new hd(1,6,4),ico:new dd(1,0),ico1:new dd(1,1),octa:new fd(1,0),dodeca:new _u(1,0),box:new fu(1,1,1),cyl:new mu(1,1,1,8),cyl6:new mu(1,1,1,6),cyl12:new mu(1,1,1,12),cone:new hu(1,1,6),cone4:new hu(1,1,4),cone5:new hu(1,1,5),torus:new gd(1,.22,5,14),disc:new pu(1,24),plane:new pd(1,1,1,1),planeSub:new pd(1,1,6,6)},n4=new Map;function r4(e,t,n,r=8){let i=`${e}:${t}:${n}:${r}`;return n4.has(i)||n4.set(i,new mu(e,t,n,r,1,!1)),n4.get(i)}var i4=new Map;function a4(e,t,n=.1){let r=`${e}:${t}:${n}`;if(i4.has(r))return i4.get(r);let i=[],a=[];for(let r=0;r<=6;r++){let a=r/6;for(let r=0;r<=4;r++){let o=r/4,s=(o-.5)*e*(1-a*.2),c=-a*t,l=Math.sin(a*Math.PI)*n+Math.cos((o-.5)*Math.PI)*.09-a*.05;i.push(s,c,l)}}for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=e*5+t,r=n+1,i=n+4+1,o=i+1;a.push(n,i,r,r,i,o)}let o=new es;return o.setAttribute(`position`,new po(i,3)),o.setIndex(a),o.computeVertexNormals(),i4.set(r,o),o}var o4=new Map;function K(e,t={}){var n,r,i,a,o,s,c,l,u;let d=`${e}|${JSON.stringify(t)}`;if(o4.has(d))return o4.get(d);let f=new ef({color:e,roughness:(n=t.rough)==null?.82:n,metalness:(r=t.metal)==null?.05:r,flatShading:(i=t.flat)==null||i,emissive:(a=t.emissive)==null?0:a,emissiveIntensity:(o=(s=t.ei)==null?t.emissiveIntensity:s)==null?0:o,transparent:!!t.transparent,opacity:(c=t.opacity)==null?1:c,side:(l=t.side)==null?0:l,depthWrite:(u=t.depthWrite)==null||u});return o4.set(d,f),f}function q(e,t,n,r=[0,0,0],i=[1,1,1],a=[0,0,0],o=!0,s=!1){let c=new Cc(t,n);return c.position.set(r[0],r[1],r[2]),c.scale.set(i[0],i[1],i[2]),c.rotation.set(a[0],a[1],a[2]),c.castShadow=o,c.receiveShadow=s,e.add(c),c}function J(e,t=[0,0,0],n=[0,0,0]){let r=new V;return r.position.set(t[0],t[1],t[2]),r.rotation.set(n[0],n[1],n[2]),e&&e.add(r),r}var s4=new Map;function c4(e,t,n=[0,0,0],r=1,i=.7,a=!1){let o=`${t}|${i}|${a}`,s=s4.get(o);s||(s=new ds({map:w2(t),color:0xffffff,transparent:!0,opacity:i,blending:2,depthWrite:!1}),s4.set(o,s));let c=new Ts(s);return c.position.set(n[0],n[1],n[2]),c.scale.set(r,r,1),e.add(c),c}var l4=new Map;function u4(e,t={}){let{bg:n=`#e7d7b2`,fg:r=`#3c2515`,border:i=`#5f3d22`,font:a=`700 64px Georgia, serif`,width:o=512,height:s=160,sub:c=null,subColor:l=null}=t,u=`${e}|${n}|${r}|${i}|${a}|${o}x${s}|${c||``}`;if(l4.has(u))return l4.get(u);let d=document.createElement(`canvas`);d.width=o,d.height=s;let f=d.getContext(`2d`);f.fillStyle=n,f.fillRect(0,0,o,s);for(let e=0;e<140;e++){f.fillStyle=`rgba(${Math.random()>.5?255:0},${Math.random()>.5?255:0},${Math.random()>.5?255:0},${Math.random()*.035})`;let e=20+Math.random()*120,t=2+Math.random()*10;f.fillRect(Math.random()*o,Math.random()*s,e,t)}f.strokeStyle=i,f.lineWidth=10,f.strokeRect(8,8,o-16,s-16),f.lineWidth=3,f.strokeRect(20,20,o-40,s-40),f.fillStyle=r,f.textAlign=`center`,f.textBaseline=`middle`,f.font=a;let p=Array.isArray(e)?e:[e],m=c?s*.22:0,h=p.length>1?(s-m-36)/p.length:s-m-28,g=(s-m)/2+(p.length>1?8:4);f.shadowColor=`rgba(0,0,0,0.25)`,f.shadowBlur=3,f.shadowOffsetY=2,p.forEach((e,t)=>{f.fillText(e,o/2,g+(t-(p.length-1)/2)*h)}),f.shadowColor=`transparent`,c&&(f.font=`600 ${Math.round(s*.13)}px Georgia, serif`,f.fillStyle=l||r,f.fillText(c,o/2,s-m/2-14));let _=new cu(d);return _.colorSpace=bt,_.anisotropy=4,_.needsUpdate=!0,l4.set(u,_),_}function d4(e,t,n,r={}){let i=new ef({map:u4(e,r),roughness:.85,metalness:0,side:r.doubleSide?2:0}),a=new Cc(new pd(t,n),i);return a.castShadow=!1,a}function f4(e,t={}){let n=new V,r=t.width||2.6,i=t.height||.8,a=K(3876631,{rough:.9});if(q(n,G.box,a,[0,0,-.02],[r+.16,i+.14,.12]),t.chain!==!1){let e=K(3814962,{metal:.7,rough:.4});q(n,G.cyl,e,[-r*.34,i*.5+.2,0],[.025,.42,.025],[0,0,.14],!1),q(n,G.cyl,e,[r*.34,i*.5+.2,0],[.025,.42,.025],[0,0,-.14],!1)}let o=d4(e,r,i,{bg:t.bg||`#d9c295`,fg:t.fg||`#3e2616`,border:t.border||`#5c3c20`,font:t.font||`700 ${Math.round(i*62)}px Georgia, serif`,sub:t.sub||null});return o.position.z=.045,n.add(o),n}function p4(e,t,n,r={}){let i=J(e,[t,W(t,n)+(r.yOff||0),n]),a=K(4008475,{rough:.9}),o=K(2894380,{rough:.5,metal:.65}),s=r.height||3.5;q(i,G.cyl,a,[0,s/2,0],[.1,s,.1]),q(i,G.cyl,o,[0,s*.55,0],[.125,.09,.125]),q(i,G.box,a,[.35,s-.15,0],[.9,.1,.1]),q(i,G.cone,o,[.72,s-.5,0],[.11,.3,.11],[Math.PI,0,0]),q(i,G.cyl,o,[.72,s-.68,0],[.21,.07,.21]),q(i,G.box,K(0xffd27a,{emissive:0xffb347,emissiveIntensity:2,rough:.4}),[.72,s-.92,0],[.28,.38,.28],[0,0,0],!1);for(let e of[-.15,.15])for(let t of[-.15,.15])q(i,G.cyl,o,[.72+e,s-.92,t],[.02,.44,.02],[0,0,0],!1);q(i,G.box,o,[.72,s-1.13,0],[.36,.05,.36]);let c=c4(i,`#ffb347`,[.72,s-.95,0],2.2,.5);if(r.lightColor){let e=new fp(r.lightColor,r.lightIntensity||10,r.lightDistance||16,2);e.position.set(.72,s-.9,0),i.add(e),i.userData.light=e}return{group:i,glow:c}}function m4(e,t,n,r={}){let i=J(e,[t,W(t,n),n]),a=K(r.wood||3942683,{rough:.9}),o=K(0xd9b45a,{metal:.65,rough:.35}),s=r.height||5.2;q(i,G.cyl,a,[0,s/2,0],[.1,s,.1]),q(i,G.cyl,K(6973026,{metal:.5,rough:.5}),[0,.35,0],[.2,.7,.2]),q(i,G.sphereLow,o,[0,s+.1,0],[.16,.16,.16]),q(i,G.cone,o,[0,s+.34,0],[.09,.36,.09]),q(i,G.cyl,a,[r.dir||.62,s-.45,0],[.055,1.6,.055],[0,0,Math.PI/2]);let c=J(i,[r.dir||.62,s-.52,0]),l=r.width||1.26,u=r.heightCloth||2.25,d=new es,f=[-l/2,0,0,l/2,0,0,l/2,-u,0,0,-u-.42,0,-l/2,-u,0];d.setAttribute(`position`,new po(f,3)),d.setIndex([0,2,1,0,4,2,4,3,2]),d.setAttribute(`uv`,new po([0,1,1,1,1,0,.5,0,0,0],2)),d.computeVertexNormals();let p=new Cc(d,new ef({map:E2(r.bg||`#3e2454`,r.accent||`#e7c46a`,r.glyph||`✦`),side:2,roughness:.9}));return p.castShadow=!0,c.add(p),q(c,G.cone,o,[0,-u-.3,.01],[.08,.32,.05],[0,0,Math.PI],!1),{group:i,pivot:c,phase:Math.random()*6,cloth:p}}function h4(e,t,n,r,i,a=8223348,o=.08,s=20){let c=new Cc(new mu(i,i*1.015,o,s),K(a,{rough:.95}));return c.position.set(t,n,r),c.receiveShadow=!0,e.add(c),c}function g4(e,t,n,r=0,i={}){var a;let o=new V;o.position.set(e,t,n),o.rotation.y=r;let s=K(i.frame||3811353,{rough:.88});if(q(o,G.box,s,[0,0,0],[i.w||.95,i.h||1.1,.12]),q(o,G.box,K(0xffc778,{emissive:0xffa545,emissiveIntensity:(a=i.glow)==null?1.5:a,rough:.5}),[0,0,.055],[(i.w||.95)-.16,(i.h||1.1)-.16,.05],[0,0,0],!1),q(o,G.box,s,[0,0,.09],[.055,(i.h||1.1)-.1,.045],[0,0,0],!1),q(o,G.box,s,[0,0,.09],[(i.w||.95)-.1,.055,.045],[0,0,0],!1),q(o,G.box,s,[0,(i.h||1.1)/2+.04,.02],[(i.w||.95)+.16,.11,.16]),q(o,G.box,s,[0,-(i.h||1.1)/2-.07,.08],[(i.w||.95)+.24,.14,.26]),i.flowers!==!1){let e=[0xff6b7a,0xffd05c,0xe0e6ff,0xc88cff];for(let t=0;t<5;t++){let n=-.38+t*.19;q(o,G.sphereLow,K(5143100,{rough:1}),[n,-(i.h||1.1)/2+.04,.15],[.07,.09,.07],[0,0,0],!1),q(o,G.sphereLow,K(e[t%e.length],{rough:.8}),[n+.02,-(i.h||1.1)/2+.14,.17],[.055,.055,.055],[0,0,0],!1)}}return o}function _4(e,t,n){let{x:r,z:i,w:a,d:o,wallH:s=3.3,roofH:c=2.5,baseH:l=.85,wall:u=0xcdb898,roof:d=7746860,rot:f=0,doorX:p=0,sign:m=null,signSub:h=null,flowers:g=!0}=t,_=J(e,[r,.25,i],[0,f,0]),v=K(4862496,{rough:.9}),y=K(7031342,{rough:.9}),b=K(u,{rough:.94}),x=K(8157042,{rough:.98}),S=K(d,{rough:.9});new H(0xffc778),q(_,G.box,x,[0,l/2,0],[a+.22,l,o+.22]),q(_,G.box,b,[0,l+s/2,0],[a,s,o]);for(let e of[-1,1])for(let t of[-1,1])q(_,G.box,K(9275264,{rough:.98}),[e*(a/2+.01),l+.32,t*(o/2+.01)],[.52,.64,.52]);let C=o/2+.05;for(let e of[-1,1]){let t=e*C;for(let e of[-a/2+.1,a/2-.1])q(_,G.box,v,[e,l+s/2,t],[.24,s,.14]);for(let e of[l+.1,l+s-.1,l+s*.52])q(_,G.box,v,[0,e,t],[a,.22,.14]);if(e===1)for(let e of[-1,1])q(_,G.box,v,[e*(a/2-.72),l+s*.76,t+.01],[.18,1.55,.12],[0,0,e*.68])}for(let e of[-1,1]){let t=e*(a/2+.05);for(let e of[-o/2+.1,o/2-.1,0])q(_,G.box,v,[t,l+s/2,e],[.14,s,.24]);for(let e of[l+.1,l+s-.1])q(_,G.box,v,[t,e,0],[.14,.22,o])}let w=l+s;for(let e of[-1,1]){let t=e*(o/2+.01),n=new es;n.setAttribute(`position`,new po([-a/2,w,t,a/2,w,t,0,w+c,t],3)),n.setIndex(e===1?[0,1,2]:[2,1,0]),n.computeVertexNormals();let r=new Cc(n,K(u,{rough:.94,side:2}));r.castShadow=!0,_.add(r),q(_,G.box,v,[0,w+c*.5,t+e*.03],[.2,c,.12]),q(_,G.box,v,[0,w+.06,t+e*.03],[a,.2,.12])}let T=a/2+.44,E=Math.hypot(T,c)+.24,D=Math.atan2(c,T);q(_,G.box,S,[-T/2+.02,w+c/2+.09,0],[E,.18,o+.95],[0,0,D]),q(_,G.box,S,[T/2-.02,w+c/2+.09,0],[E,.18,o+.95],[0,0,-D]),q(_,G.cyl,K(d,{rough:.85}),[0,w+c+.16,0],[.15,o+1.02,.15],[Math.PI/2,0,0]),q(_,G.box,v,[0,w+.09,o/2+.52],[a+.9,.16,.16]),q(_,G.box,v,[0,w+.09,-o/2-.52],[a+.9,.16,.16]);let O=a*.27,k=-o*.12;q(_,G.box,x,[O,w+c*.62+.4,k],[.72,c+1.2,.72]),q(_,G.box,K(6709597,{rough:.95}),[O,w+c+1.02,k],[.9,.18,.9]),q(_,G.box,K(1907225),[O,w+c+1.12,k],[.48,.04,.48],[0,0,0],!1),_.userData.chimney=new B(r+O,.25+w+c+1.2,i+k);let A=p,j=J(_,[A,0,o/2+.08]);q(j,G.box,y,[0,l+1.08,0],[1.28,2.26,.16]),q(j,G.box,K(3810326,{rough:.85}),[0,l+1.02,.07],[.98,2,.12]),q(j,G.box,y,[0,l+2.2,.06],[1.46,.2,.24]);for(let e of[-.64,.64])q(j,G.box,y,[e,l+1.08,.05],[.18,2.3,.24]);for(let e of[l+.5,l+1.55])q(j,G.box,K(2299664,{rough:.8}),[0,e,.14],[.84,.08,.05],[0,0,0],!1);q(j,G.sphereLow,K(0xd8b35a,{metal:.7,rough:.35}),[.3,l+1.05,.16],[.065,.065,.06],[0,0,0],!1),q(j,G.box,x,[0,.08,.42],[1.55,.18,.72]);let M=l+s*.56;g4(A>.3?-a*.24:a*.24,M,o/2+.07,0,{flowers:g}),a>6.4&&g4(A>0?a*.3:-a*.3,M,o/2+.07,0,{w:.8,h:.95,flowers:!1}),g4(a/2+.07,M,o*.16,Math.PI/2,{w:.8,h:.95,flowers:!1}),g4(-a/2-.07,M,-o*.12,-Math.PI/2,{w:.8,h:.95,flowers:!1});let N=g4(0,w+c*.38,o/2+.06,0,{w:.62,h:.7,flowers:!1,glow:1.2});if(N.scale.setScalar(.9),_.add(N),m){let e=f4(m,{width:2.75,height:.78,sub:h,chain:!1,font:`700 50px Georgia, serif`,bg:`#3d2919`,fg:`#f1d58a`,border:`#c8a04e`});e.position.set(A+1.25,l+2.55,o/2+.22),e.rotation.z=-.035,_.add(e),q(_,G.box,v,[A+1.25,l+3.05,o/2+.17],[2.5,.08,.08])}if(t.props!==!1){let e=-a/2+.55,t=o/2+.45;q(_,G.cyl,y,[e,.5,t],[.38,.95,.38]);for(let n of[.2,.8])q(_,G.cyl,K(2894894,{metal:.6,rough:.5}),[e,n,t],[.41,.07,.41],[0,0,0],!1);q(_,G.box,v,[a/2-.7,.32,t],[.8,.64,.7],[0,0,.04]),q(_,G.box,y,[a/2-.7,.36,t],[.84,.09,.74],[0,0,-.04])}let ee=Math.max(a,o)*.5+.55;return n.push({x:r,z:i,r:ee,kind:`house`}),_}function v4(e,t){let n=K(4928544,{rough:.93});for(let r=0;r<t.length-1;r++){let[i,a]=t[r],[o,s]=t[r+1],c=o-i,l=s-a,u=Math.hypot(c,l),d=Math.atan2(c,l),f=Math.max(1,Math.round(u/2.1));for(let t=0;t<=f;t++){let r=i+c*t/f,o=a+l*t/f;q(e,G.box,n,[r,.87,o],[.16,1.24,.16],[0,-d,t%2?.04:-.03])}for(let t of[.45,.92])q(e,G.box,n,[(i+o)/2,.25+t,(a+s)/2],[.09,.14,u],[0,d,0])}}function y4(e,t,n,r){let i=J(e,[t,.25,n]);q(i,G.box,K(5322527,{rough:1}),[0,.06,0],[3,.14,1.5]);for(let e=0;e<18;e++){var a;let t=-1.3+e%9*.32,n=-.45+Math.floor(e/9)*.75,o=r[e%r.length];q(i,G.cyl,K(5209405,{rough:1}),[t,.26,n],[.035,.3,.035],[0,0,0],!1),q(i,G.sphereLow,K(o[0],{rough:.75,emissive:(a=o[1])==null?0:a,emissiveIntensity:o[1]?.35:0}),[t,.44,n],[.11,.09,.11],[0,0,0],!1)}}function b4(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s||1,l=((e-n)*o+(t-r)*s)/c;return l=sv(l,0,1),Math.hypot(e-(n+o*l),t-(r+s*l))}var x4={x1:-122,z1:-122,x2:122,z2:78,w:244,h:200};function S4(e,t,n){return e+(t-e)*n}function C4(e,t,n){return Math.max(t,Math.min(n,e))}function w4(e,t,n,r){let{w:i,h:a}=n;if(e.clearRect(0,0,i,a),e.save(),e.beginPath(),n.mode===`mini`?e.arc(i/2,a/2,Math.max(i,a)/2+2,0,Math.PI*2):e.rect(0,0,i,a),e.clip(),n.mode===`mini`){let r=n.radius,o=(n.cx-r-x4.x1)/x4.w*t.width,s=(n.cz-r-x4.z1)/x4.h*t.height,c=2*r/x4.w*t.width,l=2*r/x4.h*t.height;e.drawImage(t,o,s,c,l,0,0,i,a)}else e.drawImage(t,0,0,i,a),e.fillStyle=`rgba(8, 12, 18, 0.12)`,e.fillRect(0,0,i,a);let o=n.mode===`big`?i/1e3:1,s=(e,t)=>function(e,t,n){if(n.mode===`big`)return[(e-x4.x1)/x4.w*n.w,(t-x4.z1)/x4.h*n.h];let r=n.radius;return[(e-(n.cx-r))/(2*r)*n.w,(t-(n.cz-r))/(2*r)*n.h]}(e,t,n),c=(e,t)=>{let[n,r]=s(e,t);return n>-30&&n<i+30&&r>-30&&r<a+30};for(let t of Tv){let[r,c]=s(t.x,t.z),l=n.mode===`big`?t.r/x4.w*i:t.r/(2*n.radius)*i;if(!(r+l<0||r-l>i||c+l<0||c-l>a)&&(e.beginPath(),e.arc(r,c,l,0,Math.PI*2),e.fillStyle=t.color+`1c`,e.fill(),e.strokeStyle=t.color+`88`,e.lineWidth=n.mode===`big`?2*o+.6:1.4,e.setLineDash(n.mode===`big`?[8,7]:[4,4]),e.stroke(),e.setLineDash([]),n.mode===`big`)){e.font=`700 ${14*o}px Cinzel, Georgia, serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineWidth=4,e.strokeStyle=`rgba(4, 7, 12, 0.78)`;let n=c-l-12*o-(Math.abs(t.x-36)<10&&t.id===`ruins`?10:0);e.strokeText(t.name.toUpperCase(),r,n),e.fillStyle=t.color,e.fillText(t.name.toUpperCase(),r,n),e.font=`600 ${10.5*o}px Inter, sans-serif`,e.fillStyle=`#e8dfcb`,e.strokeText(t.rec,r,n+15*o),e.fillText(t.rec,r,n+15*o)}}for(let t of p2){if(!c(t.x,t.z))continue;let[r,i]=s(t.x,t.z),a=n.mode===`big`?6:3.4;e.save(),e.translate(r,i),e.beginPath(),t.id===`watchtower`?(e.moveTo(-a,a),e.lineTo(-a*.68,-a),e.lineTo(a*.68,-a),e.lineTo(a,a)):t.id===`bog_hut`?(e.moveTo(-a,-a*.1),e.lineTo(0,-a),e.lineTo(a,-a*.1),e.lineTo(a,a*.8),e.lineTo(-a,a*.8)):t.id===`crag_mine`?(e.moveTo(-a,a),e.lineTo(-a*.65,-a*.7),e.lineTo(0,-a*.15),e.lineTo(a*.65,-a*.7),e.lineTo(a,a)):(e.moveTo(0,-a),e.lineTo(a,0),e.lineTo(0,a),e.lineTo(-a,0)),e.closePath(),e.fillStyle=t.color+`cc`,e.fill(),e.strokeStyle=`rgba(6, 10, 16, 0.85)`,e.lineWidth=n.mode===`big`?1.4:1,e.stroke(),e.restore(),n.mode===`big`&&(e.font=`700 10.5px Inter, sans-serif`,e.textAlign=`center`,e.lineWidth=3.5,e.strokeStyle=`rgba(4, 7, 12, 0.85)`,e.strokeText(t.name,r,i+a+13),e.fillStyle=t.color,e.fillText(t.name,r,i+a+13))}for(let t of r.herbs||[]){if(t.taken||!c(t.x,t.z))continue;let[r,i]=s(t.x,t.z);e.fillStyle=`#a9f08e`,e.beginPath(),e.arc(r,i,n.mode===`big`?3.2:2,0,Math.PI*2),e.fill()}for(let t of r.fishSpots||[]){if(!c(t.x,t.z))continue;let[r,i]=s(t.x,t.z),a=n.mode===`big`?5:3.2;e.strokeStyle=`#8ad8ff`,e.lineWidth=n.mode===`big`?2:1.5,e.beginPath(),e.arc(r,i,a,0,Math.PI*2),e.stroke(),e.fillStyle=`rgba(138, 216, 255, 0.35)`,e.fill()}for(let t of r.bots||[]){if(!t.online||!c(t.x,t.z))continue;let[r,i]=s(t.x,t.z);e.fillStyle=`#74c7ff`,e.beginPath(),e.arc(r,i,n.mode===`big`?4:2.5,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(4, 8, 14, 0.8)`,e.lineWidth=1,e.stroke(),n.mode===`big`&&(e.font=`600 10px Inter, sans-serif`,e.fillStyle=`#bfe2ff`,e.textAlign=`center`,e.fillText(t.nick,r,i-7))}for(let t of r.enemies||[]){if(!t.alive||!c(t.x,t.z))continue;let[r,i]=s(t.x,t.z),a=t.def.boss,o=t.def.elite,l=t.def.stationary,u=n.mode===`big`?a?8:o?6:l?5.5:3.6:a?6:o?4.5:l?4:2.6;e.beginPath(),l?(e.moveTo(r,i-u),e.lineTo(r+u,i),e.lineTo(r,i+u),e.lineTo(r-u,i),e.closePath()):e.arc(r,i,u,0,Math.PI*2),e.fillStyle=a?`#ff7a4a`:o?`#ffc65c`:l?`#c28cff`:`#ff6b5e`,e.fill(),e.strokeStyle=`rgba(10, 5, 5, 0.75)`,e.lineWidth=1,e.stroke(),n.mode===`big`&&(a||o)&&(e.font=`700 10.5px Inter, sans-serif`,e.fillStyle=a?`#ffb38f`:`#ffe0a0`,e.textAlign=`center`,e.fillText(t.name,r,i-u-6))}for(let t of r.npcs||[]){if(!c(t.x,t.z))continue;let[r,i]=s(t.x,t.z),a=n.mode===`big`?5.5:3.2;e.save(),e.translate(r,i),e.rotate(Math.PI/4),e.fillStyle=`#ffd66e`,e.fillRect(-a,-a,a*2,a*2),e.strokeStyle=`rgba(30, 20, 5, 0.85)`,e.lineWidth=1,e.strokeRect(-a,-a,a*2,a*2),e.restore(),n.mode===`big`&&(e.font=`700 11px Inter, sans-serif`,e.textAlign=`center`,e.lineWidth=3,e.strokeStyle=`rgba(4, 7, 12, 0.85)`,e.strokeText(t.name,r,i-10),e.fillStyle=`#ffe3a1`,e.fillText(t.name,r,i-10))}if(r.target&&r.target.alive&&c(r.target.x,r.target.z)){let[t,i]=s(r.target.x,r.target.z),a=1+Math.sin(performance.now()/130)*.18;e.strokeStyle=`#fff0c8`,e.lineWidth=n.mode===`big`?2.4:1.8,e.beginPath(),e.arc(t,i,(n.mode===`big`?10:6.5)*a,0,Math.PI*2),e.stroke()}if(r.player){let[t,i]=s(r.player.x,r.player.z),a=r.player.facing||0,o=n.mode===`big`?1.45:1.05;e.save(),e.translate(t,i),e.rotate(-a),e.beginPath(),e.moveTo(0,0),e.arc(0,0,n.mode===`big`?38*o:28,Math.PI/2-.55,Math.PI/2+.55),e.closePath();let c=e.createRadialGradient(0,0,2,0,0,n.mode===`big`?38*o:28);c.addColorStop(0,`rgba(255, 232, 170, 0.35)`),c.addColorStop(1,`rgba(255, 232, 170, 0)`),e.fillStyle=c,e.fill(),e.beginPath(),e.moveTo(0,11*o),e.lineTo(7.5*o,-7*o),e.lineTo(0,-3.5*o),e.lineTo(-7.5*o,-7*o),e.closePath(),e.fillStyle=`#fff4d6`,e.fill(),e.strokeStyle=`#4b3412`,e.lineWidth=2*o,e.lineJoin=`round`,e.stroke(),e.restore(),n.mode===`big`&&(e.font=`700 12px Inter, sans-serif`,e.textAlign=`center`,e.lineWidth=4,e.strokeStyle=`rgba(4, 7, 12, 0.85)`,e.strokeText(r.player.nick,t,i-15),e.fillStyle=`#fff4d6`,e.fillText(r.player.nick,t,i-15))}if(e.restore(),n.mode===`mini`){let t=e.createRadialGradient(i/2,a/2,i*.25,i/2,a/2,i*.55);t.addColorStop(0,`rgba(0,0,0,0)`),t.addColorStop(1,`rgba(0,0,0,0.42)`),e.fillStyle=t,e.fillRect(0,0,i,a),e.fillStyle=`rgba(8, 11, 17, 0.78)`,e.beginPath(),e.arc(i/2,13,9,0,Math.PI*2),e.fill(),e.font=`800 10px Inter, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#ffe4a6`,e.fillText(`N`,i/2,13.5)}else e.strokeStyle=`rgba(230, 195, 117, 0.25)`,e.lineWidth=2,e.strokeRect(1,1,i-2,a-2)}function T4(e,t,n,r,i=.8){let a=new Ts(new ds({map:w2(t),transparent:!0,opacity:i,blending:2,depthWrite:!1}));return a.position.set(n[0],n[1],n[2]),a.scale.set(r,r,1),e.add(a),a}function E4(e,t,n=!1){var r,i,a,o,s;let c=new V;e.add(c);let l=K(3810328,{rough:.9}),u=K((r=t.trim)==null?0xd9b45a:r,{metal:.65,rough:.35}),d=K(0xd6dde4,{metal:.82,rough:.28});q(c,G.cyl,l,[0,.02,0],[.036,.28,.036]),q(c,G.sphereLow,u,[0,.17,0],[.06,.06,.06]),q(c,G.cyl12,u,[0,.13,0],[.07,.03,.07]),q(c,G.box,u,[0,-.105,0],[.34,.06,.09]),q(c,G.sphereLow,u,[.17,-.105,0],[.045,.045,.045]),q(c,G.sphereLow,u,[-.17,-.105,0],[.045,.045,.045]),q(c,G.box,d,[0,-.54,0],[.105,.88,.045]),q(c,G.cone4,d,[0,-1.04,0],[.074,.18,.032],[0,Math.PI/4,Math.PI]),q(c,G.box,K((i=t.accent)==null?0xe8c170:i,{metal:.5,rough:.3,emissive:(a=t.trim)==null?7031314:a,ei:.15}),[0,-.52,0],[.018,.74,.05],[0,0,0],!1);let f=q(c,G.box,K((o=t.edge)==null?7109887:o,{emissive:(s=t.edge)==null?7109887:s,ei:.9,rough:.3}),[0,-.54,.027],[.028,.8,.012],[0,0,0],!1);f.visible=!1;let p=T4(c,`#a07dff`,[0,-.52,.02],.8,0);n&&(f.visible=!1,p.visible=!1);let m=new bi;return m.position.set(0,-1.1,0),c.add(m),{group:c,tip:m,glow:p,edge:f,kind:`sword`}}function e3(e,t,n={}){var r,i,a,o,s;let c=new V;e.add(c);let l=K((r=n.wood)==null?4928547:r,{rough:.9}),u=K((i=n.trim)==null?0xd9b45a:i,{metal:.65,rough:.36}),d=(a=(o=n.orb)==null?t.glow:o)==null?0x9b8cff:a;q(c,r4(.038,.05,1.86,6),l,[0,.27,0]),q(c,G.cyl,u,[0,.62,0],[.052,.06,.052]),q(c,G.cyl,u,[0,1.18,0],[.075,.1,.075]),q(c,G.cone,u,[0,.02,0],[.055,.16,.055],[Math.PI,0,0]);let f=q(c,G.ico1,K(d,{emissive:d,ei:(s=n.orbEi)==null?1.4:s,rough:.25,metal:.1,flat:!0}),[0,1.4,0],[.17,.21,.17],[0,0,0],!1),p=q(c,G.torus,u,[0,1.39,0],[.24,.24,.24],[0,0,0],!1);for(let e=0;e<3;e++){let t=e*Math.PI*2/3+.4;q(c,G.cone,u,[Math.cos(t)*.17,1.36+.06*e,Math.sin(t)*.17],[.045,.34,.045],[0,0,-Math.cos(t)*.5],!1).rotation.x=Math.sin(t)*.5}q(c,G.sphereLow,u,[0,1.65,0],[.045,.075,.045],[0,0,0],!1);let m=T4(c,`#${new H(d).getHexString()}`,[0,1.42,0],1.25,.75),h=new bi;return h.position.set(0,1.48,0),c.add(h),{group:c,tip:h,orb:f,glow:m,ring:p,kind:`staff`}}function t3(e,t,n=!1){var r,i,a,o;let s=new V;e.add(s);let c=new ed([new B(0,.56,.02),new B(0,.34,.22),new B(0,0,.3),new B(0,-.34,.22),new B(0,-.56,.02)]),l=K((r=t.wood)==null?7162411:r,{rough:.8});q(s,new _d(c,14,.028,5,!1),l,[0,0,0]),q(s,G.cyl,K((i=t.trim)==null?0xd9b45a:i,{metal:.65,rough:.35}),[0,.13,.27],[.04,.14,.04],[.45,0,0]),q(s,G.cyl,K((a=t.trim)==null?0xd9b45a:a,{metal:.65,rough:.35}),[0,.35,.22],[.042,.07,.042],[.9,0,0]);let u=new Sl(new es().setFromPoints([new B(0,.56,.02),new B(0,-.56,.02)]),new ml({color:0xeae2cf,transparent:!0,opacity:.9}));s.add(u);let d=T4(s,`#${new H((o=t.glow)==null?0x9be36c:o).getHexString()}`,[0,0,.34],.5,0);n&&(d.visible=!1);let f=new bi;return f.position.set(0,0,.34),s.add(f),{group:s,glow:d,tip:f,string:u,kind:`bow`}}function n3(e,t={}){var n;let r=new V;e.add(r);let i=K((n=t.wood)==null?5913893:n,{rough:.85});q(r,r4(.018,.04,2,5),i,[0,.68,.22],[1,1,1],[1.02,0,0]),q(r,G.cyl,K(2893346,{rough:.6}),[0,-.16,0],[.026,.16,.026]),q(r,G.torus,K(0xa7a7a7,{metal:.7,rough:.3}),[0,.02,.06],[.08,.08,.08],[0,Math.PI/2,0],!1);let a=new bi;return a.position.set(0,1.52,.9),r.add(a),{group:r,tip:a,kind:`rod`}}var r3=[0xe6b18a,0xd39a70,0xf0c4a0,0xb9805c];function i3(e={}){var t;let n=function(e){var t,n;let r=e.npc||null,i=e.cls||`warrior`;r===`elder`&&(i=`mage`),r===`smith`&&(i=`warrior`),r===`fisher`&&(i=`archer`);let a=fv[i],o=e.seed||0,s={cls:i,base:a,npc:r,seed:o,low:!!e.low,skin:(t=e.skin)==null?r3[o%r3.length]:t,hair:(n=e.hair)==null?3811872:n,armor:a.armor,trim:0xd9b45a,cloth:a.cloth,cape:a.cape,glow:a.glow,accent:a.accent,edge:9076223,orb:a.glow,robe:i===`mage`||i===`shaman`,hood:i===`archer`&&r!==`fisher`,hat:i===`mage`,strawHat:!1,beard:null,apron:!1,quiver:i===`archer`&&r!==`fisher`,weaponType:a.weaponType,eye:1774866};if(r===`elder`)Object.assign(s,{skin:0xd8ae8d,hair:0xe8e2d4,armor:4865926,trim:0xe0be6a,cloth:3484520,cape:5917341,glow:8380671,accent:`#a5e9ff`,orb:8380671,robe:!0,hat:!0,beard:0xe8e2d4,weaponType:`staff`,eye:2104109});else if(r===`smith`)Object.assign(s,{skin:0xc48d65,hair:null,armor:7827818,trim:0xc98b4a,cloth:6044456,cape:null,glow:0xff9146,accent:`#ffb06a`,beard:5978658,apron:!0,weaponType:`hammer`,hat:!1});else if(r===`fisher`)Object.assign(s,{skin:0xd6a078,hair:0x9a9188,armor:4095609,trim:0xd9b45a,cloth:7100989,cape:null,glow:9364466,accent:`#a9ecf5`,beard:0xcfc9bd,hood:!1,quiver:!1,robe:!1,hat:!1,strawHat:!0,weaponType:`rod`});else{let t=[3351579,5913122,1907226,8010530,0xb59a6a,2896192,0x9a3f2a];s.hair=t[(o*3+1)%t.length],e.cls===`archer`&&(s.hair=4862752),e.cls===`warrior`&&(s.cape=9382434),e.cls===`shaman`&&(s.cape=1989472,s.hair=2235431),e.cls===`mage`&&(s.cape=4601242,s.hair=2761784)}return e.palette&&Object.assign(s,e.palette),s}(e),{cls:r,base:i,low:a,robe:o}=n,s=new V,c=new V;s.add(c),s.scale.setScalar((t=e.scale)==null?.94:t);let l=K(n.skin,{rough:.82}),u=K(n.armor,{rough:.62,metal:.25}),d=K(n.trim,{rough:.38,metal:.68}),f=K(n.cloth,{rough:.92}),p=n.hair==null?null:K(n.hair,{rough:.9}),m=K(2826522,{rough:.85}),h=K(5256479,{rough:.88});K(n.glow,{emissive:n.glow,emissiveIntensity:1.5,rough:.3,flat:!0});let g=J(c,[.185,.96,0]),_=J(c,[-.185,.96,0]),v=o?f:r===`warrior`?K(5659491,{rough:.65,metal:.25}):K(4995627,{rough:.9});for(let[e,t]of[[g,1],[_,-1]])o?q(e,G.cyl,K(n.cloth,{rough:.92}),[0,-.36,0],[.13,.62,.13]):(q(e,G.cyl,v,[0,-.35,0],[.135,.62,.15]),(r===`warrior`||n.npc===`smith`)&&q(e,G.sphereLow,u,[0,-.2,.085],[.14,.16,.1])),q(e,G.box,m,[0,-.84,.07],[.27,.24,.42]),q(e,G.box,n.trim?h:m,[0,-.915,.1],[.29,.06,.45]),a||q(e,G.sphereLow,d,[0,-.7,.12+t*.01],[.075,.065,.065]);o&&(q(c,r4(.315,.56,.94,8),f,[0,.55,0]),q(c,r4(.565,.58,.055,8),d,[0,.09,0],[1,1,1],[0,0,0],!1),q(c,G.box,d,[0,.55,.49],[.075,.86,.03],[.2,0,0],!1),q(c,G.box,d,[.26,.55,.335],[.03,.86,.03],[.32,-.42,0],!1),q(c,G.box,d,[-.26,.55,.335],[.03,.86,.03],[.32,.42,0],!1));let y=J(c,[0,1,0]);if(q(y,r4(o?.32:r===`warrior`||n.npc===`smith`?.43:.37,o?.27:.29,.68,7),r===`warrior`||n.npc===`smith`?u:f,[0,.31,0],[1,1,.8]),q(y,G.cyl,h,[0,.02,0],[.305,.085,.25]),q(y,G.box,d,[0,.02,.235],[.115,.115,.045]),r===`warrior`||n.npc===`smith`){q(y,G.box,u,[0,.36,.24],[.46,.33,.09]),q(y,G.box,d,[0,.5,.285],[.3,.035,.03]),q(y,G.box,d,[0,.2,.292],[.24,.035,.03]);for(let e of[-.5,.5])q(y,G.sphereLow,u,[e,.585,0],[.225,.155,.255]),a||q(y,G.sphereLow,d,[e*1.02,.66,0],[.085,.05,.14]);n.npc===`smith`||n.apron?(q(y,G.box,K(3877406,{rough:.92}),[0,-.02,.255],[.46,.74,.045]),q(y,G.box,K(9067826),[0,-.16,.28],[.27,.22,.05])):(q(y,G.box,K(7023138,{rough:.92}),[.17,-.13,.16],[.2,.34,.05],[.08,0,-.04]),q(y,G.box,K(7023138,{rough:.92}),[-.17,-.13,.16],[.2,.34,.05],[.08,0,.04]))}else if(r===`archer`){var b;if(q(y,G.sphere,K((b=n.cape)==null?3103796:b,{rough:.85}),[0,.56,0],[.42,.16,.28]),q(y,G.box,h,[0,.35,.24],[.085,.62,.055],[0,0,-.72]),q(y,G.box,d,[0,.24,.25],[.62,.06,.06],[0,0,0]),n.quiver){q(y,G.cyl,h,[.16,.44,-.3],[.115,.62,.115],[.12,0,.34]);for(let e=0;e<3;e++){let t=.1+e*.055;q(y,G.cyl,d,[t,.79,-.345],[.016,.2,.016],[.12,0,.34],!1),q(y,G.cone,K(0xdfd7c2),[t-.035+e*0,.9,-.36+e*.03],[.045,.13,.045],[.12,0,.34+e],!1)}}}else if(o&&(q(y,G.sphere,K(n.cloth,{rough:.92}),[0,.58,0],[.42,.15,.29]),q(y,G.box,d,[0,.32,.235],[.07,.55,.045],[.03,0,0]),q(y,G.box,d,[0,.13,.245],[.26,.045,.045]),r===`shaman`||n.npc===`elder`))for(let e=-2;e<=2;e++)q(y,G.cone,K(e%2?0xe8e1cf:7141342,{rough:.6,emissive:e%2?0:3124891,ei:e%2?0:.4}),[e*.085,.47-Math.abs(e)*.025,.255],[.035,.11,.03],[.15,0,0],!1);let x=null,S=null;n.cape!=null&&(x=J(y,[0,.59,-.25]),S=q(x,a4(r===`mage`||r===`shaman`?.86:.92,r===`mage`||r===`shaman`?1.22:1.08,.09),K(n.cape,{rough:.95,side:2}),[0,0,0],[1,1,1],[0,0,0],!0),a||(q(x,G.disc,K(n.trim,{rough:.38,metal:.68,side:2}),[0,-.34,.035],[.11,.11,1],[0,0,0],!1),q(y,G.sphereLow,d,[-.27,.6,-.2],[.07,.07,.07],[0,0,0],!1),q(y,G.sphereLow,d,[.27,.6,-.2],[.07,.07,.07],[0,0,0],!1)));let C=J(y,[.44,.54,0]),w=J(y,[-.44,.54,0]),T=r===`warrior`||n.npc===`smith`?u:f;for(let e of[C,w])q(e,G.cyl,T,[0,-.25,0],[.115,.46,.12]),q(e,G.cyl,r===`warrior`||n.npc===`smith`?h:d,[0,-.49,0],[.112,.2,.115]),q(e,G.sphereLow,l,[0,-.64,0],[.105,.11,.105]),a||r!==`warrior`&&r!==`shaman`||q(e,G.sphereLow,d,[0,-.38,.05],[.125,.045,.1]);let E=J(y,[0,.93,0]);if(q(y,G.cyl,l,[0,.64,0],[.105,.16,.105]),q(E,G.sphere,l,[0,0,.02],[.275,.3,.27]),a||(q(E,G.sphereLow,l,[.27,0,.02],[.055,.085,.05]),q(E,G.sphereLow,l,[-.27,0,.02],[.055,.085,.05])),!a){for(let e of[-.095,.095])q(E,G.box,K(n.eye,{rough:.4}),[e,.025,.268],[.042,.05,.03],[0,0,0],!1),p&&q(E,G.box,p,[e,.095,.262],[.085,.022,.03],[0,0,e>0?-.12:.12],!1);q(E,G.cone,l,[0,-.02,.3],[.038,.09,.038],[1.35,0,0],!1),q(E,G.box,K(8011062,{rough:.8}),[0,-.115,.258],[.09,.018,.025],[0,0,0],!1)}if(r===`archer`&&n.hood){if(!a){var D,O;q(E,G.sphere,K((D=n.cape)==null?n.cloth:D,{rough:.9}),[0,.045,-.055],[.325,.345,.315]),q(E,G.cone,K((O=n.cape)==null?n.cloth:O,{rough:.9}),[0,.27,-.27],[.13,.34,.13],[-.75,0,0])}q(E,G.sphere,p,[0,.135,.235],[.225,.085,.06],[.35,0,0],!1),a||q(E,G.cyl,d,[0,.06,0],[.324,.045,.315],[0,0,0],!1)}else if(r===`mage`&&n.hat){let e=K(n.npc===`elder`?4011124:3483759,{rough:.9});q(E,G.cyl,e,[0,.235,-.01],[.49,.045,.47],[.04,0,-.05]),q(E,G.cone,e,[0,.55,-.06],[.275,.62,.275],[-.12,0,-.1]),q(E,G.cyl,d,[0,.275,-.02],[.295,.058,.285],[.04,0,-.05]),q(E,G.torus,d,[0,.265,-.005],[.3,.3,.12],[Math.PI/2,0,0],!1),p&&(q(E,G.sphereLow,p,[.255,-.06,-.04],[.075,.2,.11],[0,0,.1],!1),q(E,G.sphereLow,p,[-.255,-.06,-.04],[.075,.2,.11],[0,0,-.1],!1))}else if(n.strawHat){let e=K(0xc8a86a,{rough:.95});q(E,G.cyl,e,[0,.22,0],[.52,.04,.5]),q(E,G.cyl,e,[0,.34,0],[.255,.22,.245]),q(E,G.cyl,K(7031338,{rough:.9}),[0,.27,0],[.265,.055,.255])}else if(n.npc===`smith`)q(E,G.torus,K(7023138,{rough:.9}),[0,.11,0],[.283,.29,.16],[Math.PI/2,0,0],!1),q(E,G.sphereLow,l,[.08,.2,.2],[.08,.06,.06],[0,0,0],!1);else if(p&&(q(E,G.sphere,p,[0,.135,-.02],[.292,.235,.29]),q(E,G.sphereLow,p,[0,-.02,-.2],[.24,.23,.12]),q(E,G.box,p,[.1,.17,.235],[.19,.075,.06],[.25,0,-.25],!1),q(E,G.box,p,[-.08,.18,.235],[.18,.075,.06],[.25,0,.28],!1)),r===`warrior`)q(E,G.torus,d,[0,.14,0],[.288,.295,.1],[Math.PI/2,0,0],!1),q(E,G.cone,d,[0,.25,.215],[.055,.15,.04],[.2,0,0],!1);else if(r===`shaman`){q(E,G.torus,d,[0,.12,0],[.286,.295,.14],[Math.PI/2,0,0],!1);let e=[7141342,0xef8a4b,0xe8e1cf,4169627,0xf2c15c];for(let t=-2;t<=2;t++){let n=t*.33,r=K(e[t+2],{rough:.8});q(E,G.cone,r,[Math.sin(n)*.26,.37+(2-Math.abs(t))*.035,-.1+Math.cos(n)*.04],[.06,.4+(2-Math.abs(t))*.06,.035],[-.3,0,-n*1.15],!1)}}if(n.beard!=null){let e=K(n.beard,{rough:.92}),t=n.npc===`elder`;q(E,G.cone,e,[0,t?-.33:-.22,.16],[t?.18:.2,t?.62:.34,.13],[t?.2:.12,0,0],!1),a||(q(E,G.sphereLow,e,[.11,-.07,.245],[.135,.045,.06],[0,0,-.22],!1),q(E,G.sphereLow,e,[-.11,-.07,.245],[.135,.045,.06],[0,0,.22],!1))}let k=null,A=-.16,j=-.1,M=.06,N=-.06;n.weaponType===`sword`?(A=-.2,k=E4(C,{trim:n.trim,accent:n.accent,edge:n.edge,glow:n.glow},a)):n.weaponType===`staff`?(A=n.npc===`elder`?-.25:-.18,k=e3(C,{wood:n.npc===`elder`?0xd9d2c2:void 0,trim:n.trim,orb:n.orb,glow:n.glow},{orbEi:1.5})):n.weaponType===`totem`?(A=-.2,k=function(e,t){var n,r,i;let a=e3(e,t,{wood:3878436,orb:(n=t.glow)==null?7141342:n,orbEi:1.2}),o=a.group,s=K(0xe4dcc4,{rough:.85}),c=q(o,G.sphere,s,[0,1.5,.04],[.17,.19,.16]);c.name=`skull`,q(o,G.sphereLow,K(1380890),[.065,1.53,.185],[.04,.045,.03],[0,0,0],!1),q(o,G.sphereLow,K(1380890),[-.065,1.53,.185],[.04,.045,.03],[0,0,0],!1),q(o,G.box,s,[0,1.38,.11],[.17,.06,.1]);for(let e=0;e<3;e++){let t=(e-1)*.55;q(o,G.cone,K(e===1?0xef8a4b:4114355,{rough:.8}),[Math.sin(t)*.25,1.83,-.06],[.07,.46,.03],[.25,0,-t*.8],!1)}return q(o,G.sphereLow,K((r=t.glow)==null?7141342:r,{emissive:(i=t.glow)==null?7141342:i,ei:1.8,rough:.2}),[0,1.27,.09],[.08,.08,.08],[0,0,0],!1),a.tip.position.set(0,1.55,.05),a}(C,{trim:n.trim,glow:n.glow})):n.weaponType===`bow`||n.weaponType===`rod`?(j=n.weaponType===`rod`?-.48:-1.16,A=n.weaponType===`rod`?-.5:-.16,M=n.weaponType===`rod`?-.18:.04,N=n.weaponType===`rod`?.14:-.08,k=n.weaponType===`rod`?n3(C,{}):t3(w,{trim:n.trim,wood:7162411,glow:n.glow},a)):n.weaponType===`hammer`&&(A=-.22,k=function(e,t){let n=new V;e.add(n);let r=K(5913893,{rough:.9}),i=K(7107709,{metal:.7,rough:.35}),a=K(0xd9b45a,{metal:.6,rough:.36});q(n,G.cyl,r,[0,-.18,0],[.045,.9,.045]),q(n,G.box,i,[0,-.66,0],[.46,.22,.22]),q(n,G.box,a,[0,-.66,0],[.5,.05,.26]),q(n,G.sphereLow,i,[0,.28,0],[.06,.06,.06]);let o=new bi;return o.position.set(0,-.74,0),n.add(o),{group:n,tip:o,kind:`hammer`}}(C,{trim:n.trim}));let ee={root:s,rig:c,body:y,head:E,armR:C,armL:w,legR:g,legL:_,capePivot:x,capeMesh:S,weapon:k,style:n,cls:r,phase:(e.seed||0)*1.7,action:null,plus:0,time:0,moving:!1,seed:e.seed||0,baseArmR:A,baseArmL:j,baseArmRz:M,baseArmLz:N,height:2.18,isHero:!0,playAction(e,t=.5){this.action={type:e,t:0,dur:t}},getTipWorld(e){return k&&k.tip?k.tip.getWorldPosition(e):this.head.getWorldPosition(e)},setPlus(e){if(this.plus=e,!k)return;let t=e||0;if(k.edge&&(k.edge.visible=t>=3),k.glow){if(k.kind===`bow`)k.glow.visible=!1;else{k.glow.visible=t>=1;let e=t>=7?`#ff8b3d`:t>=3?`#b47bff`:`#8ec5ff`;k.glow.material.color.set(e),k.glow.material.opacity=Math.min(.9,.35+t*.07);let n=.75+Math.min(1.1,t*.12);k.glow.scale.set(n*(t>=3?1.35:1),n*(t>=3?1.35:1),1),k.edge&&k.edge.material.emissive.set(e)}}k.orb&&(k.orb.material.emissiveIntensity=1.3+Math.min(1.2,t*.12)),this.weaponPlus=t},update(e,t,i=!1,a=1){this.time=t,this.moving=i;let o=i?Math.max(.55,Math.min(1.4,a)):0;i&&(this.phase+=e*(r===`archer`?8.2:r===`warrior`?7.4:7)*o);let s=Math.sin(this.phase),l=Math.cos(this.phase),u=t*1.7+this.seed*1.31,d=i?s*.68*o:0,f=i?-s*.68*o:0,p=A+(i?s*.22*o:Math.sin(u)*.03),m=j+(i?-s*.4*o:Math.sin(u+.8)*.03),h=M,v=N,b=0,S=0;n.weaponType;let T=i?.045:0,D=i?s*.065*o:Math.sin(t*.85+this.seed)*.02,O=i?Math.abs(Math.sin(this.phase))*.055*o:Math.sin(t*2+this.seed)*.014,ee=.15+(i?.16+Math.sin(t*4.8+this.seed)*.045:Math.sin(t*1.6+this.seed)*.035),P=0,te=i?l*.025*o:0,ne=0,re=i?-.03:Math.sin(u*.5)*.02;if(this.action){let t=this.action;t.t+=e;let n=Math.min(1,t.t/t.dur),r=Math.sin(n*Math.PI);switch(t.type){case`attack`:if(n<.36){let e=n/.36,t=e*e;p=A-t*2.1,D=-.42*t,T=-.06*t,h=M+.3*t,m=j-.35*t,d=.2*t,f=-.15*t}else{let e=1-(1-(n-.36)/.64)**2.2;p=A-2.1+e*2.3,D=-.42+e*.95,T=-.06+e*.24,h=M+.3-e*.26,m=j-.35+e*.3,v=N-.35*r,d=.2-e*.2,f=-.15+e*.15}te=0,O+=r*.03;break;case`shoot`:if(n<.58){let e=n/.58;p=A-1.25*e,b=-.42*e,D=-.24*e}else{let e=1-(1-(n-.58)/.42)**3;p=A-1.25+e*1.45,b=-.42+e*.42,D=-.24+e*.38}m=j+.02*r,v=N+.04;break;case`cast`:{let e=Math.sin(Math.min(1,n*1.15)*Math.PI);p=A-1.12*e,h=M+.16*e,m=j-.5*e,v=N-.45*e,T=-.04*e+.05*Math.max(0,n-.6)*2.5*e,O+=.035*e,ee+=.16*e,f=-.14*e,d=.14*e;break}case`hit`:P=-.17*r,T=-.12*r,h=M+.25*r,v=N-.25*r;break;case`fish`:p=-1.12,b=-.38,h=M,m=-1,S=.32,v=N-.12,T=.05+.025*r,f=-.12,d=.12,O*=.3,ee=.1;break;case`gather`:T=.62*r-.05,p=A-.75*r,m=j-.6*r,ne=-.1*r,ee=.1;break;case`cheer`:{let e=.55+.45*Math.sin(n*Math.PI*2);p=A-2.55*e,h=M+.35*e,m=j-2.55*e,v=N-.35*e,O+=Math.abs(Math.sin(n*Math.PI*3))*.1;break}case`drink`:p=A-1.85*r,b=-.35*r,h=M-.2*r,T=-.06*r;break;case`death`:P=-n*1.4,ne=r*.12,p=A-.7*r,m=j-.9*r,h=M+.5*r,v=N-.5*r,f=-.3*r,d=.25*r,ee=.05;break;case`dash`:T=.35*r,p=A-.9*r,m=j+.5*r,ee+=.5*r}t.t>=t.dur&&(this.action=null)}if(g.rotation.x=d,_.rotation.x=f,C.rotation.set(p,b,h),w.rotation.set(m,S,v),y.rotation.set(T,D,0),E.rotation.x=re,c.position.y=O+ne,c.rotation.x=P,c.rotation.z=te,x&&(x.rotation.x=ee),k&&k.kind===`bow`&&(k.group.rotation.x=-w.rotation.x),k&&k.orb){let e=1.3+Math.min(1.2,(this.weaponPlus||0)*.12);k.orb.material.emissiveIntensity=e+Math.sin(t*4+this.seed)*.25}k&&k.kind===`sword`&&k.edge&&k.edge.visible&&(k.edge.material.emissiveIntensity=.8+Math.sin(t*5)*.25)}};return ee.setPlus(0),ee}function a3(e={}){let t=e.seed||0,n=new V,r=new V;n.add(r),n.scale.setScalar(.95);let i=K(0xd9a47a,{rough:.82}),a=K(0xb8793b,{rough:.9}),o=K(7222052,{rough:.86}),s=K(0xe0bf6a,{rough:.36,metal:.65}),c=K(2760987,{rough:.9}),l=K(0xe8dcc0,{rough:.9}),u=J(r,[.22,.72,0]),d=J(r,[-.22,.72,0]);for(let e of[u,d])q(e,G.cyl,K(5454117,{rough:.9}),[0,-.2,0],[.15,.4,.16]),q(e,G.box,c,[0,-.63,.08],[.29,.18,.42]);let f=J(r,[0,.92,0]);q(f,G.sphere,a,[0,.2,.05],[.54,.52,.46]),q(f,G.sphere,o,[0,.46,.02],[.5,.3,.38]);for(let e=0;e<3;e++)q(f,G.sphereLow,s,[0,.34-e*.14,.47-e*.025],[.045,.045,.03],[0,0,0],!1);q(f,G.cyl,K(4927262,{rough:.9}),[0,.03,.05],[.5,.09,.45]),q(f,G.box,s,[.05,.03,.5],[.13,.13,.05]),q(f,G.sphere,K(7227950,{rough:.92}),[.3,.02,.34],[.13,.15,.11]);let p=J(f,[.5,.48,0]),m=J(f,[-.5,.48,0]);for(let e of[p,m])q(e,G.cyl,a,[0,-.22,0],[.135,.4,.14]),q(e,G.cyl,o,[0,-.4,0],[.14,.1,.14]),q(e,G.sphereLow,i,[0,-.55,0],[.11,.12,.11]);let h=J(f,[0,.88,.03]);q(f,G.cyl,i,[0,.68,.03],[.13,.14,.13]),q(h,G.sphere,i,[0,0,.02],[.3,.31,.28]),q(h,G.sphereLow,i,[.07,-.03,.3],[.075,.075,.085]);for(let e of[-.1,.1])q(h,G.box,K(2760215),[e,.04,.275],[.05,.05,.03],[0,0,0],!1),q(h,G.sphereLow,l,[e,-.06,.28],[.12,.055,.055],[0,0,e>0?.28:-.28],!1);q(h,G.sphereLow,l,[0,-.14,.22],[.14,.13,.12]),q(h,G.sphereLow,K(4861984,{rough:.9}),[.15,-.075,.27],[.14,.05,.06],[0,0,-.3],!1),q(h,G.sphereLow,K(4861984,{rough:.9}),[-.15,-.075,.27],[.14,.05,.06],[0,0,.3],!1),q(h,G.cyl,K(0x9a2f2a,{rough:.85}),[0,.36,-.01],[.26,.3,.25]),q(h,G.cyl,s,[0,.22,-.01],[.275,.045,.265]),q(h,G.cyl,K(2038297,{rough:.7}),[.04,.54,-.02],[.014,.14,.014],[0,0,-.25],!1);let g=J(f,[0,.62,-.27]);return q(g,a4(.92,.9,.07),K(7221030,{rough:.94,side:2}),[0,0,0]),q(g,G.sphere,l,[0,0,0],[.47,.12,.15],[0,0,0],!1),q(m,G.sphere,K(6176552,{rough:.9}),[0,-.64,.02],[.16,.2,.14]),q(m,G.sphereLow,s,[.05,-.7,.12],[.12,.06,.06],[0,0,0],!1),{root:n,rig:r,body:f,head:h,armR:p,armL:m,legR:u,legL:d,capePivot:g,style:{cls:`merchant`,glow:0xe0bf6a},phase:0,action:null,seed:t,isHero:!0,isMerchant:!0,height:2.1,playAction(e,t=.6){this.action={type:e,t:0,dur:t}},getTipWorld(e){return h.getWorldPosition(e)},update(e,n,i=!1){let a=n*1.4+t,o=Math.sin(n*2+t)*.016,s=.12,c=-.15+Math.sin(a)*.04,l=-.25+Math.sin(a+.8)*.04,u=Math.sin(n*.7+t)*.05,d=.12+Math.sin(n*1.5+t)*.03;if(this.action){let t=this.action;t.t+=e;let n=Math.min(1,t.t/t.dur),r=Math.sin(n*Math.PI);t.type===`cheer`&&(s=.12+1.7*r,c=-.15-1.3*r,o+=Math.abs(r)*.06,u=Math.sin(n*Math.PI*4)*.15),n>=1&&(this.action=null)}p.rotation.set(c,0,s),m.rotation.set(l,0,-.1),f.rotation.y=u,r.position.y=o,g.rotation.x=d}}}function o3(e,t,n,r,i){let a=new B(t[0],t[1],t[2]),o=new B(n[0],n[1],n[2]).clone().sub(a),s=o.length(),c=q(e,G.cyl6,i);return c.position.copy(a).addScaledVector(o,.5),c.scale.set(r,s,r),c.quaternion.setFromUnitVectors(new B(0,1,0),o.clone().normalize()),c}function s3(e,t,n,r){let i=new V,a=[0,0,0],o=[e*1.55,.95,-.08],s=[e*3.35,.72,-.28],c=[e*5.35,1.38,-.62],l=[e*5.05,.08,-.32],u=[e*4.42,-1.16,.02],d=[e*3.38,-1.92,.36],f=[e*.4,-1.05,-.18];o3(i,a,o,.16,n),o3(i,o,s,.13,n),o3(i,s,c,.085,t),o3(i,s,l,.075,t),o3(i,s,u,.07,t),o3(i,s,d,.065,t),o3(i,a,f,.09,n),q(i,G.cone,n,[s[0],s[1]+.12,s[2]+.34],[.1,.55,.1],[Math.PI/2,0,0]);let p=new Cc(function(e){let t=[];for(let n of e)for(let e of n)t.push(e[0],e[1],e[2]);let n=new es;return n.setAttribute(`position`,new po(t,3)),n.computeVertexNormals(),n}([[s,c,l],[s,l,u],[s,u,d],[s,d,f],[s,f,a]]),r);return p.castShadow=!0,i.add(p),o3(i,s,[e*4.15,-.55,-.05],.035,n),o3(i,s,[e*3.85,-1.35,.12],.032,n),i}function c3(){let e=new V,t=new V;e.add(t);let n=K(2366259,{rough:.42,metal:.38,emissive:2756124,emissiveIntensity:.35}),r=K(3812429,{rough:.5,metal:.3}),i=K(4926002,{rough:.75,metal:.1}),a=K(5916496,{rough:.6,metal:.2}),o=K(0xe8dcc0,{rough:.55}),s=K(1511966,{rough:.4,metal:.3}),c=K(0xff6b2c,{emissive:0xff4a12,emissiveIntensity:2.8,rough:.3}),l=K(0xffc14d,{emissive:0xff9a2a,emissiveIntensity:3,rough:.3}),u=K(0xffc54f,{emissive:0xff8a1f,emissiveIntensity:3.4,rough:.2}),d=K(5973560,{rough:.85,side:2,transparent:!0,opacity:.93,emissive:3804189,emissiveIntensity:.45}),f=J(t,[0,3.35,0]);q(f,G.sphere,n,[0,0,0],[1.55,1.36,2.35]),q(f,G.sphere,r,[0,.52,-.2],[1.15,.82,1.95]),q(f,G.sphere,i,[0,-.32,.2],[1.22,1.02,1.85]);for(let e=0;e<4;e++)q(f,G.box,r,[0,-.65-e*.06,1-e*.48],[1.25-e*.14,.11,.42-e*.02],[.25,0,0],!1);for(let[e,t,n]of[[[.05,.2,1.72],[.14,.75,.09],.35],[[-.38,.08,1.63],[.12,.5,.09],-.55],[[.44,-.04,1.54],[.11,.42,.09],.62],[[-.2,-.38,1.8],[.12,.4,.09],-.25]])q(f,G.box,c,e,t,[.15,0,n],!1).material=c;let p=q(f,G.sphere,l,[0,-.02,1.65],[.32,.42,.22],[0,0,0],!1),m=c4(f,`#ff6a2a`,[0,0,1.85],2.6,.55);c4(f,`#ff8d3f`,[0,-.3,1.9],1.1,.45);for(let e=0;e<7;e++){let t=1.7-e*.58,n=1.22+Math.sin(e/6*Math.PI)*.35-Math.abs(e-2)*.04;q(f,G.cone,s,[0,n+.2,t],[.23-e*.012,.82-Math.abs(e-2.5)*.06,.23],[-.42,0,0]),q(f,G.cone,c,[0,n+.52,t-.22],[.075,.22,.075],[-.42,0,0],!1)}for(let e of[-1,1])for(let t=0;t<3;t++)q(f,G.ico,r,[e*1.32,.3-t*.28,.7-t*.8],[.44,.5,.64],[.1,0,e*.25]);let h=J(f,[0,.55,1.35]);q(h,G.sphere,n,[0,.25,.15],[.8,.78,.82]),q(h,G.sphere,n,[0,.82,.58],[.67,.67,.7]),q(h,G.sphere,n,[0,1.34,.98],[.57,.58,.6]),q(h,G.sphere,n,[0,1.72,1.42],[.5,.5,.53]);for(let e=0;e<4;e++)q(h,G.box,i,[0,.02+e*.42,.64+e*.36],[.58-e*.05,.13,.56],[.6,0,0],!1);for(let e=0;e<3;e++)q(h,G.cone,s,[0,.94+e*.38,.08+e*.34],[.16,.55,.16],[-.6,0,0]);let g=J(h,[0,1.88,1.92],[.12,0,0]);q(g,G.sphere,n,[0,0,0],[.64,.54,.8]),q(g,G.box,n,[0,-.08,.72],[.7,.37,.82],[.08,0,0]),q(g,G.box,r,[0,.1,.58],[.62,.13,.65],[.25,0,0]),q(g,G.sphereLow,s,[.24,0,1.1],[.075,.05,.06]),q(g,G.sphereLow,s,[-.24,0,1.1],[.075,.05,.06]);for(let e of[-1,1])q(g,G.sphereLow,u,[e*.4,.15,.47],[.115,.085,.08],[0,0,0],!1),q(g,G.box,s,[e*.4,.15,.55],[.035,.12,.03],[0,0,.1*e],!1),q(g,G.box,n,[e*.38,.3,.44],[.32,.11,.18],[.25,0,e*-.25]),c4(g,`#ff9a2a`,[e*.42,.16,.56],.7,.65);for(let e of[-1,1])q(g,G.cone,s,[e*.46,.52,-.18],[.19,1.1,.19],[-.92,0,e*-.3]),q(g,G.cone,s,[e*.66,.34,-.38],[.13,.72,.13],[-1.12,0,e*-.78]),q(g,G.cone,r,[e*.54,.26,.02],[.11,.42,.11],[-.9,0,e*-.9]),q(g,G.cone,s,[e*.58,-.14,.18],[.09,.36,.09],[0,0,e*-1.35]);for(let e of[-1,1])for(let t=0;t<4;t++){let n=.45+t*.2,r=-.27+(t===2?.02:0)-(t===3?.02:0);q(g,G.cone,o,[e*(.31-t*.028),r-.08,n],[.06,.25-(t===0?.08:0),.06],[Math.PI,0,0])}let _=J(g,[0,-.27,.28]);q(_,G.box,r,[0,-.04,.42],[.64,.19,.92]),q(_,G.box,i,[0,-.13,.4],[.46,.07,.7],[0,0,0],!1);for(let e of[-1,1]){for(let t=0;t<3;t++)q(_,G.cone,o,[e*(.27-t*.03),.09,.5+t*.2],[.05,.2,.05]);q(_,G.cone,o,[e*.26,.05,.86],[.07,.3,.07],[0,0,e*-.2])}c4(_,`#ff7a2a`,[0,.05,.55],1.3,.35);let v=s3(1,n,a,d);v.position.set(1.05,4.25,-.35),t.add(v);let y=s3(-1,n,a,d);y.position.set(-1.05,4.25,-.35),t.add(y);let b=J(t,[0,3.1,-1.7]),x=[[0,0,0,.74],[0,-.25,-1.1,.62],[0,-.62,-2.2,.52],[0,-1.05,-3.2,.42],[0,-1.52,-4.05,.33],[0,-1.95,-4.75,.25],[0,-2.3,-5.3,.16]];for(let[e,t,r,i]of x)q(b,G.sphere,n,[e,t,r],[i,i*.95,i*1.22]);for(let e=0;e<5;e++){let[t,n,r,i]=x[e+1];q(b,G.cone,s,[t,n+i+.18,r+.1],[.13,.52-e*.05,.13],[-.55,0,0])}q(b,G.cone,s,[0,-2.42,-5.85],[.26,.95,.3],[-1.95,0,0]),q(b,G.cone,c,[0,-2.3,-5.52],[.1,.46,.1],[-1.95,0,0],!1);let S=[];for(let[e,i,a]of[[-1,1.15,!0],[1,1.15,!0],[-1,-1.15,!1],[1,-1.15,!1]]){let a=J(t,[e*.98,2.55,i]);q(a,G.sphere,n,[e*.14,-.32,.12],[.62,.82,.72]),q(a,G.cyl6,r,[e*.24,-1.08,i>0?.25:-.12],[.38,1.25,.4],[i>0?.28:.05,0,e*.14]),q(a,G.sphere,n,[e*.28,-1.92,i>0?.5:0],[.55,.36,.72]);for(let t=-1;t<=1;t++)q(a,G.cone,o,[e*.28+t*.24,-2.12,(i>0?.5:0)+.62],[.085,.42,.085],[1.25,0,0]);S.push(a)}let C=c4(t,`#ff5a25`,[0,3.4,.4],8.5,.16),w=new ac({map:T2(`#ff7a45`),transparent:!0,opacity:.55,blending:2,depthWrite:!1,side:2}),T=new Cc(new pd(9,9),w);T.rotation.x=-Math.PI/2,T.position.y=.07,e.add(T);let E={root:e,rig:t,body:f,neck:h,head:g,jaw:_,wingL:y,wingR:v,tail:b,legs:S,core:p,coreGlow:m,aura:C,circle:T,circleMat:w,kind:`boss`,height:7.7,radius:2.45,phase:Math.random()*6.28,attack:0,attackDur:.9,hit:0,playAttack(e=.9){this.attack=e,this.attackDur=e},playHit(){this.hit=.22}};return E.update=function(e,t,n){let r=t+this.phase;this.rig.position.y=Math.sin(r*1.15)*.085,this.tail.rotation.y=Math.sin(+r)*.16,this.tail.rotation.x=Math.sin(r*.7)*.04,this.body.rotation.z=Math.sin(r*.8)*.02;let i=0;this.head.rotation.x=.12+Math.sin(r*.9)*.04,this.head.rotation.y=Math.sin(r*.55)*.12,this.jaw.rotation.x=.04+Math.sin(r*1.4)*.03,this.circle.rotation.z+=e*.12,this.circleMat.opacity=.42+Math.sin(r*2)*.12,this.aura.material.opacity=.13+Math.sin(r*2.2)*.035,this.coreGlow.material.opacity=.45+Math.sin(r*3.1)*.12;let a=0,o=0,s=0;if(this.attack>0){this.attack-=e;let t=1-Math.max(0,this.attack)/this.attackDur;if(t<.38){let e=t/.38,n=e*e;a=-.2*n,s=.1*n,i=n,this.head.rotation.x=.12-.38*n,this.jaw.rotation.x=.04+.18*n}else if(t<.68){let e=(t-.38)/.3;a=-.2+.42*e,s=.1-.4*e,i=1-e*.3,this.head.rotation.x=-.26+.62*e,this.jaw.rotation.x=.22+.42*Math.sin(e*Math.PI)}else{let e=(t-.68)/.32,n=1-e*e*(3-2*e);a=.22*n,s=-.3*n,i=.7*n,this.head.rotation.x=.12+.36*n,this.jaw.rotation.x=.1+.04*n}}this.attack<=0&&(this.head.rotation.x=.12+Math.sin(r*.9)*.04,this.jaw.rotation.x=.04+Math.sin(r*1.4)*.03),this.wingR.rotation.z=.12+Math.sin(r*1.6)*.11+i*.55,this.wingL.rotation.z=-.12-Math.sin(r*1.6)*.11-i*.55,this.wingR.rotation.x=-.1-i*.32,this.wingL.rotation.x=-.1-i*.32,this.hit>0&&(this.hit-=e,o+=Math.sin(this.hit/.22*Math.PI)*.04),this.rig.rotation.x=a,this.rig.rotation.z=o,this.rig.position.z=s,this.body.scale.setScalar(1+Math.sin(r*2.1)*.012)},E}function l3(e,t=.45){return e.phase=Math.random()*6.28,e.attack=0,e.attackDur=t,e.hit=0,e.playAttack=function(e=t){this.attack=e,this.attackDur=e},e.playHit=function(){this.hit=.22},e}function u3(e,t,n,r,i,a,o,s){let c=J(e,[t,n,r]);return q(c,G.cyl,o,[0,-a/2,0],[i,a,i]),s&&q(c,G.box,s,[0,-a+.04,.07],[i*2.6,.16,i*3.1]),c}function d3(){let e=new V,t=new V;e.add(t);let n=K(6120043,{rough:.95}),r=K(3948616,{rough:.95}),i=K(9278106,{rough:.95}),a=K(1776929,{rough:.7}),o=K(0xffb347,{emissive:0xff8a2a,emissiveIntensity:2.2,rough:.3});q(t,G.sphere,n,[0,1.02,-.08],[.5,.47,.86]),q(t,G.sphere,i,[0,.98,.48],[.52,.52,.5]),q(t,G.sphere,i,[0,.88,.15],[.42,.3,.7]);for(let e=0;e<4;e++)q(t,G.cone,r,[0,1.45-e*.06,.35-e*.22],[.13,.34,.13],[-.35,0,0]);let s=J(t,[0,1.24,.86]);q(s,G.sphere,n,[0,0,0],[.33,.3,.35]),q(s,G.box,i,[0,-.05,.32],[.23,.2,.32]),q(s,G.sphereLow,a,[0,-.03,.5],[.075,.07,.06]),q(s,G.box,a,[0,-.14,.35],[.24,.045,.27]);for(let e of[-.18,.18])q(s,G.cone,r,[e,.3,-.04],[.105,.3,.085],[-.15,0,e>0?-.16:.16]),q(s,G.sphereLow,o,[e*.85,.06,.3],[.06,.048,.035],[0,0,0],!1),q(s,G.box,a,[e*.85,.06,.33],[.022,.065,.02],[0,0,0],!1),q(s,G.cone,K(0xeee6d2),[e*.55,-.14,.43],[.03,.1,.03],[Math.PI,0,0],!1);let c=[u3(t,.3,.74,.46,.085,.66,n,r),u3(t,-.3,.74,.46,.085,.66,n,r),u3(t,.3,.74,-.52,.095,.66,r,r),u3(t,-.3,.74,-.52,.095,.66,r,r)],l=J(t,[0,1.22,-.92],[.7,0,0]);q(l,G.cyl,n,[0,.25,0],[.11,.62,.1]),q(l,G.cone,i,[0,.62,0],[.1,.3,.09]);let u={root:e,rig:t,head:s,tail:l,legs:c,kind:`wolf`,height:2.15,radius:.88};return l3(u,.42),u.update=function(e,t,n){n&&(this.phase+=e*8.2);let r=Math.sin(this.phase);Math.cos(this.phase);let i=+!!n;this.legs[0].rotation.x=r*.58*i,this.legs[1].rotation.x=-r*.58*i,this.legs[2].rotation.x=-r*.58*i,this.legs[3].rotation.x=r*.58*i,this.rig.position.y=n?Math.abs(Math.cos(this.phase))*.07:Math.sin(t*1.8+this.phase)*.015,this.tail.rotation.z=Math.sin(t*4+this.phase)*.35,this.tail.rotation.x=.7+Math.sin(t*2.2)*.12,this.head.rotation.x=n?Math.sin(t*5)*.04:Math.sin(t*1.3+this.phase)*.05;let a=0,o=0;if(this.attack>0){this.attack-=e;let t=1-Math.max(0,this.attack)/this.attackDur;a=Math.sin(t*Math.PI),this.rig.position.z=a*.42,this.rig.rotation.x=-a*.12,this.head.rotation.x=-a*.35,this.attack<=0&&(this.rig.position.z=0,this.rig.rotation.x=0)}this.hit>0?(this.hit-=e,o=Math.sin(this.hit/.22*Math.PI)*.13,this.rig.rotation.z=o):this.attack<=0&&(this.rig.rotation.z=0)},u}function f3(){let e=new V,t=new V;e.add(t);let n=K(6111280,{rough:.95}),r=K(3876894,{rough:.95}),i=K(8806474,{rough:.95}),a=K(0xf0e3c2,{rough:.5}),o=K(1774866),s=K(0xff7a3c,{emissive:0xff5a1f,emissiveIntensity:2});q(t,G.sphere,n,[0,1.02,-.05],[.66,.64,1.02]),q(t,G.sphere,i,[0,.98,.58],[.62,.6,.5]),q(t,r4(.25,.55,.7,6),r,[0,1.47,-.08],[1,1,.55],[Math.PI/2,0,0]);for(let e=0;e<6;e++){let n=.68-e*.27;q(t,G.cone,r,[0,1.58+Math.sin(e)*.03,n],[.11,.34-e*.022,.1],[-.3,0,0])}let c=J(t,[0,1.07,1.02]);q(c,G.sphere,n,[0,0,0],[.46,.44,.46]),q(c,G.cyl,i,[0,-.08,.42],[.24,.27,.24],[Math.PI/2,0,0]),q(c,G.cyl,r,[0,-.08,.57],[.16,.035,.16],[Math.PI/2,0,0]);for(let e of[-.3,.3])q(c,G.cone,a,[e,.08,.34],[.07,.4,.07],[-.9,0,e>0?-.45:.45]),q(c,G.sphereLow,s,[e*.55,.16,.37],[.058,.05,.04],[0,0,0],!1),q(c,G.cone,r,[e*.9,.38,-.05],[.13,.25,.08],[-.3,0,e>0?-.35:.35]);q(c,G.box,o,[0,-.2,.42],[.24,.05,.18]);let l=[u3(t,.4,.62,.55,.12,.58,r,o),u3(t,-.4,.62,.55,.12,.58,r,o),u3(t,.4,.62,-.58,.125,.58,r,o),u3(t,-.4,.62,-.58,.125,.58,r,o)],u=J(t,[0,1.2,-1.05],[.5,0,0]);q(u,G.cyl,r,[0,.12,0],[.045,.3,.045]),q(u,G.cone,r,[0,.32,0],[.075,.2,.075]);let d={root:e,rig:t,head:c,tail:u,legs:l,kind:`boar`,height:2.3,radius:1.02};return l3(d,.5),d.update=function(e,t,n){n&&(this.phase+=e*7);let r=Math.sin(this.phase),i=+!!n;if(this.legs[0].rotation.x=r*.5*i,this.legs[1].rotation.x=-r*.5*i,this.legs[2].rotation.x=-r*.5*i,this.legs[3].rotation.x=r*.5*i,this.rig.position.y=n?Math.abs(Math.cos(this.phase))*.055:Math.sin(t*1.6+this.phase)*.015,this.tail.rotation.z=Math.sin(t*5+this.phase)*.45,this.head.rotation.x=n?Math.sin(t*4.5)*.03:Math.sin(t*1.1+this.phase)*.04,this.attack>0){this.attack-=e;let t=1-Math.max(0,this.attack)/this.attackDur,n=Math.sin(t*Math.PI);this.rig.position.z=n*.42,this.head.rotation.x=n*.55,this.attack<=0&&(this.rig.position.z=0,this.head.rotation.x=0)}this.hit>0?(this.hit-=e,this.rig.rotation.z=Math.sin(this.hit/.22*Math.PI)*.1):this.rig.rotation.z=0},d}function p3(){let e=new V,t=new V;e.add(t);let n=K(7445836,{rough:.9}),r=K(5207607,{rough:.92}),i=K(6044711,{rough:.92}),a=K(8142124,{rough:.94}),o=K(5913637,{rough:.9}),s=K(0xece2c8),c=K(1446928),l=K(0xffd34e,{emissive:0xffb21f,emissiveIntensity:2}),u=u3(t,.17,.66,0,.095,.6,r,c),d=u3(t,-.17,.66,0,.095,.6,r,c);q(t,G.sphere,i,[0,.66,0],[.3,.2,.24]),q(t,r4(.22,.3,.2,6),a,[0,.52,0],[1,1,.8]);let f=J(t,[0,.82,.02]);q(f,G.sphere,i,[0,.24,0],[.38,.4,.3]),q(f,G.box,n,[0,.42,.21],[.34,.24,.12]),q(f,G.cyl,a,[0,.02,0],[.31,.08,.26]);let p=J(f,[0,.8,.04]);q(p,G.sphere,n,[0,0,0],[.3,.28,.28]);for(let e of[-.36,.36])q(p,G.cone,n,[e,.08,-.02],[.11,.34,.055],[0,0,e>0?-1.25:1.25]);q(p,G.cone,r,[0,-.04,.3],[.055,.2,.06],[1.45,0,0],!1);for(let e of[-.115,.115])q(p,G.sphereLow,l,[e,.055,.245],[.07,.055,.04],[0,0,0],!1),q(p,G.box,c,[e,.055,.275],[.024,.07,.02],[0,0,0],!1),q(p,G.box,a,[e,.14,.235],[.13,.035,.04],[0,0,e>0?.3:-.3],!1);q(p,G.box,c,[0,-.13,.25],[.21,.06,.05],[0,0,0],!1);for(let e of[-.075,.075])q(p,G.cone,s,[e,-.11,.275],[.025,.085,.025],[0,0,e>0?-.2:.2],!1);let m=J(f,[.36,.46,0]),h=J(f,[-.36,.46,0]);for(let e of[m,h])q(e,G.cyl,r,[0,-.24,0],[.085,.48,.085]),q(e,G.cyl,i,[0,-.32,0],[.095,.12,.095]),q(e,G.sphereLow,n,[0,-.52,0],[.105,.105,.1]),q(e,G.cone,n,[.08,-.56,.02],[.03,.13,.03],[0,0,-2.1],!1),q(e,G.cone,n,[-.08,-.56,.02],[.03,.13,.03],[0,0,2.1],!1);let g=J(m,[0,-.56,0],[-.25,0,0]);q(g,G.cyl,o,[0,-.35,0],[.06,.9,.065]),q(g,G.ico,o,[0,-.82,0],[.17,.22,.17]),q(g,G.cone,o,[0,-.99,0],[.07,.2,.07],[Math.PI,0,0]),q(g,G.cone,o,[.15,-.8,0],[.055,.18,.055],[0,0,-1.2]),q(g,G.cyl,a,[0,-.04,0],[.072,.08,.072]),q(f,G.cyl,a,[.18,.34,.2],[.04,.6,.04],[0,0,-.7],!1);let _={root:e,rig:t,body:f,head:p,armR:m,armL:h,legR:u,legL:d,weapon:g,kind:`goblin`,height:1.95,radius:.78};return l3(_,.5),_.update=function(e,t,n){n&&(this.phase+=e*9.5);let r=Math.sin(this.phase),i=+!!n;this.legR.rotation.x=r*.68*i,this.legL.rotation.x=-r*.68*i;let a=-.3+r*.35*i,o=.1-r*.4*i,s=n?.14:.04+Math.sin(t*1.7+this.phase)*.03,c=n?r*.1*i:Math.sin(t*.9+this.phase)*.08;this.rig.position.y=n?Math.abs(Math.cos(this.phase))*.06:Math.sin(t*2+this.phase)*.012;let l=0;if(this.attack>0){this.attack-=e;let t=1-Math.max(0,this.attack)/this.attackDur;if(t<.4){let e=t/.4;a=-.3-e*2.1,c=-.4*e}else{let e=1-(1-(t-.4)/.6)**2.2;a=-2.4+e*2.2,c=-.4+e*.95,s+=.15*e}this.rig.position.z=Math.sin(t*Math.PI)*.22,this.attack<=0&&(this.rig.position.z=0)}this.attack<=0&&(this.rig.position.z=0),this.hit>0&&(this.hit-=e,l=Math.sin(this.hit/.22*Math.PI)*.12),this.armR.rotation.set(a,0,.15),this.armL.rotation.set(o,0,-.1),this.body.rotation.set(s,c,l),this.head.rotation.y=n?Math.sin(t*3)*.06:Math.sin(t*.8+this.phase)*.2},_}function m3(e={}){var t,n,r,i;let a=new V,o=new V;a.add(o);let s=K((t=e.bone)==null?0xe4dfcf:t,{rough:.8}),c=K(0xb8b19f,{rough:.9}),l=K(6049865,{rough:.6,metal:.5}),u=K((n=e.cloth)==null?3484485:n,{rough:.95,side:2}),d=K(855053),f=K((r=e.eye)==null?6478079:r,{emissive:(i=e.eye)==null?4244735:i,emissiveIntensity:2.6}),p=J(o,[.18,.94,0]),m=J(o,[-.18,.94,0]);for(let e of[p,m])q(e,G.cyl,c,[0,-.33,0],[.055,.62,.055]),q(e,G.sphereLow,s,[0,-.04,0],[.085,.08,.085]),q(e,G.sphereLow,s,[0,-.66,0],[.075,.075,.075]),q(e,G.box,c,[0,-.88,.08],[.2,.1,.36]);let h=J(o,[0,.98,0]);q(h,G.box,c,[0,0,0],[.4,.17,.24]),q(h,G.box,u,[.13,-.18,.13],[.23,.46,.04],[.06,0,-.1]),q(h,G.box,u,[-.13,-.2,.12],[.22,.42,.04],[.08,0,.12]),q(h,G.box,u,[0,-.26,-.14],[.44,.5,.04],[-.1,0,0]),q(h,G.cyl,s,[0,.34,-.02],[.055,.68,.055]);for(let e=0;e<4;e++)q(h,G.torus,s,[0,.24+e*.125,.03],[.25-Math.abs(e-1.2)*.035,.16+e*.01,.26],[Math.PI/2,0,0]);q(h,G.box,s,[0,.62,.17],[.56,.065,.07]),q(h,G.box,s,[0,.38,.25],[.075,.44,.055]);let g=J(h,[.42,.6,0]),_=J(h,[-.42,.6,0]);for(let e of[g,_])q(e,G.sphereLow,s,[0,0,0],[.105,.1,.105]),q(e,G.cyl,s,[0,-.24,0],[.052,.44,.052]),q(e,G.sphereLow,c,[0,-.46,0],[.07,.065,.07]),q(e,G.cyl,s,[0,-.68,0],[.048,.42,.048]),q(e,G.sphereLow,s,[0,-.9,0],[.085,.085,.075]);if(e.shield){let e=J(_,[-.14,-.58,.04],[0,0,.1]);q(e,G.cyl,l,[0,0,0],[.36,.075,.42],[0,0,Math.PI/2]),q(e,G.sphereLow,K(0xb08a4a,{metal:.65,rough:.4}),[.01,0,.03],[.1,.13,.1],[0,0,0],!1),q(e,G.box,K(0xb08a4a,{metal:.65,rough:.4}),[.01,0,.02],[.06,.56,.07],[0,0,0],!1)}let v=J(g,[0,-.92,0]);q(v,G.cyl,K(4074012),[0,.02,0],[.035,.26,.035]),q(v,G.box,l,[0,-.12,0],[.28,.055,.07]),q(v,G.box,l,[0,-.55,0],[.13,.84,.04]),q(v,G.cone4,l,[0,-1.02,0],[.09,.16,.03],[0,Math.PI/4,Math.PI]);let y=J(h,[0,.96,.02]);q(y,G.cyl,c,[0,-.2,0],[.055,.16,.055]),q(y,G.sphere,s,[0,.06,.02],[.26,.28,.26]),q(y,G.box,s,[0,-.16,.14],[.26,.14,.22],[.15,0,0]),q(y,G.box,d,[.09,.07,.25],[.09,.09,.05],[0,0,0],!1),q(y,G.box,d,[-.09,.07,.25],[.09,.09,.05],[0,0,0],!1),q(y,G.sphereLow,f,[.09,.07,.265],[.035,.04,.03],[0,0,0],!1),q(y,G.sphereLow,f,[-.09,.07,.265],[.035,.04,.03],[0,0,0],!1),q(y,G.cone,d,[0,-.05,.27],[.035,.09,.04],[1.45,0,0],!1),q(y,G.box,c,[0,-.2,.2],[.18,.06,.14]);for(let e=-2;e<=2;e++)q(y,G.box,s,[e*.034,-.16,.26],[.022,.07,.025],[0,0,0],!1);if(e.crown){let e=K(4866904,{metal:.6,rough:.4});q(y,G.cyl,e,[0,.26,0],[.285,.14,.28]);for(let t=0;t<5;t++){let n=t/5*Math.PI*2;q(y,G.cone,e,[Math.cos(n)*.25,.46,Math.sin(n)*.25],[.06,.26,.06],[0,0,-Math.cos(n)*.25])}q(y,G.box,K(9056042,{emissive:7020316,emissiveIntensity:.6}),[0,.4,.25],[.07,.24,.035],[0,0,0],!1)}let b={root:a,rig:o,body:h,head:y,armR:g,armL:_,legR:p,legL:m,weapon:v,kind:`skeleton`,height:2.4,radius:.82};return l3(b,.55),b.update=function(e,t,n){n&&(this.phase+=e*7.4);let r=Math.sin(this.phase),i=+!!n;this.legR.rotation.x=r*.62*i,this.legL.rotation.x=-r*.62*i;let a=-.18+r*.22*i,o=.05-r*.32*i,s=n?.05:.02+Math.sin(t*1.5+this.phase)*.025,c=n?r*.07*i:Math.sin(t*.7+this.phase)*.05;this.rig.position.y=n?Math.abs(Math.cos(this.phase))*.045:Math.sin(t*1.8+this.phase)*.012;let l=0;if(this.attack>0){this.attack-=e;let t=1-Math.max(0,this.attack)/this.attackDur;if(t<.38){let e=t/.38;a=-.18-e*2.15,c=-.42*e,s=-.05*e}else{let e=1-(1-(t-.38)/.62)**2.1;a=-2.33+e*2.25,c=-.42+e*.95,s=-.05+e*.24}this.rig.position.z=Math.sin(t*Math.PI)*.2}this.attack<=0&&(this.rig.position.z=0),this.hit>0&&(this.hit-=e,l=Math.sin(this.hit/.22*Math.PI)*.1),this.armR.rotation.set(a,0,.12),this.armL.rotation.set(o,0,-.1),this.body.rotation.set(s,c,l),this.head.rotation.y=Math.sin(t*.8+this.phase)*.08},b}function h3(){let e=new V,t=new V;e.add(t);let n=K(2892361,{rough:.9,transparent:!0,opacity:.93}),r=K(1643309,{rough:.92}),i=K(0xcfd0df,{rough:.6}),a=K(4998496,{rough:.35,metal:.7}),o=K(328712,{rough:1}),s=K(0xc59bff,{emissive:0xa56bff,emissiveIntensity:3}),c=J(t,[0,.2,0]);q(c,r4(.34,.06,1.2,8),n,[0,.6,0]),q(c,r4(.3,.48,.5,8),r,[0,1.3,0]);for(let e=0;e<5;e++){let t=e/5*Math.PI*2;q(c,G.cone,r,[Math.cos(t)*.24,.16,Math.sin(t)*.24],[.12,.42,.08],[Math.PI,t,0])}let l=J(t,[0,1.45,0]);q(l,G.sphere,r,[0,.28,-.02],[.48,.22,.36]);for(let e of[-.38,.38])q(l,G.box,n,[e,.1,-.06],[.26,.55,.06],[.1,0,e>0?-.2:.2]);let u=J(l,[0,.64,0]);q(u,G.sphere,r,[0,.06,-.04],[.34,.38,.34]),q(u,G.cone,r,[0,.36,-.16],[.17,.42,.17],[-.65,0,0]),q(u,G.sphere,o,[0,.02,.17],[.235,.27,.17]);for(let e of[-.09,.09])q(u,G.sphereLow,s,[e,.04,.31],[.05,.07,.035],[0,0,0],!1);let d=J(l,[.42,.32,0]),f=J(l,[-.42,.32,0]);for(let e of[d,f])q(e,G.cyl,n,[0,-.3,0],[.13,.62,.12]),q(e,G.cone,r,[0,-.6,.02],[.15,.3,.14],[Math.PI,0,0]),q(e,G.sphereLow,i,[0,-.74,.1],[.075,.09,.08]);let p=J(d,[0,-.72,0],[-.15,0,0]);q(p,G.cyl,K(3091002,{rough:.5,metal:.4}),[0,.35,0],[.045,2.25,.045]),q(p,G.box,a,[.33,1.4,0],[.85,.11,.045],[0,0,.12]),q(p,G.cone4,a,[.85,1.48,0],[.18,.42,.04],[0,0,1.1]),q(p,G.sphereLow,s,[0,1.5,.02],[.09,.09,.06],[0,0,0],!1);let m=c4(t,`#8f5dff`,[0,1.45,0],2.7,.28);c4(p,`#c59bff`,[0,1.5,0],.7,.6);let h={root:e,rig:t,body:l,head:u,armR:d,armL:f,lower:c,scythe:p,aura:m,kind:`wraith`,height:2.7,radius:.9};return l3(h,.6),h.update=function(e,t,n){let r=t+this.phase;this.rig.position.y=.12+Math.sin(r*2.1)*.12,this.lower.rotation.z=Math.sin(r*1.4)*.05,this.body.rotation.y=Math.sin(r*.8)*.12+(n?Math.sin(r*3)*.1:0),this.head.rotation.x=Math.sin(r*1.3)*.06,this.armL.rotation.set(.1+Math.sin(r*1.7)*.12,0,-.3);let i=-.25+Math.sin(r*1.5)*.08;if(this.armR.rotation.z=.22,this.aura.material.opacity=.22+Math.sin(r*2.4)*.07,this.attack>0){this.attack-=e;let t=1-Math.max(0,this.attack)/this.attackDur,n=Math.sin(t*Math.PI);i=t<.45?-.25-t/.45*2:-2.25+(t-.45)/.55*2.5,this.rig.position.z=n*.3,this.rig.rotation.x=-n*.08}this.attack<=0&&(this.rig.position.z=0,this.rig.rotation.x=0),this.armR.rotation.x=i,this.hit>0?(this.hit-=e,this.rig.rotation.z=Math.sin(this.hit/.22*Math.PI)*.15):this.attack<=0&&(this.rig.rotation.z=0)},h}function g3(){let e=new V,t=new V;e.add(t);let n=K(7302516,{rough:.98}),r=K(4868176,{rough:.98}),i=K(9144464,{rough:.96}),a=K(5140284,{rough:1}),o=K(0xb687ff,{emissive:9262591,emissiveIntensity:2.2,rough:.4}),s=K(0xd4b2ff,{emissive:0xa56bff,emissiveIntensity:2.8}),c=J(t,[.38,1.06,0]),l=J(t,[-.38,1.06,0]);for(let e of[c,l])q(e,G.ico,r,[0,-.28,0],[.36,.46,.38]),q(e,G.ico,n,[0,-.78,.06],[.42,.32,.5]),q(e,G.box,r,[0,-1.02,.12],[.6,.2,.76]);let u=J(t,[0,1.42,0]);q(u,G.ico1,n,[0,.52,0],[.88,.82,.66]),q(u,G.ico,r,[0,.15,.05],[.6,.4,.5]),q(u,G.box,i,[0,.68,.55],[.62,.5,.14],[.08,0,0]),q(u,G.box,o,[0,.74,.635],[.1,.32,.03],[0,0,.2],!1),q(u,G.box,o,[.13,.61,.63],[.22,.075,.03],[0,0,-.5],!1),q(u,G.box,o,[-.13,.61,.63],[.22,.075,.03],[0,0,.5],!1),q(u,G.ico,a,[.42,.95,.12],[.3,.15,.3]),q(u,G.ico,a,[-.55,1.06,-.05],[.26,.14,.26]),q(u,G.ico,a,[.1,.2,-.4],[.45,.3,.25]);let d=J(u,[.95,.82,0]),f=J(u,[-.95,.82,0]);q(u,G.ico,r,[1.02,.92,0],[.52,.45,.5]),q(u,G.ico,r,[-1.02,.92,0],[.52,.45,.5]);for(let e of[d,f])q(e,G.ico,n,[0,-.34,.04],[.4,.52,.4]),q(e,G.ico,i,[0,-.9,.12],[.37,.46,.38]),q(e,G.ico1,n,[0,-1.42,.22],[.5,.42,.5]),q(e,G.box,o,[0,-.84,.47],[.12,.16,.035],[.1,0,.3],!1);let p=J(u,[0,1.45,.16]);q(p,G.ico,r,[0,0,0],[.38,.35,.36]),q(p,G.box,i,[0,.06,.3],[.5,.22,.14],[.12,0,0]);for(let e of[-.13,.13])q(p,G.box,s,[e,.05,.37],[.1,.055,.04],[.12,0,e>0?-.15:.15],!1);for(let e=-1;e<=1;e++)q(u,G.octa,o,[e*.32,1.32-Math.abs(e)*.15,-.3],[.15,.42,.15],[-.35,0,e*-.25]);e.scale.setScalar(1.02);let m={root:e,rig:t,body:u,head:p,armR:d,armL:f,legR:c,legL:l,kind:`golem`,height:3.75,radius:1.3};return l3(m,.85),m.update=function(e,t,n){n&&(this.phase+=e*4.2);let r=Math.sin(this.phase),i=+!!n;this.legR.rotation.x=r*.42*i,this.legL.rotation.x=-r*.42*i,this.rig.position.y=n?Math.abs(Math.cos(this.phase))*.06:Math.sin(t*1.2+this.phase)*.02,this.rig.rotation.z=n?Math.cos(this.phase)*.035*i:0;let a=-.1+r*.25*i,o=-.1-r*.25*i;this.body.rotation.y=n?r*.06*i:Math.sin(t*.6+this.phase)*.04;let s=n?.05:Math.sin(t*1.1+this.phase)*.015;if(this.attack>0){this.attack-=e;let t=1-Math.max(0,this.attack)/this.attackDur;if(t<.5){let e=t/.5;a=-.1-e*2.3,o=-.1-e*2.3,s=-.12*e}else{let e=(t-.5)/.5,n=e*e;a=-2.4+n*2.1,o=-2.4+n*2.1,s=-.12+n*.5}this.rig.position.z=Math.sin(t*Math.PI)*.28}this.attack<=0&&(this.rig.position.z=0),this.armR.rotation.set(a,0,.2),this.armL.rotation.set(o,0,-.2),this.body.rotation.x=s,this.hit>0?(this.hit-=e,this.rig.rotation.x=-Math.sin(this.hit/.22*Math.PI)*.07):this.rig.rotation.x=0},m}function _3(){let e=new V,t=new V;e.add(t);let n=K(2891339,{rough:.28,metal:.45,emissive:3874170,emissiveIntensity:.45}),r=K(4927878,{rough:.2,metal:.35,emissive:6500809,emissiveIntensity:.55}),i=K(4998739,{rough:.98}),a=K(0xdc9cff,{emissive:0xb45cff,emissiveIntensity:2.6,rough:.3}),o=K(9426943,{emissive:5941759,emissiveIntensity:2.2,rough:.3});q(t,G.dodeca,i,[0,.34,0],[1.15,.55,1.1]);for(let[e,n,r,a]of[[-.85,.25,.3,.5],[.8,.22,-.35,.56],[.3,.2,.8,.45],[-.4,.24,-.7,.5],[.9,.18,.6,.34]])q(t,G.ico,n>.22?i:K(3946306,{rough:1}),[e,n,r],[a,a*.8,a],[Math.random(),Math.random(),Math.random()]);let s=q(t,G.octa,n,[0,1.85,0],[.68,1.62,.68]);q(t,G.octa,r,[.05,1.8,.33],[.28,1.25,.2]);for(let[e,n,i,a,o,s,c]of[[-.72,.95,.12,.3,.95,.3,.38],[.7,1.02,-.15,.32,1.02,.3,-.42],[.18,.82,-.66,.27,.8,.26,-.15],[-.3,.7,.62,.22,.68,.22,.2]])q(t,G.octa,r,[e,n,i],[a,o,s],[c*.4,0,c]);for(let e=0;e<4;e++){let n=1.25+e*.38,r=.52-Math.abs(e-1.5)*.11;q(t,G.box,e%2?o:a,[0,n,.43-Math.abs(e-1.5)*.09],[r,.065,.06],[0,0,e%2?.18:-.18],!1)}q(t,G.box,a,[.28,1.8,.16],[.055,.56,.05],[0,.4,.3],!1),q(t,G.box,o,[-.27,1.72,.16],[.055,.44,.05],[0,-.4,-.28],!1);let c=[];for(let e=0;e<4;e++){let n=q(t,G.octa,e%2?a:r,[0,0,0],[.16,.36,.16]);c.push({mesh:n,phase:e*1.57,radius:1.35+e%2*.3,y:1.2+e*.4,speed:.8+e*.15})}let l=new ac({map:T2(`#c58cff`),transparent:!0,opacity:.72,blending:2,depthWrite:!1,side:2}),u=new Cc(new pd(4.6,4.6),l);u.rotation.x=-Math.PI/2,u.position.y=.08,e.add(u);let d=c4(t,`#9b5cff`,[0,1.9,0],4.8,.35);c4(t,`#d59cff`,[0,2.9,0],1.5,.6);let f={root:e,rig:t,core:s,circle:u,circleMat:l,aura:d,shards:c,rune:a,runeBlue:o,kind:`metin`,height:4,radius:1.75,stationary:!0};return l3(f,1),f.update=function(e,t,n){let r=t+this.phase;this.rig.position.y=Math.sin(r*1.1)*.06,this.rig.rotation.y=Math.sin(r*.4)*.08,this.circle.rotation.z+=e*.25,this.circleMat.opacity=.55+Math.sin(r*2.2)*.16,this.aura.material.opacity=.26+Math.sin(r*2.6)*.1;for(let e of this.shards){let t=r*e.speed+e.phase;e.mesh.position.set(Math.cos(t)*e.radius,e.y+Math.sin(r*1.8+e.phase)*.25,Math.sin(t)*e.radius),e.mesh.rotation.y=t*1.7,e.mesh.rotation.x=t*.6}let i=.45+Math.sin(r*2.4)*.12;this.core.material.emissiveIntensity=i,this.rune.emissiveIntensity=2.1+Math.sin(r*3.1)*.6,this.runeBlue.emissiveIntensity=1.9+Math.cos(r*2.7)*.5,this.hit>0?(this.hit-=e,this.rig.rotation.z=Math.sin(this.hit/.22*Math.PI)*.07):this.rig.rotation.z=0},f}function v3(){let e=new V,t=new V;e.add(t);let n=K(3091005,{rough:.55,metal:.25}),r=K(4996963,{rough:.5,metal:.3}),i=K(3878222,{rough:.65}),a=K(0xa6f06a,{emissive:7330106,emissiveIntensity:1.8,rough:.35}),o=K(0xffe066,{emissive:0xffb21f,emissiveIntensity:2.4,rough:.25}),s=K(0xe9e2c8,{rough:.5}),c=J(t,[0,.92,-.55]);q(c,G.sphere,i,[0,0,0],[.62,.52,.82]),q(c,G.sphere,n,[0,.08,-.18],[.56,.44,.68]);for(let e=0;e<3;e++)q(c,G.box,a,[0,.43-e*.05,-.1-e*.26],[.28-e*.05,.06,.1],[.12,0,0],!1);q(c,G.cone,r,[0,.18,-.86],[.2,.44,.2],[-1.35,0,0]);let l=J(t,[0,.82,.12]);q(l,G.sphere,n,[0,.05,0],[.48,.38,.54]),q(l,G.sphere,r,[0,0,.28],[.36,.3,.36]);let u=J(l,[0,-.02,.58]);q(u,G.sphere,r,[0,0,0],[.3,.24,.3]);for(let[e,t,n]of[[.13,.1,.25],[-.13,.1,.25],[.2,.04,.21],[-.2,.04,.21],[.07,.16,.22],[-.07,.16,.22]])q(u,G.sphereLow,o,[e,t,n],[.055,.055,.04],[0,0,0],!1);let d=[];for(let e of[-1,1]){let t=J(u,[e*.14,-.16,.2]);q(t,G.cone,s,[0,-.12,.06],[.07,.32,.07],[1.1,0,e*.3]),q(t,G.sphereLow,a,[0,-.26,.16],[.045,.06,.045],[0,0,0],!1),d.push(t)}c4(t,`#a6f06a`,[0,.7,.55],1.2,.3);let f=[];for(let e of[-1,1])for(let a=0;a<4;a++){let o=.34-a*.24,s=J(t,[e*.34,.64,o],[0,e*(.25-a*.15),0]);q(s,G.sphereLow,r,[0,0,0],[.11,.11,.11]),q(s,G.cyl6,n,[e*.32,.2,0],[.06,.78,.06],[0,0,+-e]),q(s,G.sphereLow,r,[e*.6,.42,0],[.1,.1,.1]),q(s,G.cyl6,i,[e*.84,.02,0],[.05,.86,.05],[0,0,Math.PI+e*.58]),q(s,G.cone,n,[e*1.07,-.36,0],[.055,.2,.055],[0,0,Math.PI+e*.58]),s.userData.side=e,s.userData.idx=a,f.push(s)}let p={root:e,rig:t,body:l,head:u,abdomen:c,legs:f,fangs:d,kind:`spider`,height:1.85,radius:.85};return l3(p,.4),p.update=function(e,t,n){let r=t+this.phase;n&&(this.phase+=e*15.5);let i=n?1:.28;for(let e of this.legs){let t=e.userData.idx,n=this.phase+t*1.55+(e.userData.side>0?Math.PI:0);e.rotation.z=Math.sin(n)*.2*i+(t<2&&this.attack>0?.3:0),e.rotation.y=e.userData.side*(.25-t*.15)+Math.cos(n)*.12*i}if(this.rig.position.y=n?Math.abs(Math.sin(this.phase*2))*.04:Math.sin(r*2.2)*.035,this.abdomen.rotation.x=Math.sin(r*1.8)*.06,this.abdomen.scale.setScalar(1+Math.sin(r*2.6)*.025),this.body.rotation.x=Math.sin(r*1.5)*.03,this.attack>0){this.attack-=e;let t=1-Math.max(0,this.attack)/this.attackDur,n=Math.sin(t*Math.PI);this.head.rotation.x=-.25*n;for(let e of this.fangs)e.rotation.x=-.5*n;this.rig.position.z=n*.35}else{this.head.rotation.x=0;for(let e of this.fangs)e.rotation.x=0;this.rig.position.z=0}this.hit>0?(this.hit-=e,this.rig.rotation.z=Math.sin(this.hit/.22*Math.PI)*.14):this.rig.rotation.z=0},p}function y3(){let e=new V,t=new V;e.add(t);let n=K(0xc08b63,{rough:.85}),r=K(4864554,{rough:.9}),i=K(3089949,{rough:.92}),a=K(5913386,{rough:.95}),o=K(3881514,{rough:.95}),s=K(9383976,{rough:.9}),c=K(0xb9c2cc,{rough:.35,metal:.75}),l=K(1315086,{rough:.8}),u=K(0xffe08a,{emissive:0xffb347,emissiveIntensity:1.8,rough:.4}),d=u3(t,.17,.92,0,.105,.86,i,l),f=u3(t,-.17,.92,0,.105,.86,i,l);for(let e of[d,f])q(e,G.cyl,r,[0,-.62,0],[.115,.22,.12]);q(t,G.sphere,r,[0,.95,0],[.32,.22,.25]),q(t,r4(.26,.34,.24,7),a,[0,.78,0],[1,1,.8]);let p=J(t,[0,1.02,.02]);q(p,r4(.38,.3,.62,7),r,[0,.32,0],[1,1,.72]),q(p,G.box,i,[0,.24,.2],[.46,.48,.1]),q(p,G.box,s,[0,.05,0],[.56,.11,.44]),q(p,G.box,c,[.12,.05,.225],[.12,.1,.04],[0,0,0],!1),q(p,G.box,i,[0,.35,.22],[.11,.8,.05],[0,0,.55]),q(p,G.sphere,o,[0,.6,-.1],[.48,.22,.34]),q(p,G.box,s,[.05,.62,.22],[.32,.14,.08],[0,0,-.2]),q(p,G.box,s,[.24,.46,.14],[.12,.38,.06],[.1,0,-.25]);let m=J(p,[.4,.56,0]),h=J(p,[-.4,.56,0]);for(let e of[m,h])q(e,G.sphere,r,[0,0,0],[.15,.15,.15]),q(e,G.cyl,a,[0,-.24,0],[.105,.42,.105]),q(e,G.cyl,i,[0,-.42,0],[.115,.16,.115]),q(e,G.sphereLow,n,[0,-.56,0],[.105,.11,.1]);q(h,G.sphere,i,[-.06,.02,0],[.21,.17,.21]);let g=J(m,[0,-.6,0],[-.2,0,0]);q(g,G.cyl,i,[0,0,0],[.045,.26,.045]),q(g,G.box,c,[0,-.1,0],[.26,.06,.09]),q(g,G.box,c,[0,-.52,0],[.12,.82,.045]),q(g,G.cone4,c,[0,-.98,0],[.085,.18,.04],[0,Math.PI/4,Math.PI]);let _=J(p,[0,.86,.02]);q(_,G.cyl,n,[0,-.16,0],[.105,.16,.105]),q(_,G.sphere,n,[0,.05,.02],[.29,.3,.28]),q(_,G.sphere,o,[0,.1,-.06],[.35,.35,.35]),q(_,G.cone,o,[0,.34,-.2],[.17,.44,.17],[-.72,0,0]),q(_,G.torus,o,[0,.1,.07],[.305,.31,.25],[.12,0,0]),q(_,G.box,a,[0,-.08,.235],[.4,.2,.14],[.1,0,0]);for(let e of[-.1,.1])q(_,G.sphereLow,u,[e,.07,.275],[.055,.04,.035],[0,0,0],!1);q(_,G.box,i,[0,.16,.29],[.5,.035,.04],[0,0,0],!1);let v={root:e,rig:t,body:p,head:_,armR:m,armL:h,legR:d,legL:f,weapon:g,kind:`bandit`,height:2.1,radius:.86};return l3(v,.48),v.update=function(e,t,n){n&&(this.phase+=e*9);let r=Math.sin(this.phase),i=+!!n;this.legR.rotation.x=r*.64*i,this.legL.rotation.x=-r*.64*i;let a=-.22+r*.3*i,o=.08-r*.38*i,s=n?.1:.03+Math.sin(t*1.6+this.phase)*.03,c=n?r*.09*i:Math.sin(t*.85+this.phase)*.07;this.rig.position.y=n?Math.abs(Math.cos(this.phase))*.055:Math.sin(t*2+this.phase)*.012;let l=0;if(this.attack>0){this.attack-=e;let t=1-Math.max(0,this.attack)/this.attackDur;if(t<.4){let e=t/.4;a=-.22-e*2,c=-.38*e}else{let e=1-(1-(t-.4)/.6)**2.2;a=-2.22+e*2.25,c=-.38+e*.92,s+=.18*e}this.rig.position.z=Math.sin(t*Math.PI)*.24,this.attack<=0&&(this.rig.position.z=0)}else this.rig.position.z=0;this.hit>0&&(this.hit-=e,l=Math.sin(this.hit/.22*Math.PI)*.12),this.armR.rotation.set(a,0,.15),this.armL.rotation.set(o,0,-.12),this.body.rotation.set(s,c,l),this.head.rotation.y=n?Math.sin(t*3)*.05:Math.sin(t*.8+this.phase)*.18},v}function b3(){let e=new V,t=new V;e.add(t);let n=K(6060613,{rough:.7}),r=K(4151091,{rough:.75}),i=K(0xa3ad72,{rough:.75}),a=K(8361296,{rough:.7}),o=K(0xc8e86a,{emissive:9427274,emissiveIntensity:1.2,rough:.45}),s=K(0xffd95c,{emissive:0xffb21f,emissiveIntensity:1.6,rough:.3}),c=K(920842,{rough:.4}),l=K(1710100,{rough:.8}),u=J(t,[0,.84,0]);q(u,G.sphere,n,[0,0,-.08],[.92,.68,1.08]),q(u,G.sphere,i,[0,-.22,.24],[.74,.45,.8]),q(u,G.sphere,r,[0,.12,-.42],[.78,.58,.74]),[[.55,.36,-.3,.11],[-.52,.34,-.18,.1],[.38,.42,-.62,.12],[-.4,.4,-.58,.09],[.62,.2,-.55,.1],[-.62,.18,-.44,.11],[.15,.48,-.72,.1],[-.2,.46,-.2,.08]].forEach(([e,t,n,r],i)=>{q(u,G.sphereLow,i%3==0?o:a,[e,t,n],[r,r*.8,r],[0,0,0],!1)});let d=J(u,[0,.18,.68]);q(d,G.sphere,n,[0,0,0],[.72,.5,.6]),q(d,G.sphere,r,[0,.14,.2],[.56,.34,.42]);for(let e of[-1,1]){let t=J(d,[e*.36,.38,.12]);q(t,G.sphere,r,[0,0,0],[.26,.24,.26]),q(t,G.sphere,s,[0,.08,.14],[.17,.17,.15],[0,0,0],!1),q(t,G.box,c,[0,.08,.28],[.045,.19,.05],[0,0,0],!1)}q(d,G.box,l,[0,-.1,.58],[.86,.07,.08],[.1,0,0]),q(d,G.box,K(8337978,{rough:.85}),[0,-.16,.52],[.6,.09,.12],[.15,0,0],!1);let f=J(u,[0,-.1,.66]);q(f,G.sphere,i,[0,-.12,0],[.48,.38,.4],[0,0,0],!1);let p=J(t,[.74,.56,-.4]),m=J(t,[-.74,.56,-.4]);for(let[e,t]of[[p,1],[m,-1]])q(e,G.sphere,r,[t*.16,.05,.12],[.36,.3,.46]),q(e,G.cyl6,n,[t*.32,-.26,.22],[.12,.6,.13],[.9,0,t*-.55]),q(e,G.sphereLow,r,[t*.46,-.5,.56],[.26,.09,.34]);let h=J(u,[.46,-.36,.42]),g=J(u,[-.46,-.36,.42]);for(let[e,t]of[[h,1],[g,-1]])q(e,G.cyl6,r,[t*.14,-.34,.12],[.1,.7,.11],[.22,0,t*-.28]),q(e,G.sphereLow,n,[t*.2,-.7,.28],[.2,.09,.28]);c4(t,`#b8e86a`,[0,.6,.7],1.6,.2);let _={root:e,rig:t,body:u,head:d,throat:f,armR:h,armL:g,legR:p,legL:m,kind:`toad`,height:2.05,radius:1};return l3(_,.62),_.update=function(e,t,n){let r=t+this.phase;n&&(this.phase+=e*5.2);let i=Math.sin(this.phase),a=+!!n;this.legR.rotation.x=i*.45*a,this.legL.rotation.x=-i*.45*a,this.rig.position.y=n?Math.abs(Math.sin(this.phase))*.12*a:Math.sin(r*1.8)*.02,this.rig.rotation.z=n?Math.sin(this.phase)*.05*a:0;let o=1+Math.sin(r*2.7)*.12;if(this.throat.scale.set(o,.9+Math.sin(r*2.7)*.16,o),this.head.rotation.x=Math.sin(r*1.5)*.04,this.armR.rotation.x=Math.sin(r*1.9)*.06,this.armL.rotation.x=-Math.sin(r*1.9)*.06,this.attack>0){this.attack-=e;let t=1-Math.max(0,this.attack)/this.attackDur;if(t<.35){let e=t/.35;this.rig.position.y-=e*.12,this.rig.position.z=-e*.12,this.throat.scale.set(1.3,1.35,1.3)}else{let e=(t-.35)/.65,n=Math.sin(e*Math.PI);this.rig.position.z=n*.62,this.rig.position.y+=n*.3,this.head.rotation.x=-.28*n,this.throat.scale.set(1.4-e*.4,1.2-e*.3,1.4-e*.4)}}else this.rig.position.z=0,this.head.rotation.x=0;this.hit>0?(this.hit-=e,this.rig.rotation.x=Math.sin(this.hit/.22*Math.PI)*.12):this.rig.rotation.x=0},_}function x3(){let e=new V,t=new V;e.add(t);let n=new ef({color:0xe8ffe6,emissive:0x9dff9c,emissiveIntensity:2.6,roughness:.2,flatShading:!0}),r=new ac({color:0xa4ffb0,transparent:!0,opacity:.26,blending:2,depthWrite:!1,side:2}),i=K(9429920,{emissive:6281594,emissiveIntensity:1.2,rough:.5,transparent:!0,opacity:.75}),a=K(2046508,{rough:.8}),o=q(t,G.sphere,n,[0,1.45,0],[.26,.26,.26],[0,0,0],!1),s=q(t,G.ico1,r,[0,1.45,0],[.62,.68,.62],[0,0,0],!1),c=[];for(let e=0;e<3;e++){let n=e/3*Math.PI*2,r=J(t,[Math.cos(n)*.22,1.18,Math.sin(n)*.22]);q(r,G.cone,i,[0,-.34,0],[.16,.78,.16],[Math.PI+Math.sin(n)*.3,0,Math.cos(n)*.3],!1),c.push(r)}let l=[];for(let e=0;e<5;e++){let r=q(t,G.sphereLow,n,[0,1.45,0],[.065,.065,.065],[0,0,0],!1);l.push({mesh:r,a:e/5*Math.PI*2,r:.7+e%2*.24,sp:1.5+e*.23,y:1.35+e%3*.18})}let u=c4(t,`#9dffa8`,[0,1.45,0],4.2,.36);c4(t,`#75d98a`,[0,.2,0],2.2,.18);for(let e of[-1,1])q(t,G.sphereLow,a,[e*.095,1.48,.235],[.055,.075,.04],[0,0,0],!1);q(t,G.box,a,[0,1.36,.24],[.12,.025,.03],[0,0,0],!1);let d={root:e,rig:t,core:o,shell:s,tails:c,sparks:l,aura:u,coreMat:n,kind:`wisp`,height:2.35,radius:.8};return l3(d,.5),d.update=function(e,t,n){let r=t+this.phase;this.rig.position.y=.16+Math.sin(r*2)*.14,this.core.scale.setScalar(.26+Math.sin(r*5.2)*.035),this.shell.rotation.y+=e*.8,this.shell.rotation.x=Math.sin(r*.7)*.2,this.shell.scale.set(.58+Math.sin(r*3.1)*.05,.66+Math.cos(r*2.6)*.06,.58+Math.sin(r*3.1)*.05);let i=4+Math.sin(r*4.2)*.4;this.aura.scale.set(i,i,1);for(let e of this.sparks){let t=r*e.sp+e.a;e.mesh.position.set(Math.cos(t)*e.r,e.y+Math.sin(r*2.3+e.a)*.24,Math.sin(t)*e.r)}for(let e=0;e<this.tails.length;e++){let t=this.tails[e];t.rotation.y=r*2.2+e*1.6,t.scale.y=.85+Math.sin(r*4+e)*.2}if(this.attack>0){this.attack-=e;let t=1-Math.max(0,this.attack)/this.attackDur,n=Math.sin(t*Math.PI);this.rig.position.z=n*.45,this.rig.scale.setScalar(1+n*.28),this.rig.rotation.x=-n*.2}else this.rig.position.z=0,this.rig.scale.setScalar(1),this.rig.rotation.x=0;this.hit>0?(this.hit-=e,this.rig.rotation.z=Math.sin(this.hit/.22*Math.PI)*.25):this.rig.rotation.z=0},d}function S3(){let e=new V,t=new V;e.add(t);let n=K(3024676,{rough:.95}),r=K(4864819,{rough:.92,metal:.15}),i=new ef({color:0xffb347,emissive:0xff6a1f,emissiveIntensity:2.4,roughness:.35,flatShading:!0}),a=new ef({color:0xff9a3c,emissive:0xff5a1a,emissiveIntensity:2,roughness:.5,transparent:!0,opacity:.88,flatShading:!0}),o=K(0xfff0a0,{emissive:0xffd35a,emissiveIntensity:3,rough:.2}),s=J(t,[0,1.4,0]);q(s,G.sphere,i,[0,0,0],[.42,.5,.42]);let c=[];for(let[e,t,i,a]of[[.5,.25,.15,.3],[-.46,.38,-.2,.27],[.18,-.42,.38,.24],[-.3,-.28,-.45,.26],[.1,.52,-.36,.22],[-.52,-.02,.34,.2]]){let o=q(s,G.dodeca,c.length%2?r:n,[e,t,i],[a,a*.8,a],[e,t,i]);c.push({mesh:o,bx:e,by:t,bz:i,ph:c.length*1.3})}let l=[];for(let e=0;e<5;e++){let t=e/5*Math.PI*2,n=q(s,G.cone,a,[Math.cos(t)*.2,.42+e%2*.12,Math.sin(t)*.2],[.16,.56+e%3*.12,.16],[Math.sin(t)*.32,0,-Math.cos(t)*.32],!1);l.push(n)}let u=q(s,G.cone,i,[0,.72,0],[.2,.58,.2],[0,0,0],!1),d=J(s,[.56,.14,0]),f=J(s,[-.56,.14,0]);for(let[e,t]of[[d,1],[f,-1]]){q(e,G.sphere,n,[t*.1,.04,0],[.24,.22,.24]),q(e,G.ico,r,[t*.24,.16,0],[.22,.16,.22],[.2,t,.1]);let a=J(e,[t*.18,-.22,.12],[.4,0,t*-.35]);q(a,G.cone,i,[0,-.32,0],[.18,.72,.18],[Math.PI,0,0],!1),q(a,G.sphereLow,i,[0,-.68,0],[.16,.18,.16],[0,0,0],!1)}for(let e of[-1,1])q(s,G.sphereLow,o,[e*.15,.1,.4],[.07,.075,.05],[0,0,0],!1);q(s,G.sphereLow,i,[0,-.06,.43],[.055,.09,.04],[0,0,0],!1);let p=c4(t,`#ff8a3c`,[0,1.45,0],4.6,.3);c4(t,`#ffd36a`,[0,1.45,.1],1.8,.45);let m={root:e,rig:t,body:s,armR:d,armL:f,chunks:c,crown:l,spike:u,aura:p,kind:`ember`,height:2.5,radius:.92};return l3(m,.55),m.update=function(e,t,n){let r=t+this.phase;this.rig.position.y=.18+Math.sin(r*2.3)*.13,this.rig.rotation.y=n?Math.sin(r*5)*.08:Math.sin(r*.9)*.1,this.body.rotation.z=Math.sin(r*1.7)*.04,this.spike.scale.set(.2,.5+Math.sin(r*6.5)*.12,.2);for(let e=0;e<this.crown.length;e++)this.crown[e].scale.y=(.56+e%3*.12)*(.82+.3*Math.abs(Math.sin(r*5.5+e*1.7)));for(let t of this.chunks){let n=r*.9+t.ph;t.mesh.position.set(t.bx*Math.cos(n)-t.bz*Math.sin(n),t.by+Math.sin(r*2.4+t.ph)*.1,t.bx*Math.sin(n)+t.bz*Math.cos(n)),t.mesh.rotation.x+=e*.6,t.mesh.rotation.y+=e*.4}let i=4.4+Math.sin(r*5.1)*.5;if(this.aura.scale.set(i,i*1.08,1),this.armR.rotation.set(Math.sin(r*2.1)*.12,0,.35),this.armL.rotation.set(-Math.sin(r*2.1)*.12,0,-.35),this.attack>0){this.attack-=e;let t=1-Math.max(0,this.attack)/this.attackDur,n=Math.sin(t*Math.PI);this.rig.position.z=n*.42,this.armR.rotation.x=-1.4*n,this.armL.rotation.x=-1.4*n,this.rig.scale.setScalar(1+n*.14)}else this.rig.position.z=0,this.rig.scale.setScalar(1);this.hit>0?(this.hit-=e,this.rig.rotation.z=Math.sin(this.hit/.22*Math.PI)*.16):this.rig.rotation.z=0},m}function C3(){let e=new V,t=new V;e.add(t);let n=K(3813420,{rough:.96}),r=K(2367004,{rough:.97}),i=K(6047290,{rough:.93}),a=new ef({color:0xffa23e,emissive:0xff5a1a,emissiveIntensity:2.6,roughness:.4,flatShading:!0}),o=new ef({color:0xff7a2c,emissive:0xff3d12,emissiveIntensity:2.2,roughness:.45,flatShading:!0,transparent:!0,opacity:.92}),s=K(0xfff2a8,{emissive:0xffd35a,emissiveIntensity:3.2,rough:.2}),c=K(1840660,{rough:.55,metal:.2}),l=J(t,[.46,1.55,0]),u=J(t,[-.46,1.55,0]);for(let e of[l,u])q(e,G.ico,r,[0,-.34,.02],[.4,.46,.42]),q(e,G.ico,n,[0,-.98,.06],[.36,.42,.38]),q(e,G.box,r,[0,-1.36,.16],[.66,.28,.86]),q(e,G.box,a,[0,-.66,.33],[.42,.08,.08],[.2,0,0],!1),q(e,G.cone,r,[0,-1.24,.62],[.09,.3,.09],[1.25,0,0]),q(e,G.cone,r,[-.24,-1.24,.58],[.08,.26,.08],[1.25,0,.2]),q(e,G.cone,r,[.24,-1.24,.58],[.08,.26,.08],[1.25,0,-.2]);let d=J(t,[0,1.78,0]);q(d,G.box,r,[0,.06,0],[1.14,.42,.76]),q(d,G.ico1,n,[0,.82,0],[.96,.86,.72]),q(d,G.ico,i,[0,.95,.48],[.62,.56,.24]);for(let[e,t,n,r,i,o,s,c,l]of[[0,.94,.7,.14,.48,.05,0,0,.25],[-.2,.7,.68,.34,.08,.05,0,0,.55],[.26,1.12,.66,.3,.07,.05,0,0,-.42],[.1,.46,.63,.1,.36,.05,0,0,-.2],[-.52,.92,.42,.08,.38,.05,0,0,.3]])q(d,G.box,a,[e,t,n],[r,i,o],[s,c,l],!1);q(d,G.sphere,a,[0,.86,.62],[.26,.32,.16],[0,0,0],!1);let f=c4(d,`#ff8a3c`,[0,.86,.8],2.8,.5),p=J(d,[1.06,.98,0]),m=J(d,[-1.06,.98,0]),h=[];for(let[e,t]of[[p,1],[m,-1]]){q(d,G.ico,r,[t*.98,1.08,0],[.62,.56,.6]),q(d,G.cone,r,[t*1.18,1.56,-.08],[.24,.72,.24],[.1,0,t*-.5]),q(e,G.ico,n,[t*.14,-.42,.04],[.42,.56,.44]),q(e,G.ico1,i,[t*.2,-1.02,.14],[.44,.52,.46]);let o=J(e,[t*.24,-1.55,.24]);q(o,G.dodeca,r,[0,0,0],[.56,.46,.56]);for(let e=-1;e<=1;e++)q(o,G.box,a,[e*.24,.02,.42],[.12,.34,.12],[.15,0,0],!1);q(o,G.sphereLow,a,[0,-.1,.28],[.26,.16,.24],[0,0,0],!1),q(e,G.box,a,[t*.2,-.56,.36],[.12,.5,.08],[.1,0,.2],!1),q(e,G.box,a,[t*.24,-1.16,.52],[.2,.1,.08],[0,0,-.3],!1)}let g=J(d,[0,1.72,.12]);q(g,G.ico,r,[0,0,0],[.42,.36,.4]),q(g,G.box,i,[0,.08,.32],[.58,.26,.18],[.12,0,0]);for(let e of[-1,1])q(g,G.cone,c,[e*.42,.16,.04],[.16,.86,.16],[.2,0,e*-.95]),q(g,G.cone,c,[e*.26,.46,-.12],[.12,.56,.12],[-.4,0,e*-.25]),q(g,G.box,s,[e*.16,.04,.36],[.14,.07,.05],[.1,0,e*-.18],!1);q(g,G.box,r,[0,-.18,.26],[.46,.14,.28]);for(let e=-2;e<=2;e++)q(g,G.cone,a,[e*.09,-.14,.38],[.035,.18,.035],[Math.PI,0,0],!1);for(let e=-2;e<=2;e++){let t=q(d,G.cone,o,[e*.24,1.5+(2-Math.abs(e))*.14,-.26],[.2,.8+(2-Math.abs(e))*.16,.2],[-.25,0,e*.18],!1);h.push(t)}let _=c4(t,`#ff7a36`,[0,2.2,.3],6.8,.2);c4(d,`#ffb347`,[0,.86,.9],1.6,.45);let v={root:e,rig:t,body:d,head:g,armR:p,armL:m,legR:l,legL:u,flames:h,heartGlow:f,aura:_,kind:`titan`,height:4.7,radius:1.35};return l3(v,.78),v.update=function(e,t,n){let r=t+this.phase;n&&(this.phase+=e*4.2);let i=Math.sin(this.phase),a=+!!n;this.legR.rotation.x=i*.4*a,this.legL.rotation.x=-i*.4*a,this.rig.position.y=n?Math.abs(Math.cos(this.phase))*.09:Math.sin(r*1.2)*.025,this.rig.rotation.z=n?Math.cos(this.phase)*.03*a:0;let o=-.12+i*.24*a,s=-.12-i*.24*a;this.body.rotation.y=n?i*.05*a:Math.sin(r*.6)*.04;let c=n?.05:Math.sin(r*1.1)*.015,l=2.5+Math.sin(r*4.4)*.5;this.heartGlow.scale.set(l,l,1);let u=6.4+Math.sin(r*3.2)*.6;this.aura.scale.set(u,u,1);for(let e=0;e<this.flames.length;e++)this.flames[e].scale.y=(.8+(2-Math.abs(e-2))*.16)*(.82+.3*Math.abs(Math.sin(r*5.3+e*1.4))),this.flames[e].rotation.z=e*.18+Math.sin(r*3.6+e)*.08;if(this.attack>0){this.attack-=e;let t=1-Math.max(0,this.attack)/this.attackDur;if(t<.42){let e=t/.42,n=e*e;o=-.12-n*2.4,s=-.12-n*2.4,c=-.14*n}else{let e=1-(1-(t-.42)/.58)**2.4;o=-2.52+e*2.35,s=-2.52+e*2.35,c=-.14+e*.52}this.rig.position.z=Math.sin(t*Math.PI)*.34}else this.rig.position.z=0;this.armR.rotation.set(o,0,.2),this.armL.rotation.set(s,0,-.2),this.body.rotation.x=c,this.hit>0?(this.hit-=e,this.rig.rotation.x=-Math.sin(this.hit/.22*Math.PI)*.06):this.rig.rotation.x=0},v}var w3={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},T3=([e,t,n])=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(t).forEach(e=>{t[e]!=null&&r.setAttribute(e,String(t[e]))}),n!=null&&n.length&&n.forEach(e=>{let t=T3(e);r.appendChild(t)}),r},E3=(e,t={})=>T3([`svg`,{...w3,...t},e]),e6=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},t6=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},n6=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},r6=e=>{let t=n6(e);return t.charAt(0).toUpperCase()+t.slice(1)},i6=e=>typeof e==`string`?e.split(` `).filter(Boolean):!e||!e.class?[]:e.class&&typeof e.class==`string`?e.class.split(` `).filter(Boolean):e.class&&Array.isArray(e.class)?e.class.filter(Boolean):[],a6=(e,{nameAttr:t,icons:n,attrs:r})=>{var i;let a=e.getAttribute(t);if(a==null)return;let o=n[r6(a)];if(!o)return console.warn(`${e.outerHTML} icon name was not found in the provided icons object.`);let s=(e=>Array.from(e.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}))(e),c=t6(s)||t6(r)?{}:{"aria-hidden":`true`},l={...w3,"data-lucide":a,...c,...r,...s},u=i6(s),d=i6(r),f=e6(`lucide`,`lucide-${a}`,...u,...d);f&&Object.assign(l,{class:f});let p=E3(o,l);return(i=e.parentNode)==null?void 0:i.replaceChild(p,e)},o6=[[`path`,{d:`M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2`}]],s6=[[`path`,{d:`M12 6v16`}],[`path`,{d:`m19 13 2-1a9 9 0 0 1-18 0l2 1`}],[`path`,{d:`M9 11h6`}],[`circle`,{cx:`12`,cy:`4`,r:`2`}]],c6=[[`path`,{d:`M7 10H6a4 4 0 0 1-4-4 1 1 0 0 1 1-1h4`}],[`path`,{d:`M7 5a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1 7 7 0 0 1-7 7H8a1 1 0 0 1-1-1z`}],[`path`,{d:`M9 12v5`}],[`path`,{d:`M15 12v5`}],[`path`,{d:`M5 20a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3 1 1 0 0 1-1 1H6a1 1 0 0 1-1-1`}]],l6=[[`path`,{d:`M12 5v14`}],[`path`,{d:`m19 12-7 7-7-7`}]],u6=[[`path`,{d:`m12 19-7-7 7-7`}],[`path`,{d:`M19 12H5`}]],d6=[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],f6=[[`path`,{d:`m5 12 7-7 7 7`}],[`path`,{d:`M12 19V5`}]],p6=[[`path`,{d:`m14 12-8.381 8.38a1 1 0 0 1-3.001-3L11 9`}],[`path`,{d:`M15 15.5a.5.5 0 0 0 .5.5A6.5 6.5 0 0 0 22 9.5a.5.5 0 0 0-.5-.5h-1.672a2 2 0 0 1-1.414-.586l-5.062-5.062a1.205 1.205 0 0 0-1.704 0L9.352 5.648a1.205 1.205 0 0 0 0 1.704l5.062 5.062A2 2 0 0 1 15 13.828z`}]],m6=[[`path`,{d:`M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z`}],[`path`,{d:`M8 10h8`}],[`path`,{d:`M8 18h8`}],[`path`,{d:`M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6`}],[`path`,{d:`M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2`}]],h6=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M4.929 4.929 19.07 19.071`}]],g6=[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`}]],_6=[[`path`,{d:`M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z`}]],v6=[[`path`,{d:`M12 5v16`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`}]],y6=[[`path`,{d:`M17 3h4v4`}],[`path`,{d:`M18.575 11.082a13 13 0 0 1 1.048 9.027 1.17 1.17 0 0 1-1.914.597L14 17`}],[`path`,{d:`M7 10 3.29 6.29a1.17 1.17 0 0 1 .6-1.91 13 13 0 0 1 9.03 1.05`}],[`path`,{d:`M7 14a1.7 1.7 0 0 0-1.207.5l-2.646 2.646A.5.5 0 0 0 3.5 18H5a1 1 0 0 1 1 1v1.5a.5.5 0 0 0 .854.354L9.5 18.207A1.7 1.7 0 0 0 10 17v-2a1 1 0 0 0-1-1z`}],[`path`,{d:`M9.707 14.293 21 3`}]],b6=[[`path`,{d:`M12 18V5`}],[`path`,{d:`M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4`}],[`path`,{d:`M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294`}],[`path`,{d:`M17.996 5.125a4 4 0 0 1 2.526 5.77`}],[`path`,{d:`M18 18a4 4 0 0 0 2-7.465`}],[`path`,{d:`M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517`}],[`path`,{d:`M6 18a4 4 0 0 1-2-7.465`}],[`path`,{d:`M6.004 5.125a4 4 0 0 0-2.526 5.77`}]],x6=[[`path`,{d:`M10 5V3`}],[`path`,{d:`M14 5V3`}],[`path`,{d:`M15 21v-3a3 3 0 0 0-6 0v3`}],[`path`,{d:`M18 3v8`}],[`path`,{d:`M18 5H6`}],[`path`,{d:`M22 11H2`}],[`path`,{d:`M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9`}],[`path`,{d:`M6 3v8`}]],S6=[[`path`,{d:`M20 6 9 17l-5-5`}]],C6=[[`path`,{d:`m6 9 6 6 6-6`}]],w6=[[`path`,{d:`m15 18-6-6 6-6`}]],T6=[[`path`,{d:`m9 18 6-6-6-6`}]],E6=[[`path`,{d:`m6 17 5-5-5-5`}],[`path`,{d:`m13 17 5-5-5-5`}]],eb=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`m16 9-5.5 5.5L8 12`}]],tb=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8`}],[`path`,{d:`M12 18V6`}]],nb=[[`circle`,{cx:`12`,cy:`12`,r:`1`}],[`circle`,{cx:`12`,cy:`12`,r:`10`}]],rb=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`}]],ib=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M8 12h8`}]],ab=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M8 12h8`}],[`path`,{d:`M12 8v8`}]],ob=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5`}],[`path`,{d:`M12 17h.01`}]],sb=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`m15 9-6 6`}],[`path`,{d:`m9 9 6 6`}]],cb=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 6v6l4 2`}]],lb=[[`path`,{d:`M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242`}],[`path`,{d:`M16 17H7`}],[`path`,{d:`M17 21H9`}]],ub=[[`path`,{d:`M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973`}],[`path`,{d:`m13 12-3 5h4l-3 5`}]],db=[[`path`,{d:`M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242`}],[`path`,{d:`M16 14v6`}],[`path`,{d:`M8 14v6`}],[`path`,{d:`M12 16v6`}]],fb=[[`path`,{d:`M12 2v2`}],[`path`,{d:`m4.93 4.93 1.41 1.41`}],[`path`,{d:`M20 12h2`}],[`path`,{d:`m19.07 4.93-1.41 1.41`}],[`path`,{d:`M15.947 12.65a4 4 0 0 0-5.925-4.128`}],[`path`,{d:`M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6`}]],pb=[[`path`,{d:`M13.744 17.736a6 6 0 1 1-7.48-7.48`}],[`path`,{d:`M15 6h1v4`}],[`path`,{d:`m6.134 14.768.866-.5 2 3.464`}],[`circle`,{cx:`16`,cy:`8`,r:`6`}]],mb=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z`}]],hb=[[`path`,{d:`M12 20v2`}],[`path`,{d:`M12 2v2`}],[`path`,{d:`M17 20v2`}],[`path`,{d:`M17 2v2`}],[`path`,{d:`M2 12h2`}],[`path`,{d:`M2 17h2`}],[`path`,{d:`M2 7h2`}],[`path`,{d:`M20 12h2`}],[`path`,{d:`M20 17h2`}],[`path`,{d:`M20 7h2`}],[`path`,{d:`M7 20v2`}],[`path`,{d:`M7 2v2`}],[`rect`,{x:`4`,y:`4`,width:`16`,height:`16`,rx:`2`}],[`rect`,{x:`8`,y:`8`,width:`8`,height:`8`,rx:`1`}]],gb=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`line`,{x1:`22`,x2:`18`,y1:`12`,y2:`12`}],[`line`,{x1:`6`,x2:`2`,y1:`12`,y2:`12`}],[`line`,{x1:`12`,x2:`12`,y1:`6`,y2:`2`}],[`line`,{x1:`12`,x2:`12`,y1:`22`,y2:`18`}]],_b=[[`path`,{d:`M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z`}],[`path`,{d:`M5 21h14`}]],vb=[[`path`,{d:`M12 15V3`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}],[`path`,{d:`m7 10 5 5 5-5`}]],yb=[[`path`,{d:`M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7`}]],bb=[[`path`,{d:`M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05`}],[`path`,{d:`M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97`}]],xb=[[`path`,{d:`M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z`}],[`path`,{d:`m2.5 21.5 1.4-1.4`}],[`path`,{d:`m20.1 3.9 1.4-1.4`}],[`path`,{d:`M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z`}],[`path`,{d:`m9.6 14.4 4.8-4.8`}]],Sb=[[`path`,{d:`M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0`}],[`path`,{d:`M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4`}]],Cb=[[`path`,{d:`M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49`}],[`path`,{d:`M14.084 14.158a3 3 0 0 1-4.242-4.242`}],[`path`,{d:`M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`}],[`path`,{d:`m2 2 20 20`}]],wb=[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}]],Tb=[[`path`,{d:`M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z`}],[`path`,{d:`M16 8 2 22`}],[`path`,{d:`M17.488 15H9`}]],Eb=[[`path`,{d:`M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6`}],[`path`,{d:`M18 12v.5`}],[`path`,{d:`M16 17.93a9.77 9.77 0 0 1 0-11.86`}],[`path`,{d:`M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33`}],[`path`,{d:`M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4`}],[`path`,{d:`m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98`}]],e8=[[`path`,{d:`m17.586 11.414-5.93 5.93a1 1 0 0 1-8-8l3.137-3.137a.707.707 0 0 1 1.207.5V10`}],[`path`,{d:`M20.414 8.586 22 7`}],[`circle`,{cx:`19`,cy:`10`,r:`2`}]],t8=[[`path`,{d:`M4 11h1`}],[`path`,{d:`M8 15a2 2 0 0 1-4 0V3a1 1 0 0 1 1-1h.5C14 2 20 9 20 18v4`}],[`circle`,{cx:`18`,cy:`18`,r:`2`}]],n8=[[`path`,{d:`M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4`}]],r8=[[`path`,{d:`M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 1 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C8 4.5 11 2 12 2`}],[`path`,{d:`m5 22 14-4`}],[`path`,{d:`m5 18 14 4`}]],i8=[[`path`,{d:`M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2`}],[`path`,{d:`M6.453 15h11.094`}],[`path`,{d:`M8.5 2h7`}]],a8=[[`path`,{d:`M10 2v6.292a7 7 0 1 0 4 0V2`}],[`path`,{d:`M5 15h14`}],[`path`,{d:`M8.5 2h7`}]],o8=[[`path`,{d:`M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0`}],[`path`,{d:`M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0`}],[`path`,{d:`M16 17h4`}],[`path`,{d:`M4 13h4`}]],s8=[[`path`,{d:`M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z`}]],c8=[[`path`,{d:`m12 14 4-4`}],[`path`,{d:`M3.34 19a10 10 0 1 1 17.32 0`}]],l8=[[`path`,{d:`M10.5 3 8 9l4 13 4-13-2.5-6`}],[`path`,{d:`M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z`}],[`path`,{d:`M2 9h20`}]],u8=[[`path`,{d:`m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381`}],[`path`,{d:`m16 16 6-6`}],[`path`,{d:`m21.5 10.5-8-8`}],[`path`,{d:`m8 8 6-6`}],[`path`,{d:`m8.5 7.5 8 8`}]],d8=[[`path`,{d:`M15 10v1`}],[`path`,{d:`M7.528 20.472a1.6 1.6 0 0 1 2.277 0l1.057 1.056a1.6 1.6 0 0 0 2.276 0l1.057-1.056a1.6 1.6 0 0 1 2.277 0l1.114 1.114a1.4 1.4 0 0 0 2.414-1V10a8 8 0 0 0-16 0v10.586a1.4 1.4 0 0 0 2.414 1z`}],[`path`,{d:`M9 10v1`}]],f8=[[`path`,{d:`M12 7v14`}],[`path`,{d:`M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8`}],[`path`,{d:`M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5`}],[`rect`,{x:`3`,y:`7`,width:`18`,height:`4`,rx:`1`}]],p8=[[`path`,{d:`m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9`}],[`path`,{d:`m18 15 4-4`}],[`path`,{d:`m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5`}]],m8=[[`path`,{d:`M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2`}],[`path`,{d:`M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2`}],[`path`,{d:`M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8`}],[`path`,{d:`M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15`}]],h8=[[`path`,{d:`M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5`}],[`path`,{d:`M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27`}]],g8=[[`path`,{d:`M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5`}]],_8=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 16v-4`}],[`path`,{d:`M12 8h.01`}]],v8=[[`path`,{d:`M10 8h.01`}],[`path`,{d:`M12 12h.01`}],[`path`,{d:`M14 8h.01`}],[`path`,{d:`M16 12h.01`}],[`path`,{d:`M18 8h.01`}],[`path`,{d:`M6 8h.01`}],[`path`,{d:`M7 16h10`}],[`path`,{d:`M8 12h.01`}],[`rect`,{width:`20`,height:`16`,x:`2`,y:`4`,rx:`2`}]],y8=[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`}]],b8=[[`path`,{d:`M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20`}],[`path`,{d:`M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13`}]],x8=[[`path`,{d:`M13 5h8`}],[`path`,{d:`M13 12h8`}],[`path`,{d:`M13 19h8`}],[`path`,{d:`m3 17 2 2 4-4`}],[`path`,{d:`m3 7 2 2 4-4`}]],S8=[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`}],[`path`,{d:`M7 11V7a5 5 0 0 1 9.9-1`}]],C8=[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`}]],w8=[[`path`,{d:`m16 17 5-5-5-5`}],[`path`,{d:`M21 12H9`}],[`path`,{d:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`}]],T8=[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`}],[`circle`,{cx:`12`,cy:`10`,r:`3`}]],E8=[[`path`,{d:`M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z`}],[`path`,{d:`M15 5.764v15`}],[`path`,{d:`M9 3.236v15`}]],ex=[[`path`,{d:`M8 3H5a2 2 0 0 0-2 2v3`}],[`path`,{d:`M21 8V5a2 2 0 0 0-2-2h-3`}],[`path`,{d:`M3 16v3a2 2 0 0 0 2 2h3`}],[`path`,{d:`M16 21h3a2 2 0 0 0 2-2v-3`}]],tx=[[`path`,{d:`M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15`}],[`path`,{d:`M11 12 5.12 2.2`}],[`path`,{d:`m13 12 5.88-9.8`}],[`path`,{d:`M8 7h8`}],[`circle`,{cx:`12`,cy:`17`,r:`5`}],[`path`,{d:`M12 18v-2h-.5`}]],nx=[[`path`,{d:`M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z`}],[`path`,{d:`M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14`}],[`path`,{d:`M8 6v8`}]],rx=[[`path`,{d:`M4 5h16`}],[`path`,{d:`M4 12h16`}],[`path`,{d:`M4 19h16`}]],ix=[[`path`,{d:`M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`}]],ax=[[`path`,{d:`M12 13v8`}],[`path`,{d:`M12 3v3`}],[`path`,{d:`M18.172 6a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z`}]],ox=[[`path`,{d:`M8 3v3a2 2 0 0 1-2 2H3`}],[`path`,{d:`M21 8h-3a2 2 0 0 1-2-2V3`}],[`path`,{d:`M3 16h3a2 2 0 0 1 2 2v3`}],[`path`,{d:`M16 21v-3a2 2 0 0 1 2-2h3`}]],sx=[[`path`,{d:`M5 12h14`}]],cx=[[`path`,{d:`M18 5h4`}],[`path`,{d:`M20 3v4`}],[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`}]],lx=[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`}]],ux=[[`path`,{d:`M14 4.1 12 6`}],[`path`,{d:`m5.1 8-2.9-.8`}],[`path`,{d:`m6 12-1.9 2`}],[`path`,{d:`M7.2 2.2 8 5.1`}],[`path`,{d:`M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z`}]],dx=[[`path`,{d:`M12 2v20`}],[`path`,{d:`m15 19-3 3-3-3`}],[`path`,{d:`m19 9 3 3-3 3`}],[`path`,{d:`M2 12h20`}],[`path`,{d:`m5 9-3 3 3 3`}],[`path`,{d:`m9 5 3-3 3 3`}]],fx=[[`path`,{d:`M20.341 6.484A10 10 0 0 1 10.266 21.85`}],[`path`,{d:`M3.659 17.516A10 10 0 0 1 13.74 2.152`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}],[`circle`,{cx:`19`,cy:`5`,r:`2`}],[`circle`,{cx:`5`,cy:`19`,r:`2`}]],px=[[`path`,{d:`M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z`}],[`path`,{d:`M12 22V12`}],[`polyline`,{points:`3.29 7 12 12 20.71 7`}],[`path`,{d:`m7.5 4.27 9 5.15`}]],mx=[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`}]],hx=[[`circle`,{cx:`11`,cy:`4`,r:`2`}],[`circle`,{cx:`18`,cy:`8`,r:`2`}],[`circle`,{cx:`20`,cy:`16`,r:`2`}],[`path`,{d:`M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z`}]],gx=[[`path`,{d:`m14 13-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999`}],[`path`,{d:`M15.973 4.027A13 13 0 0 0 5.902 2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024`}],[`path`,{d:`M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069`}],[`path`,{d:`M18.352 3.352a1.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z`}]],_x=[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`}]],vx=[[`path`,{d:`M5 12h14`}],[`path`,{d:`M12 5v14`}]],yx=[[`path`,{d:`M16.247 7.761a6 6 0 0 1 0 8.478`}],[`path`,{d:`M19.075 4.933a10 10 0 0 1 0 14.134`}],[`path`,{d:`M4.925 19.067a10 10 0 0 1 0-14.134`}],[`path`,{d:`M7.753 16.239a6 6 0 0 1 0-8.478`}],[`circle`,{cx:`12`,cy:`12`,r:`2`}]],bx=[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}]],xx=[[`path`,{d:`M15 12h-5`}],[`path`,{d:`M15 8h-5`}],[`path`,{d:`M19 17V5a2 2 0 0 0-2-2H4`}],[`path`,{d:`M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3`}]],Sx=[[`path`,{d:`M19 17V5a2 2 0 0 0-2-2H4`}],[`path`,{d:`M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3`}]],Cx=[[`path`,{d:`m21 21-4.34-4.34`}],[`circle`,{cx:`11`,cy:`11`,r:`8`}]],wx=[[`path`,{d:`M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z`}],[`path`,{d:`M20.7 3.3 9.34 14.66`}]],Tx=[[`rect`,{width:`20`,height:`8`,x:`2`,y:`2`,rx:`2`,ry:`2`}],[`rect`,{width:`20`,height:`8`,x:`2`,y:`14`,rx:`2`,ry:`2`}],[`line`,{x1:`6`,x2:`6.01`,y1:`6`,y2:`6`}],[`line`,{x1:`6`,x2:`6.01`,y1:`18`,y2:`18`}]],Ex=[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}]],e5=[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`}],[`path`,{d:`m9 12 2 2 4-4`}]],t5=[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`}],[`path`,{d:`M12 8v4`}],[`path`,{d:`M12 16h.01`}]],n5=[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`}],[`path`,{d:`M9 12h6`}],[`path`,{d:`M12 9v6`}]],r5=[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`}]],i5=[[`path`,{d:`M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23`}]],a5=[[`path`,{d:`m12.5 17-.5-1-.5 1z`}],[`path`,{d:`M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z`}],[`circle`,{cx:`15`,cy:`12`,r:`1`}],[`circle`,{cx:`9`,cy:`12`,r:`1`}]],o5=[[`path`,{d:`M10 5H3`}],[`path`,{d:`M12 19H3`}],[`path`,{d:`M14 3v4`}],[`path`,{d:`M16 17v4`}],[`path`,{d:`M21 12h-9`}],[`path`,{d:`M21 19h-5`}],[`path`,{d:`M21 5h-7`}],[`path`,{d:`M8 10v4`}],[`path`,{d:`M8 12H3`}]],s5=[[`rect`,{x:`6`,y:`2`,width:`12`,height:`20`,rx:`2`,ry:`2`}],[`path`,{d:`M12 18h.01`}]],c5=[[`path`,{d:`m10 20-1.25-2.5L6 18`}],[`path`,{d:`M10 4 8.75 6.5 6 6`}],[`path`,{d:`m14 20 1.25-2.5L18 18`}],[`path`,{d:`m14 4 1.25 2.5L18 6`}],[`path`,{d:`m17 21-3-6h-4`}],[`path`,{d:`m17 3-3 6 1.5 3`}],[`path`,{d:`M2 12h6.5L10 9`}],[`path`,{d:`m20 10-1.5 2 1.5 2`}],[`path`,{d:`M22 12h-6.5L14 15`}],[`path`,{d:`m4 10 1.5 2L4 14`}],[`path`,{d:`m7 21 3-6-1.5-3`}],[`path`,{d:`m7 3 3 6h4`}]],l5=[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`}]],u5=[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`}],[`path`,{d:`M20 2v4`}],[`path`,{d:`M22 4h-4`}],[`circle`,{cx:`4`,cy:`20`,r:`2`}]],d5=[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`}]],f5=[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z`}]],p5=[[`path`,{d:`M11 2v2`}],[`path`,{d:`M5 2v2`}],[`path`,{d:`M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1`}],[`path`,{d:`M8 15a6 6 0 0 0 12 0v-3`}],[`circle`,{cx:`20`,cy:`10`,r:`2`}]],m5=[[`path`,{d:`M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5`}],[`path`,{d:`M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244`}],[`path`,{d:`M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05`}]],h5=[[`circle`,{cx:`12`,cy:`12`,r:`4`}],[`path`,{d:`M12 2v2`}],[`path`,{d:`M12 20v2`}],[`path`,{d:`m4.93 4.93 1.41 1.41`}],[`path`,{d:`m17.66 17.66 1.41 1.41`}],[`path`,{d:`M2 12h2`}],[`path`,{d:`M20 12h2`}],[`path`,{d:`m6.34 17.66-1.41 1.41`}],[`path`,{d:`m19.07 4.93-1.41 1.41`}]],g5=[[`path`,{d:`M12 3v6`}],[`path`,{d:`M16 17a4 4 0 0 0-8 0`}],[`path`,{d:`m19.07 9.93-1.41 1.41`}],[`path`,{d:`M2 17h2`}],[`path`,{d:`M20 17h2`}],[`path`,{d:`M22 21H2`}],[`path`,{d:`m4.93 9.93 1.41 1.41`}],[`path`,{d:`m9 6 3-3 3 3`}]],_5=[[`path`,{d:`M12 9V3`}],[`path`,{d:`m15 6-3 3-3-3`}],[`path`,{d:`M16 17a4 4 0 0 0-8 0`}],[`path`,{d:`m19.07 9.93-1.41 1.41`}],[`path`,{d:`M2 17h2`}],[`path`,{d:`M20 17h2`}],[`path`,{d:`M22 21H2`}],[`path`,{d:`m4.93 9.93 1.41 1.41`}]],v5=[[`path`,{d:`m11 19-6-6`}],[`path`,{d:`m5 21-2-2`}],[`path`,{d:`m8 16-4 4`}],[`path`,{d:`M9.5 17.5 20.414 6.586A2 2 0 0 0 21 5.172V3h-2.172a2 2 0 0 0-1.414.586L6.5 14.5`}]],y5=[[`path`,{d:`m13 19 6-6`}],[`path`,{d:`M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5`}],[`path`,{d:`m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586`}],[`path`,{d:`m16 16 4 4`}],[`path`,{d:`m19 21 2-2`}],[`path`,{d:`m5 14 4 4`}],[`path`,{d:`m5 21-2-2`}],[`path`,{d:`M7.5 16.5 4 20`}]],b5=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`circle`,{cx:`12`,cy:`12`,r:`6`}],[`circle`,{cx:`12`,cy:`12`,r:`2`}]],x5=[[`line`,{x1:`10`,x2:`14`,y1:`2`,y2:`2`}],[`line`,{x1:`12`,x2:`15`,y1:`14`,y2:`11`}],[`circle`,{cx:`12`,cy:`14`,r:`8`}]],S5=[[`path`,{d:`M21 4H3`}],[`path`,{d:`M18 8H6`}],[`path`,{d:`M19 12H9`}],[`path`,{d:`M16 16h-6`}],[`path`,{d:`M11 20H9`}]],C5=[[`path`,{d:`M10 11v6`}],[`path`,{d:`M14 11v6`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`}],[`path`,{d:`M3 6h18`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`}]],w5=[[`path`,{d:`m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z`}],[`path`,{d:`M12 22v-3`}]],T5=[[`path`,{d:`M16 7h6v6`}],[`path`,{d:`m22 7-8.5 8.5-5-5L2 17`}]],E5=[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`}],[`path`,{d:`M12 9v4`}],[`path`,{d:`M12 17h.01`}]],e7=[[`path`,{d:`M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2`}],[`path`,{d:`M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2`}],[`path`,{d:`M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3`}],[`path`,{d:`M4 22h16`}],[`path`,{d:`M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z`}],[`path`,{d:`M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3`}]],t7=[[`path`,{d:`m16 11 2 2 4-4`}],[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`}],[`circle`,{cx:`9`,cy:`7`,r:`4`}]],n7=[[`path`,{d:`M10 15H6a4 4 0 0 0-4 4v2`}],[`path`,{d:`m14.305 16.53.923-.382`}],[`path`,{d:`m15.228 13.852-.923-.383`}],[`path`,{d:`m16.852 12.228-.383-.923`}],[`path`,{d:`m16.852 17.772-.383.924`}],[`path`,{d:`m19.148 12.228.383-.923`}],[`path`,{d:`m19.53 18.696-.382-.924`}],[`path`,{d:`m20.772 13.852.924-.383`}],[`path`,{d:`m20.772 16.148.924.383`}],[`circle`,{cx:`18`,cy:`15`,r:`3`}],[`circle`,{cx:`9`,cy:`7`,r:`4`}]],r7=[[`circle`,{cx:`12`,cy:`8`,r:`5`}],[`path`,{d:`M20 21a8 8 0 0 0-16 0`}]],i7=[[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`}],[`circle`,{cx:`9`,cy:`7`,r:`4`}],[`line`,{x1:`17`,x2:`22`,y1:`8`,y2:`13`}],[`line`,{x1:`22`,x2:`17`,y1:`8`,y2:`13`}]],a7=[[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`}],[`path`,{d:`M16 3.128a4 4 0 0 1 0 7.744`}],[`path`,{d:`M22 21v-2a4 4 0 0 0-3-3.87`}],[`circle`,{cx:`9`,cy:`7`,r:`4`}]],o7=[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`}]],s7=[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`}]],c7=[[`path`,{d:`M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z`}],[`path`,{d:`m16.5 14.5 5-5`}],[`path`,{d:`m16.5 9.5 5 5`}]],l7=[[`path`,{d:`m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72`}],[`path`,{d:`m14 7 3 3`}],[`path`,{d:`M5 6v4`}],[`path`,{d:`M19 14v4`}],[`path`,{d:`M10 2v2`}],[`path`,{d:`M7 8H3`}],[`path`,{d:`M21 16h-4`}],[`path`,{d:`M11 3H9`}]],u7=[[`path`,{d:`M2 12q2.5 2 5 0t5 0 5 0 5 0`}],[`path`,{d:`M2 19q2.5 2 5 0t5 0 5 0 5 0`}],[`path`,{d:`M2 5q2.5 2 5 0t5 0 5 0 5 0`}]],d7=[[`path`,{d:`M12 20h.01`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`}],[`path`,{d:`M5 12.859a10 10 0 0 1 5.17-2.69`}],[`path`,{d:`M19 12.859a10 10 0 0 0-2.007-1.523`}],[`path`,{d:`M2 8.82a15 15 0 0 1 4.177-2.643`}],[`path`,{d:`M22 8.82a15 15 0 0 0-11.288-3.764`}],[`path`,{d:`m2 2 20 20`}]],f7=[[`path`,{d:`M12 20h.01`}],[`path`,{d:`M2 8.82a15 15 0 0 1 20 0`}],[`path`,{d:`M5 12.859a10 10 0 0 1 14 0`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`}]],p7=[[`path`,{d:`M12.8 19.6A2 2 0 1 0 14 16H2`}],[`path`,{d:`M17.5 8a2.5 2.5 0 1 1 2 4H2`}],[`path`,{d:`M9.8 4.4A2 2 0 1 1 11 8H2`}]],m7=[[`path`,{d:`M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z`}]],h7=[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],g7=[[`path`,{d:`M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z`}]],_7=({icons:e={},nameAttr:t=`data-lucide`,attrs:n={},root:r=document,inTemplates:i}={})=>{if(!Object.values(e).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(r===void 0)throw Error("`createIcons()` only works in a browser environment.");if(Array.from(r.querySelectorAll(`[${t}]`)).forEach(r=>a6(r,{nameAttr:t,icons:e,attrs:n})),i&&Array.from(r.querySelectorAll(`template`)).forEach(r=>_7({icons:e,nameAttr:t,attrs:n,root:r.content,inTemplates:i})),t===`data-lucide`){let t=r.querySelectorAll(`[icon-name]`);t.length>0&&(console.warn(`[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide`),Array.from(t).forEach(t=>a6(t,{nameAttr:`icon-name`,icons:e,attrs:n})))}},v7={Sword:v5,Swords:y5,Shield:r5,ShieldCheck:e5,ShieldPlus:n5,ShieldAlert:t5,WandSparkles:l7,BowArrow:y6,Flame:n8,Sparkles:u5,HeartPulse:h8,Brain:b6,Dumbbell:xb,Feather:Tb,Tornado:S5,ChevronsRight:E6,Zap:g7,Orbit:fx,Crosshair:gb,Skull:a5,CloudLightning:ub,FlameKindling:r8,FlaskConical:i8,FlaskRound:a8,Leaf:b8,Layers:y8,Bone:_6,Ear:Sb,Gem:l8,Droplet:yb,Droplets:bb,Footprints:o8,Fish:Eb,Shirt:i5,Star:f5,Crown:_b,Coins:pb,Map:E8,MapPin:T8,ScrollText:xx,BookOpen:v6,Backpack:m6,Users:a7,Settings:Ex,Volume2:s7,VolumeX:c7,Volume1:o7,LogOut:w8,Menu:rx,X:h7,ChevronDown:C6,ChevronRight:T6,ChevronLeft:w6,Check:S6,Lock:C8,Clock:cb,Compass:mb,Target:b5,Heart:g8,TrendingUp:T5,Trophy:e7,Pickaxe:gx,Hammer:p8,Anvil:c6,Store:m5,Castle:x6,TreePine:w5,Waves:u7,Anchor:s6,FishingHook:e8,FishingRod:t8,Ghost:d8,PawPrint:hx,CircleDollarSign:tb,Gift:f8,Send:wx,MessageSquare:ix,Megaphone:nx,Wrench:m7,Eye:wb,EyeOff:Cb,Ban:h6,UserX:i7,UserCheck:t7,UserCog:n7,Server:Tx,Activity:o6,Cpu:hb,Gauge:c8,Timer:x5,Play:_x,Pause:mx,Sun:h5,Sunrise:g5,Sunset:_5,Moon:lx,MoonStar:cx,CloudFog:lb,CloudRain:db,CloudSun:fb,Wind:p7,Snowflake:c5,ArrowUp:f6,ArrowDown:l6,ArrowLeft:u6,ArrowRight:d6,MousePointerClick:ux,Keyboard:v8,Info:_8,CircleAlert:rb,CircleCheck:eb,CircleX:sb,TriangleAlert:E5,Search:Cx,Filter:s8,SlidersHorizontal:o5,RotateCcw:bx,Download:vb,Trash2:C5,Unlock:S8,Radio:yx,Wifi:f7,WifiOff:d7,Sparkle:l5,CircleDot:nb,Square:d5,Maximize:ex,Minimize:ox,Hand:m8,Move:dx,Medal:tx,Milestone:ax,ListChecks:x8,Package:px,Gavel:u8,Stethoscope:p5,Scroll:Sx,Axe:p6,Bell:g6,CircleHelp:ob,CirclePlus:ab,CircleMinus:ib,Minus:sx,Plus:vx,UserRound:r7,Smartphone:s5};function y7(e=document){try{_7({icons:v7,root:e,attrs:{"stroke-width":1.9}})}catch(e){console.warn(`refreshIcons failed`,e)}}var Y=(e,t=document)=>t.querySelector(e),b7=(e,t=document)=>Array.from(t.querySelectorAll(e));function X(e){return String(e==null?``:e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function Z(e,t=``){return`<i data-lucide="${X(e)}"${t?` class="${X(t)}"`:``}></i>`}function x7(e=document){try{y7(e)}catch(e){console.warn(`refreshIcons`,e)}}function S7(e,t=``){let n=hv[typeof e==`string`?e:e==null?void 0:e.id];return n?`<span class="item-icon ${t}" style="--ic:${n.color||_v[n.rarity]||`#e6c375`}">${Z(n.icon||`package`)}</span>`:``}function Q({title:e,sub:t=``,type:n=``,icon:r=`sparkles`,duration:i=3400}){var a;let o=Y(`#toast-layer`);if(!o)return;for(;o.children.length>=5;)(a=o.firstElementChild)==null||a.remove();let s=document.createElement(`div`);s.className=`toast ${n}`.trim(),s.innerHTML=`
    <div class="toast-icon">${Z(r)}</div>
    <div><strong>${X(e)}</strong>${t?`<span class="toast-sub">${X(t)}</span>`:``}</div>`,o.appendChild(s),x7(s),setTimeout(()=>{s.classList.add(`out`),setTimeout(()=>s.remove(),320)},i)}var C7=null;function w7({title:e,sub:t=``,variant:n=``,duration:r=3200}){let i=Y(`#announce-banner`);if(!i)return;let a=Y(`#announce-title`),o=Y(`#announce-sub`);a&&(a.textContent=e||``),o&&(o.textContent=t||``),i.className=`announce-banner ${n} show`.replace(/\s+/g,` `).trim(),C7&&clearTimeout(C7),C7=setTimeout(()=>{i.classList.remove(`show`)},r)}var T7=new B,E7=new B(0,1,0),e9=new B,t9=new Sn,n9=Math.PI*2;function r9(e,t,n){let r=(t-e+Math.PI)%n9-Math.PI;return r<-Math.PI&&(r+=n9),e+r*sv(n,0,1)}function i9(e,t,n,r=!1){let i=document.getElementById(`world-labels`),a=document.createElement(`div`);return a.className=`world-label ${e}`,a.innerHTML=`<span class="wl-name">${X(t)}</span><span class="wl-sub">${X(n)}</span>${r?`<span class="wl-bar"><i></i></span>`:``}`,i&&i.appendChild(a),{el:a,nameEl:a.querySelector(`.wl-name`),subEl:a.querySelector(`.wl-sub`),barEl:a.querySelector(`.wl-bar`),fillEl:a.querySelector(`.wl-bar i`)}}var a9=xv,o9=new class{constructor(){this.ctx=null,this.enabled=!0,this.volume=.24,this.noiseBuffer=null}setEnabled(e){this.enabled=!!e,this.enabled&&this.unlock(),this.master&&(this.master.gain.value=this.enabled?this.volume:0)}unlock(){if(this.enabled)try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination)}this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{})}catch{}}tone({freq:e=440,end:t=null,type:n=`sine`,dur:r=.18,vol:i=.5,delay:a=0,attack:o=.006,curve:s=`exp`}){if(this.enabled&&(this.unlock(),this.ctx))try{let c=this.ctx.currentTime+a,l=this.ctx.createOscillator(),u=this.ctx.createGain();l.type=n,l.frequency.setValueAtTime(Math.max(20,e),c),t!=null&&(s===`exp`?l.frequency.exponentialRampToValueAtTime(Math.max(20,t),c+r):l.frequency.linearRampToValueAtTime(Math.max(20,t),c+r)),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),c+o),u.gain.exponentialRampToValueAtTime(1e-4,c+r),l.connect(u).connect(this.master),l.start(c),l.stop(c+r+.03)}catch{}}noise({dur:e=.2,vol:t=.4,delay:n=0,freq:r=900,q:i=.8,type:a=`lowpass`,endFreq:o=null}){if(this.enabled&&(this.unlock(),this.ctx))try{if(!this.noiseBuffer){let e=Math.floor(this.ctx.sampleRate*1.2);this.noiseBuffer=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let t=this.noiseBuffer.getChannelData(0);for(let n=0;n<e;n++)t[n]=Math.random()*2-1}let s=this.ctx.currentTime+n,c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer,c.loop=!0;let l=this.ctx.createBiquadFilter();l.type=a,l.frequency.setValueAtTime(r,s),o&&l.frequency.exponentialRampToValueAtTime(Math.max(40,o),s+e),l.Q.value=i;let u=this.ctx.createGain();u.gain.setValueAtTime(1e-4,s),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),s+.008),u.gain.exponentialRampToValueAtTime(1e-4,s+e),c.connect(l).connect(u).connect(this.master),c.start(s),c.stop(s+e+.03)}catch{}}ui(){this.tone({freq:620,end:760,type:`triangle`,dur:.07,vol:.22})}open(){this.tone({freq:330,end:520,type:`triangle`,dur:.14,vol:.3}),this.tone({freq:660,end:880,type:`sine`,dur:.12,vol:.16,delay:.05})}close(){this.tone({freq:480,end:300,type:`triangle`,dur:.12,vol:.24})}error(){this.tone({freq:170,end:110,type:`sawtooth`,dur:.18,vol:.24})}attack(){this.noise({dur:.12,vol:.3,freq:1800,endFreq:500,type:`bandpass`,q:1.3}),this.tone({freq:190,end:90,type:`triangle`,dur:.1,vol:.32})}hit(){this.tone({freq:150,end:55,type:`square`,dur:.11,vol:.22}),this.noise({dur:.08,vol:.38,freq:600,endFreq:180,type:`lowpass`})}crit(){this.hit(),this.tone({freq:900,end:1400,type:`triangle`,dur:.12,vol:.28,delay:.02})}fire(){this.noise({dur:.35,vol:.4,freq:1400,endFreq:240,type:`lowpass`}),this.tone({freq:260,end:110,type:`sawtooth`,dur:.28,vol:.14})}ice(){this.tone({freq:1300,end:620,type:`sine`,dur:.28,vol:.3}),this.tone({freq:1900,end:900,type:`triangle`,dur:.22,vol:.18,delay:.03}),this.noise({dur:.18,vol:.2,freq:3800,type:`highpass`})}lightning(){this.noise({dur:.18,vol:.55,freq:2800,endFreq:240,type:`bandpass`,q:.7}),this.tone({freq:90,end:45,type:`sawtooth`,dur:.26,vol:.3}),this.tone({freq:1700,end:420,type:`square`,dur:.1,vol:.1,delay:.02})}slash(){this.noise({dur:.2,vol:.42,freq:3200,endFreq:700,type:`bandpass`,q:1.6}),this.tone({freq:520,end:190,type:`sawtooth`,dur:.16,vol:.16})}arrow(){this.tone({freq:1250,end:420,type:`triangle`,dur:.11,vol:.2}),this.noise({dur:.16,vol:.18,freq:3800,endFreq:1700,type:`highpass`})}heal(){[523,659,784,1046].forEach((e,t)=>this.tone({freq:e,type:`sine`,dur:.32,vol:.2,delay:t*.07}))}buff(){[196,261,329,392].forEach((e,t)=>this.tone({freq:e,end:e*1.5,type:`sawtooth`,dur:.3,vol:.12,delay:t*.05}))}levelUp(){[392,523,659,784,1046,1318].forEach((e,t)=>{this.tone({freq:e,type:`triangle`,dur:.5,vol:.28,delay:t*.09}),this.tone({freq:e*2,type:`sine`,dur:.35,vol:.1,delay:t*.09+.02})})}coin(){this.tone({freq:1318,end:1568,type:`triangle`,dur:.08,vol:.22}),this.tone({freq:1760,type:`triangle`,dur:.12,vol:.18,delay:.06})}loot(){this.tone({freq:880,end:1320,type:`triangle`,dur:.12,vol:.22})}bite(){this.tone({freq:740,end:980,type:`sine`,dur:.1,vol:.36}),this.tone({freq:980,end:740,type:`sine`,dur:.1,vol:.3,delay:.1})}splash(){this.noise({dur:.35,vol:.3,freq:1300,endFreq:320,type:`bandpass`,q:.7})}catchFish(){[523,659,880,1174].forEach((e,t)=>this.tone({freq:e,type:`triangle`,dur:.26,vol:.25,delay:t*.08}))}quest(){[523,659,784,1046].forEach((e,t)=>this.tone({freq:e,type:`triangle`,dur:.38,vol:.24,delay:t*.1})),this.tone({freq:1568,type:`sine`,dur:.8,vol:.16,delay:.34})}death(){[330,277,220,165,110].forEach((e,t)=>this.tone({freq:e,end:e*.86,type:`sawtooth`,dur:.5,vol:.16,delay:t*.16}))}admin(){this.tone({freq:220,end:440,type:`triangle`,dur:.16,vol:.2}),this.tone({freq:660,type:`triangle`,dur:.2,vol:.18,delay:.11})}broadcast(){[659,880,1318].forEach((e,t)=>this.tone({freq:e,type:`triangle`,dur:.4,vol:.24,delay:t*.13}))}},s9=`kroniki-aetherii-accounts-v1`,c9=`kroniki-aetherii-last-nick-v1`,l9=`kroniki-aetherii-account-save-v1:`,u9=`kroniki-aetherii-guest-save-v1`,d9=/^[\p{L}\p{N} _-]{2,16}$/u;function f9(e,t){try{return localStorage.setItem(e,JSON.stringify(t)),!0}catch{return!1}}function p9(e,t){return function(e){let t=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,961987163,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,310598401,607225278,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,604807628,770255983,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,338241895,666307205,773529912,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,275423344,430227734,506948616,659060556,883997877,958139571,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2],n=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,528734635,0x5be0cd19],r=function(e){let t=[];for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);if(r<128)t.push(r);else if(r<2048)t.push(192|r>>6,128|r&63);else if(r>=55296&&r<=56319&&n+1<e.length){let i=e.charCodeAt(++n),a=65536+((r&1023)<<10)+(i&1023);t.push(240|a>>18,128|a>>12&63,128|a>>6&63,128|a&63)}else r>=55296&&r<=57343?t.push(239,191,189):t.push(224|r>>12,128|r>>6&63,128|r&63)}return t}(String(e)),i=r.length*8;for(r.push(128);r.length%64!=56;)r.push(0);let a=Math.floor(i/4294967296),o=i>>>0;r.push(a>>>24&255,a>>>16&255,a>>>8&255,a&255),r.push(o>>>24&255,o>>>16&255,o>>>8&255,o&255);let s=Array(64),c=(e,t)=>e>>>t|e<<32-t;for(let e=0;e<r.length;e+=64){for(let t=0;t<16;t++){let n=e+t*4;s[t]=(r[n]<<24|r[n+1]<<16|r[n+2]<<8|r[n+3])>>>0}for(let e=16;e<64;e++){let t=c(s[e-15],7)^c(s[e-15],18)^s[e-15]>>>3,n=c(s[e-2],17)^c(s[e-2],19)^s[e-2]>>>10;s[e]=s[e-16]+t+s[e-7]+n>>>0}let[i,a,o,l,u,d,f,p]=n;for(let e=0;e<64;e++){let n=c(u,6)^c(u,11)^c(u,25),r=u&d^~u&f,m=p+n+r+t[e]+s[e]>>>0,h=(c(i,2)^c(i,13)^c(i,22))+(i&a^i&o^a&o)>>>0;p=f,f=d,d=u,u=l+m>>>0,l=o,o=a,a=i,i=m+h>>>0}n[0]=n[0]+i>>>0,n[1]=n[1]+a>>>0,n[2]=n[2]+o>>>0,n[3]=n[3]+l>>>0,n[4]=n[4]+u>>>0,n[5]=n[5]+d>>>0,n[6]=n[6]+f>>>0,n[7]=n[7]+p>>>0}return n.map(e=>e.toString(16).padStart(8,`0`)).join(``)}(`${t}:${e}:kroniki-aetherii`)}function m9(){let e=function(e,t){try{let n=localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}}(s9,{});return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}function h9(e){return d9.test(String(e||``).trim())}function g9(){let e=m9();return Object.values(e).filter(e=>e&&typeof e.nick==`string`).sort((e,t)=>(Number(t.lastLogin)||0)-(Number(e.lastLogin)||0))}function _9(e){return{nick:e.nick,createdAt:e.createdAt,lastLogin:e.lastLogin,admin:e.nick===`Kuba`}}function v9(e){return`${l9}${String(e||``).trim().toLowerCase()}`}function y9(){try{return localStorage.getItem(c9)||``}catch{return``}}var b9,x9=`kroniki-aetherii-world-v1`,S9=Math.PI*2,C9=Y(`#game-canvas`),w9=Y(`#start-screen`),T9=Y(`#loading-screen`),E9=Y(`#hud`),eS=Y(`#nick-input`),tS=Y(`#class-cards`),nS=Y(`#class-detail`),rS=Y(`#start-summary`),iS=Y(`#btn-start`),aS=Y(`#btn-start-label`),oS=Y(`#btn-delete-save`),sS=Y(`#admin-hint`),cS=Y(`#btn-sound`),lS=Y(`#auth-screen`),uS=Y(`#auth-form`),dS=Y(`#auth-nick`),fS=Y(`#auth-password`),pS=Y(`#auth-confirm`),mS=Y(`#auth-confirm-field`),hS=Y(`#auth-msg`),gS=Y(`#auth-title`),_S=Y(`#auth-subtitle`),vS=Y(`#auth-submit-label`),yS=Y(`#auth-eye`),bS=Y(`#auth-guest`),xS=Y(`#auth-accounts`),SS=Y(`#auth-account-chips`),CS=Y(`#start-account`),wS=Y(`#start-account-nick`),TS=Y(`#btn-account-logout`),ES=Y(`#start-note`),$={active:!1,state:null,player:null,lowQuality:!1,modalOpen:!1,xpNeed:100,buffs:{warcry:0,slowT:0},cooldowns:[0,0,0,0],basicCd:0,basicAnimT:0,target:null,approachTarget:null,moveTarget:null,pendingTalk:null,autoAttack:!1,attackHeld:!1,interact:null,interactFn:null,deathPending:!1,deathT:0,worldSettings:{...fy},adminLogEntries:[],timers:[],keys:new Set,attackTimer:0,targetRing:null,entities:null,world:null,scene:null,camera:null,renderer:null,fx:null,ui:null,modals:null,combat:null,fishing:null,mapCanvas:null,after(e,t){return function(e,t,n){let r={t,fn:n,cancelled:!1};return e.timers.push(r),r}($,e,t)}};function eC(e,t=null){try{return e()}catch{return t}}var tC=null;function nC(){return tC?tC.guest?u9:v9(tC.nick):my}function rC(){return eC(()=>{let e=localStorage.getItem(nC());return e?xy(JSON.parse(e)):null},null)}function iC(){eC(()=>localStorage.setItem(x9,JSON.stringify($.worldSettings)))}function aC(e=!1){let t=$.state;t&&($.player&&(t.pos={x:$.player.x,z:$.player.z,facing:$.player.facing}),t.savedAt=Date.now(),eC(()=>localStorage.setItem(nC(),JSON.stringify(t))),performance.now(),cC=xy(JSON.parse(JSON.stringify(t))))}function oC(){eC(()=>localStorage.removeItem(nC())),cC=null,Q({title:`Zapis usunięty`,sub:`Możesz rozpocząć nową przygodę.`,type:`info`,icon:`trash-2`})}function sC(){for(let e of $.timers)e.cancelled=!0;$.timers.length=0}var cC=rC();$.xpNeed=cC?ov(cC.level):100,$.lowQuality=(cC==null||(b9=cC.settings)==null?void 0:b9.quality)===`low`;function lC(){var e;let t=new av({canvas:C9,antialias:!$.lowQuality,powerPreference:`high-performance`,alpha:!1,stencil:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,$.lowQuality?1:1.75)),t.setSize(window.innerWidth,window.innerHeight),t.shadowMap.enabled=!0,t.shadowMap.type=+!$.lowQuality,t.outputColorSpace=bt,t.toneMapping=4,t.toneMappingExposure=1,t.domElement.style.touchAction=`none`;let n=new na;n.background=new H(`#7ab4ef`);let r=new up(56,window.innerWidth/window.innerHeight,.12,460);r.position.set(0,11,42),r.lookAt(0,3,20),$.renderer=t,$.scene=n,$.camera=r,$.world=function(e,t){let n=[],r={banners:[],flames:[],lights:[],chimneys:[],smoke:[],motes:[]},i=function(e){let t=7441;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}(7441);e.fog=new ta(0xc6defa,.0045);let a=new Tf(0xd7e9ff,7373653,1.1);e.add(a);let o=new gp(0xffffff,.35);e.add(o);let s=new hp(0xfff3d8,3);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.camera.left=-46,s.shadow.camera.right=46,s.shadow.camera.top=46,s.shadow.camera.bottom=-46,s.shadow.camera.near=1,s.shadow.camera.far=190,s.shadow.bias=-8e-4,s.shadow.normalBias=.035,e.add(s),e.add(s.target);let c=new B(.3,.7,-.5).normalize(),l=new Td({side:1,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new H(`#2c63b8`)},uMid:{value:new H(`#7ab4ef`)},uHorizon:{value:new H(`#bfe0ff`)},uSunDir:{value:c.clone()},uSunColor:{value:new H(`#fff3d8`)},uNight:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec3 vDir;
      uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uNight;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uMid, smoothstep(-0.03, 0.24, h));
        col = mix(col, uTop, smoothstep(0.2, 0.78, h));
        float sd = max(dot(d, normalize(uSunDir)), 0.0);
        col += uSunColor * pow(sd, 18.0) * 0.28 * (1.0 - uNight * 0.55);
        col += uSunColor * pow(sd, 220.0) * 1.8 * (1.0 - uNight * 0.6);
        gl_FragColor = vec4(col, 1.0);
      }`}),u=new Cc(new hd(430,32,16),l);u.renderOrder=-10,u.frustumCulled=!1,e.add(u);let d=new es,f=[];for(let e=0;e<800;e++){let e=i()*Math.PI*2,t=.08+i()*.92,n=Math.sqrt(Math.max(0,1-t*t));f.push(Math.cos(e)*n*400,t*400,Math.sin(e)*n*400)}d.setAttribute(`position`,new po(f,3));let p=new eu({color:0xdfe9ff,size:1.7,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),m=new au(d,p);m.renderOrder=-9,e.add(m);let h=new ds({map:w2(`#ffffff`),color:0xffe2a8,transparent:!0,opacity:.95,blending:2,depthWrite:!1,fog:!1}),g=new Ts(h);g.scale.set(64,64,1),g.renderOrder=-8,e.add(g);let _=new ds({map:w2(`#ffffff`),color:0xffffff,transparent:!0,opacity:1,blending:2,depthWrite:!1,fog:!1}),v=new Ts(_);v.scale.set(24,24,1),v.renderOrder=-7,e.add(v);let y=C2(`cloud`,256,(e,t)=>{e.clearRect(0,0,t,t);for(let[t,n,r]of[[128,135,80],[78,150,56],[178,148,60],[110,108,54],[156,104,50],[52,162,36],[206,162,38]]){let i=e.createRadialGradient(t,n,0,t,n,r);i.addColorStop(0,`rgba(255,255,255,0.9)`),i.addColorStop(.55,`rgba(255,255,255,0.45)`),i.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=i,e.fillRect(t-r,n-r,r*2,r*2)}}),b=[];for(let t=0;t<16;t++){let t=new ds({map:y,color:0xffffff,transparent:!0,opacity:.45+i()*.3,depthWrite:!1,fog:!1}),n=new Ts(t),r=46+i()*54;n.scale.set(r,r*(.38+i()*.16),1),n.position.set((i()-.5)*420,64+i()*46,(i()-.5)*420),n.renderOrder=-6,e.add(n),b.push({sprite:n,mat:t,speed:.5+i()*1.1,baseOpacity:t.opacity})}let x=new pd(250,270,190,200);x.rotateX(-Math.PI/2);let S=x.attributes.position,C=new Float32Array(S.count*3),w=new H;for(let e=0;e<S.count;e++){let t=S.getX(e),n=S.getZ(e)+-22,r=W(t,n);S.setY(e,r);let i=b2(t,n,r),a=.94+v2(t*1.7,n*1.7)*.12;w.setRGB(i[0]/255*a,i[1]/255*a,i[2]/255*a,bt),C[e*3]=w.r,C[e*3+1]=w.g,C[e*3+2]=w.b}x.setAttribute(`color`,new lo(C,3)),x.computeVertexNormals();let T=new Cc(x,new ef({vertexColors:!0,roughness:.97,metalness:0}));T.position.z=-22,T.receiveShadow=!0,e.add(T);let E=new Td({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uDeep:{value:new H(`#17405a`)},uShallow:{value:new H(`#3c8ba0`)},uHighlight:{value:new H(`#c8ecff`)},uNight:{value:0}},vertexShader:`
      uniform float uTime;
      varying vec2 vUv; varying float vWave;
      void main() {
        vUv = uv;
        vec3 p = position;
        float w = sin(p.x * 0.32 + uTime * 0.9) * 0.07 + cos(p.y * 0.4 + uTime * 1.15) * 0.055 + sin((p.x + p.y) * 0.2 + uTime * 0.6) * 0.05;
        p.z += w;
        vWave = w;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform float uTime; uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uHighlight; uniform float uNight;
      varying vec2 vUv; varying float vWave;
      void main() {
        float edge = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x) * smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
        float band = 0.5 + 0.5 * sin(vUv.x * 38.0 + uTime * 1.3) * cos(vUv.y * 42.0 - uTime * 0.9);
        float ripple = smoothstep(0.7, 0.98, band + vWave * 2.2);
        vec3 col = mix(uDeep, uShallow, 0.35 + 0.4 * vUv.y + vWave * 1.8);
        col += uHighlight * ripple * (0.28 + 0.2 * (1.0 - uNight));
        float alpha = mix(0.9, 0.97, edge);
        gl_FragColor = vec4(col, alpha);
      }`}),D=new Cc(new pd(54,48,44,40),E);D.rotation.x=-Math.PI/2,D.position.set(l2.x,s2,l2.z),D.renderOrder=1,e.add(D);{let t=new bi,n=K(0xffffff,{rough:.88}),r=K(5059872,{rough:.92}),i=[];for(let e=16.75;e<=26.35;e+=.56)i.push({x:e,z:20,sx:.48,sz:2.62});for(let e=17.45;e<=22.65;e+=.56)i.push({x:28.3,z:e,sx:3.4,sz:.48});let a=new sl(new fu(1,1,1),n,i.length),o=[9397561,8214064,0x9a6e42,8739892,7622700];i.forEach((e,n)=>{t.position.set(e.x,c2-.07,e.z),t.rotation.set(0,0,0),t.scale.set(e.sx,.14,e.sz),t.updateMatrix(),a.setMatrixAt(n,t.matrix),a.setColorAt(n,new H(o[n%o.length]))}),a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.castShadow=!0,a.receiveShadow=!0,e.add(a);let s=[];for(let e=17.2;e<=29.6;e+=2.6)s.push({x:e,y:.34,z:18.78,sx:.22,sy:1.75,sz:.22}),s.push({x:e,y:.34,z:21.22,sx:.22,sy:1.75,sz:.22});for(let[e,t]of[[26.68,17.3],[29.92,17.3],[26.68,22.7],[29.92,22.7]])s.push({x:e,y:.3,z:t,sx:.26,sy:1.85,sz:.26});s.push({x:21.5,y:1.16,z:18.8,sx:10.2,sy:.12,sz:.14}),s.push({x:21.5,y:1.16,z:21.2,sx:10.2,sy:.12,sz:.14}),s.push({x:28.3,y:1.16,z:17.25,sx:3.35,sy:.12,sz:.14}),s.push({x:28.3,y:1.16,z:22.75,sx:3.35,sy:.12,sz:.14}),s.push({x:29.97,y:1.16,z:20,sx:.14,sy:.12,sz:5.5}),s.push({x:26.62,y:1.16,z:17.98,sx:.14,sy:.12,sz:1.5}),s.push({x:26.62,y:1.16,z:22.02,sx:.14,sy:.12,sz:1.5});let c=new sl(new fu(1,1,1),r,s.length);s.forEach((e,n)=>{t.position.set(e.x,e.y,e.z),t.rotation.set(0,0,0),t.scale.set(e.sx,e.sy,e.sz),t.updateMatrix(),c.setMatrixAt(n,t.matrix)}),c.instanceMatrix.needsUpdate=!0,c.castShadow=!0,c.receiveShadow=!0,e.add(c);let l=J(e,[29.55,.5,17.45]);q(l,G.cyl6,r,[0,1.45,0],[.09,2.9,.09]),q(l,G.box,r,[0,2.86,0],[.52,.08,.52]),q(l,G.box,K(0xffd27a,{emissive:0xffb347,emissiveIntensity:2,rough:.4}),[0,2.54,0],[.3,.42,.3],[0,0,0],!1),q(l,G.cone,r,[0,3.02,0],[.46,.3,.46]),c4(l,`#ffd27a`,[0,2.58,0],2.6,.45)}{let t=K(4160069,{rough:.8}),n=K(5214028,{rough:.8}),r=K(0xffd6ea,{rough:.6,emissive:8010325,emissiveIntensity:.2}),a=new V;for(let e=0;e<26;e++){let e=i()*Math.PI*2,o=12+i()*7.5,s=l2.x+Math.cos(e)*o*1.04,c=l2.z+Math.sin(e)*o;if(Math.abs(c-20)<1.6&&s<30.6)continue;let l=q(a,G.cyl12,i()>.5?t:n,[s,s2+.1,c],[.38+i()*.35,.025,.38+i()*.35],[0,i()*3,0],!1);l.receiveShadow=!1,i()>.62&&q(a,G.sphereLow,r,[s+.05,s2+.2,c],[.11,.09,.11],[0,0,0],!1)}e.add(a);let o=new V,s=K(6061883,{rough:.9}),c=K(7031338,{rough:.9});for(let e=0;e<54;e++){let e=i()*Math.PI*2,t=19.6+i()*1.9,n=l2.x+Math.cos(e)*t*1.06,r=l2.z+Math.sin(e)*t;if(Math.abs(r-20)<1.8&&n<31.2)continue;let a=W(n,r);if(a<-.55||a>.75)continue;let l=3+Math.floor(i()*3);for(let e=0;e<l;e++){let e=(i()-.5)*.5,t=(i()-.5)*.5,l=1+i()*.9;q(o,G.cyl6,s,[n+e,a+l/2,r+t],[.035,l,.035],[(i()-.5)*.22,0,(i()-.5)*.22],!1),i()>.5&&q(o,G.cyl6,c,[n+e,a+l+.12,r+t],[.055,.34,.055],[0,0,0],!1)}}e.add(o)}let O=f2.map(e=>new ed(e.map(([e,t])=>new B(e,0,t)),!1,`catmullrom`,.5)).map(e=>e.getPoints(90)),k=[];for(let e of O)for(let t=0;t<e.length-1;t++)k.push([e[t].x,e[t].z,e[t+1].x,e[t+1].z]);function A(e,t){let n=1/0;for(let r of k){let i=b4(e,t,r[0],r[1],r[2],r[3]);i<n&&(n=i)}return n}function j(e,t,n,r){let i=[],a=[],o=e.length;for(let n=0;n<o;n++){let s=e[n],c=e[Math.max(0,n-1)],l=e[Math.min(o-1,n+1)],u=l.x-c.x,d=l.z-c.z,f=Math.hypot(u,d)||1;u/=f,d/=f;let p=-d,m=u;for(let e of[-1,1]){let n=s.x+p*t*.5*e,a=s.z+m*t*.5*e;i.push(n,W(n,a)+r,a)}if(n<o-1){let e=n*2;a.push(e,e+2,e+1,e+1,e+2,e+3)}}let s=new es;s.setAttribute(`position`,new po(i,3)),s.setIndex(a),s.computeVertexNormals();let c=new Cc(s,new ef({color:n,roughness:1,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return c.receiveShadow=!0,c}let M=new V;for(let e of O)M.add(j(e,3.7,7102025,.055)),M.add(j(e,2.5,0xa08a62,.085));e.add(M),function(e,t,n){let r=J(e);h4(r,0,.262,20.5,10.6,7104611,.07,26),h4(r,0,.28500000000000003,20.5,8.4,8485747,.07,24);let i=K(6183510,{rough:.97});for(let e of[8.5,6]){let t=q(r,G.torus,i,[0,.325,20.5],[e,e,.035],[Math.PI/2,0,0],!1);t.receiveShadow=!0}for(let e=0;e<12;e++){let t=e/12*Math.PI*2;q(r,G.box,K(e%2?7828076:6709596,{rough:.98}),[Math.cos(t)*4.7,.326,20.5+Math.sin(t)*4.7],[.22,.025,2.4],[0,-t+Math.PI/2,0],!1).receiveShadow=!0}_4(r,{x:-13.8,z:30.6,w:8.2,d:6.2,wallH:3.7,roofH:2.9,wall:0xd6c29e,roof:8138535,rot:.1,doorX:.8,sign:`Pod Złotym Gryfem`,signSub:`KARCZMA · POKOJE`,flowers:!0},t),_4(r,{x:13.4,z:31.4,w:6.8,d:5.6,wallH:3.25,roofH:2.55,wall:0xcbb798,roof:4931672,rot:-.12,doorX:-.7,flowers:!0},t),_4(r,{x:-14.8,z:16.6,w:7.4,d:5.8,wallH:3.3,roofH:2.65,wall:0xbfae92,roof:4406856,rot:-.16,doorX:.9,sign:`KUŹNIA GRUNWALDA`,signSub:`BROŃ · ULEPSZENIA`,flowers:!1},t),_4(r,{x:14.2,z:12.6,w:7,d:5.4,wallH:3.15,roofH:2.5,wall:0xd0bb98,roof:6176041,rot:.18,doorX:.35,flowers:!0},t),function(e,t){let n=J(e,[-2.8,.25,20.8]),r=K(9078142,{rough:.98}),i=K(6446681,{rough:.98}),a=K(4862496,{rough:.9});q(n,G.cyl,r,[0,.52,0],[1.15,1.04,1.15]),q(n,G.cyl,i,[0,1.06,0],[1.24,.13,1.24]),q(n,G.cyl,K(2046275,{rough:.3,metal:.2,emissive:795179,ei:.3}),[0,1.04,0],[.9,.04,.9],[0,0,0],!1);for(let[e,t]of[[-1,0],[1,0]])q(n,G.box,a,[e*.94,1.75,0],[.16,2.5,.16],[0,0,e*-.04]);q(n,G.cyl,a,[0,2.58,0],[.09,2.2,.09],[0,0,Math.PI/2]);for(let e of[-1,1])q(n,G.box,K(7027243,{rough:.92}),[e*.62,3.05,0],[1.55,.12,2.1],[0,0,e*-.66]);q(n,G.cyl,a,[0,3.58,0],[.1,2.2,.1],[Math.PI/2,0,0]),q(n,G.cyl,K(0xb9a27a,{rough:.95}),[.02,1.85,0],[.035,1.55,.035],[0,0,0],!1),q(n,G.cyl,a,[.02,1.38,0],[.2,.34,.2]),q(n,G.torus,K(3815996,{metal:.65,rough:.4}),[.02,1.56,0],[.2,.2,.14],[Math.PI/2,0,0],!1),t.push({x:-2.8,z:20.8,r:1.45,kind:`prop`})}(r,t),function(e,t){let n=J(e,[3.4,.25,22.6],[0,.12,0]),r=K(4993824,{rough:.9}),i=K(7162413,{rough:.92});for(let e of[-1.2,1.2])q(n,G.box,r,[e,1.25,0],[.18,2.5,.18],[0,0,e*.02]);q(n,G.box,i,[0,1.78,0],[2.45,1.42,.12]),q(n,G.box,r,[0,2.56,0],[2.85,.16,.3],[0,0,.03]),q(n,G.box,r,[-.6,2.86,0],[1.9,.13,.55],[0,0,-.24]),q(n,G.box,r,[.6,2.86,0],[1.9,.13,.55],[0,0,.24]);for(let[e,t,r,i,a,o,s]of[[`LOVY`,-.7,2.05,.56,.42,-.08,`#e6d7b4`],[`OGŁOSZENIA`,.25,2.12,.72,.34,.05,`#d9c59c`],[`WILKI!`,-.28,1.62,.58,.38,.09,`#efe4c8`],[`RYBY`,.72,1.62,.5,.36,-.06,`#dfd0a8`]]){let c=d4(e,i,a,{width:256,height:160,bg:s,fg:`#3b2515`,font:`800 ${e.length>6?38:48}px Georgia, serif`,border:`#a58a5a`});c.position.set(t,r,.068),c.rotation.z=o,n.add(c),q(n,G.sphereLow,K(0xb33b2e,{rough:.6}),[t,r+a*.36,.09],[.035,.035,.02],[0,0,0],!1)}t.push({x:3.4,z:22.6,r:1.15,kind:`prop`})}(r,t),function(e,t,n){let r=J(e,[1.6,.25,15.2]),i=K(7433320,{rough:.98}),a=K(4074011,{rough:.95});for(let e=0;e<8;e++){let t=e/8*Math.PI*2;q(r,G.dodeca,i,[Math.cos(t)*.72,.17,Math.sin(t)*.72],[.25,.21,.25],[t,e,.2])}q(r,G.cyl,a,[0,.18,0],[.12,1.2,.12],[.25,.3,Math.PI/2]),q(r,G.cyl,a,[0,.18,0],[.12,1.2,.12],[-.2,1.1,Math.PI/2]),q(r,G.cyl,a,[.05,.24,0],[.1,1.1,.1],[.3,-.9,Math.PI/2.2]);let o=K(0xff5a1f,{emissive:0xff4a12,emissiveIntensity:2.4,rough:.6});q(r,G.dodeca,o,[0,.16,0],[.34,.14,.34],[0,0,0],!1);let s=[];for(let e=0;e<4;e++){let t=q(r,G.cone,K(e%2?0xffb347:0xff6a26,{emissive:e%2?0xff9a2a:0xff5a1a,emissiveIntensity:2.7,rough:.4,transparent:!0,opacity:.92}),[(e-1.5)*.12,.55+e%2*.12,e%2?.1:-.12],[.19-e*.02,.65+(e===1?.2:0),.19],[.08*e,e*.8,.14*(e-1.5)],!1);s.push(t)}let c=c4(r,`#ff8a3a`,[0,.7,0],3.4,.45),l=new fp(0xff8a3a,26,20,2);l.position.set(0,1.4,0),r.add(l);for(let[e,t,n]of[[-1.9,.3,.3],[1.8,.6,-.4],[.3,-1.9,1.4]])q(r,G.cyl,a,[e,.28,t],[.33,2,.33],[Math.PI/2,0,n]),q(r,G.cyl,K(9136711,{rough:.9}),[e,.28,t],[.29,2.02,.29],[Math.PI/2,0,n],!1);n.flames.push({meshes:s,light:l,glow:c,baseIntensity:26,phase:.6}),t.push({x:1.6,z:15.2,r:1.05,kind:`prop`})}(r,t,n),function(e,t,n){let r=J(e,[6,.25,0]),i=K(5059616,{rough:.9}),a=K(7886387,{rough:.9}),o=K(0x9b2f2d,{rough:.92,side:2}),s=K(0xd7ac54,{rough:.9,side:2});for(let e of[3.7,8.3])for(let t of[29,26])q(r,G.cyl,i,[e,1.65,t],[.11,3.3,.11]),q(r,G.box,K(7170146,{rough:.95}),[e,.16,t],[.4,.32,.4]);for(let e=0;e<9;e++){let t=3.575+(e+.5)*.55;q(r,G.box,e%2?s:o,[t,3.5,27.5],[.5650000000000001,.07,4],[.11,0,0]);let n=3.2+Math.sin(e/9*Math.PI*3)*.05;q(r,G.cone,e%2?K(0xb88d3f,{rough:.9,side:2}):K(8135202,{rough:.9,side:2}),[t,n,29.52],[.264,.45,.04],[0,0,Math.PI],!1),q(r,G.box,e%2?s:o,[t,n+.22,29.52],[.5650000000000001,.16,.055],[0,0,0],!1)}q(r,G.cyl,i,[6,3.72,26.02],[.075,5.1,.075],[0,0,Math.PI/2]),q(r,G.cyl,i,[6,3.4,29],[.075,5.1,.075],[0,0,Math.PI/2]);let c=f4(`KUPIEC BORAK`,{width:2.9,height:.72,sub:`MIKSTURY · BROŃ · OSOBLIWOŚCI`,chain:!1,font:`800 46px Georgia, serif`,bg:`#2d1c12`,fg:`#f4d88b`,border:`#c8a04e`});c.position.set(6,2.98,29.54),r.add(c),q(r,G.box,a,[6,1.12,27.35],[4.5,.16,1.05]),q(r,G.box,K(8333866,{rough:.92,side:2}),[6,.94,27.89],[4.52,.36,.04]),q(r,G.box,K(0xd9b45a,{metal:.5,rough:.5}),[6,.9,27.915000000000003],[4.55,.055,.055],[0,0,0],!1);for(let e of[4.05,7.95])for(let t of[26.970000000000002,27.73])q(r,G.box,i,[e,.56,t],[.13,1,.13]);q(r,G.box,i,[6,.78,27.35],[4.1,.07,.08]);let l=[0xff4d4d,5017087,0x9b6cff,6283402,0xffb347,0xff6fb5];for(let e=0;e<7;e++){let t=4.15+e*.34+e%2*.04,n=l[e%l.length],i=J(r,[t,1.2,27.17+e%3*.17]);q(i,G.sphere,K(n,{emissive:n,emissiveIntensity:.45,rough:.25}),[0,.13,0],[.115,.16,.115],[0,0,0],!1),q(i,G.cyl,K(0xdfe9f2,{rough:.3}),[0,.3,0],[.04,.15,.04],[0,0,0],!1),q(i,G.cyl,K(7031339,{rough:.8}),[0,.385,0],[.045,.055,.045],[0,0,0],!1)}let u=[8010680,0xc6423a,3115658,0xd9a441,4352693];for(let e=0;e<5;e++)q(r,G.cyl,K(u[e],{rough:.85}),[6.85+e%2*.2,1.31+Math.floor(e/2)*.26,27.470000000000002],[.13,1.35,.13],[0,0,Math.PI/2]);q(r,G.box,K(6044450,{rough:.9}),[7.65,1.32,27.23],[.55,.28,.42]),q(r,G.box,K(0xd9b45a,{metal:.65,rough:.38}),[7.65,1.47,27.23],[.59,.05,.46],[0,0,0],!1);let d=J(r,[4.55,1.2,27.55]);q(d,G.cyl,K(9069623,{rough:.95}),[0,.15,0],[.25,.3,.25]);for(let e=0;e<5;e++)q(d,G.sphereLow,K(e%2?0xd93a32:0xe6b33c,{rough:.6}),[Math.cos(e*1.3)*.13,.35+e%2*.05,Math.sin(e*1.3)*.13],[.095,.09,.095],[0,0,0],!1);for(let[e,t,n]of[[9,26.6,.44],[9.2,27.6,.35]]){q(r,G.cyl,a,[e,.52*n/.44,t],[n,1,n]);for(let i of[.2,.83])q(r,G.cyl,K(2894637,{metal:.6,rough:.5}),[e,n/.44*i,t],[n+.035,.075,n+.035],[0,0,0],!1)}q(r,G.box,a,[3.4,.3,26.5],[.72,.58,.72],[0,.25,0]),q(r,G.box,i,[3.4,.61,26.5],[.78,.08,.78],[0,.25,0]);for(let e of[3.7,8.3])q(r,G.box,K(0xffca70,{emissive:0xffa53a,emissiveIntensity:1.9,rough:.4}),[e,2.35,29.05],[.24,.34,.24],[0,0,0],!1),c4(r,`#ffb347`,[e,2.35,29.12],1.5,.5);t.push({x:6,z:27.35,r:1.55,kind:`prop`}),t.push({x:9.15,z:27.1,r:.85,kind:`prop`})}(r,t,n),function(e,t,n){let r=J(e,[-13.2,W(-13.2,11.7),11.7]),i=K(6117717,{rough:.98}),a=K(4144186,{rough:.98}),o=K(3750721,{rough:.45,metal:.75}),s=K(3942683,{rough:.92});q(r,G.box,i,[0,.55,0],[2.1,1.1,1.7]),q(r,G.box,a,[0,1.18,0],[2.35,.2,1.95]),q(r,G.box,K(1511694,{rough:.9}),[0,1.28,.05],[1.35,.08,1],[0,0,0],!1);let c=q(r,G.box,K(0xff6a26,{emissive:0xff4a12,emissiveIntensity:2.4,rough:.7}),[0,1.3,.05],[1.15,.1,.82],[0,0,0],!1),l=[];for(let e=0;e<3;e++)l.push(q(r,G.cone,K(e%2?0xffb347:0xff5a1f,{emissive:e%2?0xff9b2e:0xff4d12,emissiveIntensity:2.7,rough:.4,transparent:!0,opacity:.9}),[(e-1)*.26,1.58+(e===1?.15:0),.05],[.22,.58+(e===1?.2:0),.22],[.1,e,(e-1)*.15],!1));c4(r,`#ff7a2e`,[0,1.65,0],3.3,.55);let u=new fp(0xff7d30,30,22,2);u.position.set(0,2,.5),r.add(u),n.flames.push({meshes:l,light:u,glow:null,baseIntensity:30,embers:c,phase:1.7});for(let e of[-1,1])for(let t of[-.7,.7])q(r,G.box,s,[e,2.25,t],[.16,2.3,.16]);q(r,G.box,a,[0,3.45,-.1],[2.9,.26,2.5],[.08,0,0]),q(r,G.box,a,[0,4.6,-.75],[1.05,2.4,.85]);let d=J(r,[1.55,.85,-.1],[0,0,-.18]);q(d,G.box,s,[0,0,0],[.95,.42,.62]),q(d,G.box,K(8141354,{rough:.9}),[.27,0,0],[.5,.34,.56]),q(d,G.cyl,o,[.62,.05,0],[.08,.55,.08],[0,0,Math.PI/2]),q(d,G.cyl,s,[-.6,.55,.34],[.045,.95,.045],[.2,0,-.25]),t.push({x:-13.2,z:11.7,r:1.55,kind:`prop`}),t.push({x:-11.649999999999999,z:11.549999999999999,r:.7,kind:`prop`});let f=-11.25,p=J(e,[f,W(f,13.4),13.4],[0,.5,0]);q(p,G.cyl,K(4928288,{rough:.95}),[0,.28,0],[.45,.56,.45]),q(p,G.box,o,[0,.62,0],[.72,.14,.34]),q(p,G.box,o,[0,.74,0],[.42,.14,.26]),q(p,G.cone,o,[.48,.66,0],[.12,.38,.13],[0,0,-Math.PI/2]),q(p,G.box,o,[-.38,.64,0],[.22,.1,.3]),t.push({x:f,z:13.4,r:.62,kind:`prop`});let m=J(e,[-15.9,W(-15.9,12.2),12.2],[0,.6,0]);for(let e of[-.7,.7])q(m,G.box,s,[e,.8,0],[.12,1.6,.12]);q(m,G.box,s,[0,1.35,0],[1.65,.12,.16]),q(m,G.box,s,[0,.55,0],[1.65,.1,.3]);for(let e=0;e<3;e++){let t=-.42+e*.42;q(m,G.box,K(0x9ca3ab,{metal:.8,rough:.3}),[t,.98,.1],[.08,1.15,.035],[0,0,.04*(e-1)]),q(m,G.box,K(5978916,{rough:.9}),[t,.35,.1],[.25,.06,.07])}let h=J(e,[-11.4,W(-11.4,11.8),11.8]);q(h,G.cyl,s,[0,.3,0],[.36,.6,.36]),q(h,G.cyl,K(3430251,{rough:.25,metal:.3,emissive:662050,ei:.3}),[0,.59,0],[.31,.04,.31],[0,0,0],!1);for(let e of[.14,.48])q(h,G.cyl,o,[0,e,0],[.385,.055,.385],[0,0,0],!1);t.push({x:-11.4,z:11.8,r:.6,kind:`prop`})}(r,t,n),y4(r,-19,25.8,[[0xffd05c],[0xff6b7a],[0xd4b8ff],[0xfff1da]]),y4(r,18.6,24.9,[[0xff7c5c],[0xffd05c],[0xb78cff],[0xff9fc2]]),v4(r,[[-21.6,27.4],[-21.6,32.2],[-18.6,32.6]]),v4(r,[[16.6,28.2],[20.4,28.2],[20.4,24.4]]),v4(r,[[-9,35.4],[-4.4,36.4]]),v4(r,[[5,36.8],[9.8,35.6]]);for(let[e,i,a]of[[-2.9,9,{bg:`#43235c`,accent:`#edc86c`,height:5.5}],[2.9,9,{bg:`#43235c`,accent:`#edc86c`,height:5.5,dir:-.62}],[9.6,23.7,{bg:`#6e1f22`,accent:`#f0cc72`,glyph:`⚔`,height:5}],[-9.8,26.6,{bg:`#3f2358`,accent:`#f0cc72`,glyph:`✦`,height:5.1}],[-7.2,11.4,{bg:`#1f3f5e`,accent:`#e7c46a`,glyph:`⚒`,height:4.8,dir:-.5}]]){let o=m4(r,e,i,a);n.banners.push(o),t.push({x:e,z:i,r:.32,kind:`prop`})}for(let[e,i,a]of[[-4.6,9.4,{height:3.6,lightColor:0xffb347,lightIntensity:14,lightDistance:18}],[4.8,9.4,{height:3.6}],[-9.6,21.8,{height:3.4}],[9.9,21.7,{height:3.4}],[.8,16.4,{height:3.4}],[15.8,21.6,{height:3.6,lightColor:0xffb347,lightIntensity:12,lightDistance:16}]]){let o=p4(r,e,i,a);a.lightColor&&n.lights.push(o),t.push({x:e,z:i,r:.28,kind:`prop`})}let a=J(r,[10.6,.25,17.7],[0,-.35,0]);q(a,G.box,K(6965805,{rough:.92}),[0,.85,0],[1.7,.18,2.9]);for(let e of[-.85,.85])q(a,G.box,K(5190944,{rough:.92}),[e,1.25,0],[.12,.72,2.7]);for(let e of[-1.55,1.55]){q(a,G.cyl,K(3811355,{rough:.92}),[0,.62,e],[.62,.16,.62],[0,0,Math.PI/2]),q(a,G.cyl,K(8153685,{metal:.4,rough:.6}),[0,.62,e],[.17,.19,.17],[0,0,Math.PI/2]);for(let t=0;t<4;t++)q(a,G.box,K(5126435),[0,.62,e],[.08,1.08,.07],[t*Math.PI/4,0,0],!1)}for(let e of[-.5,.5])q(a,G.cyl,K(5190944),[e,.82,2.32],[.06,1.5,.06],[1.28,0,0]);for(let e=0;e<5;e++)q(a,G.sphereLow,K(0xd6b45a,{rough:1}),[(e-1.5)*.36,1.3+e%2*.15,-.8+e*.36],[.48,.38,.5]);return t.push({x:10.6,z:17.7,r:1.55,kind:`prop`}),r}(e,n,r).traverse(e=>{e.userData.chimney&&r.chimneys.push(e.userData.chimney)});let N=C2(`smoke`,128,(e,t)=>{let n=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);n.addColorStop(0,`rgba(255,255,255,0.75)`),n.addColorStop(.45,`rgba(255,255,255,0.3)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)});for(let t of r.chimneys.slice(0,4))for(let n=0;n<5;n++){let i=new ds({map:N,color:0xd8d3cb,transparent:!0,opacity:0,depthWrite:!1}),a=new Ts(i);a.scale.set(1.2,1.2,1),e.add(a),r.smoke.push({sprite:a,mat:i,origin:t.clone(),phase:n/5})}let ee=ny.map(([e,t,n,r])=>({x:t,z:n,r:r||0}));function P(e,t,n,r){for(let i of n)if(Math.hypot(e-i.x,t-i.z)<r)return!0;return!1}let te=wv.map(e=>({x:e.x,z:e.z})),ne=ry.map(([e,t])=>({x:e,z:t})),re=iy.map(e=>({x:e.x,z:e.z}));function ie(e,t){if(Math.hypot(e-u2.x,t-u2.z)>86)return!1;let n=W(e,t);return!(n<-.25||n>7.5||Math.hypot(e,t-20)<24.5||h2(e,t)<22.8||Math.hypot(e-36,t+39)<12.8||Math.hypot((e+8)/1.03,t+69)<18.5||A(e,t)<3.3||P(e,t,te,3.6)||P(e,t,ne,2.2)||P(e,t,re,3.2)||P(e,t,ee,2.6)||P(e,t,p2,6)||Math.hypot(e-31.5,t-20)<4.5)}let ae=[];for(let e=0;e<260&&ae.length<240;e++){let e=i()*Math.PI*2,t=Math.sqrt(i())*33,n=-42+Math.cos(e)*t*1.05,r=4+Math.sin(e)*t;if(!ie(n,r))continue;let a=i()<.05;ae.push({x:n,z:r,h:3.2+i()*2.4,r:.34+i()*.24,type:a?`dead`:i()<.62?`pine`:`broad`,dead:a,seed:i()*10})}for(let e=0;e<420&&ae.length<340;e++){let e=i()*Math.PI*2,t=26+i()*58,n=Math.cos(e)*t,r=-14+Math.sin(e)*t;if(!ie(n,r))continue;let a=(Math.hypot(n-36,r+39)<27||Math.hypot(n+8,r+69)<34)&&i()<.45;ae.push({x:n,z:r,h:3+i()*2.6,r:.32+i()*.24,type:a?`dead`:i()<.5?`pine`:`broad`,dead:a,seed:i()*10})}{let t=ae.filter(e=>e.type===`pine`),n=ae.filter(e=>e.type===`broad`),r=ae.filter(e=>e.type===`dead`),i=new bi,a=new mu(.7,1,1,6);a.translate(0,.5,0);let o=new sl(a,new ef({color:5914410,roughness:.96,flatShading:!0}),ae.length);ae.forEach((e,t)=>{let n=W(e.x,e.z);i.position.set(e.x,n-.12,e.z),i.rotation.set(0,e.seed,0),i.scale.set(e.r,e.h,e.r),i.updateMatrix(),o.setMatrixAt(t,i.matrix);let r=new H(e.type===`dead`?4998464:6177324).multiplyScalar(.82+t%7*.04);o.setColorAt(t,r)}),o.castShadow=!0,o.receiveShadow=!0,e.add(o);let s=new hu(1,1,7);s.translate(0,.5,0);let c=new sl(s,new ef({color:0xffffff,roughness:.95,flatShading:!0}),Math.max(1,t.length*3)),l=0;for(new vr,new vr,new Sn,t.forEach((e,t)=>{let n=W(e.x,e.z)+e.h*.42;for(let r=0;r<3;r++){let a=(1.75-r*.42)*(.82+e.seed%1*.35),o=(2.3-r*.35)*(.85+e.seed%1*.35);i.position.set(e.x,n+r*(e.h*.31),e.z),i.rotation.set(0,e.seed*1.7+r*.6,0),i.scale.set(a,o,a),i.updateMatrix(),c.setMatrixAt(l,i.matrix);let s=new H(3103806).lerp(new H(5209931),t%9/9+r*.05);c.setColorAt(l,s.multiplyScalar(.8+(t+r)%5*.05)),l++}});l<t.length*3;l++)i.position.set(0,-100,0),i.scale.set(.001,.001,.001),i.updateMatrix(),c.setMatrixAt(l,i.matrix);c.castShadow=!0,c.receiveShadow=!0,e.add(c);let u=new sl(new dd(1,1),new ef({color:0xffffff,roughness:.94,flatShading:!0}),Math.max(1,n.length*2)),d=0;for(n.forEach((e,t)=>{let n=W(e.x,e.z)+e.h*.95;for(let r=0;r<2;r++){let a=(r===0?2.05:1.5)*(.8+e.seed%1*.45);i.position.set(e.x+(r?.5:-.12)*(.7+e.seed*.1),n+(r?e.h*.34:0),e.z+(r?-.3:.15)),i.rotation.set(e.seed+r,e.seed*2.1,r*.5),i.scale.set(a*1.08,a*.82,a),i.updateMatrix(),u.setMatrixAt(d,i.matrix);let o=new H(5078847).lerp(new H(8233548),t%7/7*.8+r*.15);u.setColorAt(d,o.multiplyScalar(.8+(t+r)%5*.05)),d++}});d<n.length*2;d++)i.position.set(0,-100,0),i.scale.set(.001,.001,.001),i.updateMatrix(),u.setMatrixAt(d,i.matrix);u.castShadow=!0,u.receiveShadow=!0,e.add(u);let f=new ef({color:4866621,roughness:.96,flatShading:!0});for(let t of r){let n=W(t.x,t.z),r=new V;r.position.set(t.x,n,t.z);let i=t.h+1.2,a=new Cc(new mu(.14,t.r*.95,i,6),f);a.position.y=i/2,a.castShadow=!0,r.add(a);for(let e=0;e<4;e++){let n=1.5+e%2*.7,a=new Cc(new mu(.04,.13,n,5),f),o=e*1.6+t.seed;a.position.set(Math.cos(o)*n*.3,i*.62+e*.42,Math.sin(o)*n*.3),a.rotation.set(Math.sin(o)*.85,0,Math.cos(o)*.85),a.castShadow=!0,r.add(a)}r.rotation.y=t.seed*2,e.add(r)}}for(let e of ae)n.push({x:e.x,z:e.z,r:e.r+.25,kind:`tree`});{let t=[];for(let e=0;e<180&&t.length<85;e++){let e=i()*Math.PI*2,n=18+i()*68,r=Math.cos(e)*n,a=-12+Math.sin(e)*n;if(Math.hypot(r,a-20)<22||h2(r,a)<23.5||A(r,a)<2.4||Math.hypot(r-36,a+39)<10||P(r,a,te,3)||P(r,a,ee,2.2)||P(r,a,p2,5.5))continue;let o=W(r,a);if(o<-.4||o>9)continue;let s=.45+i()*1.25;t.push({x:r,z:a,y:o+s*.25,s,rx:i()*3,ry:i()*3,sy:.55+i()*.5})}let r=new sl(new _u(1,0),new ef({color:8223352,roughness:.96,flatShading:!0}),t.length),a=new bi;t.forEach((e,t)=>{a.position.set(e.x,e.y,e.z),a.rotation.set(e.rx,e.ry,0),a.scale.set(e.s,e.s*e.sy,e.s*(.8+t%5*.08)),a.updateMatrix(),r.setMatrixAt(t,a.matrix);let i=.82+t*37%10*.035;r.setColorAt(t,new H(9078661).multiplyScalar(i)),e.s>.85&&n.push({x:e.x,z:e.z,r:e.s*.72,kind:`rock`})}),r.castShadow=!0,r.receiveShadow=!0,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),e.add(r)}let F=new V;{let e=K(7104112,{rough:.95}),t=K(4932946,{rough:.95}),a=K(0xb689ff,{emissive:9393663,emissiveIntensity:2.1,rough:.35}),o=new ac({map:T2(`#b48cff`),transparent:!0,opacity:.4,blending:2,depthWrite:!1,side:2}),s=new Cc(new pd(17,17),o);s.rotation.x=-Math.PI/2,s.position.set(36,W(36,-39)+.11,-39),F.add(s),r.motes.push({mesh:s,kind:`circle`,speed:.1,mat:o,base:.36}),[.2,.95,1.65,2.45,3.25,4.05,4.75,5.5].forEach((r,i)=>{let o=36+Math.cos(r)*13.2,s=-39+Math.sin(r)*13.2,c=W(o,s),l=J(F,[o,c,s],[0,-r+Math.PI/2,0]),u=i%3==0?4.6:i%3==1?3.1:1.7;q(l,G.box,t,[0,.24,0],[1.5,.48,1.5]),q(l,G.box,e,[0,.58,0],[1.12,.24,1.12]),u>2?(q(l,G.cyl12,e,[0,.7+u/2,0],[.48,u,.48]),i%3==0?(q(l,G.box,e,[0,.7+u+.16,0],[1.42,.32,1.42]),q(l,G.box,a,[0,.7+u*.62,.49],[.14,.85,.05],[0,0,0],!1)):q(l,G.cyl12,t,[.08,.7+u+.14,.05],[.47,.28,.45],[.12,0,.16])):(q(l,G.cyl12,e,[0,1.35,0],[.46,1.3,.46]),q(l,G.cyl12,t,[.35,.9,.8],[.46,1.5,.46],[1.35,.4,.2]),q(l,G.box,e,[-1.4,.32,.6],[1.5,.62,.95],[0,.5,.18])),n.push({x:o,z:s,r:.95,kind:`ruin`})});for(let r of[-1,1]){let i=36+r*4.6,o=J(F,[i,W(i,-23.8),-23.8]);q(o,G.box,t,[0,.32,0],[1.6,.64,1.6]),q(o,G.box,e,[0,3,0],[1.1,5.2,1.1]),q(o,G.box,t,[0,5.7,0],[1.36,.42,1.36]),q(o,G.box,a,[0,3.4,.57],[.12,1.25,.06],[0,0,0],!1),n.push({x:i,z:-23.8,r:.9,kind:`ruin`})}q(F,G.box,t,[36,W(36,-23.8)+6.35,-23.8],[10.4,.62,1.25]),q(F,G.box,e,[36,W(36,-23.8)+6.78,-23.8],[6.2,.28,1]);for(let n=0;n<12;n++){let r=.6+n*.5+i()*.2,a=17.5+i()*3,o=36+Math.cos(r)*a,s=-39+Math.sin(r)*a;Math.abs(o-36)<4&&s>-29||q(F,G.box,n%2?e:t,[o,W(o,s)+.25+i()*.3,s],[1.2+i()*1.4,.5+i()*.7,.9+i()*.6],[i()*.2,i()*3,i()*.18],!0,!0)}let c=new fp(0x9b6cff,26,38,2);c.position.set(36,W(36,-39)+4.2,-39),F.add(c),r.ruinLight=c,w2(`#b78cff`);for(let e=0;e<26;e++){let e=new ds({map:w2(`#c79bff`),color:0xffffff,transparent:!0,opacity:.55,blending:2,depthWrite:!1}),t=new Ts(e),n=i()*Math.PI*2,a=3+i()*12,o=36+Math.cos(n)*a,s=-39+Math.sin(n)*a,c=W(o,s)+.6+i()*4.5;t.position.set(o,c,s);let l=.24+i()*.34;t.scale.set(l,l,1),F.add(t),r.motes.push({sprite:t,bx:o,by:c,bz:s,phase:i()*6.28,amp:.4+i()*.8,mat:e,base:.4+i()*.3})}}e.add(F);let oe=new V;{let e=K(1906728,{rough:.42,metal:.35,emissive:1838378,emissiveIntensity:.35}),t=K(2827064,{rough:.5,metal:.3}),a=K(0xff6b2c,{emissive:0xff5a1f,emissiveIntensity:2.6,rough:.45}),o=K(0xffb14e,{emissive:0xff8a2e,emissiveIntensity:2.4,rough:.3}),s=new ac({map:T2(`#ff8748`),transparent:!0,opacity:.46,blending:2,depthWrite:!1,side:2}),c=new Cc(new pd(20,20),s);c.rotation.x=-Math.PI/2,c.position.set(-8,W(-8,-80)+.14,-80),oe.add(c),r.motes.push({mesh:c,kind:`circle`,speed:-.08,mat:s,base:.42});for(let r=0;r<15;r++){let o=r/15*Math.PI*2+.15,s=23.5+r%3*1.6,c=-8+Math.cos(o)*s,l=-69+Math.sin(o)*s;if(Math.abs(c- -8)<3.6&&l>-49)continue;let u=W(c,l),d=7.5+i()*9+(r%4==0?5:0),f=1.5+i()*1.2,p=J(oe,[c,u,l],[0,i()*3,0]);q(p,G.cone5,r%3==0?t:e,[0,d*.5,0],[f,d,f],[(i()-.5)*.22,0,(i()-.5)*.22]),q(p,G.dodeca,t,[0,.5,0],[f*.9,1,f*.9],[.2,0,.1]),r%3==0&&(q(p,G.box,a,[0,d*.44,f*.55],[.16,d*.34,.08],[0,0,.08],!1),c4(p,`#ff7a36`,[0,d*.46,f*.6],2.6,.5)),n.push({x:c,z:l,r:f*.72,kind:`spire`})}let l=J(oe,[-8,W(-8,-94),-94]);for(let r of[-1,1])q(l,G.box,e,[r*5.2,4.4,0],[2.4,8.8,2.6],[0,0,r*.04]),q(l,G.box,t,[r*5.2,.45,0],[3.2,.9,3.4]),q(l,G.box,a,[r*3.95,3.4,.65],[.22,4.8,.12],[0,0,0],!1),c4(l,`#ff8a3c`,[r*3.95,3.4,.8],3.4,.5),n.push({x:-8+r*5.2,z:-94,r:1.8,kind:`spire`});q(l,G.box,e,[0,9.2,0],[13.4,1.6,3.2]),q(l,G.box,t,[0,10.3,0],[9.6,.9,2.8]),q(l,G.cone,e,[0,11.7,0],[1.6,2.4,1.6]),q(l,G.box,o,[0,9.1,1.66],[3.6,.22,.12],[0,0,0],!1);for(let[e,t,n,r,i]of[[-16,-73,5.5,.75,.6],[-4,-78,7.2,.7,-.5],[7,-72,4.5,.8,1],[-12,-84,6,.65,1.25],[8,-86,4.2,.7,.2],[17,-79,3.5,.8,1.7],[-20,-82,4.5,.75,.9],[1,-70,5,.6,-.9],[-7,-89,5.2,.75,.1],[12,-65,3.2,.6,1.35]])q(oe,G.box,a,[e,W(e,t)+.12,t],[n,.06,r],[0,i,0],!1),q(oe,G.box,K(1183256,{rough:.9}),[e,W(e,t)+.08,t],[n+.8,.05,r+.55],[0,i,0],!1);q(oe,G.box,e,[-8,W(-8,-89)+1.1,-89],[4.4,2.2,2.6]),q(oe,G.box,t,[-8,W(-8,-89)+2.5,-89.4],[3.8,1.2,1.4],[-.2,0,0]);let u=new fp(0xff7a36,42,54,2);u.position.set(-8,W(-8,-80)+5.5,-80),oe.add(u),r.citadelLight=u;for(let e=0;e<26;e++){let e=new ds({map:w2(`#ff9a4e`),color:0xffffff,transparent:!0,opacity:.6,blending:2,depthWrite:!1}),t=new Ts(e),n=i()*Math.PI*2,a=4+i()*17,o=-8+Math.cos(n)*a,s=-79+Math.sin(n)*a*.8,c=W(o,s)+.5+i()*4;t.position.set(o,c,s);let l=.25+i()*.42;t.scale.set(l,l,1),oe.add(t),r.motes.push({sprite:t,bx:o,by:c,bz:s,phase:i()*6.28,amp:.5+i()*1,mat:e,base:.4+i()*.3})}}e.add(oe);{let t=Math.PI*2,a=K(9077623,{rough:.95}),o=K(6249042,{rough:.96}),s=K(5914407,{rough:.9}),c=K(8084024,{rough:.92}),l=K(0xd9b45a,{rough:.4,metal:.6}),u=K(9059372,{rough:.95,side:2}),d=K(4156757,{rough:.95,side:2}),f=K(4074524,{rough:.94});{let r=p2.find(e=>e.id===`watchtower`),i=r.x,u=r.z,p=J(e,[i,W(i,u),u]);q(p,G.cyl12,o,[0,.32,0],[2.35,.6,2.35]),q(p,G.cyl12,a,[0,1.15,0],[1.95,1.35,1.95]),q(p,G.cyl12,o,[0,2.05,0],[1.82,.48,1.82]),q(p,G.cyl12,s,[0,4.9,0],[2.55,.28,2.55]);for(let e=0;e<8;e++){let n=e/8*t,r=Math.cos(n)*2.38,i=Math.sin(n)*2.38;q(p,G.box,s,[r,5.45,i],[.15,.95,.15]);let a=(e+.5)/8*t;q(p,G.box,c,[Math.cos(a)*2.38,5.95,Math.sin(a)*2.38],[1.95,.11,.11],[0,-a+Math.PI/2,0])}for(let e=0;e<4;e++){let n=e/4*t+.4;q(p,G.box,s,[Math.cos(n)*1.4,6.25,Math.sin(n)*1.4],[.16,2.4,.16])}q(p,G.cone,K(8076842,{rough:.9}),[0,8.25,0],[3.05,2.5,3.05]),q(p,G.cyl12,l,[0,7.05,0],[2.25,.16,2.25]),q(p,G.cone,l,[0,9.75,0],[.14,.75,.14]),q(p,G.sphereLow,K(0xffc45a,{emissive:0xff9a2e,emissiveIntensity:2.3,rough:.3}),[0,9.05,0],[.34,.42,.34],[0,0,0],!1),c4(p,`#ffb347`,[0,9.05,0],4.2,.5);for(let[e,t,n]of[[0,2.5,0],[2.48,0,Math.PI/2]])q(p,G.box,d,[e,3.55,t],[1.15,2.1,.06],[0,n,0]),q(p,G.box,l,[e,4.1,t],[.98,.16,.08],[0,n,0]),q(p,G.box,l,[e,3.15,t],[.28,.28,.08],[0,n,.78],!1);q(p,G.cyl6,f,[1.55,.72,1.55],[.13,1.4,.13]),q(p,G.cyl,K(7175501,{rough:.9}),[1.55,.72,1.55],[.36,.12,.36],[Math.PI/2,0,.3]),q(p,G.sphereLow,l,[1.55,.72,1.66],[.11,.11,.05],[0,0,0],!1),n.push({x:i,z:u,r:2.25,kind:`tower`})}{let i=p2.find(e=>e.id===`bandit_camp`),a=i.x,l=i.z,d=J(e,[a,W(a,l),l]);for(let e=0;e<7;e++){let n=e/7*t;q(d,G.dodeca,o,[Math.cos(n)*.72,.12,Math.sin(n)*.72],[.24,.18,.22],[0,n,0])}for(let e=0;e<3;e++)q(d,G.cyl6,f,[Math.cos(e*2.1)*.18,.2,Math.sin(e*2.1)*.18],[.09,.95,.09],[Math.PI/2-.25,e*2.1,.35]);q(d,G.cone,K(0xff8a3c,{emissive:0xff6a1f,emissiveIntensity:2.2,rough:.5}),[0,.55,0],[.3,.85,.3]),c4(d,`#ff9a45`,[0,.7,0],2.6,.5);let p=new fp(0xff9745,10,12,2);p.position.set(0,1.2,0),d.add(p),r.flames.push({meshes:[],light:p,baseIntensity:10,phase:1.3});let m=[[-1.65,-1.05,.4,u],[1.35,1.55,-.6,K(8018490,{rough:.96,side:2})]];for(let[e,t,r,i]of m){let o=J(d,[e,0,t],[0,r,0]);q(o,G.cone,i,[0,1.32,0],[1.3,2.45,1.3]),q(o,G.box,f,[0,1.25,.82],[.62,1.45,.1],[.32,0,0]),q(o,G.cyl6,f,[0,2.62,0],[.055,.55,.055]),q(o,G.box,u,[.45,2.35,.05],[.6,.3,.04],[0,0,-.2]),n.push({x:a+e,z:l+t,r:1.2,kind:`tent`})}q(d,G.box,s,[1.9,.38,-.8],[.85,.72,.85],[0,.4,0]),q(d,G.box,c,[1.9,.76,-.8],[.92,.12,.92],[0,.4,0]),q(d,G.cyl12,s,[-.2,.55,1.75],[.46,1.1,.46]),q(d,G.cyl12,f,[-.2,.25,1.75],[.49,.08,.49]),q(d,G.cyl12,f,[-.2,.85,1.75],[.49,.08,.49]),n.push({x:a+1.9,z:l-.8,r:.62,kind:`crate`}),q(d,G.cyl6,f,[-2.5,1.7,1.1],[.08,3.4,.08]),q(d,G.box,u,[-1.95,2.95,1.1],[1.1,.62,.05],[0,0,-.08]),n.push({x:a-2.5,z:l+1.1,r:.32,kind:`post`})}{let l=p2.find(e=>e.id===`bog_hut`),u=l.x,d=l.z,p=J(e,[u,W(u,d),d],[0,.35,0]),m=K(4020804,{rough:.96}),h=K(7300434,{rough:.95}),g=K(5195836,{rough:.96});for(let e of[-1.5,1.5])for(let t of[-1.15,1.15])q(p,G.cyl6,f,[e,.45,t],[.16,1.9,.16]),q(p,G.cyl6,s,[e,2.75,t],[.14,1.8,.14]);q(p,G.box,s,[0,1.34,0],[3.9,.2,3.1]),q(p,G.box,c,[0,1.46,0],[3.4,.06,2.7]);for(let e of[-1.5,-.5,.5,1.5])q(p,G.box,c,[2.25,1.34,e],[1,.14,.42],[0,0,0]);q(p,G.box,h,[0,2.5,0],[3.15,1.95,2.5]),q(p,G.box,g,[0,1.68,0],[3.3,.35,2.66]);for(let e of[-1.55,1.55])for(let t of[-1.24,1.24])q(p,G.box,s,[e,2.5,t],[.16,1.95,.16]);q(p,G.cone,m,[0,4.15,0],[3.05,1.8,2.85]),q(p,G.cone,K(5007948,{rough:.97}),[.1,4.55,.05],[2.3,1.2,2.15],[0,.4,.04]),q(p,G.box,o,[-.9,4.2,-.6],[.46,1.5,.46]),q(p,G.box,a,[-.9,4.99,-.6],[.58,.16,.58]),q(p,G.box,f,[.2,2.2,1.28],[.9,1.5,.09]),q(p,G.box,K(0xffd37a,{emissive:0xffb44a,emissiveIntensity:1.7,rough:.45}),[1,2.6,1.29],[.62,.58,.06],[0,0,0],!1),q(p,G.box,s,[1,2.6,1.33],[.07,.64,.05],[0,0,0],!1),q(p,G.box,s,[1,2.6,1.33],[.68,.07,.05],[0,0,0],!1),q(p,G.cyl6,f,[2.15,2.55,1.2],[.06,1.7,.06]),q(p,G.box,f,[2.15,3.4,1.2],[.55,.08,.08]),q(p,G.box,K(0xffe0a0,{emissive:0xffb04a,emissiveIntensity:2.1,rough:.3}),[2.36,3.05,1.2],[.2,.28,.2],[0,0,0],!1),c4(p,`#ffd08a`,[2.36,3.05,1.2],1.7,.55);let _=new fp(0xffcf8a,9,11,2);_.position.set(2.36,3.05,1.2),p.add(_),q(p,G.ico,K(4812613,{rough:.98}),[1.35,1.75,-1.25],[.5,.28,.28]),q(p,G.ico,K(4812613,{rough:.98}),[-1.3,1.72,1.2],[.42,.24,.26]),n.push({x:u,z:d,r:2.35,kind:`hut`}),n.push({x:u-2,z:d-1.8,r:.6,kind:`post`});for(let n=0;n<10;n++){let n=i()*t,a=4+i()*17,o=-58+Math.cos(n)*a,s=-36+Math.sin(n)*a*.85,c=W(o,s)+1.4+i()*1.6,l=new ds({map:w2(`#c8f0db`),color:0xffffff,transparent:!0,opacity:.08,depthWrite:!1,fog:!1}),u=new Ts(l);u.scale.set(9+i()*6,4.5+i()*2.5,1),u.position.set(o,c,s),e.add(u),r.motes.push({sprite:u,bx:o,by:c,bz:s,phase:i()*6.28,amp:1.6,mat:l,base:.07+i()*.05})}for(let n=0;n<18;n++){let n=i()*t,a=3+i()*18,o=-58+Math.cos(n)*a,s=-36+Math.sin(n)*a,c=W(o,s)+.8+i()*2.2,l=new ds({map:w2(`#b6ff9e`),color:0xffffff,transparent:!0,opacity:.5,blending:2,depthWrite:!1}),u=new Ts(l),d=.2+i()*.26;u.scale.set(d,d,1),u.position.set(o,c,s),e.add(u),r.motes.push({sprite:u,bx:o,by:c,bz:s,phase:i()*6.28,amp:.9+i()*.8,mat:l,base:.42+i()*.25})}}{let r=new ef({color:2374202,roughness:.2,metalness:.25,transparent:!0,opacity:.86,emissive:926754,emissiveIntensity:.35});for(let[n,i,a]of[[-64.5,-37.5,4.2],[-52.5,-42.5,3.6],[-66.5,-44,3],[-49.5,-28.5,2.6],[-63,-29.5,2.5],[-57.5,-44.5,3.1],[-70,-33,2.8]]){let o=W(n,i);for(let e=0;e<6;e++){let r=e/6*t;o=Math.max(o,W(n+Math.cos(r)*a*.8,i+Math.sin(r)*a*.8))}let s=new pu(a,20);s.rotateX(-Math.PI/2);let c=new Cc(s,r);c.position.set(n,o+.06,i),c.scale.set(1,1,.72+Math.abs(n*7+i*3)%3*.12),c.receiveShadow=!0,e.add(c)}let a=new mu(.035,.055,1,4);a.translate(0,.5,0);let o=new sl(a,new ef({color:0xffffff,roughness:.95}),150),s=new bi,c=[new H(6191685),new H(8358474),new H(4876868),new H(9076040)],l=0;for(let e=0;e<900&&l<150;e++){let e=i()*t,n=Math.sqrt(i())*22,r=-58+Math.cos(e)*n,a=-36+Math.sin(e)*n;if(!_2(r,a)||A(r,a)<2.3||Math.hypot(r- -58.8,a- -34.4)<3.6)continue;let u=W(r,a),d=1.1+i()*1.5;s.position.set(r,u-.04,a),s.rotation.set((i()-.5)*.16,i()*t,(i()-.5)*.16),s.scale.set(1,d,1),s.updateMatrix(),o.setMatrixAt(l,s.matrix),o.setColorAt(l,c[l%c.length]),l++}o.count=l,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),e.add(o);let u=[[-68.5,-37.5,4.4],[-60.5,-47.2,3.8],[-47.5,-43.5,4.1],[-72,-28,3.6],[-50.2,-47.8,3.4]],d=K(4866102,{rough:.98});for(let[t,r,a]of u){let o=W(t,r);q(e,G.cyl6,d,[t,o+a*.45,r],[.34,a,.34],[.06,i()*3,.08]),q(e,G.cyl6,d,[t+.65,o+a*.72,r+.15],[.13,2.2,.13],[.35,0,-.85]),q(e,G.cyl6,d,[t-.55,o+a*.62,r-.2],[.11,1.8,.11],[-.4,0,.95]),n.push({x:t,z:r,r:.5,kind:`tree`})}}{let n=new hu(.5,1,4);n.translate(0,.5,0);let a=new sl(n,new ef({color:0xffffff,roughness:.96}),220),o=new bi,s=[new H(0xd4b352),new H(0xb99a3e),new H(0xe0c468),new H(0x9f8b3c)],c=0;for(let e=0;e<1200&&c<220;e++){let e=i()*t,n=Math.sqrt(i())*22,r=62+Math.cos(e)*n,l=-10+Math.sin(e)*n;if(h2(r,l)<23||A(r,l)<2.1)continue;let u=W(r,l);if(u<.1||u>7||Math.hypot(r-63.5,l+8.5)<3.4||Math.hypot(r-61.5,l+13.5)<3.4)continue;let d=.22+i()*.22;o.position.set(r,u-.04,l),o.rotation.set((i()-.5)*.28,i()*t,(i()-.5)*.28),o.scale.set(d,.75+i()*.85,d),o.updateMatrix(),a.setMatrixAt(c,o.matrix),a.setColorAt(c,s[c%s.length]),c++}a.count=c,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),e.add(a);for(let n=0;n<12;n++){let n=i()*t,a=3+i()*17,o=62+Math.cos(n)*a,s=-10+Math.sin(n)*a,c=W(o,s)+.8+i()*2.6,l=new ds({map:w2(`#ffe29a`),color:0xffffff,transparent:!0,opacity:.45,blending:2,depthWrite:!1}),u=new Ts(l),d=.16+i()*.2;u.scale.set(d,d,1),u.position.set(o,c,s),e.add(u),r.motes.push({sprite:u,bx:o,by:c,bz:s,phase:i()*6.28,amp:1.2+i()*.8,mat:l,base:.32+i()*.22})}}{let a=p2.find(e=>e.id===`crag_mine`),o=a.x,l=a.z,u=J(e,[o,W(o,l),l],[0,-.35,0]),d=K(6706764,{rough:.98}),p=K(4931385,{rough:.98}),m=K(8414029,{rough:.97});q(u,G.ico1,d,[0,1.9,-2.2],[4.4,3.4,3.4]),q(u,G.ico,p,[-3.2,1.5,-1.6],[2.5,2.6,2.7]),q(u,G.ico,m,[3.3,1.7,-1.5],[2.4,2.8,2.5]),q(u,G.ico,d,[.2,3.9,-2.6],[2.9,2.2,2.4]),q(u,G.box,K(854795,{rough:1}),[0,1.55,1.12],[2.35,2.75,.35],[0,0,0],!1);let h=Math.cos(.35),g=Math.sin(.35);for(let e of[-1.35,1.35])q(u,G.cyl6,s,[e,1.55,1.55],[.2,3.1,.2]),q(u,G.box,s,[e*1.5,3.05,1.5],[.34,.3,3.4],[0,0,e*.06]),n.push({x:o+e*h+1.55*g,z:l-e*g+1.55*h,r:.55,kind:`mine`});q(u,G.box,c,[0,3.12,1.55],[3.4,.32,.42]),q(u,G.box,f,[0,3.38,1.55],[3.15,.16,.5]);for(let e of[-1.08,1.08])q(u,G.sphereLow,K(0xffc45a,{emissive:0xff9a2e,emissiveIntensity:2.3,rough:.3}),[e,2.45,1.82],[.15,.19,.12],[0,0,0],!1),c4(u,`#ffb347`,[e,2.45,1.86],1.9,.55);let _=new fp(0xffa24a,12,14,2);_.position.set(0,2.3,2.2),u.add(_);for(let e=0;e<5;e++){0-e*0;let t=2.3+e*.62;q(u,G.box,s,[-.55,.08,t],[.12,.1,.55]),q(u,G.box,s,[.55,.08,t],[.12,.1,.55])}for(let e of[-.48,.48])q(u,G.box,K(4869460,{metal:.6,rough:.5}),[e,.16,3.75],[.08,.08,3.2]);let v=J(u,[0,0,4.55]);q(v,G.box,K(5916214,{rough:.8}),[0,.66,0],[1.15,.62,1.5]),q(v,G.box,K(3353124,{rough:.7}),[0,.84,0],[.95,.36,1.28]),q(v,G.ico,K(5988201,{rough:.8,metal:.3}),[0,1.02,.15],[.56,.34,.62]),q(v,G.ico,K(9067068,{rough:.85}),[-.18,1,-.24],[.36,.28,.34]);for(let e of[-.6,.6])for(let t of[-.48,.48])q(v,G.cyl,K(2894376,{rough:.7}),[e,.34,t],[.26,.12,.26],[0,0,Math.PI/2]);n.push({x:o+4.55*g,z:l+4.55*h,r:1,kind:`cart`});for(let[e,t,n]of[[1.95,2.15,.55],[-1.9,2.2,.45],[2.2,.8,.38]])q(u,G.ico,K(6119528,{rough:.8,metal:.3}),[e,.34,t],[n,n*.75,n],[.3,.6,.2]);q(u,G.box,K(3091242,{rough:.9}),[0,.06,2.4],[1.5,.08,2],[0,0,0],!1);for(let n=0;n<14;n++){let n=i()*t,a=2+i()*13,o=65+Math.cos(n)*a,s=-50+Math.sin(n)*a,c=W(o,s)+.5+i()*3.2,l=new ds({map:w2(`#ff9a4e`),color:0xffffff,transparent:!0,opacity:.55,blending:2,depthWrite:!1}),u=new Ts(l),d=.18+i()*.26;u.scale.set(d,d,1),u.position.set(o,c,s),e.add(u),r.motes.push({sprite:u,bx:o,by:c,bz:s,phase:i()*6.28,amp:.6+i()*.6,mat:l,base:.36+i()*.28})}}{let t=[[71,-44,7.2],[75,-48.5,6],[68.5,-41,4.6],[74.5,-55.5,6.2],[56.5,-56,4.4],[79,-52,5],[51.5,-50.5,4.2],[72.5,-37.5,4.8],[62.5,-64,5.4]],a=K(6245699,{rough:.98}),o=K(8018759,{rough:.97}),s=K(0xff7a33,{emissive:0xff5a1f,emissiveIntensity:2.4,rough:.4});for(let[r,c,l]of t){if(!_2(r,c))continue;let t=W(r,c),u=1.1+l%1*.7;q(e,G.cone5,Math.round(l)%2?a:o,[r,t+l*.46,c],[u,l,u],[(i()-.5)*.2,i()*3,(i()-.5)*.2]),q(e,G.dodeca,a,[r,t+.32,c],[u*.95,.75,u*.9],[.2,i()*2,.1]),Math.round(l)%3==0&&(q(e,G.box,s,[r,t+l*.42,c+u*.82],[.16,l*.34,.08],[0,0,.1],!1),c4(e,`#ff7a36`,[r,t+l*.45,c+u*.9],2.4,.45)),n.push({x:r,z:c,r:u*.7,kind:`spire`})}for(let[t,n,r,i,a]of[[59.5,-54.5,4.2,.7,.5],[70.5,-50.5,5,.65,-.6],[63,-61.5,3.8,.8,1.1],[67.5,-44.5,3.5,.6,-.2],[54,-48,3.2,.55,.9],[74,-59.5,4.4,.6,.3]]){if(!_2(t,n))continue;let o=W(t,n);q(e,G.box,s,[t,o+.08,n],[r,.05,i],[0,a,0],!1),c4(e,`#ff8a3c`,[t,o+.35,n],2,.32)}let c=new fp(0xff7a36,14,46,2);c.position.set(65,W(65,-52)+6,-52),e.add(c),r.cragLight=c}}let se=new Float32Array(3120),ce=[];for(let e=0;e<520;e++)ce.push({x:(i()-.5)*56,y:i()*30,z:(i()-.5)*56,s:28+i()*16});let le=new es;le.setAttribute(`position`,new lo(se,3));let ue=new ml({color:0xbcd8ff,transparent:!0,opacity:.48,depthWrite:!1}),de=new El(le,ue);de.frustumCulled=!1,de.visible=!1,e.add(de);let fe=fy.time,pe=fy.weather,me=uy[fe],he=dy[pe],ge=new Map;function _e(){let n=me,i=he,u=i.brightness;s.color.set(n.sunColor),s.intensity=n.sunIntensity*cv(.72,1,u),a.color.set(n.hemiSky),a.groundColor.set(n.hemiGround),a.intensity=n.hemiIntensity*cv(.78,1,u),o.color.set(n.hemiSky),o.intensity=n.ambient*1.5*cv(.8,1,u),e.fog.color.set(n.fogColor).multiplyScalar(cv(.72,1,u)),e.fog.density=n.fogDensity*i.fogMul,t&&(t.toneMappingExposure=n.exposure*cv(.86,1,u)),function(e,t){let n=+(t.fogMul>1.5);for(let r of b)r.mat.color.set(e.cloudColor).multiplyScalar(cv(.7,1,t.brightness)),r.mat.opacity=sv(r.baseOpacity*(1+n*.35)*(pe===`rain`?1.15:1),0,.92)}(n,i),p.opacity=sv((n.night-.12)*1.25,0,.95),l.uniforms.uTop.value.set(n.skyTop).multiplyScalar(cv(.75,1,u)),l.uniforms.uMid.value.set(n.skyMid).multiplyScalar(cv(.75,1,u)),l.uniforms.uHorizon.value.set(n.skyHorizon).multiplyScalar(cv(.75,1,u)),l.uniforms.uNight.value=n.night,l.uniforms.uSunColor.value.set(n.sunColor),c.set(n.sunDir[0],n.sunDir[1],n.sunDir[2]).normalize(),l.uniforms.uSunDir.value.copy(c),g.position.copy(c).multiplyScalar(340),v.position.copy(c).multiplyScalar(338),h.color.set(n.night>.7?`#b9ccff`:n.sunColor),_.color.set(n.night>.7?`#e9f0ff`:`#fff6e2`),g.scale.setScalar(n.night>.7?46:66),v.scale.setScalar(n.night>.7?17:24);let d=new H(`#17405a`).lerp(new H(`#07101f`),n.night*.72).multiplyScalar(cv(.8,1,u)),f=new H(`#3c8ba0`).lerp(new H(`#16324f`),n.night*.62).multiplyScalar(cv(.8,1,u));E.uniforms.uDeep.value.copy(d),E.uniforms.uShallow.value.copy(f),E.uniforms.uHighlight.value.set(n.night>.6?`#9db8ff`:`#d3efff`),E.uniforms.uNight.value=n.night,r.nightFactor=n.night}function ve(e){return fe=uy[e]?e:`golden`,me=uy[fe],_e(),fe}function ye(e){return pe=dy[e]?e:`clear`,he=dy[pe],de.visible=he.rain>0,ue.opacity=he.rain>0?.52:0,_e(),pe}let be=new B(0,0,20);return ve(fe),ye(pe),{colliders:n,animated:r,sun:s,hemi:a,ambient:o,water:D,sky:u,terrain:T,roads:M,trees:ae,applyTime:ve,applyWeather:ye,update:function(e,t,n){var a;n&&be.copy(n),E.uniforms.uTime.value=t,u.position.set(be.x,0,be.z),m.position.set(be.x,0,be.z),s.position.set(be.x+c.x*70,be.y+c.y*70+12,be.z+c.z*70),s.target.position.set(be.x,be.y,be.z+6),s.target.updateMatrixWorld();for(let e of r.banners)e.pivot.rotation.z=Math.sin(t*1.7+e.phase)*.085,e.pivot.rotation.x=Math.sin(t*2.3+e.phase*1.7)*.045;for(let e of r.flames){var o,l;let n=(o=e.phase)==null?0:o;e.meshes.forEach((e,r)=>{ge.has(e)||ge.set(e,e.scale.clone());let i=ge.get(e),a=.86+.26*Math.abs(Math.sin(t*8.5+r*1.9+n));e.scale.set(i.x*(.94+.1*Math.sin(t*12+r)),i.y*a,i.z*(.94+.1*Math.cos(t*10+r))),e.rotation.y=t*(1.4+r*.4)+r,e.rotation.z=Math.sin(t*5+r*2)*.09}),e.light&&(e.light.intensity=((l=e.baseIntensity)==null?20:l)*(.84+.2*Math.sin(t*11+n)+.07*Math.sin(t*23.3+n))),e.embers&&(e.embers.material.emissiveIntensity=2.1+.45*Math.sin(t*6+n))}let d=(a=r.nightFactor)==null?0:a;for(let e of r.lights){let n=e.group.userData.light;n&&(e.baseIntensity==null&&(e.baseIntensity=n.intensity),n.intensity=e.baseIntensity*(.42+.9*d)*(.94+.06*Math.sin(t*7+e.group.position.x)))}r.ruinLight&&(r.ruinLight.intensity=22+7*Math.sin(t*2.2)),r.citadelLight&&(r.citadelLight.intensity=38+10*Math.sin(t*3.1)),r.cragLight&&(r.cragLight.intensity=13+4*Math.sin(t*2.7+1.2));for(let e of r.smoke){let n=(t*.16+e.phase)%1,r=n*4.6;e.sprite.position.set(e.origin.x+Math.sin(t*.7+e.phase*9)*(.15+n*.7)+n*.9,e.origin.y+r,e.origin.z+Math.cos(t*.6+e.phase*7)*(.1+n*.4));let i=.8+n*2.6;e.sprite.scale.set(i,i,1),e.mat.opacity=Math.sin(Math.min(1,n*1.35)*Math.PI)*.26*(1-n*.35)}for(let n of r.motes)if(n.kind===`circle`)n.mesh.rotation.z+=e*n.speed,n.mat.opacity=n.base+.1*Math.sin(t*1.8);else{let e=t+n.phase;n.sprite.position.set(n.bx+Math.sin(e*.45)*n.amp,n.by+Math.sin(e*.8+n.phase)*.7,n.bz+Math.cos(e*.38)*n.amp),n.mat.opacity=n.base*(.55+.45*Math.sin(e*1.4))}for(let t of b)t.sprite.position.x+=t.speed*e,t.sprite.position.x>230&&(t.sprite.position.x=-230);if(de.visible){de.position.set(be.x,0,be.z);for(let t=0;t<520;t++){let n=ce[t];n.y-=n.s*e,n.x+=5.5*e*.4,n.y<-1&&(n.y+=31,n.x=(i()-.5)*56,n.z=(i()-.5)*56),n.x>28&&(n.x-=56);let r=t*6;se[r]=n.x,se[r+1]=n.y+16,se[r+2]=n.z,se[r+3]=n.x+.09,se[r+4]=n.y+16-1.15,se[r+5]=n.z+.04}le.attributes.position.needsUpdate=!0}},getTime:()=>fe,getWeather:()=>pe,distToRoad:A}}(n,t),$.worldSettings=function(){let e=eC(()=>JSON.parse(localStorage.getItem(x9)||`null`),null),t={...fy};if(e&&typeof e==`object`){uy[e.time]&&(t.time=e.time),dy[e.weather]&&(t.weather=e.weather);for(let n of[`xpMult`,`goldMult`,`dropMult`])Number.isFinite(Number(e[n]))&&(t[n]=sv(Number(e[n]),.5,10));t.maintenance=!!e.maintenance,t.chatLocked=!!e.chatLocked}return t}(),$.world.applyTime($.worldSettings.time),$.world.applyWeather($.worldSettings.weather),$.mapCanvas=function(){let e=document.createElement(`canvas`);e.width=488,e.height=400;let t=e.getContext(`2d`),n=t.createImageData(488,400),r=n.data;for(let e=0;e<400;e++){let t=x4.z1+e/400*x4.h;for(let n=0;n<488;n++){let i=x4.x1+n/488*x4.w,a=W(i,t),o=b2(i,t,a),s=h2(i,t);if(s<19.2){let e=C4((19.2-s)/6.2,0,1),t=S4(60,22,e),n=S4(128,62,e),r=S4(152,96,e);o=[Math.round(S4(o[0],t,Math.min(1,(19.2-s)*1.4))),Math.round(S4(o[1],n,Math.min(1,(19.2-s)*1.4))),Math.round(S4(o[2],r,Math.min(1,(19.2-s)*1.4)))]}if(a>8){let e=C4((a-8)/12,0,1);o=[Math.round(S4(o[0],214,e)),Math.round(S4(o[1],222,e)),Math.round(S4(o[2],232,e))]}let c=C4(1+(a-W(i+2,t+2))*.11,.72,1.25),l=(e*488+n)*4;r[l]=C4(o[0]*c,0,255),r[l+1]=C4(o[1]*c,0,255),r[l+2]=C4(o[2]*c,0,255),r[l+3]=255}}t.putImageData(n,0,0);let i=488/x4.w,a=400/x4.h,o=e=>(e-x4.x1)*i,s=e=>(e-x4.z1)*a;t.lineCap=`round`,t.lineJoin=`round`;for(let e of f2)t.beginPath(),e.forEach(([e,n],r)=>r?t.lineTo(o(e),s(n)):t.moveTo(o(e),s(n))),t.strokeStyle=`rgba(52, 39, 26, 0.45)`,t.lineWidth=3.2,t.stroke(),t.strokeStyle=`rgba(198, 170, 118, 0.55)`,t.lineWidth=1.25,t.stroke();return t.strokeStyle=`rgba(206, 180, 255, 0.28)`,t.lineWidth=1.5,t.beginPath(),t.arc(o(36),s(-39),13.2*i,0,Math.PI*2),t.stroke(),t.strokeStyle=`rgba(255, 138, 80, 0.35)`,t.beginPath(),t.arc(o(-8),s(-69),15*i,0,Math.PI*2),t.stroke(),e}();let i=new ac({color:0xffcf6e,transparent:!0,opacity:.82,depthWrite:!1,blending:2,side:2,fog:!1}),a=new Cc(new md(.86,1,40),i);a.rotation.x=-Math.PI/2,a.visible=!1,a.renderOrder=5,n.add(a),$.targetRing=a,$.fx=function(e){let t=[],n=[],r=[],i=Y(`#float-layer`);function a(t,n,r){let i=e.camera,a=e.renderer.domElement;return T7.set(t,n,r).project(i),{x:(T7.x*.5+.5)*a.clientWidth,y:(-T7.y*.5+.5)*a.clientHeight,visible:T7.z>-1&&T7.z<1,depth:T7.z}}function o(e,t,n,r,o=``){if(!i)return;let s=a(e,t,n);if(!s.visible||s.x<-40||s.x>window.innerWidth+40||s.y<-40||s.y>window.innerHeight+40)return;let c=document.createElement(`div`);c.className=`float-text ${o}`.trim(),c.textContent=r,c.style.left=`${s.x+(Math.random()-.5)*26}px`,c.style.top=`${s.y}px`,i.appendChild(c);let l=()=>c.remove();c.addEventListener(`animationend`,l,{once:!0}),setTimeout(l,1300)}function s(e,t=.8){return new ac({color:e,transparent:!0,opacity:t,blending:2,depthWrite:!1,side:2,fog:!1})}function c(e,t,n=.82){let r=new Cc(new md(e*n,e,48),s(t,.85));return r.rotation.x=-Math.PI/2,r}function l(n,{life:r=.45,grow:i=0,from:a=.85,hold:o=0,fadeRatio:s=.5,onDone:c=null}={}){return e.scene.add(n),t.push({mesh:n,life:r,maxLife:r+o,age:0,grow:i,from:a,hold:o,fadeRatio:s,baseOpacity:n.material.opacity,onDone:c}),n}function u(e){e.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.dispose()):e.material.dispose())}),e.parent&&e.parent.remove(e)}function d(e,t=`#ffe4a6`,n=4,r=.45,i=.1){let a=c(n,t);a.position.set(e.x,e.y+i,e.z),l(a,{life:r,grow:.25,from:.82,fadeRatio:.7})}function f(t,n=`#ffd27a`,i=10,a=4.5){let o=w2(n),s=[];for(let n=0;n<i;n++){let n=new ds({map:o,color:0xffffff,transparent:!0,opacity:.95,blending:2,depthWrite:!1}),r=new Ts(n),i=Math.random()*Math.PI*2,c=Math.random()*Math.PI*.55,l=a*(.4+Math.random()*.8);r.position.set(t.x,t.y+.9,t.z);let u=.3+Math.random()*.35;r.scale.set(u,u,1),e.scene.add(r),s.push({sprite:r,mat:n,vx:Math.cos(i)*Math.cos(c)*l,vy:Math.sin(c)*l+1.4,vz:Math.sin(i)*Math.cos(c)*l,age:0,life:.45+Math.random()*.35})}r.push(s)}function p(e,t,n=`#9bdcff`,r=.28,i=.09){let a=new B(e.x,e.y,e.z),o=new B(t.x,t.y,t.z),c=a.distanceTo(o);if(c<.05)return;let u=new Cc(new mu(i,i*.7,c,6,1,!0),s(n,.9));u.position.copy(a).add(o).multiplyScalar(.5),e9.copy(o).sub(a).normalize(),t9.setFromUnitVectors(E7,e9),u.quaternion.copy(t9),l(u,{life:r,from:1,fadeRatio:.9})}return{projectXYZ:a,floatXYZ:o,floatAt:function(e,t,n=``){o(e.x,e.y,e.z,t,n)},slash:function(e,t,n=`#ffe2a8`,r=1){let i=new Cc(new gd(1.5*r,.16*r,6,24,Math.PI*1.15),s(n,.95));i.position.set(e.x+Math.sin(t)*1.1,e.y+1.25,e.z+Math.cos(t)*1.1),i.rotation.x=Math.PI/2-.35,i.rotation.z=-t-Math.PI*.2,l(i,{life:.22,grow:2.2,from:.7,fadeRatio:.8})},ring:d,telegraph:function(n,r,i=`#ff8a3c`,a=.7){let o=new V,l=c(r,i,.9),d=new Cc(new pu(r*.9,40),s(i,.16));return d.rotation.x=-Math.PI/2,o.add(d,l),o.position.set(n.x,n.y+.12,n.z),e.scene.add(o),t.push({mesh:o,life:a,maxLife:a,age:0,grow:0,from:1,hold:a,fadeRatio:1,baseOpacity:1,isGroup:!0,onDone:()=>u(o)}),o},burst:f,beam:p,lightning:function(e,t,n=`#ffe46b`){let r=[],i=new B(e.x,e.y,e.z),a=new B(t.x,t.y,t.z);for(let e=0;e<=7;e++){let t=e/7,n=i.clone().lerp(a,t);e>0&&e<7&&(n.x+=(Math.random()-.5)*1.15,n.y+=(Math.random()-.5)*.8,n.z+=(Math.random()-.5)*1.15),r.push(n)}for(let e=0;e<r.length-1;e++)p(r[e],r[e+1],n,.22,.07);f(a,n,6,3.5)},projectile:function({from:t,to:r,color:i=`#ffb14e`,speed:a=24,size:o=.5,onHit:s=null,trail:c=!0,life:l=4}){let u=w2(i),d=new ac({color:i,transparent:!0,opacity:.98,fog:!1}),f=new Cc(new hd(o,10,8),d),p=new Ts(new ds({map:u,color:0xffffff,transparent:!0,opacity:.9,blending:2,depthWrite:!1}));p.scale.setScalar(o*5.2),f.add(p);let m=new B(t.x,t.y,t.z);f.position.copy(m),e.scene.add(f);let h={mesh:f,pos:m,speed:a,color:i,onHit:s,trail:c,trailT:0,age:0,life:l,done:!1,to:r&&typeof r==`object`?r:null,getTo:typeof r==`function`?r:null};return n.push(h),h},levelUp:function(e,t=`#ffe08a`){d(e,t,3.2,.75),d(e,`#ffffff`,1.8,.55),f(e,t,16,5.5),p({x:e.x,y:e.y+.2,z:e.z},{x:e.x,y:e.y+10,z:e.z},t,.8,.5)},update:function(i,a){for(let e=t.length-1;e>=0;e--){let n=t[e];n.age+=i;let r=Math.min(1,n.age/n.life);if(n.grow){let e=n.from+n.grow*r;n.mesh.scale.setScalar(e)}n.isGroup?n.mesh.traverse(e=>{e.material&&`opacity`in e.material&&(e.material.opacity=(1-r)*.7+.15)}):n.age>n.life-n.life*n.fadeRatio&&(n.mesh.material.opacity=Math.max(0,n.baseOpacity*(1-(n.age-(n.life-n.life*n.fadeRatio))/Math.max(.01,n.life*n.fadeRatio)))),n.age>=n.maxLife&&(n.onDone&&n.onDone(),u(n.mesh),t.splice(e,1))}for(let r=n.length-1;r>=0;r--){let a=n[r];a.age+=i;let o=a.to;if(a.getTo&&(o=a.getTo()),!o){u(a.mesh),n.splice(r,1);continue}e9.set(o.x,o.y,o.z).sub(a.pos);let s=e9.length(),c=a.speed*i;if(s<=Math.max(c,.45)||a.age>a.life){if(!a.done&&(a.done=!0,a.onHit))try{a.onHit({x:o.x,y:o.y,z:o.z})}catch(e){console.warn(e)}f(o,a.color,5,2.4),u(a.mesh),n.splice(r,1)}else if(e9.multiplyScalar(c/s),a.pos.add(e9),a.mesh.position.copy(a.pos),a.trail&&(a.trailT-=i,a.trailT<=0)){a.trailT=.035;let n=new Ts(new ds({map:w2(a.color),color:0xffffff,transparent:!0,opacity:.55,blending:2,depthWrite:!1}));n.position.copy(a.pos),n.scale.setScalar(.7),e.scene.add(n),t.push({mesh:n,life:.28,maxLife:.28,age:0,grow:0,from:1,hold:0,fadeRatio:1,baseOpacity:.55})}}for(let e=r.length-1;e>=0;e--){let t=r[e],n=!1;for(let e of t){if(e.age>=e.life)continue;e.age+=i,n=!0;let t=e.age/e.life;e.vy-=9*i,e.sprite.position.x+=e.vx*i,e.sprite.position.y+=e.vy*i,e.sprite.position.z+=e.vz*i,e.mat.opacity=Math.max(0,.95*(1-t));let r=.5*(1-t*.6);e.sprite.scale.set(r,r,1)}if(!n){for(let e of t)e.mat.dispose(),e.sprite.parent&&e.sprite.parent.remove(e.sprite);r.splice(e,1)}}},clear(){for(let e of t)e.onDone&&e.onDone(),u(e.mesh);t.length=0;for(let e of n)u(e.mesh);n.length=0;for(let e of r)for(let t of e)t.mat.dispose(),t.sprite.parent&&t.sprite.parent.remove(t.sprite);r.length=0}}}($),$.ui=function(e){let t=new Map,n=[],r=0,i=``,a=``,o=``,s=24,c=13;function l(e,t){if(e.divider)return`<div class="slot-divider"></div>`;let n=t?``:`
      <div class="slot-tip">
        <strong>${X(e.tipTitle)}</strong>
        <div class="tip-meta">${(e.tipMeta||[]).map(e=>`<span>${X(e)}</span>`).join(``)}</div>
        <em>${X(e.tipDesc)}</em>
        ${e.tipLock?`<span class="tip-lock">${X(e.tipLock)}</span>`:``}
      </div>`;return`<button class="slot ${e.cls||``}" data-action="${X(e.action)}" style="--sc:${e.color}" type="button" aria-label="${X(e.name)}">
      <span class="slot-key">${X(e.key)}</span>
      <span class="slot-icon">${Z(e.icon)}</span>
      ${e.cost?`<span class="slot-cost">${e.cost}</span>`:``}
      <span class="slot-count hidden"></span>
      <span class="slot-cd"></span>
      ${e.locked?`<span class="slot-lock">${Z(`lock`)}</span>`:``}
      <span class="slot-name">${X(e.name)}</span>
      ${n}
    </button>`}function u(e,t,n,r,i=` / `){let a=Y(e),o=Y(t),s=r>0?sv(n/r,0,1)*100:0;a&&(a.style.width=`${s.toFixed(1)}%`),o&&(o.textContent=`${uv(Math.max(0,n))}${i}${uv(r)}`)}function d(t){let n=Y(`#pf-buffs`);if(!n||!e.state)return;let r=[];e.buffs.warcry>0&&r.push(`<span class="buff-chip good">${Z(`shield`)} Okrzyk ${Math.ceil(e.buffs.warcry)}s</span>`),e.buffs.slowT>0&&r.push(`<span class="buff-chip bad">${Z(`snowflake`)} Spowolnienie ${Math.ceil(e.buffs.slowT)}s</span>`);let i=r.join(``);n.dataset.sig!==i&&(n.dataset.sig=i,n.innerHTML=i,x7(n))}function f(){let t=Y(`#quest-tracker-list`),n=e.state;if(!t||!n)return;let r=[];for(let e of Object.keys(Sv)){let t=n.quests[e];t&&t.status===`active`&&r.push({q:Sv[e],ready:r2(n,e)})}r.sort((e,t)=>Number(t.ready)-Number(e.ready)),r.length?(t.innerHTML=r.map(({q:t,ready:r})=>{var i;let a=t.objectives.map((e,r)=>{let i=n2(n,t,e,r),a=i>=e.count;return`<div class="qt-obj ${a?`done`:``}">${Z(a?`check`:`circle-dot`)}<span>${X(e.label)}</span><b>${i}/${e.count}</b></div>`}).join(``),o=(i=e.entities)==null?void 0:i.npcs.find(e=>e.def.id===t.giver),s=r?`<div class="qt-cta">${Z(`map-pin`)} Wróć do: ${X((o==null?void 0:o.def.name)||t.giver)} — oddaj zadanie</div>`:``;return`<div class="qt-quest">
        <div class="qt-title"><span class="qt-cat ${t.category}">${t.category===`main`?`Główny`:`Poboczny`}</span><strong>${X(t.title)}</strong></div>
        ${a}${s}
      </div>`}).join(``),x7(t)):t.innerHTML=`<div class="qt-empty">Brak aktywnych zadań. Porozmawiaj z mieszkańcami Wilczej Polany.</div>`}function p(){let t=e.state,n=e.target,r=Y(`#target-frame`),i=Y(`#boss-bar`),a=Y(`#hud`);if(!r||!a)return;if(!n||!n.alive||!t){r.classList.add(`hidden`),i==null||i.classList.add(`hidden`),a.classList.remove(`boss-active`);return}r.classList.remove(`hidden`);let o=!!n.def.elite;r.classList.toggle(`elite`,o);let s=Y(`#target-name`);s&&(s.textContent=(n.def.boss,n.name));let c=Y(`#target-level`);c&&(c.textContent=`Poz. ${n.level}${n.def.boss?` · Boss`:o?` · Elita`:``}`),u(`#target-hp-fill`,`#target-hp-text`,n.hp,n.maxHp);let l=Y(`#target-emblem`);l&&l.dataset.kind!==(n.def.boss?`boss`:n.def.stationary?`metin`:o?`elite`:`enemy`)&&(l.dataset.kind=n.def.boss?`boss`:n.def.stationary?`metin`:o?`elite`:`enemy`,l.innerHTML=Z(n.def.boss?`crown`:n.def.stationary?`gem`:o?`shield-alert`:`skull`),x7(l));let d=Y(`#target-status`);if(d){var f;let e=[];n.stun>0&&e.push(`<span class="buff-chip good">Ogłuszenie ${n.stun.toFixed(1)}s</span>`),n.slowT>0&&e.push(`<span class="buff-chip">Spowolnienie</span>`),(f=n.dots)!=null&&f.length&&e.push(`<span class="buff-chip bad">Trucizna</span>`);let t=e.join(``);d.dataset.sig!==t&&(d.dataset.sig=t,d.innerHTML=t)}if(n.def.boss){i==null||i.classList.remove(`hidden`),a.classList.add(`boss-active`);let e=Y(`#boss-name`),t=Y(`#boss-level`);e&&(e.textContent=n.name),t&&(t.textContent=`Poz. ${n.level}`),u(`#boss-hp-fill`,`#boss-hp-text`,n.hp,n.maxHp)}else i==null||i.classList.add(`hidden`),a.classList.remove(`boss-active`)}function m(){let t=e.state,n=e.entities,r=e.player;return{herbs:n.herbs,fishSpots:n.fishSpots,bots:n.bots.map(e=>({nick:e.def.nick,x:e.x,z:e.z,online:e.online})),enemies:n.enemies,npcs:n.npcs.map(e=>({name:e.def.name,x:e.x,z:e.z})),target:e.target&&e.target.alive?e.target:null,player:t?{x:r.x,z:r.z,facing:r.facing,nick:t.nick}:null}}function h(t=!1){let n=Y(`#minimap-canvas`);if(!n||!e.mapCanvas)return;let i=performance.now();if(!t&&i-r<110)return;r=i;let a=n.getContext(`2d`),o={mode:`mini`,w:n.width,h:n.height,cx:e.player.x,cz:e.player.z,radius:40};w4(a,e.mapCanvas,o,m());let s=Y(`#minimap-coords`);s&&(s.textContent=`${Math.round(e.player.x)}, ${Math.round(e.player.z)}`)}let g=e=>{e.style.display!==`none`&&(e.style.display=`none`)};function _(t,n,r,i,a){if(!t)return;let o=e.fx.projectXYZ(n,r,i),s=Math.hypot(n-e.player.x,i-e.player.z);!o.visible||o.x<-60||o.x>window.innerWidth+60||o.y<-60||o.y>window.innerHeight+80||s>a?g(t.el):(t.el.style.display===`none`&&(t.el.style.display=``),t.el.style.left=`${o.x.toFixed(1)}px`,t.el.style.top=`${o.y.toFixed(1)}px`,t.el.style.opacity=s>a*.8?String(sv(1-(s-a*.8)/(a*.2),0,1)):``)}function v(){if(!e.active||!e.state)return;let t=e.entities,n=e.state,r=n.settings.labels;for(let e of t.npcs){if(!r){g(e.label.el);continue}let t=!1,i=!1;for(let r of e.def.quests||[]){let e=t2(n,r);e===`ready`&&(t=!0),e===`available`&&(i=!0)}e.label.el.classList.toggle(`quest-ready`,t);let a=t?`Oddaj zadanie`:i?`Nowe zadanie`:e.def.title;e.label.lastSub!==a&&(e.label.lastSub=a,e.label.subEl.textContent=a),_(e.label,e.x,e.y+2.45,e.z,44)}for(let e of t.bots)!r||!e.online?g(e.label.el):_(e.label,e.x,e.y+2.25,e.z,36);for(let n of t.enemies){let t=n.label;if(!t)continue;if(!r||!n.alive){g(t.el);continue}let i=Math.hypot(n.x-e.player.x,n.z-e.player.z),a=e.target===n,o=a?70:n.def.boss?46:34;i>o?g(t.el):n.def.boss&&(a||n.aggroed)?t.el.style.display!==`none`&&(t.el.style.display=`none`):(t.el.classList.toggle(`targeted`,a),t.fillEl&&(t.fillEl.style.width=`${sv(n.hp/n.maxHp,0,1)*100}%`),t.lastHp!==Math.round(n.hp)&&(t.lastHp=Math.round(n.hp)),_(t,n.x,n.y+n.height+.42,n.z,o))}}let y={messages:[],tab:`global`,unread:0},b={global:`Globalny`,guild:`Gildia`,system:`System`};function x(){let e=Y(`#btn-chat-mobile`);e&&e.classList.toggle(`has-unread`,y.unread>0)}function S(e){y.tab=e;for(let t of b7(`#chat-tabs button`))t.classList.toggle(`active`,t.dataset.chatTab===e);let t=Y(`#chat-channel-label`);t&&(t.textContent=`[${b[e]}]`,t.classList.toggle(`guild`,e===`guild`)),C(),w(),x()}function C(){let t=Y(`#chat-input`),n=Y(`#chat-lock-note`),r=!!e.worldSettings.chatLocked;if(n&&n.classList.toggle(`hidden`,!r),t){let e=y.tab===`system`;t.disabled=r||e,t.placeholder=r?`Czat zablokowany przez administratora…`:e?`Kanał systemowy (tylko odczyt)`:`Napisz wiadomość… (Enter)`}}function w(){let e=Y(`#chat-messages`);e&&(e.innerHTML=y.messages.filter(e=>e.ch===y.tab).map(e=>`<div class="${[`chat-msg`,`ch-${e.ch}`,e.cls||``].join(` `).trim()}"><span class="ch-tag">${b[e.ch]||``}</span>${e.name?`<span class="ch-name">${X(e.name)}</span>`:``}<span class="ch-text">${X(e.text)}</span></div>`).join(``),e.scrollTop=e.scrollHeight)}function T(e){let t={ch:`global`,name:``,text:``,cls:``,...e};y.messages.push(t),y.messages.length>90&&y.messages.splice(0,y.messages.length-90),t.ch===y.tab?w():t.ch!==`system`&&(y.unread++,x()),t.ch===`system`&&y.tab===`system`&&w()}function E(){T({ch:`system`,name:``,text:`Witaj w Kronikach Aetherii! Świat czeka na twoją historię.`}),T({ch:`system`,name:``,text:`Naciśnij Enter, aby otworzyć czat. F8 otwiera panel administratora (tylko Kuba).`})}return{buildActionBars:function(){t.clear(),n=function(){let t=e.state;if(!t)return[];let n=fv[t.cls],r=pv[t.cls]||[],i=[];return i.push({action:`basic`,cls:`attack`,key:`LPM`,icon:n.icon,name:n.basicName,color:n.color,tipTitle:n.basicName,tipMeta:[`Darmowe`,`Zasięg `+n.base.range.toFixed(0)+` m`],tipDesc:`Podstawowy atak klasowy. Automatycznie powtarzany, gdy cel jest w zasięgu.`}),r.forEach((e,n)=>{let r=t.level<e.unlock;i.push({action:`skill:${n}`,key:String(n+1),icon:e.icon,name:e.name,color:e.color,cost:e.mp,locked:r,unlock:e.unlock,tipTitle:e.name,tipMeta:[`${e.mp} many`,`${e.cd} s`,r?`Poziom ${e.unlock}`:`Dostępna`],tipDesc:e.desc||e.short||``,tipLock:r?`Umiejętność odblokuje się na poziomie ${e.unlock}.`:``})}),i.push({action:`potion:hp`,key:`5`,icon:`flask-conical`,name:`Mikstura HP`,color:`#e35555`,tipTitle:`Mikstura zdrowia`,tipMeta:[`Klawisz 5`],tipDesc:`Wypija najlepszą dostępną miksturę przywracającą zdrowie.`}),i.push({action:`potion:mp`,key:`6`,icon:`flask-round`,name:`Mikstura MP`,color:`#4c8dff`,tipTitle:`Mikstura many`,tipMeta:[`Klawisz 6`],tipDesc:`Wypija najlepszą dostępną miksturę przywracającą manę.`}),i.push({divider:!0}),i.push({action:`interact`,key:`F`,icon:`hand`,name:`Interakcja`,color:`#a8f095`,tipTitle:`Interakcja`,tipMeta:[`Klawisz F`],tipDesc:`Rozmowa z NPC, zbieranie ziół, łowienie ryb lub oddanie zadania.`}),i}();let r=Y(`#action-bar`),i=Y(`#mobile-action-bar`);r&&(r.innerHTML=n.map(e=>l(e,!1)).join(``)),i&&(i.innerHTML=n.map(e=>l(e,!0)).join(``));for(let n of[r,i])if(n)for(let r of b7(`.slot`,n)){let n=r.dataset.action;t.has(n)||t.set(n,[]),t.get(n).push(r),r.addEventListener(`click`,t=>{var r;t.preventDefault(),(r=e.onAction)==null||r.call(e,n)})}x7(r),x7(i)},refreshHud:function(){let t=e.state;if(!t)return;let n=fv[t.cls],r=Sy(t),i=Y(`#player-frame`);i&&i.style.setProperty(`--cls`,n.color);let a=Y(`#pf-emblem`);a&&(a.innerHTML=Z(n.icon)),x7(a);let o=Y(`#pf-name`);o&&(o.textContent=t.nick);let s=Y(`#pf-title`);s&&(s.textContent=xv[t.activeTitle]||xv.nowicjusz);let c=Y(`#pf-level`);c&&(c.textContent=String(t.level)),u(`#hp-bar-fill`,`#hp-text`,t.hp,r.maxHp),u(`#mp-bar-fill`,`#mp-text`,t.mp,r.maxMp);let l=e.xpNeed||1;u(`#xp-bar-fill`,`#xp-text`,t.xp,l,` / `),f(),d(r)},refreshQuestTracker:f,updateHud:function(n,r){if(!e.state)return;p(),d(),function(){if(!e.state)return;let t=e.player,n=ey(t.x,t.z);if(n.id!==i){var r;i=n.id;let t=Y(`#zone-name`),a=Y(`#zone-sub`);t&&(t.textContent=n.name),a&&(a.textContent=n.sub);let o=Y(`.zone-chip`);o&&o.style.setProperty(`--zone-color`,n.color);let s=Y(`#zone-pin`);s&&(s.style.background=n.color,s.style.boxShadow=`0 0 12px ${n.color}`);let c=Y(`#minimap-zone`),l=Y(`#minimap-rec`);c&&(c.textContent=n.name),l&&(l.textContent=n.rec),(r=e.onZoneChange)==null||r.call(e,n)}let l=e.world.getTime();if(l!==a){var u;a=l;let e=Y(`#time-label`);e&&(e.textContent=((u=uy[l])==null?void 0:u.label)||l);let t=Y(`#meta-time`);if(t){let e=t.querySelector(`svg, i`);if(e){var d;let n=document.createElement(`span`);n.innerHTML=Z(((d=uy[l])==null?void 0:d.icon)||`sun`),e.replaceWith(n.firstElementChild),x7(t)}}}let f=e.world.getWeather();if(f!==o){var p;o=f;let e=Y(`#weather-label`);e&&(e.textContent=((p=dy[f])==null?void 0:p.label)||f);let t=Y(`#meta-weather`);if(t){let e=t.querySelector(`svg, i`);if(e){var m;let n=document.createElement(`span`);n.innerHTML=Z(((m=dy[f])==null?void 0:m.icon)||`cloud-sun`),e.replaceWith(n.firstElementChild),x7(t)}}}let h=Y(`#online-count`);h&&(h.textContent=String(c));let g=Y(`#ping-label`);g&&(g.textContent=`${s} ms`);let _=Y(`#mode-badge`);_&&_.classList.toggle(`hidden`,!e.worldSettings.maintenance)}(),v(),h();let l=e.state,u=pv[l.cls]||[];for(let[n,r]of t)for(let t of r){let r=t.querySelector(`.slot-cd`),i=t.querySelector(`.slot-count`);if(n===`basic`){let n=e.basicCd;t.classList.toggle(`cooling`,n>.05),r&&(r.textContent=n>0?n.toFixed(1):``),t.classList.toggle(`locked`,(!e.target||!e.target.alive||e.target.def.stationary,!1))}else if(n.startsWith(`skill:`)){let i=Number(n.split(`:`)[1]),a=u[i];if(!a)continue;let o=e.cooldowns[i]||0,s=l.level<a.unlock;t.classList.toggle(`locked`,s),t.classList.toggle(`cooling`,!s&&o>.05),t.classList.toggle(`unaffordable`,!s&&l.mp<a.mp),t.classList.toggle(`active`,a.id===`warcry`&&e.buffs.warcry>0),r&&(r.textContent=o>0?o>=10?String(Math.ceil(o)):o.toFixed(1):``);let c=t.querySelector(`.slot-cost`);c&&(c.textContent=a.mp)}else if(n===`potion:hp`||n===`potion:mp`){let e=n===`potion:hp`?wy(l,`hp_small`)+wy(l,`hp_large`)+wy(l,`elixir`):wy(l,`mp_small`)+wy(l,`mp_large`)+wy(l,`elixir`);i&&(i.classList.remove(`hidden`),i.textContent=`×${e}`,i.classList.toggle(`zero`,e<=0)),t.classList.toggle(`unaffordable`,e<=0)}else if(n===`interact`){let n=!!e.interact;t.classList.toggle(`ready`,n),t.classList.toggle(`locked`,!n)}}let f=Y(`#interact-prompt`),m=Y(`#interact-label`);if(f){var g;let t=e.active&&e.interact&&!e.modalOpen&&!((g=e.fishing)!=null&&g.active);f.classList.toggle(`hidden`,!t),t&&m&&(m.textContent=e.interact.label)}(function(){let t=Y(`#damage-vignette`);if(!t||!e.state)return;let n=Sy(e.state),r=e.state.hp>0&&e.state.hp/n.maxHp<.25;t.classList.toggle(`low`,r)})()},updateMinimap:h,updateTarget:p,hurtFlash:function(){let e=Y(`#damage-vignette`);e&&(e.classList.add(`hurt`),setTimeout(()=>e.classList.remove(`hurt`),130))},updateLabels:v,getMapData:m,initChat:function(){let t=Y(`#chat-tabs`);t==null||t.addEventListener(`click`,e=>{let t=e.target.closest(`button[data-chat-tab]`);t&&S(t.dataset.chatTab)});let n=Y(`#chat-form`);n==null||n.addEventListener(`submit`,t=>{t.preventDefault(),function(){var t,n,r;if(!e.state)return;if(e.worldSettings.chatLocked){Q({title:`Czat zablokowany`,sub:`Administrator wyłączył czat globalny.`,type:`error`,icon:`lock`});return}if(y.tab===`system`)return;let i=Y(`#chat-input`),a=((i==null?void 0:i.value)||``).trim();a&&(T({ch:y.tab,name:e.state.nick,text:a,cls:`me`}),i&&(i.value=``),(t=e.sound)==null||(n=t.ui)==null||n.call(t),(r=e.onPlayerChat)==null||r.call(e,y.tab,a))}()});let r=Y(`#chat-close`);r==null||r.addEventListener(`click`,()=>{document.body.classList.remove(`chat-open`),y.unread=0,x()});let i=Y(`#btn-chat-mobile`);i==null||i.addEventListener(`click`,()=>{if(document.body.classList.toggle(`chat-open`),document.body.classList.contains(`chat-open`)){var e;y.unread=0,x(),(e=Y(`#chat-input`))==null||e.focus()}});let a=Y(`#chat-input`);a==null||a.addEventListener(`keydown`,e=>{e.key===`Escape`&&(a.blur(),document.body.classList.remove(`chat-open`)),e.stopPropagation()}),S(`global`),C()},addChat:T,resetChatForNewGame:function(){y.messages=[],y.unread=0,y.tab=`global`,E(),S(`global`)},setChatTab:S,applyChatLock:C,seedChat:E,setMetaOnline:function(e){c=e},setPing(e){s=e},get chat(){return y}}}($),$.modals=function(e){let t=Y(`#modal-layer`),n=null,r=null,i=null,a=null,o=null,s=`buy`,c=`world`,l=`hp_small`,u={broadcast:``,gold:100,xp:200,level:1,itemQty:1,attrPoints:3,tpZone:`village`};function d({winClass:e=``,iconName:t=`scroll-text`,title:n,sub:r=``,extra:i=``,body:a,locked:o=!1}){return`
      <div class="modal-backdrop" data-backdrop>
        <div class="modal-window ornate ${e}" role="document" tabindex="-1">
          ${o?``:`<button class="modal-close" data-close aria-label="Zamknij">${Z(`x`)}</button>`}
          <header class="modal-head">
            <div class="mh-icon">${Z(t)}</div>
            <div class="mh-text"><h2>${X(n)}</h2>${r?`<p>${X(r)}</p>`:``}</div>
            ${i?`<div class="mh-extra">${i}</div>`:``}
          </header>
          <div class="modal-body">${a}</div>
        </div>
      </div>`}function f(i,a={}){n=i,r=a;let o=S[i];if(!o)return;let s=o(a);s&&(t.innerHTML=s,t.classList.remove(`hidden`),e.modalOpen=!0,x7(t),function(e){t.querySelectorAll(`[data-close]`).forEach(e=>e.addEventListener(`click`,()=>p()));let n=t.querySelector(`[data-backdrop]`);n&&!e.locked&&n.addEventListener(`mousedown`,e=>{e.target===n&&p()});let r=t.querySelector(`.modal-window`);r&&r.focus({preventScroll:!0})}(a),a.after&&a.after(t))}function p(i=!1){var a,o,s,c,l;n&&(r==null||!r.locked||i)&&(n=null,r=null,t.classList.add(`hidden`),t.innerHTML=``,e.modalOpen=!1,(a=e.sound)==null||(o=a.close)==null||o.call(a),(s=e.fishing)!=null&&s.active&&((c=(l=e.fishing).cancel)==null||c.call(l)))}function m(){n&&f(n,r||{})}function h(e){return _v[e.rarity]||`#d8d4cb`}function g(e){let t=gy(e);return t?`${t.name}${e.plus?` +${e.plus}`:``}`:`Nieznany przedmiot`}function _(e){let t=gy(e);if(!t)return``;let n=[],r=t.stats||{};return r.atk&&n.push(`<span class="id-stat">Atak +${r.atk}</span>`),r.def&&n.push(`<span class="id-stat">Obrona +${r.def}</span>`),r.hp&&n.push(`<span class="id-stat">Zdrowie +${r.hp}</span>`),r.mp&&n.push(`<span class="id-stat blue">Mana +${r.mp}</span>`),r.crit&&n.push(`<span class="id-stat gold">Kryt +${Math.round(r.crit*100)}%</span>`),t.slot===`weapon`&&e.plus&&n.push(`<span class="id-stat gold">Ulepszenie +${e.plus}: atak +${(e.plus*2.2).toFixed(1)}</span>`),t.heal&&n.push(`<span class="id-stat">Leczy ${t.heal} HP</span>`),t.healPct&&n.push(`<span class="id-stat">Leczy ${Math.round(t.healPct*100)}% HP</span>`),t.mana&&n.push(`<span class="id-stat blue">Mana +${t.mana}</span>`),t.manaPct&&n.push(`<span class="id-stat blue">Mana +${Math.round(t.manaPct*100)}%</span>`),t.xp&&n.push(`<span class="id-stat gold">Doświadczenie wędkarskie +${t.xp}</span>`),n.join(``)}function v(t){var n,r,a;let o=function(e,t){let n=e.inventory[t];if(!n)return{ok:!1,reason:`Brak przedmiotu.`};let r=e2(e,n);if(!r.ok)return r;let i=_y(n),a=e.equipment[i];if(e.inventory.splice(t,1),e.equipment[i]={id:n.id,qty:1,plus:n.plus||0},a){if(e.inventory.length>=30)return e.equipment[i]=a,e.inventory.splice(t,0,n),{ok:!1,reason:`Plecak jest pełny.`};e.inventory.push({id:a.id,qty:1,plus:a.plus||0})}return{ok:!0,slot:i,newItem:e.equipment[i],oldItem:a||null}}(e.state,t);if(!o.ok){var s,c;Q({title:`Nie możesz założyć`,sub:o.reason,type:`error`,icon:`circle-alert`}),(s=e.sound)==null||(c=s.error)==null||c.call(s);return}let l=gy(o.newItem);Q({title:`Założono przedmiot`,sub:(l==null?void 0:l.name)||``,type:`success`,icon:`shirt`}),(n=e.sound)==null||(r=n.loot)==null||r.call(n),i={type:`slot`,slot:o.slot},(a=e.onEquipmentChanged)==null||a.call(e),m()}function y(t){var n;let r=e.state,a=r.inventory[t];a&&(n=e.useItem)!=null&&n.call(e,a.id,t)&&((i==null?void 0:i.type)===`inv`&&!r.inventory[i.index]&&(i=r.inventory.length?{type:`inv`,index:Math.min(i.index,r.inventory.length-1)}:null),m())}function b(t){let n=t.rewards||{},r=[];n.xp&&r.push(`<span class="reward-chip xp">${Z(`sparkles`)} ${uv(n.xp)} PD</span>`),n.gold&&r.push(`<span class="reward-chip gold">${Z(`coins`)} ${uv(n.gold)} zł</span>`);for(let t of n.items||[]){let n=t.classWeapon?vv(t.id,e.state.cls):t.id,i=hv[n];r.push(`<span class="reward-chip">${S7(n,`sm`)} ${X((i==null?void 0:i.name)||n)}${t.qty>1?` ×${t.qty}`:``}</span>`)}return n.title&&r.push(`<span class="reward-chip title">${Z(`crown`)} ${X(xv[n.title]||n.title)}</span>`),r.join(``)}function x(){let t=e.state,n=[];return t.equipment.weapon&&n.push({key:`eq`,item:t.equipment.weapon,equipped:!0}),t.inventory.forEach((e,t)=>{let r=gy(e);(r==null?void 0:r.slot)===`weapon`&&n.push({key:`i${t}`,item:e,equipped:!1,index:t})}),n}let S={character:function(){var t;let n=e.state;if(!n)return``;let r=fv[n.cls],i=Sy(n),a=pv[n.cls]||[],o=e.xpNeed||1,s=a9[n.activeTitle]||xv.nowicjusz,c=hy.map(e=>{let t=dv[e];return`<div class="attr-row">
        <span class="attr-ic" style="--ac:${t.color}">${Z(t.icon)}</span>
        <div class="attr-info"><strong>${t.name}</strong><span>${t.desc}</span></div>
        <span class="attr-val">${n.attrs[e]||0}</span>
        <button class="attr-btn" data-attr="${e}" ${n.attrPoints<=0?`disabled`:``} aria-label="Dodaj ${t.name}">${Z(`plus`)}</button>
      </div>`}).join(``),l=a.map(e=>{let t=n.level<e.unlock;return`<div class="skill-row ${t?`locked`:``}">
        <span class="skill-ic" style="--sc:${e.color}">${Z(e.icon)}</span>
        <div class="skill-body">
          <strong>${X(e.name)} ${t?`<em>Poziom ${e.unlock}</em>`:e.unlock>1?`<em>Poz. ${e.unlock}</em>`:``}</strong>
          <p>${X(e.desc||e.short||``)}</p>
          <div class="skill-meta"><span>${e.mp||0} many</span><span>${e.cd||0} s</span><span>${X(e.short||``)}</span></div>
        </div>
      </div>`}).join(``),u=[`weapon`,`armor`,`trinket`].map(e=>{let t=n.equipment[e];if(!t)return``;let r=gy(t);return`<div class="sum-item">${Z((r==null?void 0:r.icon)||`package`)}<span>${X(yy(e))}: <b>${X(g(t))}</b></span></div>`}).join(``),f=`
      <div class="char-banner" style="--cls:${r.color}">
        <div class="char-big-emblem">${Z(r.icon)}</div>
        <div class="char-banner-main">
          <h3>${X(n.nick)} <small>${X(s)}</small></h3>
          <p>${X(r.name)} · ${X(r.role)} · Poziom ${n.level}${n.level>=40?` (maks.)`:``}</p>
          <div class="bar xp thin" style="max-width:420px"><i style="width:${Math.min(100,n.xp/o*100).toFixed(1)}%"></i><span>${uv(n.xp)} / ${uv(o)} PD</span></div>
        </div>
      </div>
      <div class="stat-grid">
        <div class="stat-card"><span class="st-ic">${Z(`heart`)}</span><div class="st-body"><span>Zdrowie</span><strong>${uv(n.hp)} / ${uv(i.maxHp)}</strong></div></div>
        <div class="stat-card"><span class="st-ic">${Z(`sparkles`)}</span><div class="st-body"><span>Mana</span><strong>${uv(n.mp)} / ${uv(i.maxMp)}</strong></div></div>
        <div class="stat-card"><span class="st-ic">${Z(`swords`)}</span><div class="st-body"><span>Atak</span><strong>${i.atk}</strong></div></div>
        <div class="stat-card"><span class="st-ic">${Z(`shield`)}</span><div class="st-body"><span>Obrona</span><strong>${i.def}</strong></div></div>
        <div class="stat-card"><span class="st-ic">${Z(`target`)}</span><div class="st-body"><span>Krytyk</span><strong>${(i.crit*100).toFixed(1)}%</strong></div></div>
        <div class="stat-card"><span class="st-ic">${Z(`coins`)}</span><div class="st-body"><span>Złoto</span><strong>${uv(n.gold)}</strong></div></div>
        <div class="stat-card"><span class="st-ic">${Z(`crosshair`)}</span><div class="st-body"><span>Zasięg</span><strong>${i.range.toFixed(1)} m</strong></div></div>
        <div class="stat-card"><span class="st-ic">${Z(`activity`)}</span><div class="st-body"><span>Prędkość</span><strong>${i.speed.toFixed(1)}</strong></div></div>
      </div>
      <div class="divider"></div>
      <div class="char-cols">
        <div>
          <div class="section-title">Atrybuty</div>
          <div class="attr-head"><span class="note-line">Rozdaj punkty zdobywane z poziomów.</span><span class="attr-points ${n.attrPoints<=0?`none`:``}">${n.attrPoints} pkt</span></div>
          ${c}
          <div class="divider"></div>
          <div class="section-title">Ekwipunek bohatera</div>
          ${u||`<p class="note-line">Brak założonych przedmiotów.</p>`}
          <p class="note-line" style="margin-top:8px">Tytuł: <b style="color:var(--gold-bright)">${X(function(e,t){return t[e.activeTitle]||t.nowicjusz||`Wędrowiec`}(n,a9))}</b><br>Wędkarstwo: poziom ${e.fishLevel} (${uv(((t=n.fishing)==null?void 0:t.caught)||0)} złowionych ryb)</p>
        </div>
        <div>
          <div class="section-title">Umiejętności klasy</div>
          ${l}
        </div>
      </div>`;return d({winClass:`win-character`,iconName:`user-round`,title:`Postać`,sub:`${r.name} · poziom ${n.level}`,extra:`<span class="chip">${Z(`coins`)} ${uv(n.gold)}</span>`,body:f})},inventory:function(){let t=e.state;if(!t)return``;i||(i=t.inventory.length?{type:`inv`,index:0}:t.equipment.weapon?{type:`slot`,slot:`weapon`}:null);let n=[`weapon`,`armor`,`trinket`].map(e=>{let n=t.equipment[e],r=gy(n),a=(i==null?void 0:i.type)===`slot`&&i.slot===e;return n?`<button class="equip-slot ${a?`selected`:``}" data-slot="${e}">
        ${S7(n,`sm`)}
        <span class="eq-body"><span class="eq-slot">${yy(e)}</span><span class="eq-name" style="color:${h(r)}">${X(g(n))}</span></span>
      </button>`:`<button class="equip-slot empty ${a?`selected`:``}" data-slot="${e}">
          <span class="eq-empty-ic">${Z(e===`weapon`?`sword`:e===`armor`?`shirt`:`gem`)}</span>
          <span class="eq-body"><span class="eq-slot">${yy(e)}</span><span class="eq-name">Puste miejsce</span></span>
        </button>`}).join(``),r=``;for(let e=0;e<30;e++){let n=t.inventory[e];if(!n){r+=`<div class="inv-cell empty"></div>`;continue}let a=gy(n)||{},o=(i==null?void 0:i.type)===`inv`&&i.index===e;r+=`<button class="inv-cell rarity-${a.rarity||`common`} ${o?`selected`:``}" data-inv="${e}" title="${X(g(n))}">
        ${S7(n)}
        ${n.plus?`<span class="ic-plus">+${n.plus}</span>`:``}
        ${(n.qty||1)>1?`<span class="ic-qty">${uv(n.qty)}</span>`:``}
      </button>`}let a=`<p class="empty-note">Wybierz przedmiot, aby zobaczyć szczegóły.</p>`,o=null,s=null;if((i==null?void 0:i.type)===`inv`?(o=t.inventory[i.index],s=`inv`,o||(i=null)):(i==null?void 0:i.type)===`slot`&&(o=t.equipment[i.slot],s=`slot`,o||(i=null)),o){let e=gy(o);if(e){let n=[];if(s===`inv`){if(_y(o)){let e=e2(t,o);n.push(`<button class="btn gold small" data-action="equip" ${e.ok?``:`disabled`}>${Z(`shirt`)} Załóż</button>`),e.ok||n.push(`<span class="id-hint">${X(e.reason)}</span>`)}else e.type===`consumable`&&n.push(`<button class="btn green small" data-action="use">${Z(`flask-conical`)} Użyj</button>`);n.push(`<button class="btn ghost small" data-action="drop-one">${Z(`trash-2`)} Wyrzuć 1</button>`)}else s===`slot`&&n.push(`<button class="btn ghost small" data-action="unequip">${Z(`arrow-down`)} Zdejmij</button>`);let r=``;if(s===`inv`&&e.slot){let n=t.equipment[e.slot];if(n&&n.id!==o.id){var c;let e=gy(n);r=`<div class="id-comparing">Obecnie założone: ${X(g(n))}${e!=null&&(c=e.stats)!=null&&c.atk?` (atak +${e.stats.atk})`:``}</div>`}}a=`<div class="item-detail">
          <div class="id-head">
            ${S7(o,`lg`)}
            <div class="id-title">
              <h3 style="color:${h(e)}">${X(g(o))}</h3>
              <div class="id-meta">${X(function(e){var t;let n=gy(e);if(!n)return``;let r=[gv[n.rarity]||n.rarity,vy(e)];return n.lvl&&n.lvl>1&&r.push(`Wymaga poz. ${n.lvl}`),n.cls&&r.push(`Klasa: ${((t=fv[n.cls])==null?void 0:t.name)||n.cls}`),n.slot===`weapon`&&r.push(e.plus?`Ulepszenie +${e.plus}`:`Bez ulepszeń`),r.join(` · `)}(o))}</div>
            </div>
          </div>
          <div class="id-desc">${X(e.desc||``)}</div>
          <div class="id-stats">${_(o)}${e.sell?`<span class="id-stat gold">Wartość sprzedaży: ${uv(yv(o))} zł</span>`:``}</div>
          <div class="id-actions">${n.join(``)}</div>
          ${r}
          ${s===`inv`&&_y(o)?`<div class="id-hint">Kliknij dwukrotnie przedmiot, aby szybko założyć lub użyć.</div>`:``}
        </div>`}}let l=`
      <div class="inv-layout">
        <div>
          <div class="section-title">Założone</div>
          ${n}
          <div class="inv-gold-row"><span>${Z(`coins`)} Sakiewka</span><strong style="color:#ffe08a">${uv(t.gold)} zł</strong></div>
        </div>
        <div class="inv-main">
          <div class="section-title">Plecak <span style="color:var(--muted);font-family:var(--font-body);font-size:10.5px;letter-spacing:0">${t.inventory.length}/30</span></div>
          <div class="inv-grid">${r}</div>
          ${a}
        </div>
      </div>`;return d({winClass:`win-inventory`,iconName:`backpack`,title:`Ekwipunek`,sub:`Przedmioty, uzbrojenie i zapasy`,extra:`<span class="chip">${Z(`coins`)} ${uv(t.gold)}</span>`,body:l})},quests:function(){var t;let n=e.state;if(!n)return``;o&&Sv[o]||(o=Cv.find(e=>{var t;return((t=n.quests[e])==null?void 0:t.status)===`active`||t2(n,e)===`available`||t2(n,e)===`ready`})||Cv[0]);let r={active:[],available:[],locked:[],done:[]};for(let e of Cv){let t=t2(n,e);t===`ready`||t===`active`?r.active.push(e):t===`available`?r.available.push(e):t===`done`?r.done.push(e):r.locked.push(e)}let i={active:`W toku`,available:`Dostępne`,locked:`Zablokowane`,done:`Ukończone`},a=[`active`,`available`,`locked`,`done`].map(e=>{if(!r[e].length)return``;let t=r[e].map(e=>{let t=Sv[e],r=t2(n,e),i=r2(n,e);return`<button class="quest-item ${o===e?`active`:``} ${r===`done`?`done`:``}" data-quest="${e}">
          <div class="qi-title">${r===`ready`||i?`<span class="qi-badge ready">Gotowe</span>`:r===`active`?`<span class="qi-badge active">W toku</span>`:r===`available`?`<span class="qi-badge avail">Nowe</span>`:r===`done`?`<span class="qi-badge done">Ukończone</span>`:`<span class="qi-badge locked">Zablokowane</span>`}<span>${X(t.title)}</span></div>
          <div class="qi-meta"><span>${t.category===`main`?`Zadanie główne`:`Zadanie poboczne`}</span><span>·</span><span>Poz. ${t.level}</span></div>
        </button>`}).join(``);return`<div class="quest-group-title">${i[e]}</div>${t}`}).join(``),s=Sv[o],c=t2(n,o),l=``;if(s){let e=s.objectives.map((e,t)=>{let r=n2(n,s,e,t),i=r>=e.count;return`<div class="quest-obj-row ${i?`done`:``}"><span class="qo-check">${Z(i?`check`:`circle-dot`)}</span><span>${X(e.label)}</span><b>${r} / ${e.count}</b></div>`}).join(``),t=c===`active`||c===`ready`?r2(n,o)?s.storyDone:s.storyProgress:c===`done`?s.storyDone:s.storyStart,r=wv.find(e=>e.id===s.giver);l=`
        <div class="quest-detail">
          <h3>${X(s.title)}</h3>
          <div class="qd-sub"><span class="chip ${s.category===`main`?``:`blue`}">${s.category===`main`?`Główny`:`Poboczny`}</span><span>Poz. ${s.level}</span><span>·</span><span>Zleceniodawca: ${X((r==null?void 0:r.name)||s.giver)}</span></div>
          <div class="quest-story">${X(c===`locked`?s.summary:t)}</div>
          <div class="section-title">Cele</div>
          ${e}
          <div class="section-title" style="margin-top:12px">Nagrody</div>
          <div class="reward-row">${b(s)}</div>
          ${c===`locked`?`<div class="qd-hint">${Z(`lock`)} ${X(function(e,t){var n;let r=Sv[t];if(!r)return``;if(e.level<r.level)return`Wymaga poziomu ${r.level}`;let i=(r.requires||[]).find(t=>{var n;return((n=e.quests[t])==null?void 0:n.status)!==`done`});return i?`Najpierw ukończ: ${((n=Sv[i])==null?void 0:n.title)||i}`:``}(n,o))}</div>`:``}
          ${c===`active`&&!r2(n,o)?`<div class="qd-hint">${Z(`info`)} ${X(s.hint||``)}</div>`:``}
          ${r2(n,o)?`<div class="qd-hint">${Z(`check`)} Wszystkie cele ukończone — wróć do ${X((r==null?void 0:r.name)||`zleceniodawcy`)} i oddaj zadanie.</div>`:``}
          ${c===`done`?`<div class="qd-hint">${Z(`circle-check`)} Zadanie zostało ukończone.</div>`:``}
        </div>`}let u=`<div class="quests-layout">
      <div class="quest-side">${a}</div>
      <div>${l||`<p class="empty-note">Brak wybranego zadania.</p>`}</div>
    </div>`;return d({winClass:`win-quests`,iconName:`scroll-text`,title:`Kronika zadań`,sub:`Twoja opowieść w Aetherii`,extra:`<span class="chip">${Z(`check`)} ${((t=n.stats)==null?void 0:t.questsDone)||0} ukończonych</span>`,body:u})},map:function(){var t,n;if(!e.state)return``;let r=`<div class="map-layout">
      <div>
        <div class="map-canvas-wrap"><canvas id="big-map-canvas"></canvas></div>
        <div class="map-legend">
          <div class="legend-row"><span class="legend-dot" style="color:#ffd36e;background:#ffd36e"></span> Twoja postać</div>
          <div class="legend-row"><span class="legend-dot" style="color:#ff6f5e;background:#ff6f5e"></span> Przeciwnicy i bossy</div>
          <div class="legend-row"><span class="legend-dot" style="color:#a9f08e;background:#a9f08e"></span> Zioła księżycowe</div>
          <div class="legend-row"><span class="legend-dot" style="color:#8ad8ff;background:#8ad8ff"></span> Łowiska</div>
          <div class="legend-row"><span class="legend-dot" style="color:#74c7ff;background:#74c7ff"></span> Gracze online</div>
          <div class="legend-row"><span class="legend-dot" style="color:#e8c170;background:#e8c170"></span> NPC i osady</div>
        </div>
      </div>
      <div class="map-side">
        <div class="section-title">Strefy świata</div>
        ${Tv.map(e=>`<div class="zone-card" style="--zc:${e.color}"><strong><i></i>${X(e.name)}</strong><span>${X(e.sub)} — ${X(e.desc)}</span><em>${X(e.rec)}</em></div>`).join(``)}
      </div>
    </div>`;return d({winClass:`win-map`,iconName:`map`,title:`Mapa świata`,sub:`Aetheria — otwarty świat bez wczytywania ekranów`,extra:`<span class="chip">${Z(`compass`)} Pozycja: ${Math.round(((t=e.player)==null?void 0:t.x)||0)}, ${Math.round(((n=e.player)==null?void 0:n.z)||0)}</span>`,body:r})},shop:function(){let t=e.state;if(!t)return``;let n=`<div class="shop-tabs">
      <button class="shop-tab ${s===`buy`?`active`:``}" data-shop-tab="buy">${Z(`store`)} Kup</button>
      <button class="shop-tab ${s===`sell`?`active`:``}" data-shop-tab="sell">${Z(`coins`)} Sprzedaj</button>
    </div>`,r=``;if(s===`buy`)r=`<div class="shop-grid">${function(e,t){return[{id:`hp_small`,price:25},{id:`mp_small`,price:28},{id:`hp_large`,price:70,minLevel:4},{id:`mp_large`,price:65,minLevel:4},{id:`iron_${e}`,price:320,minLevel:3},{id:`steel_${e}`,price:850,minLevel:7},{id:`armor_leather`,price:260,minLevel:2},{id:`armor_guard`,price:650,minLevel:6},{id:`armor_scale`,price:1500,minLevel:10},{id:`trinket_wolf`,price:420,minLevel:4},{id:`trinket_angler`,price:500,minLevel:3},{id:`trinket_hills`,price:760,minLevel:6},{id:`trinket_bog`,price:700,minLevel:7},{id:`elixir`,price:180,minLevel:5}].filter(e=>!e.minLevel||t>=e.minLevel-1)}(t.cls,t.level).map(e=>{let n=hv[e.id];if(!n)return``;let r=e.minLevel&&t.level<e.minLevel,i=t.gold>=e.price&&!r,a=_({id:e.id,plus:0});return`<div class="shop-row ${i?``:`cant`}">
          ${S7(e.id,`sm`)}
          <div class="sr-body">
            <div class="sr-name" style="color:${h(n)}">${X(n.name)}</div>
            <div class="sr-meta">${X(gv[n.rarity]||``)}${r?` <span class="sr-req">${Z(`lock`)} Poz. ${e.minLevel}</span>`:``}</div>
            ${n.type===`consumable`||n.type===`fish`?`<div class="sr-meta">${X(n.desc||``)}</div>`:a?`<div class="sr-meta">${a}</div>`:``}
          </div>
          <div class="sr-side">
            <span class="price-tag">${Z(`coins`)} ${uv(e.price)}</span>
            <button class="btn ${i?`gold`:`ghost`} small" data-buy="${e.id}" data-price="${e.price}" ${i?``:`disabled`}>Kup</button>
          </div>
        </div>`}).join(``)}</div>
      <div class="shop-note">${Z(`info`)} Kupiec Borak skupuje też zdobyte przedmioty w zakładce „Sprzedaj”.</div>`;else{let e=[];t.inventory.forEach((t,n)=>{let r=hv[t.id];if(!r)return;let i=yv(t);e.push(`<div class="shop-row">
          ${S7(t,`sm`)}
          <div class="sr-body">
            <div class="sr-name" style="color:${h(r)}">${X(g(t))}</div>
            <div class="sr-meta">${X(gv[r.rarity]||``)} · ${X(vy(t))} · szt. ${uv(t.qty||1)}</div>
          </div>
          <div class="sr-side">
            <span class="price-tag">${Z(`coins`)} ${uv(i)}</span>
            <button class="btn ghost small" data-sell="${n}">Sprzedaj 1</button>
          </div>
        </div>`)}),r=e.length?`<div class="shop-grid">${e.join(``)}</div>`:`<p class="empty-note">Plecak jest pusty — nie ma czego sprzedać.</p>`}let i=`${n}${r}`;return d({winClass:`win-shop`,iconName:`store`,title:`Kupiec Borak`,sub:`Handel, mikstury i ekwipunek`,extra:`<span class="chip">${Z(`coins`)} ${uv(t.gold)} zł</span>`,body:i})},forge:function(){var t;let n=e.state;if(!n)return``;let r=x();a&&r.find(e=>e.key===a)||(a=((t=r[0])==null?void 0:t.key)||null);let i=r.find(e=>e.key===a),o=r.map(({key:e,item:t,equipped:n})=>{var r;let i=gy(t);return`<button class="forge-item ${e===a?`active`:``}" data-forge-item="${e}">
        ${S7(t,`sm`)}
        <div class="fi-body">
          <div class="fi-name" style="color:${h(i)}">${X(g(t))}</div>
          <div class="fi-sub">${n?`Założona broń`:`W plecaku`} · ${X(((r=fv[i.cls])==null?void 0:r.name)||``)}</div>
        </div>
      </button>`}).join(``),s=`<p class="empty-note">Nie masz żadnej broni do ulepszenia.</p>`;if(i){var c,l,u,f;let e=i.item,t=gy(e),r=e.plus||0,a=o2(r),o=r>=10,d=wy(n,`metin_shard`),p=n.gold>=a.gold,m=d>=a.shards,h=!o&&p&&m;s=`
        <h3>${X(t.name)}${r?` <span style="color:var(--gold-bright)">+${r}</span>`:``}</h3>
        <div class="forge-plus-row">
          <div class="forge-plus-box"><span>Obecnie</span><strong>+${r}</strong><small>Atak +${((((c=t.stats)==null?void 0:c.atk)||0)+bv(e)).toFixed(1)}</small></div>
          <span class="forge-arrow">${Z(`chevrons-right`)}</span>
          <div class="forge-plus-box"><span>Po ulepszeniu</span><strong>+${Math.min(10,r+1)}</strong><small>Atak +${((((l=t.stats)==null?void 0:l.atk)||0)+bv({plus:Math.min(10,r+1)})).toFixed(1)}</small></div>
        </div>
        <div class="forge-meter">
          <div class="forge-meter-row"><span>Szanse powodzenia</span><b>${Math.round(a.chance*100)}%</b></div>
          <div class="forge-meter-bar"><i style="width:${Math.round(a.chance*100)}%"></i></div>
        </div>
        <div class="forge-costs">
          <span class="forge-cost ${p?``:`lack`}">${Z(`coins`)} ${uv(a.gold)} zł</span>
          <span class="forge-cost ${m?``:`lack`}">${Z(`gem`)} ${a.shards} × odłamek Metinu (masz ${d})</span>
        </div>
        ${o?`<p class="forge-flavor">Broń osiągnęła maksymalną moc (+10). Kowal nie jest w stanie uczynić jej potężniejszą.</p>`:`<button class="btn gold" data-forge ${h?``:`disabled`}>${Z(`hammer`)} Wykuj ulepszenie</button>`}
        <div class="forge-mini-stats">
          <div><span>Atak</span><strong>+${((((u=t.stats)==null?void 0:u.atk)||0)+bv(e)).toFixed(1)}</strong></div>
          <div><span>Poz. ulepszeń</span><strong>${r} / 10</strong></div>
          <div><span>Klasa</span><strong>${X(((f=fv[t.cls])==null?void 0:f.name)||`—`)}</strong></div>
        </div>
        <p class="forge-flavor">„Stal pamięta każdy cios. Dobry kowal sprawia, że pamięta tylko te najmocniejsze.”</p>`}let p=`<div class="forge-layout">
      <div><div class="section-title">Broń w posiadaniu</div>${o||`<p class="empty-note">Brak broni.</p>`}</div>
      <div class="forge-detail">${s}</div>
    </div>`;return d({winClass:`win-forge`,iconName:`anvil`,title:`Kuźnia Grunwalda`,sub:`Ulepszanie broni odłamkami Metinu`,extra:`<span class="chip">${Z(`coins`)} ${uv(n.gold)} zł</span><span class="chip purple">${Z(`gem`)} ${wy(n,`metin_shard`)} odłamków</span>`,body:p})},dialogue:function(t){let n=e.state,r=wv.find(e=>e.id===t.npcId);if(!n||!r)return``;let i=(r.quests||[]).map(e=>{let t=Sv[e];if(!t)return``;let r=t2(n,e);if(r===`locked`||r===`done`)return``;let i=r2(n,e),a=t.objectives.map((e,r)=>{let i=n2(n,t,e,r),a=i>=e.count;return`<div class="dq-obj ${a?`done`:``}"><span>${Z(a?`check`:`circle-dot`)}</span><span>${X(e.label)}</span><b>${i}/${e.count}</b></div>`}).join(``);return r===`available`?`<div class="dlg-quest avail">
          <div class="dq-head"><span class="qi-badge avail">Nowe zadanie</span><strong>${X(t.title)}</strong><span class="dq-level">Poz. ${t.level}</span></div>
          <div class="dq-story">${X(t.storyStart)}</div>
          <div class="dq-objs">${a}</div>
          <div class="dq-rewards"><span>Nagrody</span>${b(t)}</div>
          <div class="dq-actions"><button class="btn gold small" data-dlg-accept="${e}">${Z(`scroll-text`)} Przyjmij zadanie</button></div>
        </div>`:r===`active`||r===`ready`?`<div class="dlg-quest ${i?`ready`:`active`}">
          <div class="dq-head"><span class="qi-badge ${i?`ready`:`active`}">${i?`Gotowe`:`W toku`}</span><strong>${X(t.title)}</strong><span class="dq-level">Poz. ${t.level}</span></div>
          <div class="dq-story">${X(i?t.storyDone:t.storyProgress)}</div>
          <div class="dq-objs">${a}</div>
          <div class="dq-rewards"><span>Nagrody</span>${b(t)}</div>
          <div class="dq-actions">
            ${i?`<button class="btn green small" data-dlg-complete="${e}">${Z(`circle-check`)} Oddaj zadanie</button>`:`<span class="dq-reason">${Z(`info`)} ${X(t.hint||``)}</span>`}
          </div>
        </div>`:``}).join(``),a=[];r.shop&&a.push(`<button class="btn gold small" data-dlg-service="shop">${Z(`store`)} Otwórz sklep</button>`),r.smith&&a.push(`<button class="btn gold small" data-dlg-service="forge">${Z(`anvil`)} Kuźnia — ulepszanie broni</button>`),r.fishing&&a.push(`<button class="btn ghost small" data-dlg-service="fish">${Z(`fishing-rod`)} Jak łowić ryby?</button>`);let o=`
      <div class="dlg-top">
        <div class="dlg-portrait" style="--npc:${r.color}">${Z(r.model===`merchant`?`store`:r.model===`smith`?`anvil`:r.model===`fisher`?`fish`:r.model===`elder`?`book-open`:`scroll`)}</div>
        <div><div class="dlg-name">${X(r.name)}</div><div class="dlg-title">${X(r.title)}</div></div>
      </div>
      <div class="dlg-greeting" style="--npc:${r.color}">${X(r.greeting)}</div>
      ${a.length?`<div class="dlg-services">${a.join(``)}</div>`:``}
      <div class="section-title">Zadania</div>
      ${i||`<p class="note-line">Na razie nie mam dla ciebie nowych zleceń. Wróć, gdy będziesz silniejszy.</p>`}
      <div class="dlg-foot"><button class="btn ghost small" data-close>${Z(`x`)} Zakończ rozmowę</button></div>`;return d({winClass:`win-dialogue`,iconName:`message-square`,title:`Rozmowa`,sub:r.title,body:o})},admin:function(t){let n=e.state;if(!n||n.nick!==`Kuba`)return Q({title:`Brak uprawnień`,sub:`Panel administratora jest dostępny tylko dla nicku Kuba.`,type:`error`,icon:`lock`}),``;let r=e.worldSettings,i=[[`world`,`Świat`,`compass`],[`player`,`Postać`,`user-cog`],[`players`,`Gracze`,`users`],[`logs`,`Dziennik`,`scroll`]].map(([e,t,n])=>`<button class="admin-tab ${c===e?`active`:``}" data-admin-tab="${e}">${Z(n)} ${t}</button>`).join(``),a=``;if(c===`world`){let e=Object.entries(uy).map(([e,t])=>`<button class="preset-btn ${r.time===e?`active`:``}" data-weather-time="${e}">${Z(t.icon)} ${X(t.label)}</button>`).join(``),t=Object.entries(dy).map(([e,t])=>`<button class="preset-btn ${r.weather===e?`active`:``}" data-world-weather="${e}">${Z(t.icon)} ${X(t.label)}</button>`).join(``),n=(e,t,n,i,a)=>`<div class="admin-row">
        <label>${t}</label>
        <input type="range" min="${n}" max="${i}" step="${a}" value="${r[e]}" data-world-slider="${e}">
        <span class="val" data-world-val="${e}">×${Number(r[e]).toFixed(+(a<1))}</span>
      </div>`;a=`<div class="admin-grid">
        <div class="admin-card">
          <h3>${Z(`gauge`)} Mnożniki świata</h3>
          ${n(`xpMult`,`Doświadczenie (PD)`,.5,10,.5)}
          ${n(`goldMult`,`Złoto`,.5,10,.5)}
          ${n(`dropMult`,`Szansa na łup`,.5,10,.5)}
          <p class="note-line" style="margin-top:6px">Mnożniki działają natychmiast dla wszystkich zdobyczy i nagród.</p>
        </div>
        <div class="admin-card">
          <h3>${Z(`sun`)} Czas i pogoda</h3>
          <div class="admin-presets" style="margin-bottom:10px">${e}</div>
          <div class="admin-presets">${t}</div>
          <div class="admin-row" style="margin-top:12px">
            <label>Tryb konserwacji (blokuje walkę i interakcje)</label>
            <button class="toggle-btn ${r.maintenance?`danger-on`:``}" data-admin-toggle="maintenance"><span class="tg-dot"></span>${r.maintenance?`WŁĄCZONY`:`WYŁĄCZONY`}</button>
          </div>
          <div class="admin-row">
            <label>Blokada czatu globalnego</label>
            <button class="toggle-btn ${r.chatLocked?`danger-on`:``}" data-admin-toggle="chatLocked"><span class="tg-dot"></span>${r.chatLocked?`ZABLOKOWANY`:`OTWARTY`}</button>
          </div>
        </div>
        <div class="admin-card full">
          <h3>${Z(`megaphone`)} Ogłoszenie serwerowe</h3>
          <div class="admin-form-row">
            <input class="admin-input" style="flex:1;min-width:180px" id="admin-broadcast" maxlength="140" placeholder="Treść ogłoszenia widocznego dla wszystkich…" value="${X(u.broadcast)}">
            <button class="btn gold small" data-admin-action="broadcast">${Z(`send`)} Wyślij</button>
          </div>
          <p class="note-line" style="margin-top:7px">Ogłoszenie pojawi się na czacie globalnym i na środku ekranu.</p>
        </div>
      </div>`}else if(c===`player`){let t=Object.entries(hv).map(([e,t])=>`<option value="${e}" ${l===e?`selected`:``}>${X(t.name)}</option>`).join(``),r=Tv.map(e=>`<option value="${e.id}" ${u.tpZone===e.id?`selected`:``}>${X(e.name)}</option>`).join(``);a=`<div class="admin-grid">
        <div class="admin-card">
          <h3>${Z(`coins`)} Złoto</h3>
          <div class="admin-form-row">
            <input class="admin-input narrow" type="number" id="admin-gold" min="1" value="${u.gold}">
            <button class="btn small" data-admin-action="give-gold">Dodaj złoto</button>
            <button class="btn small ghost" data-admin-action="set-gold">Ustaw złoto</button>
          </div>
          <p class="note-line" style="margin-top:7px">Obecnie: <b>${uv(n.gold)} zł</b></p>
        </div>
        <div class="admin-card">
          <h3>${Z(`sparkles`)} Poziom i doświadczenie</h3>
          <div class="admin-form-row" style="margin-bottom:7px">
            <input class="admin-input narrow" type="number" id="admin-xp" min="1" value="${u.xp}">
            <button class="btn small" data-admin-action="give-xp">Dodaj PD</button>
          </div>
          <div class="admin-form-row">
            <input class="admin-input narrow" type="number" id="admin-level" min="1" max="40" value="${u.level}">
            <button class="btn small" data-admin-action="set-level">Ustaw poziom</button>
          </div>
          <p class="note-line" style="margin-top:7px">Obecnie: <b>poziom ${n.level}</b> · ${uv(n.xp)} / ${uv(e.xpNeed)} PD</p>
        </div>
        <div class="admin-card">
          <h3>${Z(`package`)} Przedmioty</h3>
          <div class="admin-form-row">
            <select class="admin-select" id="admin-item" style="flex:1;min-width:140px">${t}</select>
            <input class="admin-input narrow" type="number" id="admin-item-qty" min="1" max="99" value="${u.itemQty}">
          </div>
          <div class="admin-btn-row" style="margin-top:8px">
            <button class="btn small" data-admin-action="give-item">${Z(`gift`)} Dodaj do plecaka</button>
          </div>
        </div>
        <div class="admin-card">
          <h3>${Z(`heart-pulse`)} Leczenie i punkty</h3>
          <div class="admin-btn-row">
            <button class="btn small green" data-admin-action="heal">${Z(`heart`)} Pełne zdrowie i mana</button>
            <input class="admin-input narrow" type="number" id="admin-attr" min="1" max="50" value="${u.attrPoints}">
            <button class="btn small" data-admin-action="give-attr">Dodaj pkt atrybutów</button>
          </div>
        </div>
        <div class="admin-card full">
          <h3>${Z(`map-pin`)} Teleportacja</h3>
          <div class="admin-form-row">
            <select class="admin-select" id="admin-zone">${r}</select>
            <button class="btn small" data-admin-action="teleport">${Z(`compass`)} Teleportuj do strefy</button>
            <button class="btn small ghost" data-admin-action="teleport-dock">${Z(`anchor`)} Teleportuj na pomost</button>
          </div>
        </div>
      </div>`}else if(c===`players`){var o,s;let t=[];t.push(`<tr>
        <td class="nick">${X(n.nick)} <span class="chip blue" style="margin-left:4px">Ty</span></td>
        <td>${X(((o=fv[n.cls])==null?void 0:o.name)||n.cls)}</td>
        <td>${n.level}</td>
        <td>${X(e.uiZoneName||`—`)}</td>
        <td><span style="color:#8fe07f">online</span></td>
        <td>—</td>
      </tr>`);for(let n of((s=e.entities)==null?void 0:s.bots)||[]){var f;let r=n.def;t.push(`<tr class="${n.online?``:`offline`}">
          <td class="nick">${X(r.nick)}</td>
          <td>${X(((f=fv[r.cls])==null?void 0:f.name)||r.cls)}</td>
          <td>${r.level}</td>
          <td>${X(e.zoneNameFor?e.zoneNameFor(n.x,n.z):r.zone)}</td>
          <td>${n.online?`<span style="color:#8fe07f">online</span>`:`<span style="color:#8c8992">offline</span>`}</td>
          <td>
            <button class="btn ${n.online?`danger`:`green`}" data-admin-bot="${r.id}" data-bot-action="toggle">${n.online?`Wyrzuć`:`Przywróć`}</button>
            <button class="btn ghost" data-admin-bot="${r.id}" data-bot-action="summon" ${n.online?``:`disabled`}>Teleport do mnie</button>
          </td>
        </tr>`)}a=`<div class="admin-card full" style="padding:0;overflow:hidden">
        <div class="table-scroll">
          <table class="admin-players">
            <thead><tr><th>Gracz</th><th>Klasa</th><th>Poziom</th><th>Strefa</th><th>Status</th><th>Akcje</th></tr></thead>
            <tbody>${t.join(``)}</tbody>
          </table>
        </div>
      </div>
      <p class="note-line" style="margin-top:9px">Gracze to symulowani mieszkańcy świata Aetherii. Zmiany działają natychmiast w świecie 3D.</p>`}else{let t=e.adminLogEntries||[];a=`<div class="admin-card full">
        <h3>${Z(`scroll`)} Dziennik działań administratora</h3>
        <div class="admin-log">${t.length?t.map(e=>`<div class="log-entry"><time>${X(e.time)}</time><div>${e.text}</div></div>`).join(``):`<p class="empty-note">Dziennik jest pusty. Wykonaj dowolną akcję administracyjną.</p>`}</div>
      </div>`}let p=`
      <div class="admin-banner">${Z(`shield-check`)} Zalogowano jako <b>${X(n.nick)}</b> — uprawnienia administratora aktywne. Wszystkie zmiany zapisują się automatycznie.
        <span class="chip blue">${Z(`server`)} 14 online</span>
      </div>
      <div class="shop-tabs">${i}</div>
      <div class="admin-section">${a}</div>`;return d({winClass:`win-admin`,iconName:`shield-check`,title:`Panel administratora`,sub:`Kroniki Aetherii · narzędzia zarządzania światem`,extra:`<span class="chip blue">${Z(`shield-check`)} Kuba</span>`,body:p})},menu:function(){var t,n,r,i,a,o,s,c,l;let u=e.state;if(!u)return``;let f=u.settings||{},p=py.map(([e,t])=>`<div class="keybind-row"><span class="keycap">${X(e)}</span><span>${X(t)}</span></div>`).join(``);return d({winClass:`win-menu`,iconName:`menu`,title:`Menu gry`,sub:`Ustawienia, sterowanie i zarządzanie postacią`,body:`<div class="menu-layout">
      <div class="menu-section">
        <h3>${Z(`settings`)} Ustawienia</h3>
        <div class="setting-row">
          <label for="set-sound">Dźwięk</label>
          <button class="toggle-btn ${f.sound?`on`:``}" id="set-sound"><span class="tg-dot"></span>${f.sound?`WŁ.`:`WYŁ.`}</button>
        </div>
        <div class="setting-row">
          <label for="set-volume">Głośność</label>
          <input type="range" id="set-volume" min="0" max="100" step="5" value="${Math.round(((t=f.volume)==null?.24:t)*100)}">
          <span class="val" id="set-volume-val">${Math.round(((n=f.volume)==null?.24:n)*100)}%</span>
        </div>
        <div class="setting-row">
          <label for="set-labels">Etykiety świata</label>
          <button class="toggle-btn ${f.labels?`on`:``}" id="set-labels"><span class="tg-dot"></span>${f.labels?`WŁ.`:`WYŁ.`}</button>
        </div>
        <div class="setting-row">
          <label for="set-quality">Jakość grafiki</label>
          <select class="quality-select" id="set-quality">
            <option value="high" ${f.quality===`low`?``:`selected`}>Wysoka</option>
            <option value="low" ${f.quality===`low`?`selected`:``}>Niska (oszczędna)</option>
          </select>
        </div>
        <p class="menu-save-note">Zmiana jakości grafiki zostanie zastosowana po ponownym wczytaniu świata. Ustawienia zapisują się automatycznie.</p>
        <div class="divider"></div>
        <h3>${Z(`keyboard`)} Sterowanie</h3>
        <div style="max-height:230px;overflow-y:auto">${p}</div>
      </div>
      <div class="menu-section">
        <h3>${Z(`user-round`)} Bohater</h3>
        <div class="card-box" style="margin-bottom:12px">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
            <span class="char-big-emblem" style="--cls:${(r=fv[u.cls])==null?void 0:r.color};width:44px;height:44px;font-size:22px">${Z(((i=fv[u.cls])==null?void 0:i.icon)||`user-round`)}</span>
            <div><strong style="font-family:var(--font-display);font-size:16px;color:#fff3df">${X(u.nick)}</strong><div class="note-line">${X(((a=fv[u.cls])==null?void 0:a.name)||``)} · poziom ${u.level}</div></div>
          </div>
          <p class="note-line">Czas gry: ${Math.floor((((o=u.stats)==null?void 0:o.playTime)||0)/60)} min · Zabójstwa: ${((s=u.stats)==null?void 0:s.kills)||0} · Ryby: ${((c=u.stats)==null?void 0:c.fishCaught)||0} · Questy: ${((l=u.stats)==null?void 0:l.questsDone)||0}</p>
        </div>
        <div class="menu-actions">
          <button class="btn ghost small" data-menu-action="resume">${Z(`play`)} Wróć do gry</button>
          <button class="btn ghost small" data-menu-action="save">${Z(`download`)} Zapisz grę</button>
          ${u.nick===`Kuba`?`<button class="btn small" data-menu-action="admin">${Z(`shield-check`)} Panel administratora (F8)</button>`:``}
          <button class="btn ghost small" data-menu-action="logout">${Z(`log-out`)} Wyloguj do menu</button>
          <button class="btn danger small" data-menu-action="reset">${Z(`trash-2`)} Usuń zapis</button>
        </div>
        <div class="divider"></div>
        <p class="menu-save-note">${Z(`info`)} Gra zapisuje postęp na tym urządzeniu. Świat online i zadania są symulowane lokalnie — możesz wrócić do przygody w każdej chwili.</p>
        <p class="menu-save-note">Wersja 1.0 · Kroniki Aetherii · Three.js + Web Audio</p>
      </div>
    </div>`})},death:()=>``},C={character:function(){t.querySelectorAll(`[data-attr]`).forEach(t=>t.addEventListener(`click`,()=>{var n;let r=e.state;if(!r||r.attrPoints<=0)return;let i=t.dataset.attr;hy.includes(i)&&(--r.attrPoints,r.attrs[i]=(r.attrs[i]||0)+1,(n=e.onStatsChanged)==null||n.call(e),m())}))},inventory:function(){var n,r,a,o;t.querySelectorAll(`[data-inv]`).forEach(t=>{t.addEventListener(`click`,()=>{i={type:`inv`,index:Number(t.dataset.inv)},m()}),t.addEventListener(`dblclick`,()=>{var n;let r=e.state,i=r==null?void 0:r.inventory[Number(t.dataset.inv)];i&&(_y(i)?v(Number(t.dataset.inv)):((n=gy(i))==null?void 0:n.type)===`consumable`&&y(Number(t.dataset.inv)))})}),t.querySelectorAll(`[data-slot]`).forEach(e=>{e.addEventListener(`click`,()=>{i={type:`slot`,slot:e.dataset.slot},m()})}),(n=t.querySelector(`[data-action="equip"]`))==null||n.addEventListener(`click`,()=>{(i==null?void 0:i.type)===`inv`&&v(i.index)}),(r=t.querySelector(`[data-action="use"]`))==null||r.addEventListener(`click`,()=>{(i==null?void 0:i.type)===`inv`&&y(i.index)}),(a=t.querySelector(`[data-action="unequip"]`))==null||a.addEventListener(`click`,()=>{var t;if((i==null?void 0:i.type)!==`slot`)return;let n=function(e,t){let n=e.equipment[t];return n?e.inventory.length>=30?{ok:!1,reason:`Plecak jest pełny.`}:(e.equipment[t]=null,e.inventory.push({id:n.id,qty:1,plus:n.plus||0}),{ok:!0,item:n}):{ok:!1,reason:`Slot jest pusty.`}}(e.state,i.slot);n.ok?((t=e.onEquipmentChanged)==null||t.call(e),i={type:`inv`,index:e.state.inventory.length-1},m()):Q({title:`Nie można zdjąć`,sub:n.reason,type:`error`,icon:`circle-alert`})}),(o=t.querySelector(`[data-action="drop-one"]`))==null||o.addEventListener(`click`,()=>{var t;if((i==null?void 0:i.type)!==`inv`)return;let n=e.state,r=n.inventory[i.index];r&&((r.qty||1)>1?--r.qty:n.inventory.splice(i.index,1),i=n.inventory.length?{type:`inv`,index:Math.min(i.index,n.inventory.length-1)}:null,(t=e.onEquipmentChanged)==null||t.call(e),m())})},map:function(){let t=Y(`#big-map-canvas`);if(!t||!e.mapCanvas)return;t.width=1e3,t.height=820;let n=t.getContext(`2d`),r={mode:`big`,w:t.width,h:t.height},i=e.ui.getMapData();i.zones=Tv;try{w4(n,e.mapCanvas,r,i)}catch(e){console.warn(`map draw`,e)}},quests:function(){t.querySelectorAll(`[data-quest]`).forEach(e=>e.addEventListener(`click`,()=>{o=e.dataset.quest,m()}))},shop:function(){t.querySelectorAll(`[data-shop-tab]`).forEach(e=>e.addEventListener(`click`,()=>{s=e.dataset.shopTab,m()})),t.querySelectorAll(`[data-buy]`).forEach(t=>t.addEventListener(`click`,()=>{var n;(n=e.buyItem)==null||n.call(e,t.dataset.buy,Number(t.dataset.price)),m()})),t.querySelectorAll(`[data-sell]`).forEach(t=>t.addEventListener(`click`,()=>{var n;(n=e.sellItem)==null||n.call(e,Number(t.dataset.sell)),m()}))},forge:function(){var n;t.querySelectorAll(`[data-forge-item]`).forEach(e=>e.addEventListener(`click`,()=>{a=e.dataset.forgeItem,m()})),(n=t.querySelector(`[data-forge]`))==null||n.addEventListener(`click`,()=>{var t;let n=x().find(e=>e.key===a);if(!n)return;let r=function(e,t){let n=gy(t);if(!n||n.slot!==`weapon`)return{ok:!1,reason:`Można ulepszać tylko broń.`};let r=t.plus||0;if(r>=10)return{ok:!1,reason:`Broń osiągnęła maksymalny poziom ulepszenia.`};let i=o2(r);if(e.gold<i.gold)return{ok:!1,reason:`Za mało złota.`,cost:i};if(wy(e,`metin_shard`)<i.shards)return{ok:!1,reason:`Za mało odłamków Metinu.`,cost:i};e.gold-=i.gold,Ey(e,`metin_shard`,i.shards);let a=Math.random()<i.chance;return a&&(t.plus=r+1),{ok:!0,success:a,cost:i,plus:t.plus||0}}(e.state,n.item);if(r.ok){if(r.success){var i,o,s,c;Q({title:`Ulepszono broń do +${r.plus}`,sub:`${((i=gy(n.item))==null?void 0:i.name)||``} lśni nową mocą!`,type:`success`,icon:`hammer`}),(o=e.sound)==null||(s=o.levelUp)==null||s.call(o),(c=e.onForgeSuccess)==null||c.call(e)}else{var l,u;Q({title:`Kucie nie powiodło się`,sub:`Odłamki i złoto przepadły. Spróbuj ponownie.`,type:`error`,icon:`triangle-alert`}),(l=e.sound)==null||(u=l.error)==null||u.call(l)}(t=e.onEquipmentChanged)==null||t.call(e),m()}else{var d,f;Q({title:`Kucie nieudane`,sub:r.reason,type:`error`,icon:`circle-alert`}),(d=e.sound)==null||(f=d.error)==null||f.call(d)}})},dialogue:function(){t.querySelectorAll(`[data-dlg-accept]`).forEach(t=>t.addEventListener(`click`,()=>{let n=t.dataset.dlgAccept;if(function(e,t){if(t2(e,t)!==`available`)return!1;let n=Sv[t];return e.quests[t]={status:`active`,progress:n.objectives.map(t=>t.type===`collect`?Math.min(t.count,wy(e,t.item)):0)},!0}(e.state,n)){var r,i,a,o;(r=e.sound)==null||(i=r.quest)==null||i.call(r),Q({title:`Przyjęto zadanie`,sub:((a=Sv[n])==null?void 0:a.title)||``,type:`success`,icon:`scroll-text`}),(o=e.onQuestChanged)==null||o.call(e),m()}})),t.querySelectorAll(`[data-dlg-complete]`).forEach(t=>t.addEventListener(`click`,()=>{var n;let r=t.dataset.dlgComplete;(n=e.completeQuest)!=null&&n.call(e,r)&&m()})),t.querySelectorAll(`[data-dlg-service]`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.dlgService;t===`shop`?f(`shop`,{}):t===`forge`?f(`forge`,{}):t===`fish`&&Q({title:`Łowienie ryb`,sub:`Podejdź do błyszczącego łowiska na jeziorze lub pomoście i naciśnij F.`,type:`info`,icon:`fish`,duration:5200})}))},admin:function(){t.querySelectorAll(`[data-admin-tab]`).forEach(e=>e.addEventListener(`click`,()=>{c=e.dataset.adminTab,m()})),t.querySelectorAll(`[data-weather-time]`).forEach(t=>t.addEventListener(`click`,()=>{var n;(n=e.setWorldTime)==null||n.call(e,t.dataset.weatherTime),c=`world`,m()})),t.querySelectorAll(`[data-world-weather]`).forEach(t=>t.addEventListener(`click`,()=>{var n;(n=e.setWorldWeather)==null||n.call(e,t.dataset.worldWeather),c=`world`,m()})),t.querySelectorAll(`[data-world-slider]`).forEach(n=>{n.addEventListener(`input`,()=>{var r;let i=n.dataset.worldSlider,a=Number(n.value),o=t.querySelector(`[data-world-val="${i}"]`);o&&(o.textContent=`×${a.toFixed(n.step&&Number(n.step)<1?1:0)}`),(r=e.updateWorldSettings)==null||r.call(e,{[i]:a})})}),t.querySelectorAll(`[data-admin-toggle]`).forEach(t=>t.addEventListener(`click`,()=>{var n;let r=t.dataset.adminToggle;(n=e.updateWorldSettings)==null||n.call(e,{[r]:!e.worldSettings[r]}),m()})),t.querySelectorAll(`[data-admin-action]`).forEach(n=>n.addEventListener(`click`,()=>{let r=n.dataset.adminAction,i=e.state,a=e=>{var n;return Math.max(0,Math.floor(Number((n=t.querySelector(e))==null?void 0:n.value)||0))};if(r===`broadcast`){var o,s;let n=(((o=t.querySelector(`#admin-broadcast`))==null?void 0:o.value)||``).trim();if(!n)return;u.broadcast=``,(s=e.adminBroadcast)==null||s.call(e,n),m()}else if(r===`give-gold`){var c,d,f,p;let t=a(`#admin-gold`);u.gold=t,i.gold+=t,(c=e.adminLog)==null||c.call(e,`Dodano <b>${t} zł</b> graczowi ${X(i.nick)}.`),(d=e.onStatsChanged)==null||d.call(e),(f=e.sound)==null||(p=f.coin)==null||p.call(f),m()}else if(r===`set-gold`){var h,g;let t=a(`#admin-gold`);u.gold=t;let n=i.gold;i.gold=t,(h=e.adminLog)==null||h.call(e,`Ustawiono złoto gracza ${X(i.nick)}: ${t} zł (było ${n}).`),(g=e.onStatsChanged)==null||g.call(e),m()}else if(r===`give-xp`){var _,v;let t=a(`#admin-xp`);u.xp=t,(_=e.adminGrantXp)==null||_.call(e,t),(v=e.adminLog)==null||v.call(e,`Dodano <b>${t} PD</b> graczowi ${X(i.nick)}.`),m()}else if(r===`set-level`){var y,b;let t=Math.max(1,Math.min(40,a(`#admin-level`)));u.level=t,i.level=t;let n=((y=e.onStatsChanged)==null?void 0:y.call(e))||Sy(i);i.hp=n.maxHp,i.mp=n.maxMp,(b=e.adminLog)==null||b.call(e,`Ustawiono poziom gracza ${X(i.nick)} na <b>${t}</b>.`),m()}else if(r===`give-item`){var x,S,C,w,T,E;let n=((x=t.querySelector(`#admin-item`))==null?void 0:x.value)||l,r=Math.max(1,Math.min(99,a(`#admin-item-qty`)||1));l=n,u.itemQty=r;let o=Ty(i,n,r);if(o<=0){Q({title:`Plecak pełny`,type:`error`,icon:`backpack`});return}(S=e.adminLog)==null||S.call(e,`Dodano przedmiot <b>${X(((C=hv[n])==null?void 0:C.name)||n)} ×${o}</b>.`),(w=e.onEquipmentChanged)==null||w.call(e),(T=e.sound)==null||(E=T.loot)==null||E.call(T),m()}else if(r===`heal`){var D,O,k,A;let t=((D=e.onStatsChanged)==null?void 0:D.call(e))||Sy(i);i.hp=t.maxHp,i.mp=t.maxMp,(O=e.adminLog)==null||O.call(e,`Uleczono postać do pełna.`),(k=e.sound)==null||(A=k.heal)==null||A.call(k),m()}else if(r===`give-attr`){var j,M;let t=Math.max(1,Math.min(50,a(`#admin-attr`)||1));u.attrPoints=t,i.attrPoints+=t,(j=e.adminLog)==null||j.call(e,`Dodano <b>${t} pkt atrybutów</b>.`),(M=e.onStatsChanged)==null||M.call(e),m()}else if(r===`teleport`){var N;let n=((N=t.querySelector(`#admin-zone`))==null?void 0:N.value)||`village`;u.tpZone=n;let r=Tv.find(e=>e.id===n);if(r){var ee,P;(ee=e.teleportPlayer)==null||ee.call(e,r.x,r.z+Math.min(8,r.r*.35)),(P=e.adminLog)==null||P.call(e,`Teleportowano do strefy <b>${X(r.name)}</b>.`)}m()}else if(r===`teleport-dock`){var te,ne;(te=e.teleportPlayer)==null||te.call(e,28.2,20),(ne=e.adminLog)==null||ne.call(e,`Teleportowano na pomost w Jeziorze Mgieł.`),m()}})),t.querySelectorAll(`[data-admin-bot]`).forEach(t=>t.addEventListener(`click`,()=>{var n;let r=t.dataset.adminBot,i=t.dataset.botAction,a=(n=e.entities)==null?void 0:n.bots.find(e=>e.def.id===r);if(a){if(i===`toggle`){var o,s,c;a.online=!a.online,(o=e.adminLog)==null||o.call(e,`${a.online?`Przywrócono`:`Wyrzucono`} gracza <b>${X(a.def.nick)}</b> do/ze świata.`),(s=e.sound)==null||(c=s.ui)==null||c.call(s)}else if(i===`summon`){var l,u,d;a.x=e.player.x+1.5,a.z=e.player.z+1.5,a.pauseT=2,a.y=0,(l=e.adminLog)==null||l.call(e,`Przywołano gracza <b>${X(a.def.nick)}</b> do twojej pozycji.`),(u=e.sound)==null||(d=u.ui)==null||d.call(u)}m()}}))},menu:function(){var n,r,i,a;let o=e.state;o&&((n=t.querySelector(`#set-sound`))==null||n.addEventListener(`click`,()=>{var t;o.settings.sound=!o.settings.sound,(t=e.applyAudioSettings)==null||t.call(e),m()}),(r=t.querySelector(`#set-volume`))==null||r.addEventListener(`input`,n=>{var r;let i=Number(n.target.value);o.settings.volume=i/100;let a=t.querySelector(`#set-volume-val`);a&&(a.textContent=`${i}%`),(r=e.applyAudioSettings)==null||r.call(e)}),(i=t.querySelector(`#set-labels`))==null||i.addEventListener(`click`,()=>{var t;o.settings.labels=!o.settings.labels,(t=e.onStatsChanged)==null||t.call(e),m()}),(a=t.querySelector(`#set-quality`))==null||a.addEventListener(`change`,t=>{var n;o.settings.quality=t.target.value===`low`?`low`:`high`,(n=e.save)==null||n.call(e),Q({title:`Zapisano jakość grafiki`,sub:`Zmiana zadziała po odświeżeniu strony.`,type:`info`,icon:`info`})}),t.querySelectorAll(`[data-menu-action]`).forEach(t=>t.addEventListener(`click`,()=>{let n=t.dataset.menuAction;if(n===`resume`)p();else if(n===`save`){var r;(r=e.save)==null||r.call(e,!0),Q({title:`Gra zapisana`,type:`success`,icon:`download`})}else if(n===`admin`)o.nick===`Kuba`&&f(`admin`,{});else if(n===`logout`){var i;p(!0),(i=e.logout)==null||i.call(e)}else if(n===`reset`){var a,s;if(!window.confirm(`Usunąć zapis i rozpocząć od nowa? Tej operacji nie można cofnąć.`))return;(a=e.deleteSave)==null||a.call(e),p(!0),(s=e.logout)==null||s.call(e)}})))}},w=f;return f=function(e,t={}){w(e,t),n===e&&C[e]&&C[e]()},{open(t,n={}){var r,a,l;if(t===`admin`&&((r=e.state)==null?void 0:r.nick)!==`Kuba`){var u,d;return Q({title:`Brak uprawnień`,sub:`Panel administratora jest dostępny tylko dla nicku Kuba.`,type:`error`,icon:`lock`}),(u=e.sound)==null||(d=u.error)==null||d.call(u),!1}return(a=e.sound)==null||(l=a.open)==null||l.call(a),t===`admin`&&(c=`world`),t===`shop`&&(s=`buy`),t===`inventory`&&(i=null),t===`quests`&&(o=null),f(t,n),!0},close:p,refresh:m,isOpen:function(e){return n===e},get current(){return n},showDeath(i){var a,o;e.state;let s=`
        <div class="death-skull">${Z(`skull`)}</div>
        <div class="death-title">${X((i==null?void 0:i.title)||`POLEGŁEŚ`)}</div>
        <div class="death-sub">${(i==null?void 0:i.sub)||`Ciemność pochłonęła twoją postać, lecz Aetheria nie skończyła jeszcze z tobą rozmowy. Odrodź się w Wilczej Polanie i wróć silniejszy.`}</div>
        <button class="btn gold" data-death-respawn>${Z(`heart-pulse`)} Odrodź się w Wilczej Polanie</button>
        <button class="btn ghost" data-death-logout>${Z(`log-out`)} Wyloguj do menu</button>
        <div class="death-tip">Wskazówka: zabierz mikstury i nie walcz zbyt wieloma wrogami naraz.</div>`;t.innerHTML=d({winClass:`win-death`,iconName:`skull`,title:`Śmierć`,sub:`Twoja opowieść jeszcze się nie kończy`,body:s,locked:!0}),t.classList.remove(`hidden`),n=`death`,r={locked:!0},e.modalOpen=!0,x7(t),(a=t.querySelector(`[data-death-respawn]`))==null||a.addEventListener(`click`,()=>{var t;p(!0),(t=e.respawnPlayer)==null||t.call(e)}),(o=t.querySelector(`[data-death-logout]`))==null||o.addEventListener(`click`,()=>{var t;p(!0),(t=e.logout)==null||t.call(e)})}}}($),$.combat=function(e){let t=(e,t)=>e+Math.random()*(t-e);function n(){return e.state}function r(){return Sy(n())}function i(){return e.player}function a(){var t,n;return!(!e.active||!e.state||(t=e.player)==null||!t.alive||e.modalOpen||(n=e.fishing)!=null&&n.active||e.worldSettings.maintenance||e.deathPending)}function o(e){return 100/(100+Math.max(0,e||0)*2)}function s(e){if(!e)return;let t=i(),n=Math.atan2(e.x-t.x,e.z-t.z);t.facing=n,t.model.root.rotation.y=n}function c(e){return{x:e.x,y:e.y+e.height*.55,z:e.z}}function l(e=1.25){let t=i();return{x:t.x,y:t.y+e,z:t.z}}function u(i,a={}){var s,l;if(!i||!i.alive||!n())return 0;let u=r(),d=a.kind===`dot`,f,p=!1;if(a.raw!=null)f=a.raw;else{var m;if(f=u.atk*((m=a.mult)==null?1:m)*t(.92,1.08),e.buffs.warcry>0&&(f*=1.3),a.canCrit!==!1){let e=sv(u.crit+(a.critBonus||0),0,.9);Math.random()<e&&(p=!0,f*=1.65)}f*=o(i.def.def)}d&&(p=!1);let h=Math.max(1,Math.round(f));i.hp=Math.max(0,i.hp-h),i.def.stationary||(i.aggroed=!0),(s=(l=i.model).playHit)==null||s.call(l);let g=a.color||(p?`#ffe06a`:`#ffffff`),_=c(i);if(e.fx.floatXYZ(_.x,_.y+i.height*.25,_.z,p?`${h}!`:String(h),p?`crit`:a.cls||``),(!d||Math.random()<.6)&&e.fx.burst({x:i.x,y:i.y+i.height*.45,z:i.z},g,p?9:5,p?5:3.4),a.stun&&(i.stun=Math.max(i.stun||0,a.stun)),a.slow&&(i.slow=Math.max(i.slow||0,a.slow),i.slowT=Math.max(i.slowT||0,a.slowDur||2.5)),a.dot&&i.alive){let t=u.atk*(a.dot.mult||1)*(e.buffs.warcry>0?1.3:1)*o(i.def.def);i.dots.push({dmg:Math.max(1,Math.round(t)),interval:a.dot.interval||1,t:a.dot.interval||1,ticks:a.dot.ticks||3})}if(!d){var v,y,b,x;p?(v=e.sound)==null||(y=v.crit)==null||y.call(v):(b=e.sound)==null||(x=b.hit)==null||x.call(b)}return i.hp<=0&&function(r){var i,a,o,s,l,u,d,f,p,m,h;if(!r.alive)return;r.alive=!1,r.hp=0,r.respawnT=r.def.respawn||20,r.aggroed=!1,r.model.root.visible=!1,r.label&&(r.label.el.style.display=`none`);let g=n(),_=r.def;g.stats.kills=(g.stats.kills||0)+1;let v=e.worldSettings,y=Math.max(1,Math.round((_.xp||0)*((i=v.xpMult)==null?1:i))),b=Math.max(1,Math.round(t((a=(o=_.gold)==null?void 0:o[0])==null?1:a,(s=(l=_.gold)==null?void 0:l[1])==null?3:s)*((u=v.goldMult)==null?1:u)));g.gold+=b;let x=[];for(let e of _.loot||[]){var S;let n=sv(e.chance*((S=v.dropMult)==null?1:S),0,1);if(Math.random()<n){let n=Math.round(t(e.min||1,e.max||e.min||1)),r=Ty(g,e.id,n);r>0&&x.push({id:e.id,qty:r})}}let C=a2(g,y),w=i2(g,`kill`,r.type,1);g.stats.playTime=g.stats.playTime||0;let T=c(r);e.fx.burst({x:r.x,y:r.y+r.height*.5,z:r.z},_.boss?`#ff8b4a`:`#ffe2a8`,_.boss?30:12,_.boss?9:5),e.fx.floatXYZ(T.x,T.y+r.height*.4,T.z,`+${uv(y)} PD`,`xp`),_.boss&&(e.fx.ring({x:r.x,y:r.y,z:r.z},`#ff9a55`,9,.9),e.fx.ring({x:r.x,y:r.y,z:r.z},`#ffffff`,5,.7)),(d=e.sound)==null||(f=d.loot)==null||f.call(d);let E=x.map(e=>{var t;return`${((t=hv[e.id])==null?void 0:t.name)||e.id}${e.qty>1?` ×${e.qty}`:``}`}).join(`, `);if(_.boss){var D;(D=e.onBossDefeated)==null||D.call(e,r,{xpGain:y,goldGain:b,drops:x})}else Q({title:`Pokonano: ${r.name}`,sub:`+${uv(y)} PD · +${uv(b)} zł${E?` · ${E}`:``}`,type:_.elite?`epic`:`success`,icon:_.elite?`crown`:`skull`,duration:_.elite?3600:2400});if(w.ready.length){var O;(O=e.onQuestReady)==null||O.call(e,w.ready)}C.levels>0&&((p=e.onLevelUp)==null||p.call(e,C.levels)),(m=e.onStatsChanged)==null||m.call(e),(h=e.save)==null||h.call(e)}(i),h}function d(t=22,n=!0){let r=i(),a=null,o=1/0;for(let i of e.entities.enemies){if(!i.alive)continue;let s=i.x-r.x,c=i.z-r.z,l=Math.hypot(s,c)-i.radius;if(l>t)continue;let u=l;if(n){let e=(s*Math.sin(r.facing)+c*Math.cos(r.facing))/Math.max(.001,Math.hypot(s,c));u+=(1-e)*3.5}i===e.target&&(u-=1.2),i.def.stationary&&(u+=2),u<o&&(o=u,a=i)}return a}function f(t=null){let n=e.target;if(!n||!n.alive){var r;(n=d(Math.max(t||0,18)))&&((r=e.setTarget)==null||r.call(e,n))}return n}function p(e,t=.6){if(!e)return!1;let n=i();return Math.hypot(e.x-n.x,e.z-n.z)<=r().range+e.radius+t}function m(t,n,r){if(t)for(let i of e.entities.enemies)i.alive&&Math.hypot(i.x-t.x,i.z-t.z)<=n+i.radius*.5&&u(i,r)}function h(t,a=!1){var o,s,c,u,d,f,p,m;let h=n(),g=r(),_=hv[t];if(!_||wy(h,t)<=0)return!1;let v=0;if(_.type===`fish`||_.type!==`consumable`)return!1;if(_.heal){let e=h.hp;h.hp=sv(h.hp+_.heal,0,g.maxHp),v+=h.hp-e}if(_.healPct){let e=h.hp;h.hp=sv(h.hp+g.maxHp*_.healPct,0,g.maxHp),v+=h.hp-e}_.mana&&(h.mp=sv(h.mp+_.mana,0,g.maxMp)),_.manaPct&&(h.mp=sv(h.mp+g.maxMp*_.manaPct,0,g.maxMp)),Ey(h,t,1),i().model.playAction(`drink`,.45),(o=e.sound)==null||(s=o.heal)==null||s.call(o);let y=l(2.1);return v>0&&e.fx.floatXYZ(y.x,y.y,y.z,`+${uv(v)} HP`,`heal`),(_.mana||_.manaPct||_.healPct&&!v)&&e.fx.floatXYZ(y.x,y.y+.4,y.z,t===`mp_small`||t===`mp_large`?`+${_.mana||Math.round(g.maxMp*(_.manaPct||1))} MP`:`Pełnia sił`,`cast`),e.fx.ring({x:i().x,y:i().y,z:i().z},_.color||`#8cf5a2`,1.7,.45),(c=e.onEquipmentChanged)==null||c.call(e),(u=e.onStatsChanged)==null||u.call(e),(d=e.save)==null||d.call(e),a&&((f=e.modals)==null?void 0:f.current)===`inventory`&&((p=(m=e.modals).refresh)==null||p.call(m)),!0}function g(t){var r,a,o,s,c;if(e.deathPending)return;let l=n(),u=i();e.deathPending=!0,u.alive=!1,e.deathT=1.15,u.model.playAction(`death`,1.4),(r=e.sound)==null||(a=r.death)==null||a.call(r),l.stats.deaths=(l.stats.deaths||0)+1,e.target=null,e.approachTarget=null,(o=e.releaseInputs)==null||o.call(e);let d=(t==null?void 0:t.name)||`Ciemność`;e.after(1.2,()=>{e.active&&e.modals.showDeath({title:`POLEGŁEŚ`,sub:`Pokonał cię ${d}. Ciemność pochłonęła twoją postać, lecz Aetheria nie skończyła jeszcze z tobą rozmowy. Odrodź się w Wilczej Polanie i wróć silniejszy.`})}),(s=e.onStatsChanged)==null||s.call(e),(c=e.save)==null||c.call(e)}return{tryBasic:function(){if(!a()||e.basicCd>.02)return!1;let t=f(r().range+3);if(!t)return!1;if(!p(t,.8))return e.approachTarget=t,!1;let o=fv[n().cls],d=r(),m=i();e.approachTarget=null,e.basicCd=Math.max(.35,d.attackTime),s(t),e.basicAnimT=.6;let h=o.weaponType===`bow`?`shoot`:o.weaponType===`staff`||o.weaponType===`totem`?`cast`:`attack`;if(m.model.playAction(h,Math.min(.75,d.attackTime*.92)),o.basicFx===`slash`){var g,_;(g=e.sound)==null||(_=g.attack)==null||_.call(g),e.after(.14,()=>{var n,r;(n=e.sound)==null||(r=n.slash)==null||r.call(n),e.fx.slash({x:m.x,y:m.y,z:m.z},m.facing,o.color,1.05),t.alive&&Math.hypot(t.x-m.x,t.z-m.z)<=d.range+t.radius+1.1&&u(t,{mult:1})})}else if(o.basicFx===`arrow`){var v,y;(v=e.sound)==null||(y=v.arrow)==null||y.call(v);let n=l(1.45);c(t),e.fx.projectile({from:n,to:()=>t.alive?c(t):null,color:`#d9f2a8`,speed:34,size:.14,trail:!0,onHit:()=>{t.alive&&u(t,{mult:1})}})}else{var b,x;let n=o.basicFx===`bolt`?`#ff9a4d`:`#6cf7de`;(b=e.sound)==null||(x=b.fire)==null||x.call(b);let r=l(1.5);c(t),e.fx.projectile({from:r,to:()=>t.alive?c(t):null,color:n,speed:27,size:.28,trail:!0,onHit:r=>{e.fx.burst(r,n,7,3.2),t.alive&&u(t,{mult:1})}})}return!0},trySkill:function(o){var d,p,h;if(!a())return!1;let g=n(),_=(pv[g.cls]||[])[o];if(!_)return!1;if(g.level<_.unlock){var v,y;return Q({title:`Umiejętność zablokowana`,sub:`${_.name} odblokuje się na poziomie ${_.unlock}.`,type:`info`,icon:`lock`,duration:2200}),(v=e.sound)==null||(y=v.error)==null||y.call(v),!1}if((e.cooldowns[o]||0)>.05)return!1;if(g.mp<_.mp){var b,x;return e.fx.floatAt(l(2.2),`Brak many`,`info`),(b=e.sound)==null||(x=b.error)==null||x.call(b),!1}let S=i();fv[g.cls];let C=r(),w=null;if(_.target===`enemy`){if(!(w=f(_.range||C.range)))return Q({title:`Brak celu`,sub:`Wybierz przeciwnika (Tab lub kliknij), aby użyć umiejętności.`,type:`info`,icon:`crosshair`,duration:2e3}),!1;if(Math.hypot(w.x-S.x,w.z-S.z)>(_.range||C.range)+w.radius+(_.fx===`dash`?2:.8))return e.approachTarget=w,e.fx.floatAt(l(2.2),`Za daleko`,`info`),!1;_.fx!==`dash`&&_.target===`enemy`&&(s(w),e.basicCd=Math.max(e.basicCd,.45))}g.mp-=_.mp,e.cooldowns[o]=_.cd,(d=e.sound)==null||(p=d.ui)==null||p.call(d);let T=l(1.5);switch(w&&c(w),_.fx){case`slash`:var E,D;S.model.playAction(`attack`,.5),(E=e.sound)==null||(D=E.slash)==null||D.call(E),e.fx.slash({x:S.x,y:S.y,z:S.z},S.facing,_.color,1.35),e.after(.16,()=>{e.fx.slash({x:S.x,y:S.y,z:S.z},S.facing+.5,`#ffffff`,1.15),w&&w.alive&&u(w,{mult:_.mult||1,stun:_.id===`cleave`?.9:0,color:_.color})});break;case`aoe_self`:var O,k;S.model.playAction(`attack`,.55),(O=e.sound)==null||(k=O.slash)==null||k.call(O),e.fx.ring({x:S.x,y:S.y,z:S.z},_.color,_.radius||4.5,.48),e.fx.slash({x:S.x,y:S.y,z:S.z},S.facing,_.color,1.5),e.fx.slash({x:S.x,y:S.y,z:S.z},S.facing+Math.PI*.66,`#ffe9c2`,1.5),e.fx.slash({x:S.x,y:S.y,z:S.z},S.facing-Math.PI*.66,_.color,1.5),e.after(.2,()=>m(S,_.radius||4.5,{mult:_.mult||1,color:_.color}));break;case`buff`:var A,j;e.buffs.warcry=_.duration||9,S.model.playAction(`cheer`,.75),(A=e.sound)==null||(j=A.buff)==null||j.call(A),e.fx.ring({x:S.x,y:S.y,z:S.z},_.color,3.4,.65),e.fx.burst(l(1.1),_.color,14,4.5),e.fx.floatAt(l(2.4),`OKRZYK WOJENNY!`,`cast`);break;case`dash`:if(w){var M,N;let t=w.x-S.x,n=w.z-S.z,r=Math.hypot(t,n)||1,i=Math.max(1.6,w.radius+1.2);r>i&&(S.x=w.x-t/r*i,S.z=w.z-n/r*i),s(w),S.model.playAction(`dash`,.35),(M=e.sound)==null||(N=M.attack)==null||N.call(M),e.fx.ring({x:S.x,y:S.y,z:S.z},_.color,2.6,.35),e.fx.slash({x:S.x,y:S.y,z:S.z},S.facing,_.color,1.5),e.after(.08,()=>{w.alive&&u(w,{mult:_.mult||1,stun:.5,color:_.color})})}break;case`projectile`:{var ee,P;S.model.playAction(g.cls===`archer`?`shoot`:`cast`,.5);let t=_.projectile===`fire`?`fire`:_.projectile===`ice`?`ice`:`fire`;(ee=e.sound)==null||(P=ee[t])==null||P.call(ee),e.fx.projectile({from:T,to:()=>w.alive?c(w):null,color:_.color,speed:_.speed||26,size:.38,trail:!0,onHit:t=>{e.fx.burst(t,_.color,11,4.4),_.projectile===`ice`&&e.fx.ring({x:t.x,y:Math.max(0,t.y-1),z:t.z},`#bfeaff`,2.2,.45),w.alive&&u(w,{mult:_.mult||1,color:_.color,slow:_.slow||0,slowDur:_.slowDur||0})}});break}case`heal`:{var te,ne,re;S.model.playAction(`cast`,.55);let t=Math.round(C.maxHp*(_.healPct||.3));g.hp=sv(g.hp+t,0,C.maxHp),(te=e.sound)==null||(ne=te.heal)==null||ne.call(te),e.fx.ring({x:S.x,y:S.y,z:S.z},`#8cf5a2`,2.6,.6),e.fx.burst(l(1),`#a6ffb4`,12,3.6),e.fx.floatAt(l(2.2),`+${uv(t)} HP`,`heal`),(re=e.onStatsChanged)==null||re.call(e);break}case`chain`:{var ie,ae;S.model.playAction(`cast`,.55),(ie=e.sound)==null||(ae=ie.lightning)==null||ae.call(ie);let t=[w],n=w;for(let r=1;r<(_.jumps||3);r++){let r=null,i=1/0;for(let a of e.entities.enemies){if(!a.alive||t.includes(a))continue;let e=Math.hypot(a.x-n.x,a.z-n.z);e<=(_.jumpRange||8)&&e<i&&(i=e,r=a)}if(!r)break;t.push(r),n=r}let r=T;t.forEach((t,n)=>{let i=c(t);e.after(n*.07,()=>{e.fx.lightning(r,i,_.color),t.alive&&u(t,{mult:_.mult||1,color:_.color})}),r=i});break}case`meteor`:{var F,oe;S.model.playAction(`cast`,.6),(F=e.sound)==null||(oe=F.fire)==null||oe.call(F);let t={x:w.x,y:w.y,z:w.z},n=_.radius||6,r=_.delay||.7;e.fx.telegraph(t,n,_.color,r),e.fx.floatAt(l(2.3),`Meteor!`,`cast`),e.after(r,()=>{var r,i;(r=e.sound)==null||(i=r.lightning)==null||i.call(r),e.fx.ring({x:t.x,y:t.y,z:t.z},`#ffb14e`,n*1.05,.55),e.fx.burst({x:t.x,y:t.y+.5,z:t.z},`#ff8a3c`,26,9),e.fx.beam({x:t.x,y:t.y+24,z:t.z},{x:t.x,y:t.y+.5,z:t.z},`#ffb14e`,.28,.6),m(t,n,{mult:_.mult||1,color:`#ff9a55`})});break}case`arrow`:var se,ce;S.model.playAction(`shoot`,.45),(se=e.sound)==null||(ce=se.arrow)==null||ce.call(se),e.fx.projectile({from:T,to:()=>w.alive?c(w):null,color:_.color,speed:40,size:.15,trail:!0,onHit:t=>{e.fx.burst(t,_.color,6,3),w.alive&&u(w,{mult:_.mult||1,critBonus:_.bonusCrit||0,color:_.color})}});break;case`multishot`:{var le,ue;S.model.playAction(`shoot`,.62),(le=e.sound)==null||(ue=le.arrow)==null||ue.call(le);let t=_.hits||3,n=_.hitDelay||.14;for(let r=0;r<t;r++)e.after(r*n,()=>{var t,n;w.alive&&(r>0&&((t=e.sound)==null||(n=t.arrow)==null||n.call(t)),e.fx.projectile({from:T,to:()=>w.alive?c(w):null,color:_.color,speed:42,size:.13,trail:!0,onHit:t=>{e.fx.burst(t,_.color,4,2.8),w.alive&&u(w,{mult:_.mult||1,color:_.color})}}))});break}case`poison`:var de,fe;S.model.playAction(`shoot`,.48),(de=e.sound)==null||(fe=de.arrow)==null||fe.call(de),e.fx.projectile({from:T,to:()=>w.alive?c(w):null,color:_.color,speed:36,size:.2,trail:!0,onHit:t=>{e.fx.burst(t,`#9be36c`,9,3.2),w.alive&&(u(w,{mult:_.mult||1,color:_.color,dot:{mult:_.dotMult||.3,ticks:_.dotTicks||5,interval:_.dotInterval||1}}),e.fx.floatXYZ(w.x,w.y+w.height+.6,w.z,`Trucizna`,`info`))}});break;case`arrow_rain`:{var pe,me;S.model.playAction(`shoot`,.6),(pe=e.sound)==null||(me=pe.arrow)==null||me.call(pe);let t={x:w.x,y:w.y,z:w.z},n=_.radius||6,r=_.delay||.55;e.fx.telegraph(t,n,_.color,r),e.fx.floatAt(l(2.3),`Deszcz strzał!`,`cast`),e.after(r,()=>{var r,i;for(let r=0;r<12;r++){let i=r/12*Math.PI*2,a=(.3+Math.random()*.7)*n,o=t.x+Math.cos(i)*a,s=t.z+Math.sin(i)*a;e.fx.beam({x:o,y:t.y+12,z:s},{x:o,y:t.y+.2,z:s},_.color,.25,.045)}e.fx.ring({x:t.x,y:t.y,z:t.z},_.color,n,.4),m(t,n,{mult:_.mult||1,color:_.color}),(r=e.sound)==null||(i=r.slash)==null||i.call(r)});break}case`stun_bolt`:var he,ge;S.model.playAction(`cast`,.5),(he=e.sound)==null||(ge=he.lightning)==null||ge.call(he),e.fx.lightning({x:w.x+t(-.6,.6),y:w.y+16,z:w.z+t(-.6,.6)},c(w),_.color),e.after(.06,()=>{w.alive&&(e.fx.burst(c(w),_.color,12,5),u(w,{mult:_.mult||1,stun:_.stunDur||1.5,color:_.color}))});break;case`totem`:{var _e,ve;S.model.playAction(`cast`,.6),(_e=e.sound)==null||(ve=_e.fire)==null||ve.call(_e);let t=_.radius||5.8;e.fx.ring({x:S.x,y:S.y,z:S.z},`#ffb14e`,t,.6),e.fx.burst({x:S.x,y:S.y+.5,z:S.z},`#ffb14e`,18,5.5);for(let t=0;t<3;t++)e.after(.14+t*.12,()=>{e.fx.beam({x:S.x,y:S.y+.2,z:S.z},{x:S.x+Math.cos(t*2.1)*.8,y:S.y+3.2,z:S.z+Math.sin(t*2.1)*.8},`#ffb14e`,.3,.16)});e.after(.18,()=>{var n;if(m(S,t,{mult:_.mult||1,color:`#ffb14e`}),_.healPct){var r,i;let t=Math.round(C.maxHp*_.healPct);g.hp=sv(g.hp+t,0,C.maxHp),e.fx.floatAt(l(2.2),`+${uv(t)} HP`,`heal`),(r=e.sound)==null||(i=r.heal)==null||i.call(r)}(n=e.onStatsChanged)==null||n.call(e)});break}default:w&&u(w,{mult:_.mult||1,color:_.color})}return(h=e.onStatsChanged)==null||h.call(e),!0},usePotion:function(t){if(!a())return!1;let i=n(),o=r(),s=null;if(t===`hp`){let e=o.maxHp-i.hp;if(e<=1)return Q({title:`Pełne zdrowie`,sub:`Nie potrzebujesz teraz mikstury zdrowia.`,type:`info`,icon:`heart`,duration:1800}),!1;let t=wy(i,`hp_small`),n=wy(i,`hp_large`),r=wy(i,`elixir`);t>0&&(e<=70||n===0&&r===0)?s=`hp_small`:n>0?s=`hp_large`:t>0?s=`hp_small`:r>0&&(s=`elixir`)}else{let e=o.maxMp-i.mp;if(e<=1)return Q({title:`Pełna mana`,sub:`Nie potrzebujesz teraz mikstury many.`,type:`info`,icon:`sparkles`,duration:1800}),!1;let t=wy(i,`mp_small`),n=wy(i,`mp_large`),r=wy(i,`elixir`);t>0&&(e<=50||n===0&&r===0)?s=`mp_small`:n>0?s=`mp_large`:t>0?s=`mp_small`:r>0&&(s=`elixir`)}if(!s){var c,l;return Q({title:`Brak mikstur`,sub:t===`hp`?`Kup mikstury zdrowia u kupca Boraka.`:`Kup mikstury many u kupca Boraka.`,type:`warning`,icon:`flask-conical`,duration:2400}),(c=e.sound)==null||(l=c.error)==null||l.call(c),!1}return h(s)},applyConsumable:h,hitEnemy:u,damagePlayer:function(a,c){var l,u,d,f,p;let m=n(),h=i();if(!m||!(h!=null&&h.alive)||!e.active||e.worldSettings.maintenance)return 0;let _=r(),v=Math.max(1,Math.round(a*o(_.def)*t(.92,1.08)));return m.hp=Math.max(0,m.hp-v),(l=(u=e.ui).hurtFlash)==null||l.call(u),h.model.playAction(`hit`,.24),(d=e.sound)==null||(f=d.hit)==null||f.call(d),e.fx.floatXYZ(h.x,h.y+2.3,h.z,`-${v}`,`hurt`),e.fx.burst({x:h.x,y:h.y+1.1,z:h.z},`#ff6b5e`,5,3),c&&s(c),m.hp<=0?g(c):(p=e.onStatsChanged)==null||p.call(e),v},playerDied:g,respawn:function(){var t,a,o,s,c;let l=n();if(!l)return;let u=i(),d=r();l.hp=d.maxHp,l.mp=d.maxMp,u.x=0,u.z=23.5,u.y=0,u.facing=Math.PI,u.alive=!0,u.model.action=null,u.model.root.rotation.y=Math.PI,e.deathPending=!1,e.deathT=0,e.basicCd=0,e.cooldowns=[0,0,0,0],e.buffs.warcry=0,e.approachTarget=null,(t=e.snapCamera)==null||t.call(e),e.fx.ring({x:u.x,y:u.y,z:u.z},`#ffe4a6`,3,.6),(a=e.sound)==null||(o=a.heal)==null||o.call(a),Q({title:`Odrodziłeś się w Wilczej Polanie`,sub:`Zdrowie i mana zostały w pełni przywrócone.`,type:`success`,icon:`heart-pulse`}),(s=e.onStatsChanged)==null||s.call(e),(c=e.save)==null||c.call(e)},update:function(t){let n=i();if(e.approachTarget&&a()){let i=e.approachTarget;if(!i.alive)e.approachTarget=null;else{let a=r(),l=i.x-n.x,u=i.z-n.z,d=Math.hypot(l,u)-i.radius;if(d>a.range*.82+.4){var o;let r=a.speed*1.15,f=n.x+l/(d+i.radius)*r*t,p=n.z+u/(d+i.radius)*r*t;if((o=e.tryMovePlayer)!=null&&o.call(e,f,p))n.facing=Math.atan2(l,u),n.model.root.rotation.y=n.facing,n.movingAuto=!0;else{var s,c;(s=e.tryMovePlayer)!=null&&s.call(e,f,n.z)||(c=e.tryMovePlayer)==null||c.call(e,n.x,p),n.movingAuto=!0}}else e.approachTarget=null}}},nearestEnemy:d,ensureTarget:f,hitAllInRadius:m,faceTarget:s,onTargetChanged:function(){},get stats(){return r()}}}($),$.fishing=function(e){let t={root:Y(`#fishing-ui`),title:Y(`#fishing-title`),spot:Y(`#fishing-spot`),state:Y(`#fishing-state`),timerFill:Y(`#fishing-timer-fill`),tensionWrap:Y(`#fishing-tension-wrap`),zone:Y(`#fishing-zone`),tensionFill:Y(`#fishing-tension-fill`),progressFill:Y(`#fishing-progress-fill`),progressText:Y(`#fishing-progress-text`),hint:Y(`#fishing-hint`),btn:Y(`#fishing-btn`),btnLabel:Y(`#fishing-btn-label`),cancel:Y(`#fishing-cancel`)},n={active:!1,spot:null,phase:`ready`,waitT:0,waitMax:1,biteT:0,biteMax:1.9,tension:0,progress:0,holding:!1,zoneW:24,zoneX:50,reelTime:0,reelPhase:0,reelSpeed:1,reelDur:8,elapsed:0};function r(e,n=!1){t.state&&(t.state.textContent=e,t.state.classList.toggle(`bite`,n))}function i(e){t.btnLabel&&(t.btnLabel.textContent=e)}(function(){var e;if((e=t.cancel)==null||e.addEventListener(`click`,()=>s()),t.btn){t.btn.addEventListener(`pointerdown`,e=>{n.active&&(e.preventDefault(),n.phase===`reel`?(n.holding=!0,t.btn.classList.add(`holding`)):a())});let e=()=>{var e;n.holding=!1,(e=t.btn)==null||e.classList.remove(`holding`)};t.btn.addEventListener(`pointerup`,e),t.btn.addEventListener(`pointercancel`,e),t.btn.addEventListener(`pointerleave`,e),t.btn.addEventListener(`click`,e=>{e.preventDefault(),n.active&&n.phase!==`reel`&&a()})}})();function a(){n.active&&(n.phase===`ready`?function(){var a,o,s;n.phase=`waiting`,n.waitT=1.3+Math.random()*2.1,n.waitMax=n.waitT,n.holding=!1,n.tension=0,n.progress=0,r(`Czekaj aż ryba skusi się na przynętę…`),i(`Zaciągnij`),t.tensionWrap&&t.tensionWrap.classList.remove(`active`,`danger`),t.hint&&(t.hint.innerHTML=`Uważaj na szarpnięcie — gdy pojawi się „Bierze!”, naciśnij <kbd>F</kbd>.`),t.progressText&&(t.progressText.textContent=`Ryba się zbliża…`),(a=e.player)!=null&&a.model&&e.player.model.playAction(`fish`,120),(o=e.sound)==null||(s=o.splash)==null||s.call(o),n.spot&&e.fx.ring({x:n.spot.x,y:-.25,z:n.spot.z},`#a6e0ff`,2.1,.7)}():n.phase===`waiting`?o(`Ryba spłoszona! Zbyt wczesne zaciągnięcie.`):n.phase===`bite`&&function(){var a,o,s;n.phase=`reel`,n.tension=24+Math.random()*12,n.progress=6,n.holding=!1,n.reelTime=0,n.reelPhase=Math.random()*Math.PI*2;let c=ay(((a=e.state.fishing)==null?void 0:a.xp)||0).level;n.zoneW=Math.max(13,26-c*1.6),n.reelSpeed=1.15+c*.12,n.reelDur=13-Math.min(5,c*.55),t.tensionWrap&&t.tensionWrap.classList.add(`active`),t.hint&&(t.hint.innerHTML=`Przytrzymaj <kbd>F</kbd> lub przycisk, aby ciągnąć. Trzymaj naciąg w zielonej strefie!`),r(`Holuj rybę! Utrzymaj naciąg w zielonej strefie.`,!1),i(`Trzymaj i ciągnij`),t.progressText&&(t.progressText.textContent=`Złów rybę: 6%`),(o=e.sound)==null||(s=o.splash)==null||s.call(o)}())}function o(a){var o,s,c;n.active&&(n.phase=`ready`,n.holding=!1,n.tension=0,n.progress=0,t.tensionWrap&&t.tensionWrap.classList.remove(`active`,`danger`),t.progressFill&&(t.progressFill.style.width=`0%`),t.tensionFill&&(t.tensionFill.style.width=`0%`),t.timerFill&&(t.timerFill.style.width=`100%`),t.progressText&&(t.progressText.textContent=`Złów rybę: 0%`),r(a||`Ryba uciekła. Spróbuj ponownie.`),i(`Zarzuć ponownie`),t.hint&&(t.hint.innerHTML=`Naciśnij <kbd>F</kbd> lub przycisk, aby ponownie zarzucić wędkę.`),(o=e.player)!=null&&o.model&&(e.player.model.action=null),(s=e.sound)==null||(c=s.error)==null||c.call(s),Q({title:`Nie udało się złowić ryby`,sub:a,type:`warning`,icon:`fish`,duration:2600}))}function s(){var r,i,a;if(n.active){if(n.active=!1,n.holding=!1,n.phase=`ready`,t.root&&t.root.classList.add(`hidden`),t.tensionWrap&&t.tensionWrap.classList.remove(`active`,`danger`),(r=e.player)!=null&&r.model){var o;((o=e.player.model.action)==null?void 0:o.type)===`fish`&&(e.player.model.action=null)}(i=e.sound)==null||(a=i.close)==null||a.call(i)}}return{start:function(a){var o,s,c;if(!e.state||!a)return;if(e.worldSettings.maintenance){Q({title:`Trwa konserwacja`,sub:`Łowienie jest chwilowo niedostępne.`,type:`info`,icon:`wrench`});return}n.active=!0,n.spot=a,n.phase=`ready`,n.holding=!1,n.tension=0,n.progress=0,n.elapsed=0,t.root&&t.root.classList.remove(`hidden`),t.title&&(t.title.textContent=`Łowienie ryb`),t.spot&&(t.spot.textContent=((o=a.def)==null?void 0:o.name)||a.name||`Jezioro Mgieł`),t.tensionWrap&&t.tensionWrap.classList.remove(`active`,`danger`),t.progressFill&&(t.progressFill.style.width=`0%`),t.tensionFill&&(t.tensionFill.style.width=`0%`),t.timerFill&&(t.timerFill.style.width=`100%`),t.progressText&&(t.progressText.textContent=`Złów rybę: 0%`),t.hint&&(t.hint.innerHTML=`Naciśnij <kbd>F</kbd> lub przycisk, aby zarzucić wędkę.`),r(`Zarzuć wędkę, aby rozpocząć.`),i(`Zarzuć`);let l=e.player;l&&n.spot&&(l.facing=Math.atan2(n.spot.x-l.x,n.spot.z-l.z),l.model.root.rotation.y=l.facing),(s=e.sound)==null||(c=s.ui)==null||c.call(s)},cancel:s,update:function(a){if(n.active){if(n.elapsed+=a,n.phase===`waiting`){n.waitT-=a;let o=sv(n.waitT/n.waitMax,0,1);t.timerFill&&(t.timerFill.style.width=`${(o*100).toFixed(1)}%`),n.waitT<=0&&function(){var a,o;n.phase=`bite`,n.biteT=n.biteMax,r(`Bierze! Zaciągnij teraz!`,!0),i(`Zaciągnij!`),t.hint&&(t.hint.innerHTML=`Naciśnij <kbd>F</kbd> lub przycisk, zanim ryba ucieknie!`),(a=e.sound)==null||(o=a.bite)==null||o.call(a),n.spot&&e.fx.burst({x:n.spot.x,y:.1,z:n.spot.z},`#a6e0ff`,10,3.6)}()}else if(n.phase===`bite`){n.biteT-=a;let e=sv(n.biteT/n.biteMax,0,1);t.timerFill&&(t.timerFill.style.width=`${(e*100).toFixed(1)}%`),n.biteT<=0&&o(`Ryba uciekła z przynętą! Spróbuj ponownie.`)}else if(n.phase===`reel`){if(n.reelTime+=a,n.reelTime>n.reelDur){o(`Ryba wyczerpała Twoją cierpliwość i uciekła.`);return}let s=50-n.zoneW/2-4;n.zoneX=50+Math.sin(n.reelTime*n.reelSpeed+n.reelPhase)*s+Math.sin(n.reelTime*n.reelSpeed*2.3)*6,n.zoneX=sv(n.zoneX,n.zoneW/2+2,100-n.zoneW/2-2);let c=n.holding;if(n.tension+=(c?64:-42)*a,n.tension=sv(n.tension,0,100),Math.abs(n.tension-n.zoneX)<=n.zoneW/2+1.5?n.progress+=(21+Math.min(6,n.elapsed*.05))*a:n.progress-=(n.tension>88?16:9)*a,n.progress=sv(n.progress,0,100),t.tensionFill&&(t.tensionFill.style.width=`${n.tension.toFixed(1)}%`),t.zone&&(t.zone.style.left=`${(n.zoneX-n.zoneW/2).toFixed(1)}%`,t.zone.style.width=`${n.zoneW.toFixed(1)}%`),t.tensionWrap&&t.tensionWrap.classList.toggle(`danger`,n.tension>86),t.progressFill&&(t.progressFill.style.width=`${n.progress.toFixed(1)}%`),t.progressText&&(t.progressText.textContent=`Złów rybę: ${Math.round(n.progress)}%`),t.timerFill&&(t.timerFill.style.width=`${sv(1-n.reelTime/n.reelDur,0,1)*100}%`),n.tension>=99.5){o(`Żyłka pękła! Nie ciągnij zbyt mocno.`);return}n.progress>=100&&function(){var a,s,c,l,u,d,f,p,m,h,g;let _=e.state;if(!_)return;let v=ay(((a=_.fishing)==null?void 0:a.xp)||0).level,y=oy(v),b=hv[y.id],x=Math.round((b.minW+Math.random()*(b.maxW-b.minW))*10)/10;if(Ty(_,y.id,1)<=0){Q({title:`Plecak pełny!`,sub:`Ryba zerwała się z haczyka — zwolnij miejsce w plecaku.`,type:`error`,icon:`backpack`}),o(`Brak miejsca w plecaku.`);return}let S=b.xp||10;_.fishing.xp=(_.fishing.xp||0)+S,_.fishing.caught=(_.fishing.caught||0)+1,_.stats.fishCaught=(_.stats.fishCaught||0)+1,!_.fishing.best||(b.sell||0)>(((s=hv[_.fishing.best.id])==null?void 0:s.sell)||0)?_.fishing.best={id:y.id,weight:x,at:Date.now()}:_.fishing.best.id===y.id&&x>(_.fishing.best.weight||0)&&(_.fishing.best.weight=x);let C=(c=(l=e.worldSettings)==null?void 0:l.xpMult)==null?1:c,w=Math.max(1,Math.round(S*.6*C)),T=a2(_,w),E=i2(_,`fish_any`,null,1),D=i2(_,`fish_rare`,null,1),O=Array.from(new Set([...E.ready||[],...D.ready||[]])),k=ay(_.fishing.xp).level,A=_v[b.rarity]||`#fff`;if(e.fx.burst({x:n.spot.x,y:.2,z:n.spot.z},b.color||`#8ad8ff`,16,4.5),e.fx.ring({x:n.spot.x,y:-.2,z:n.spot.z},b.color||`#8ad8ff`,3.2,.7),(u=e.sound)==null||(d=u.catchFish)==null||d.call(u),Q({title:`Złowiono: ${b.name}`,sub:`${x.toFixed(1)} kg · ${gv[b.rarity]||``} · +${S} pkt wędkarstwa · +${w} PD`,type:b.rarity===`rare`||b.rarity===`epic`?`epic`:b.rarity===`junk`?`warning`:`success`,icon:b.icon||`fish`,duration:b.rarity===`rare`||b.rarity===`epic`?5200:3200,accent:A}),k>v){var j,M;Q({title:`Poziom wędkarstwa ${k}!`,sub:`Rzadsze ryby częściej biorą na Twoją przynętę.`,type:`epic`,icon:`fishing-rod`,duration:4200}),(j=e.sound)==null||(M=j.levelUp)==null||M.call(j)}T.levels>0&&((f=e.onLevelUp)==null||f.call(e,T.levels)),O.length&&((p=e.onQuestReady)==null||p.call(e,O)),n.spot&&e.fx.floatXYZ(n.spot.x,1.6,n.spot.z,`${b.name}!`,`xp`),n.phase=`ready`,n.holding=!1,n.tension=0,n.progress=0,t.tensionWrap&&t.tensionWrap.classList.remove(`active`,`danger`),t.progressFill&&(t.progressFill.style.width=`0%`),t.tensionFill&&(t.tensionFill.style.width=`0%`),t.timerFill&&(t.timerFill.style.width=`100%`),t.progressText&&(t.progressText.textContent=`Złów rybę: 0%`),(m=e.player)!=null&&m.model&&(e.player.model.action=null),r(`Ryba na haczyku! Możesz zarzucić wędkę ponownie.`),i(`Zarzuć ponownie`),t.hint&&(t.hint.innerHTML=`Naciśnij <kbd>F</kbd> lub przycisk, aby zarzucić wędkę.`),(h=e.onStatsChanged)==null||h.call(e),(g=e.save)==null||g.call(e)}()}}},interact:a,onKeyDown:function(e){if(n.active){if(e.code===`KeyF`){if(e.repeat)return;if(n.phase===`reel`){var r;n.holding=!0,(r=t.btn)==null||r.classList.add(`holding`)}else a();e.preventDefault()}else if(e.code===`Space`){if(n.phase===`reel`){var i;n.holding=!0,(i=t.btn)==null||i.classList.add(`holding`)}e.preventDefault()}else e.code===`Escape`&&(s(),e.preventDefault())}},onKeyUp:function(e){if(n.active&&(e.code===`KeyF`||e.code===`Space`)){var r;n.holding=!1,(r=t.btn)==null||r.classList.remove(`holding`)}},get active(){return n.active},get phase(){return n.phase},get spot(){return n.spot}}}($),$.lowQuality=(cC==null||(e=cC.settings)==null?void 0:e.quality)===`low`,$.entities=function(e){let{scene:t}=e,n=[],r=[],i=[],a=[],o=[];wv.forEach((r,i)=>{let a=r.model===`merchant`?a3({seed:i+1}):i3({npc:r.model,seed:i+1,low:e.lowQuality}),o=g2(r.x,r.z);a.root.position.set(r.x,o,r.z),a.root.rotation.y=r.rot||0,t.add(a.root);let s=i9(`npc`,r.name,r.title);n.push({def:r,model:a,x:r.x,z:r.z,y:o,facing:r.rot||0,baseFacing:r.rot||0,label:s,height:2.25})}),sy.forEach((n,i)=>{var a,o;let s=i3({cls:n.cls,seed:i+11,low:e.lowQuality}),c=((a=n.route)==null?void 0:a[0])||[0,20],l=g2(c[0],c[1]);s.root.position.set(c[0],l,c[1]),t.add(s.root);let u=i9(`bot`,n.nick,`Poz. ${n.level} · ${n.guild}`);r.push({def:n,model:s,x:c[0],z:c[1],y:l,facing:0,wp:1%Math.max(1,((o=n.route)==null?void 0:o.length)||1),online:!0,pauseT:0,label:u,height:2.15})}),ny.forEach(([e,n,r,a,o],s)=>function(e,n,r,a,o,s){let c=ty[e];if(!c)return;let l=c.kind===`dragon`?`boss`:c.kind,u=function(e){switch(e){case`wolf`:return d3();case`boar`:return f3();case`goblin`:return p3();case`skeleton`:return m3();case`shadow_skeleton`:return m3({bone:0xbfc3cc,cloth:4857386,eye:0xc79bff,crown:!0,shield:!1});case`boss`:return c3();case`wraith`:return h3();case`golem`:return g3();case`metin`:return _3();case`spider`:return v3();case`bandit`:return y3();case`toad`:return b3();case`wisp`:return x3();case`ember`:return S3();case`titan`:return C3();default:return d3()}}(l),d=c.scale||1;u.root.scale.setScalar(d);let f=g2(n,r);u.root.position.set(n,f,r);let p=c.stationary?0:Math.random()*n9;u.root.rotation.y=p,t.add(u.root);let m=o||c.name,h=i9(`enemy${c.elite?` elite`:``}${c.boss?` boss`:``}${c.stationary?` stationary`:``}`,m,c.boss?`Władca Cienia`:`Poz. ${c.lvl}`,!0);c.boss&&(h.el.style.display=`none`);let g={id:`e${s}`,type:e,def:c,kind:l,model:u,x:n,z:r,y:f,homeX:n,homeZ:r,patrolR:a||0,name:m,level:c.lvl,maxHp:c.hp,hp:c.hp,alive:!0,respawnT:0,aggroed:!1,facing:p,wanderT:1+Math.random()*4,wanderTarget:null,attackCd:Math.random()*.6,stun:0,slow:0,slowT:0,dots:[],moving:!1,scale:d,height:u.height*d,radius:c.radius*d,label:h,bossAnnounced:!1};i.push(g)}(e,n,r,a,o,s)),ry.forEach(([e,n],r)=>{let i=function(e,t){let n=new V,r=g2(e,t);n.position.set(e,r+.02,t);let i=new ef({color:4160069,roughness:.8}),a=new ef({color:7655804,emissive:3119704,emissiveIntensity:.75,roughness:.55}),o=new ef({color:0xc9f7ff,emissive:7331071,emissiveIntensity:1.1,roughness:.35}),s=new Cc(new mu(.035,.05,.38,5),i);s.position.y=.19,n.add(s);for(let e=0;e<5;e++){let t=e/5*n9+.3,r=new Cc(new hu(.11,.42,5),a);r.position.set(Math.cos(t)*.15,.28,Math.sin(t)*.15),r.scale.set(1,1,.35),r.rotation.set(Math.sin(t)*.9,-t,-Math.cos(t)*.9),n.add(r)}for(let e=0;e<4;e++){let t=e/4*n9,r=new Cc(new hd(.07,6,5),o);r.position.set(Math.cos(t)*.14,.62+e%2*.06,Math.sin(t)*.14),n.add(r)}let c=new Ts(new ds({map:w2(`#9ff2ff`),color:0xffffff,transparent:!0,opacity:.55,blending:2,depthWrite:!1}));c.position.set(0,.55,0),c.scale.set(1.8,1.8,1),n.add(c);let l=new ac({color:0x9fe8ff,transparent:!0,opacity:.35,blending:2,depthWrite:!1,side:2}),u=new Cc(new md(.55,.72,28),l);return u.rotation.x=-Math.PI/2,u.position.y=.05,n.add(u),{group:n,glow:c,ring:u,ringMat:l}}(e,n);t.add(i.group),a.push({id:r,x:e,z:n,y:g2(e,n),taken:!1,respawnT:0,phase:r*1.3,...i})}),iy.forEach((e,n)=>{let r=function(e){let t=new V;t.position.set(e.x,s2+.08,e.z);let n=new ac({color:9099519,transparent:!0,opacity:.6,blending:2,depthWrite:!1,side:2}),r=new Cc(new md(.82,1.05,32),n);r.rotation.x=-Math.PI/2,t.add(r);let i=new Cc(new md(1.35,1.45,32),n.clone());i.rotation.x=-Math.PI/2,t.add(i);let a=new Ts(new ds({map:w2(`#a6e0ff`),color:0xffffff,transparent:!0,opacity:.45,blending:2,depthWrite:!1}));return a.scale.set(3.2,3.2,1),a.position.y=.25,t.add(a),{group:t,ring:r,ring2:i,glow:a}}(e);t.add(r.group),o.push({def:e,x:e.x,z:e.z,phase:n*1.7,...r})});function s(e){e.alive=!0,e.hp=e.maxHp,e.x=e.homeX,e.z=e.homeZ,e.aggroed=!1,e.stun=0,e.slow=0,e.slowT=0,e.dots=[],e.attackCd=.6,e.wanderTarget=null,e.wanderT=1+Math.random()*3,e.facing=Math.random()*n9,e.y=g2(e.x,e.z),e.model.root.visible=!0,e.model.root.position.set(e.x,e.y,e.z),e.model.root.rotation.y=e.facing,e.def.boss&&(e.bossAnnounced=!1,e.label&&(e.label.el.style.display=`none`))}function c(t,n,r,i){if(!t.alive){t.respawnT-=n,t.respawnT<=0&&s(t);return}t.attackCd=Math.max(0,t.attackCd-n),t.stun>0&&(t.stun-=n),t.slowT>0&&(t.slowT-=n);for(let r=t.dots.length-1;r>=0;r--){let i=t.dots[r];for(i.t-=n;i.t<=0&&i.ticks>0&&t.alive;){var a;i.ticks--,i.t+=i.interval,(a=e.combat)==null||a.hitEnemy(t,{raw:i.dmg,kind:`dot`,color:`#9be36c`})}(i.ticks<=0||!t.alive)&&t.dots.splice(r,1)}if(!t.alive)return;let o=t.def;if(o.stationary){t.model.update(n,r,!1);return}let c=i.x-t.x,l=i.z-t.z,u=Math.hypot(c,l),d=i.alive&&e.active&&!e.worldSettings.maintenance;if(!t.aggroed&&d&&u<o.aggro&&(t.aggroed=!0,o.boss&&!t.bossAnnounced)){var f;t.bossAnnounced=!0,(f=e.onBossAggro)==null||f.call(e,t)}t.aggroed&&(!d||u>36+o.aggro)&&(t.aggroed=!1);let p=!1,m=t.facing,h=o.speed*(t.slowT>0?Math.max(.2,1-t.slow):1);if(t.aggroed&&d){if(u>o.attackRange+.55){if(t.stun<=0){let e=t.x+c/u*h*n,r=t.z+l/u*h*n;_2(e,r)?(t.x=e,t.z=r):_2(e,t.z)?t.x=e:_2(t.x,r)&&(t.z=r),p=!0}m=Math.atan2(c,l)}else if(m=Math.atan2(c,l),t.attackCd<=0&&t.stun<=0){var g,_;t.attackCd=o.attackCd,(g=(_=t.model).playAttack)==null||g.call(_,Math.min(.7,o.attackCd*.45));let n=o.atk;e.after(.24,()=>{if(t.alive&&i.alive&&Math.hypot(i.x-t.x,i.z-t.z)<=o.attackRange+1.25){var r;(r=e.combat)==null||r.damagePlayer(n,t)}})}t.moving=p}else{if(t.wanderT-=n,!t.wanderTarget||t.wanderT<=0){if(t.wanderT=3+Math.random()*4,t.patrolR>.5&&Math.random()<.7){let e=Math.random()*n9,n=Math.random()*t.patrolR,r=t.homeX+Math.cos(e)*n,i=t.homeZ+Math.sin(e)*n;t.wanderTarget=_2(r,i)?{x:r,z:i}:null}else t.wanderTarget=null}if(t.wanderTarget&&t.stun<=0){let e=t.wanderTarget.x-t.x,r=t.wanderTarget.z-t.z,i=Math.hypot(e,r);if(i<.45)t.wanderTarget=null;else{let a=h*.32,o=t.x+e/i*a*n,s=t.z+r/i*a*n;_2(o,s)?(t.x=o,t.z=s,p=!0,m=Math.atan2(e,r)):t.wanderTarget=null}}t.moving=p}t.facing=r9(t.facing,m,1-Math.exp(-9*n)),t.y=g2(t.x,t.z),t.model.root.position.set(t.x,t.y,t.z),t.model.root.rotation.y=t.facing,t.model.update(n,r,p)}return{npcs:n,bots:r,enemies:i,herbs:a,fishSpots:o,update:function(e,t,s){for(let r of n){let n=s.x-r.x,i=s.z-r.z,a=Math.hypot(n,i),o=r.baseFacing;a<6&&a>.001&&(o=Math.atan2(n,i)),r.facing=r9(r.facing,o,1-Math.exp(-4*e)),r.model.root.rotation.y=r.facing,r.model.update(e,t,!1)}for(let n of r){if(n.model.root.visible=n.online,!n.online)continue;let r=n.def.route||[],i=!1;if(r.length>1){if(n.pauseT>0)n.pauseT-=e;else{let t=r[n.wp%r.length],a=t[0]-n.x,o=t[1]-n.z,s=Math.hypot(a,o);if(s<.55)n.wp=(n.wp+1)%r.length,Math.random()<.3&&(n.pauseT=1+Math.random()*2.5);else{let t=n.x+a/s*2.15*e,c=n.z+o/s*2.15*e;_2(t,c)?(n.x=t,n.z=c,i=!0,n.facing=r9(n.facing,Math.atan2(a,o),1-Math.exp(-8*e))):n.wp=(n.wp+1)%r.length}}}n.y=g2(n.x,n.z),n.model.root.position.set(n.x,n.y,n.z),n.model.root.rotation.y=n.facing,n.model.update(e,t,i,.8)}for(let n of i)c(n,e,t,s);for(let n of a){if(n.taken){if(n.respawnT-=e,n.respawnT<=0)n.taken=!1,n.group.visible=!0;else continue}let r=.5+.5*Math.sin(t*2.4+n.phase);n.glow.material.opacity=.38+r*.3,n.ring.scale.setScalar(.9+r*.16),n.ringMat.opacity=.22+r*.22}for(let e of o){let n=.5+.5*Math.sin(t*1.9+e.phase);e.ring.scale.setScalar(.92+n*.18),e.ring2.scale.setScalar(1.25-n*.25),e.ring2.material.opacity=.18+n*.32,e.glow.material.opacity=.28+n*.22}},respawnEnemy:s}}($),eS==null||eS.addEventListener(`input`,()=>{let e=(eS.value||``).trim();cC&&e.toLowerCase()===cC.nick.toLowerCase()?(hC=!0,mC=cC.cls):hC=!1,wC()}),eS==null||eS.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),TC()),e.stopPropagation()}),tS==null||tS.addEventListener(`click`,e=>{let t=e.target.closest(`[data-class]`);if(!t)return;let n=t.dataset.class;fv[n]&&(mC=n,hC=!!cC&&(eS.value||``).trim().toLowerCase()===cC.nick.toLowerCase()&&cC.cls===n,o9.ui(),wC())}),rS==null||rS.addEventListener(`click`,e=>{e.target.closest(`#btn-load-save`)&&cC&&(hC=!0,mC=cC.cls,eS&&(eS.value=cC.nick),o9.ui(),wC())}),iS==null||iS.addEventListener(`click`,()=>TC()),oS==null||oS.addEventListener(`click`,()=>{window.confirm(`Usunąć zapis i zacząć od nowa? Tej operacji nie można cofnąć.`)&&(oC(),hC=!1,cC=null,CC())}),function(){var e;document.querySelectorAll(`[data-open]`).forEach(e=>{e.addEventListener(`click`,()=>{if(!$.active)return;let t=e.dataset.open;if($.modalOpen){if($.modals.current===t){$.modals.close();return}if($.modals.current===`death`)return}dw(t)})}),cS==null||cS.addEventListener(`click`,()=>{var e;let t=$.state;t&&(t.settings.sound=!t.settings.sound,EC(),t.settings.sound&&o9.ui(),aC(!0),((e=$.modals)==null?void 0:e.current)===`menu`&&$.modals.refresh())}),(e=Y(`#btn-target-mobile`))==null||e.addEventListener(`click`,()=>ow());let t=Y(`#joystick`),n=Y(`#joy-knob`),r=e=>{let t=e.clientX-lw.cx,r=e.clientY-lw.cy,i=Math.hypot(t,r),a=lw.radius,o=Math.min(1,i/a);i>.001?(lw.x=t/i*o,lw.y=r/i*o):(lw.x=0,lw.y=0),n&&(n.style.transform=`translate(calc(-50% + ${(lw.x*a).toFixed(1)}px), calc(-50% + ${(lw.y*a).toFixed(1)}px))`)},i=()=>{lw.active=!1,lw.pointerId=null,lw.x=0,lw.y=0,t==null||t.classList.remove(`active`),n&&(n.style.transform=`translate(-50%, -50%)`)};t==null||t.addEventListener(`pointerdown`,e=>{var n;if(!$.active||$.modalOpen||(n=$.fishing)!=null&&n.active)return;e.preventDefault(),e.stopPropagation();let i=t.getBoundingClientRect();lw.radius=Math.max(28,i.width*.34),lw.cx=i.left+i.width/2,lw.cy=i.top+i.height/2,lw.active=!0,lw.pointerId=e.pointerId,t.classList.add(`active`);try{t.setPointerCapture(e.pointerId)}catch{}r(e)}),t==null||t.addEventListener(`pointermove`,e=>{lw.active&&e.pointerId===lw.pointerId&&(e.preventDefault(),r(e))});let a=e=>{!lw.active||e&&e.pointerId!==lw.pointerId||i()};t==null||t.addEventListener(`pointerup`,a),t==null||t.addEventListener(`pointercancel`,a),t==null||t.addEventListener(`lostpointercapture`,a)}(),function(){window.addEventListener(`keydown`,e=>{var t;if(!function(e){let t=e.target;if(!t)return!1;let n=t.tagName;return n===`INPUT`||n===`TEXTAREA`||n===`SELECT`||t.isContentEditable}(e)){if($.active&&(t=$.fishing)!=null&&t.active)(e.code===`Escape`||e.code===`KeyF`||e.code===`Space`)&&($.fishing.onKeyDown(e),e.code===`KeyF`||e.code===`Space`||e.code===`Escape`)&&e.preventDefault();else if(e.code===`F8`){var n;if(e.preventDefault(),!$.active)return;if(((n=$.state)==null?void 0:n.nick)!==`Kuba`){var r,i;Q({title:`Brak uprawnień`,sub:`Panel administratora jest dostępny tylko dla nicku Kuba.`,type:`error`,icon:`lock`}),(r=$.sound)==null||(i=r.error)==null||i.call(r);return}$.modals.isOpen(`admin`)?($.modals.close(),document.body.classList.remove(`modal-open`)):dw(`admin`)}else if(e.code===`Escape`){if($.modalOpen){$.modals.current!==`death`&&($.modals.close(),document.body.classList.remove(`modal-open`)),e.preventDefault();return}if(document.body.classList.contains(`chat-open`)){var a;document.body.classList.remove(`chat-open`),(a=Y(`#chat-input`))==null||a.blur();return}$.active&&(dw(`menu`),e.preventDefault())}else if($.active){if($.modalOpen)e.preventDefault();else if(e.code===`Enter`){if(document.activeElement===Y(`#chat-input`))return;document.body.classList.add(`chat-open`);let t=Y(`#chat-input`);t==null||t.focus(),e.preventDefault()}else if(e.code===`Tab`)e.preventDefault(),e.repeat||ow();else if(e.code===`Space`){var o;if((o=$.fishing)!=null&&o.active)return;e.preventDefault(),e.repeat||($.attackHeld=!0)}else if([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code))e.preventDefault(),sw.add(e.code),$.moveTarget=null,$.pendingTalk=null,$.approachTarget=null,$.autoAttack=!1;else if(!e.repeat)switch(e.code){case`KeyF`:iw();break;case`Digit1`:$.onAction(`skill:0`);break;case`Digit2`:$.onAction(`skill:1`);break;case`Digit3`:$.onAction(`skill:2`);break;case`Digit4`:$.onAction(`skill:3`);break;case`Digit5`:$.onAction(`potion:hp`);break;case`Digit6`:$.onAction(`potion:mp`);break;case`KeyI`:dw(`inventory`);break;case`KeyK`:dw(`character`);break;case`KeyL`:dw(`quests`);break;case`KeyM`:dw(`map`);break;case`KeyB`:dw(`inventory`)}}}},{passive:!1}),window.addEventListener(`keyup`,e=>{var t;(t=$.fishing)!=null&&t.active?$.fishing.onKeyUp(e):(sw.delete(e.code),e.code===`Space`&&($.attackHeld=!1))}),window.addEventListener(`blur`,()=>{var t;sw.clear(),$.attackHeld=!1,e(),(t=$.fishing)!=null&&t.active&&$.fishing.onKeyUp({code:`KeyF`})});let e=()=>{uw.camDrag&&uw.touch&&(uw.camDrag=!1),uw.camDrag=!1,uw.down=!1,uw.id=null,$.attackHeld=!1};C9.addEventListener(`contextmenu`,e=>e.preventDefault()),C9.addEventListener(`pointerdown`,e=>{var t;if(!$.active||$.modalOpen||(t=$.fishing)!=null&&t.active||$.deathPending)return;let n=e.pointerType===`touch`;uw.down=!0,uw.id=e.pointerId,uw.button=e.button,uw.touch=n,uw.startX=e.clientX,uw.startY=e.clientY,uw.lastX=e.clientX,uw.lastY=e.clientY,uw.moved=0,uw.time=performance.now(),e.button===2||e.button===1?uw.camDrag=!0:e.button===0&&(uw.camDrag=!1,$.attackHeld=!0);try{C9.setPointerCapture(e.pointerId)}catch{}e.preventDefault()}),C9.addEventListener(`pointermove`,e=>{if(uw.down&&e.pointerId===uw.id){if(uw.touch&&!uw.camDrag){let t=e.clientX-uw.startX,n=e.clientY-uw.startY,r=Math.hypot(t,n);r>8&&(uw.camDrag=!0,$.attackHeld=!1,uw.lastX=e.clientX,uw.lastY=e.clientY),uw.moved=Math.max(uw.moved,r)}else if(uw.camDrag){let t=e.clientX-uw.lastX,n=e.clientY-uw.lastY;uw.moved+=Math.abs(t)+Math.abs(n),cw.yaw-=t*.0048,cw.pitch=sv(cw.pitch+n*.0036,.06,1.22),uw.lastX=e.clientX,uw.lastY=e.clientY,$.moveTarget=null,$.pendingTalk=null}else uw.moved=Math.max(uw.moved,Math.hypot(e.clientX-uw.startX,e.clientY-uw.startY))}});let t=e=>{if(!uw.down||e&&e.pointerId!==uw.id)return;let t=uw.camDrag,n=uw.moved||Math.hypot(((e==null?void 0:e.clientX)||uw.startX)-uw.startX,((e==null?void 0:e.clientY)||uw.startY)-uw.startY),r=performance.now()-uw.time;!t&&n<7&&r<420&&e&&e.type===`pointerup`&&function(e,t){var n;if(!$.active||!((n=$.player)!=null&&n.alive)||$.modalOpen)return;let r=$.player,i=null,a=1/0,o=window.innerHeight/(2*Math.tan(xn.degToRad($.camera.fov/2)));for(let n of $.entities.enemies){if(!n.alive)continue;let s=Math.hypot(n.x-r.x,n.z-r.z);if(s>65)continue;let c=gw(n.x,n.y+n.height*.55,n.z);if(!c.visible)continue;let l=Math.max(26,(n.radius||1)*1.65/Math.max(3,s)*o),u=Math.hypot(c.x-e,c.y-t);if(u>l)continue;let d=u/l+s*.002;d<a&&(a=d,i=n)}if(i){$.moveTarget=null,$.pendingTalk=null,$.setTarget(i),$.autoAttack=!0,$.combat.tryBasic()||$.target&&$.target.alive&&($.approachTarget=$.target);return}let s=null,c=1/0;for(let n of $.entities.npcs){let i=Math.hypot(n.x-r.x,n.z-r.z);if(i>58)continue;let a=gw(n.x,n.y+1.3,n.z);if(!a.visible)continue;let o=Math.hypot(a.x-e,a.y-t);if(o>42)continue;let l=o+i*.05;l<c&&(c=l,s=n)}if(s){if(Math.hypot(s.x-r.x,s.z-r.z)<=3.9)tw(s);else{let e=ew(s.x,s.z+1.8,4)||ew(s.x,s.z,5);e&&($.moveTarget={x:e.x,z:e.z,stop:1.1},$.pendingTalk=s,$.autoAttack=!1,$.approachTarget=null,$.fx.ring({x:e.x,y:g2(e.x,e.z),z:e.z},`#ffe08a`,.8,.4))}return}let l=new z(e/window.innerWidth*2-1,-(t/window.innerHeight)*2+1);if(pw.setFromCamera(l,$.camera),mw.constant=-r.y,pw.ray.intersectPlane(mw,hw)){let e=hw.x,t=hw.z;if(Math.hypot(e-r.x,t-r.z)>90)return;let n=ew(e,t,6);n&&($.moveTarget={x:n.x,z:n.z,stop:.25},$.pendingTalk=null,$.autoAttack=!1,$.approachTarget=null,$.fx.ring({x:n.x,y:g2(n.x,n.z),z:n.z},`#ffe08a`,.55,.45))}}(e.clientX,e.clientY),uw.down=!1,uw.camDrag=!1,uw.id=null,$.attackHeld=!1};C9.addEventListener(`pointerup`,t),C9.addEventListener(`pointercancel`,t),C9.addEventListener(`wheel`,e=>{$.active&&!$.modalOpen&&(e.preventDefault(),cw.dist=sv(cw.dist*Math.exp(e.deltaY*.0011),4.2,21))},{passive:!1}),(eC(()=>window.matchMedia(`(pointer: coarse)`).matches,!1)||(navigator.maxTouchPoints||0)>0)&&document.body.classList.add(`mobile-ui`),function(){let e=Y(`#modal-layer`);e&&new MutationObserver(()=>{e.classList.contains(`hidden`)&&document.body.classList.remove(`modal-open`)}).observe(e,{attributes:!0,attributeFilter:[`class`]})}()}(),$.ui.initChat(),$.ui.setMetaOnline(1+$.entities.bots.filter(e=>e.online).length),window.addEventListener(`resize`,uC),uC()}function uC(){if($.renderer&&$.camera){let e=window.innerWidth,t=window.innerHeight;$.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,$.lowQuality?1:1.75)),$.renderer.setSize(e,t),$.camera.aspect=e/Math.max(1,t),$.camera.updateProjectionMatrix()}fC()}var dC=!1;function fC(){let e=Y(`#rotate-hint`);if(!e)return;let t=window.innerHeight>window.innerWidth,n=document.body.classList.contains(`mobile-ui`)&&t&&!dC&&!$.active;e.classList.toggle(`hidden`,!n),n&&iT(e)}function pC(){$.camera.updateMatrixWorld(),$.camera.matrixWorldInverse.copy($.camera.matrixWorld).invert()}var mC=`warrior`,hC=!1,gC=y9()||``,_C=`login`;function vC(e=``,t=!1){hS&&(e?(hS.className=`auth-msg${t?` ok`:``}`,hS.textContent=e):(hS.className=`auth-msg hidden`,hS.textContent=``))}function yC(e,t={}){_C=e===`register`?`register`:`login`;let n=_C===`register`;lS==null||lS.querySelectorAll(`[data-auth-tab]`).forEach(e=>{let t=e.dataset.authTab===_C;e.classList.toggle(`active`,t),e.setAttribute(`aria-selected`,t?`true`:`false`)}),mS==null||mS.classList.toggle(`hidden`,!n),gS&&(gS.textContent=n?`Utwórz konto gracza`:`Logowanie do świata`),_S&&(_S.textContent=n?`Zarejestruj się i stwórz swojego bohatera`:`Zaloguj się na swoje konto gracza`),vS&&(vS.textContent=n?`Utwórz konto i kontynuuj`:`Zaloguj się do gry`),vC(``),fS&&(fS.type=`password`),yS&&(yS.innerHTML=Z(`eye`),yS.setAttribute(`aria-label`,`Pokaż hasło`),iT(yS)),t.nick!==void 0&&dS&&(dS.value=t.nick),function(){let e=g9();xS&&SS&&(e.length?(xS.classList.remove(`hidden`),SS.innerHTML=e.slice(0,5).map(e=>`<button type="button" class="auth-account-chip" data-account-nick="${X(e.nick)}">${Z(`user-round`)} ${X(e.nick)}</button>`).join(``),iT(SS)):(xS.classList.add(`hidden`),SS.innerHTML=``))}()}function bC(e=``){var t;cC=tC=null,hC=!1,eS&&(eS.readOnly=!1,eS.value=``),document.body.classList.add(`auth-locked`),w9==null||w9.classList.add(`hidden`),lS==null||lS.classList.remove(`hidden`);let n=g9(),r=e||y9()||((t=n[0])==null?void 0:t.nick)||``;yC(n.length?`login`:`register`,{nick:r}),iT(lS),fC()}function xC(e){e&&(tC=e,function(e){try{localStorage.setItem(c9,String(e||``).trim())}catch{}}(e.nick),gC=e.nick,function(e){if(e&&!e.guest)try{let t=v9(e.nick);if(localStorage.getItem(t))return;let n=localStorage.getItem(my);if(!n)return;let r=xy(JSON.parse(n));r&&r.nick&&r.nick.toLowerCase()===e.nick.toLowerCase()&&localStorage.setItem(t,n)}catch{}}(e),lS==null||lS.classList.add(`hidden`),document.body.classList.remove(`auth-locked`),w9==null||w9.classList.remove(`hidden`,`closing`),eS&&(eS.readOnly=!0,eS.value=e.nick),o9.unlock(),o9.ui(),CC(),iT(w9),fC(),Q({title:e.guest?`Wejście jako gość`:`Witaj, ${e.nick}!`,sub:e.guest?`Grasz na osobnym profilu gościa — zapis działa lokalnie.`:`Wybierz klasę bohatera i rozpocznij przygodę w Aetherii.`,type:`info`,icon:e.admin?`shield-check`:`user-check`,duration:2800}))}function SC(e){e.preventDefault();let t=((dS==null?void 0:dS.value)||``).trim(),n=(fS==null?void 0:fS.value)||``;if(_C===`register`){if(n!==((pS==null?void 0:pS.value)||``)){vC(`Hasła nie są identyczne. Wpisz to samo hasło ponownie.`),o9.error(),pS==null||pS.focus();return}let e=function(e,t){let n=String(e||``).trim(),r=String(t||``);if(!h9(n))return{ok:!1,error:`Nazwa musi mieć 2–16 znaków (litery, cyfry, spacja, - lub _).`};if(r.length<4)return{ok:!1,error:`Hasło musi mieć co najmniej 4 znaki.`};if(r.length>64)return{ok:!1,error:`Hasło może mieć maksymalnie 64 znaki.`};let i=m9(),a=n.toLowerCase();if(i[a])return{ok:!1,error:`Konto o tej nazwie już istnieje. Przejdź do logowania.`};let o=function(){let e=new Uint8Array(16);try{crypto.getRandomValues(e)}catch{for(let t=0;t<e.length;t++)e[t]=Math.floor(Math.random()*256)}return Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``)}(),s=Date.now(),c={nick:n,salt:o,hash:p9(r,o),createdAt:s,lastLogin:s};return i[a]=c,f9(s9,i)?{ok:!0,account:_9(c)}:{ok:!1,error:`Nie można zapisać konta — pamięć urządzenia jest niedostępna.`}}(t,n);if(!e.ok){vC(e.error),o9.error();return}xC(e.account);return}let r=function(e,t){let n=String(e||``).trim(),r=String(t||``);if(!h9(n))return{ok:!1,error:`Podaj nazwę konta (2–16 znaków).`};if(!r)return{ok:!1,error:`Podaj hasło do konta.`};let i=m9(),a=i[n.toLowerCase()];return a?p9(r,a.salt)===a.hash?(a.lastLogin=Date.now(),f9(s9,i),{ok:!0,account:_9(a)}):{ok:!1,error:`Nieprawidłowe hasło. Spróbuj ponownie.`}:{ok:!1,error:`Nie znaleziono konta o tej nazwie. Utwórz nowe konto w zakładce Rejestracja.`}}(t,n);r.ok?xC(r.account):(vC(r.error),o9.error(),((dS==null?void 0:dS.value)||``).trim()?fS==null||fS.focus():dS==null||dS.focus())}function CC(){cC=rC(),hC=!1,tC?(gC=tC.nick,eS&&(eS.value=tC.nick,eS.readOnly=!0)):eS&&(eS.readOnly=!1,eS.value||(eS.value=gC||``)),cC?(mC=cC.cls,gC=cC.nick,hC=!0):fv[mC]||(mC=`warrior`),eS&&!eS.value&&(eS.value=gC||``),cC&&!tC&&(hC=((eS==null?void 0:eS.value)||``).trim().toLowerCase()===cC.nick.toLowerCase()),CS&&CS.classList.toggle(`hidden`,!tC),wS&&(wS.textContent=tC?`${tC.nick}${tC.guest?` (gość)`:``}`:`—`),wC()}function wC(){let e=hC&&cC?cC.cls:mC,t=fv[e]||fv.warrior,n=((eS==null?void 0:eS.value)||``).trim()||`Wędrowiec`,r=!!(hC&&cC);if(tS&&(tS.innerHTML=Object.values(fv).map(t=>function(e,t){return`<button type="button" class="class-card ${t?`active`:``}" data-class="${e.id}" style="--cc:${e.color}" aria-pressed="${t}">
    <span class="cc-icon">${Z(e.icon)}</span>
    <span class="cc-body">
      <span class="cc-name">${X(e.name)}</span>
      <span class="cc-role">${X(e.role)}</span>
    </span>
    <span class="cc-meta">
      <span class="cc-tag">${uv(e.base.hp)} HP</span>
      <span class="cc-tag">${X(e.basicName)}</span>
    </span>
  </button>`}(t,t.id===e)).join(``),x7(tS)),nS&&(nS.innerHTML=function(e){let t=pv[e.id]||[],n=[[`Zdrowie`,e.base.hp,260],[`Mana`,e.base.mp,130],[`Atak`,e.base.atk,26],[`Obrona`,e.base.def,12],[`Szybkość`,e.base.speed,9],[`Zasięg`,e.base.range,20]];return`<div class="cd-head">
      <div class="cd-tagline" style="--cc:${e.color}">„${X(e.tagline)}”</div>
      <p class="cd-desc">${X(e.desc)}</p>
    </div>
    <div class="cd-columns">
      <div class="cd-stats">
        ${n.map(([t,n,r])=>`<div class="cd-stat"><span>${t}</span><div class="cd-stat-bar"><i style="width:${sv(n/r*100,6,100).toFixed(0)}%;--cc:${e.color}"></i></div><b>${typeof n==`number`&&!Number.isInteger(n)?n.toFixed(1):n}</b></div>`).join(``)}
      </div>
      <div class="cd-skills">
        ${t.map(e=>`<div class="cd-skill"><span class="cd-skill-icon" style="--sc:${e.color}">${Z(e.icon)}</span><div class="cd-skill-body"><strong>${X(e.name)}</strong><span>${X(e.short||``)} · poziom ${e.unlock}</span></div></div>`).join(``)}
      </div>
    </div>`}(t),nS.style.setProperty(`--cc`,t.color),x7(nS)),rS&&(rS.innerHTML=function(e,t,n){var r;fv[e.id];let i=n?`<div class="sum-save">${Z(`download`)} Kontynuujesz zapis: <b>${X(n.nick)}</b> · ${X(((r=fv[n.cls])==null?void 0:r.name)||``)} · poziom ${n.level} · ${uv(n.gold)} zł</div>`:cC&&!n?`<button type="button" class="btn ghost small" id="btn-load-save">${Z(`download`)} Wczytaj zapis: ${X(cC.nick)} (poz. ${cC.level})</button>`:``;return`<div class="sum-hero" style="--cc:${e.color}">
      <div class="sum-sigil">${Z(e.icon)}</div>
      <div>
        <div class="sum-name">${X(t||`Bezimienny`)}</div>
        <div class="sum-role">${X(e.name)} · ${X(e.role)}</div>
      </div>
    </div>
    <div class="sum-quote" style="--cc:${e.color}">„${X(e.tagline)}”</div>
    <div class="sum-list">
      <div class="sum-item">${Z(`swords`)} ${X(e.basicName)} — atak podstawowy</div>
      <div class="sum-item">${Z(`sparkles`)} ${(pv[e.id]||[]).length} umiejętności klasowe</div>
      <div class="sum-item">${Z(`map`)} 8 stref otwartego świata Aetherii</div>
      <div class="sum-item">${Z(`scroll-text`)} 15 zadań, w tym finał z Vorthraxem</div>
      <div class="sum-item">${Z(`fish`)} Rybołówstwo, kuźnia i zioła</div>
    </div>
    ${i}`}(t,n,r),x7(rS)),aS&&(aS.textContent=r?`Kontynuuj przygodę`:`Rozpocznij przygodę`),oS&&oS.classList.toggle(`hidden`,!cC),sS){let e=n===`Kuba`;sS.classList.toggle(`unlocked`,e),sS.innerHTML=e?`${Z(`shield-check`)} Panel administratora odblokowany dla nicku <b>Kuba</b> (klawisz F8).`:`${Z(`shield-check`)} Nick <b>Kuba</b> odblokowuje panel administratora (F8).`,x7(sS)}}function TC(){let e=((eS==null?void 0:eS.value)||``).trim();(function(e){return h9(e)})(e)?(gC=e,o9.unlock(),o9.ui(),function(e){var t,n,r,i;if(!e)return;sC(),$.state=e,$.state.settings={sound:!0,volume:.24,labels:!0,quality:`high`,...$.state.settings||{}},$.xpNeed=ov($.state.level),$.target=null,$.approachTarget=null,$.moveTarget=null,$.pendingTalk=null,$.autoAttack=!1,$.attackHeld=!1,$.deathPending=!1,$.deathT=0,$.basicCd=0,$.cooldowns=[0,0,0,0],$.buffs={warcry:0,slowT:0},$.keys.clear(),$.interact=null,$.interactFn=null;let a=fv[$.state.cls]||fv.warrior,o=Number.isFinite((t=$.state.pos)==null?void 0:t.x)?$.state.pos.x:0,s=Number.isFinite((n=$.state.pos)==null?void 0:n.z)?$.state.pos.z:23.5,c=_2(o,s)?o:0,l=_2(o,s)?s:23.5,u;try{u=i3({cls:$.state.cls,seed:7,low:$.lowQuality})}catch(e){console.warn(`hero model`,e),u=i3({cls:`warrior`,seed:7,low:$.lowQuality})}u.root.position.set(c,g2(c,l),l);let d=Number.isFinite((r=$.state.pos)==null?void 0:r.facing)?$.state.pos.facing:Math.PI;u.root.rotation.y=d,$.scene.add(u.root),$.player={x:c,z:l,y:g2(c,l),facing:d,model:u,alive:!0,movingAuto:!1},$.state.pos={x:c,z:l,facing:d},u.setPlus(((i=$.state.equipment)==null||(i=i.weapon)==null?void 0:i.plus)||0);let f=Sy($.state);$.state.hp=sv($.state.hp,1,f.maxHp),$.state.mp=sv($.state.mp,0,f.maxMp),cw.yaw=0,cw.pitch=.34,cw.dist=10.5,cw.target.set(c,$.player.y+1.65,l),yw(),w9==null||w9.classList.add(`closing`),window.setTimeout(()=>{$.active&&(w9==null||w9.classList.add(`hidden`))},460),E9==null||E9.classList.remove(`hidden`),document.body.classList.add(`playing`),document.body.classList.remove(`chat-open`,`modal-open`),$.ui.buildActionBars(),$.ui.resetChatForNewGame(),function(){let e=[...cy].sort(()=>Math.random()-.5).slice(0,6);for(let t of e)$.ui.addChat({ch:t.ch,name:t.name,text:t.text});$.ui.addChat({ch:`system`,name:``,text:`Wskazówka: kliknij przeciwnika lub naciśnij Tab, aby wybrać cel. F — interakcja.`})}(),$.ui.applyChatLock(),$.ui.setMetaOnline(1+$.entities.bots.filter(e=>e.online).length),$.ui.refreshHud(),$.ui.updateMinimap(!0),$.active=!0,EC(),$.onStatsChanged(),iT(E9);let p=ey(c,l);$.uiZoneName=p.name,fC(),w7({title:p.name,sub:p.sub,duration:2800}),Q({title:`Witaj, ${$.state.nick}!`,sub:`${a.name} · poziom ${$.state.level} — twoja przygoda w Aetherii się zaczyna.`,type:`epic`,icon:a.icon,duration:4200}),$.state.nick===`Kuba`&&Q({title:`Panel administratora aktywny`,sub:`Naciśnij F8, aby zarządzać światem.`,type:`info`,icon:`shield-check`,duration:4200}),aC(!0)}(hC&&cC&&cC.nick.toLowerCase()===e.toLowerCase()?cC:by(e,mC))):(Q({title:`Nieprawidłowy nick`,sub:`Użyj 2–16 liter, cyfr, spacji, myślników lub podkreśleń.`,type:`error`,icon:`circle-alert`}),eS==null||eS.focus(),o9.error())}function EC(){var e;let t=$.state||cC;if(!t)return;let n=t.settings||{};o9.volume=sv(Number((e=n.volume)==null?.24:e),0,1),o9.setEnabled(!!n.sound),cS&&(cS.innerHTML=Z(n.sound?`volume-2`:`volume-x`),x7(cS),cS.classList.toggle(`muted`,!n.sound))}function ew(e,t,n=8){if(_2(e,t)&&!_w(e,t))return{x:e,z:t};for(let r=.8;r<=n;r+=.8)for(let n=0;n<14;n++){let i=n/14*S9,a=e+Math.cos(i)*r,o=t+Math.sin(i)*r;if(_2(a,o)&&!_w(a,o))return{x:a,z:o}}return null}function tw(e){e&&$.active&&($.keys.clear(),$.moveTarget=null,$.pendingTalk=null,$.approachTarget=null,$.autoAttack=!1,$.attackHeld=!1,$.modals.open(`dialogue`,{npcId:e.def.id}))}function nw(e){var t,n;let r=$.state;if(!r||!e||e.taken)return;if(Ty(r,`herb`,1)<=0){var i,a;Q({title:`Plecak pełny`,sub:`Nie masz miejsca na zioło.`,type:`error`,icon:`backpack`}),(i=$.sound)==null||(a=i.error)==null||a.call(i);return}e.taken=!0,e.group.visible=!1,e.respawnT=28,$.player.model.playAction(`gather`,.55),$.fx.burst({x:e.x,y:e.y+.6,z:e.z},`#9ff2ff`,10,3.2),$.fx.floatXYZ(e.x,e.y+1.8,e.z,`+Zioło księżycowe`,`xp`),(t=$.sound)==null||(n=t.loot)==null||n.call(t),Q({title:`Zebrano zioło księżycowe`,sub:`Masz ${wy(r,`herb`)} szt. w plecaku.`,type:`success`,icon:`leaf`,duration:2400});let o=i2(r,`collect`,`herb`,1);o.changed.length&&$.ui.refreshQuestTracker(),o.ready.length&&$.onQuestReady(o.ready),$.onEquipmentChanged(),aC(!0)}function rw(e){$.active&&e&&($.worldSettings.maintenance?Q({title:`Trwa konserwacja`,sub:`Łowienie jest chwilowo niedostępne.`,type:`info`,icon:`wrench`}):($.keys.clear(),$.moveTarget=null,$.approachTarget=null,$.autoAttack=!1,$.attackHeld=!1,$.fishing.start(e)))}function iw(){var e;!$.active||$.modalOpen||(e=$.fishing)!=null&&e.active||$.worldSettings.maintenance||(aw(),$.interact&&$.interactFn&&$.interactFn())}function aw(){var e;if(!$.active||!$.state||!$.player||!$.player.alive||$.modalOpen||(e=$.fishing)!=null&&e.active){$.interact=null,$.interactFn=null;return}let t=$.player,n=$.state,r=null,i=1/0,a=null;for(let e of $.entities.npcs){let o=Math.hypot(e.x-t.x,e.z-t.z);if(o>3.9)continue;let s=(e.def.quests||[]).some(e=>t2(n,e)===`ready`),c=(e.def.quests||[]).some(e=>t2(n,e)===`available`),l=o-(s?1.6:c?.7:0);l<i&&(i=l,r={type:`npc`,ref:e,label:s?`Oddaj zadanie: ${e.def.name}`:`Porozmawiaj: ${e.def.name}`},a=()=>tw(e))}for(let e of $.entities.fishSpots){let n=Math.hypot(e.x-t.x,e.z-t.z);if(n>3.4)continue;let o=n+.15;o<i&&(i=o,r={type:`fish`,ref:e,label:`Łów ryby: ${e.def.name}`},a=()=>rw(e))}for(let e of $.entities.herbs){if(e.taken)continue;let n=Math.hypot(e.x-t.x,e.z-t.z);if(n>2.7)continue;let o=n+.25;o<i&&(i=o,r={type:`herb`,ref:e,label:`Zbierz zioło księżycowe`},a=()=>nw(e))}$.interact=r,$.interactFn=a}$.save=(e=!0)=>aC(e),$.deleteSave=oC,$.logout=function(){var e,t,n,r,i;$.active&&(aC(!0),$.active=!1,(e=$.fishing)==null||(t=e.cancel)==null||t.call(e),(n=$.modals)==null||(r=n.close)==null||r.call(n,!0),sC(),$.keys.clear(),$.attackHeld=!1,$.autoAttack=!1,$.approachTarget=null,$.moveTarget=null,$.target=null,$.interact=null,$.interactFn=null,$.deathPending=!1,$.basicCd=0,$.cooldowns=[0,0,0,0],$.buffs={warcry:0,slowT:0},$.modalOpen=!1,(i=$.player)!=null&&(i=i.model)!=null&&(i=i.root)!=null&&i.parent&&$.player.model.root.parent.remove($.player.model.root),$.player=null,$.state=null,$.targetRing&&($.targetRing.visible=!1),E9==null||E9.classList.add(`hidden`),document.body.classList.remove(`playing`,`chat-open`,`modal-open`),w9&&w9.classList.remove(`hidden`,`closing`),w9==null||w9.classList.remove(`hidden`),CC(),iT(w9),fC())},$.respawnPlayer=function(){var e,t,n;if(!$.state||!$.player)return;let r=$.state,i=$.player,a=Sy(r);r.hp=a.maxHp,r.mp=a.maxMp,i.x=0,i.z=23.5,i.y=g2(0,23.5),i.facing=Math.PI,i.alive=!0,i.model.action=null,i.model.root.rotation.y=Math.PI,i.model.root.position.set(i.x,i.y,i.z),$.deathPending=!1,$.deathT=0,$.basicCd=0,$.cooldowns=[0,0,0,0],$.buffs.warcry=0,$.approachTarget=null,$.moveTarget=null,$.autoAttack=!1,$.target=null,yw(),$.fx.ring({x:i.x,y:i.y,z:i.z},`#ffe4a6`,3,.6),(e=$.sound)==null||(t=e.heal)==null||t.call(e),Q({title:`Odrodziłeś się w Wilczej Polanie`,sub:`Zdrowie i mana zostały w pełni przywrócone.`,type:`success`,icon:`heart-pulse`}),$.onStatsChanged(),(n=$.save)==null||n.call($)},$.onStatsChanged=()=>{var e,t,n,r;let i=$.state;if(!i)return null;let a=Sy(i);return Cy(i,a),$.xpNeed=ov(i.level),(e=$.player)!=null&&e.model&&$.player.model.setPlus(((t=i.equipment)==null||(t=t.weapon)==null?void 0:t.plus)||0),(n=$.ui)==null||n.refreshHud(),(r=$.modals)!=null&&r.current&&[`character`,`inventory`].includes($.modals.current)&&$.modalOpen,a},$.onEquipmentChanged=()=>{var e,t,n;let r=$.state;r&&((e=$.player)!=null&&e.model&&$.player.model.setPlus(((t=r.equipment)==null||(t=t.weapon)==null?void 0:t.plus)||0),$.onStatsChanged(),(n=$.save)==null||n.call($,!0))},$.onLevelUp=e=>{var t,n;let r=$.state;if(!r)return;let i=Sy(r);r.hp=i.maxHp,r.mp=i.maxMp,$.xpNeed=ov(r.level),(t=$.sound)==null||(n=t.levelUp)==null||n.call(t),$.player&&($.fx.levelUp({x:$.player.x,y:$.player.y,z:$.player.z},`#ffe08a`),$.player.model.playAction(`cheer`,.9)),w7({title:`POZIOM ${r.level}!`,sub:`+3 punkty atrybutów · nowe umiejętności czekają`,variant:`level`,duration:3200}),Q({title:`Awans na poziom ${r.level}`,sub:`Zdrowie i mana odnowione. Otrzymujesz 3 punkty atrybutów (masz ${r.attrPoints}).`,type:`epic`,icon:`sparkles`,duration:4200}),$.ui.buildActionBars(),$.onStatsChanged(),aC(!0)},$.onQuestReady=e=>{var t,n;if($.state){(t=$.sound)==null||(n=t.quest)==null||n.call(t);for(let t of e){let e=Sv[t];if(!e)continue;let n=wv.find(t=>t.id===e.giver);Q({title:`Zadanie gotowe do oddania!`,sub:`${e.title} — wróć do ${(n==null?void 0:n.name)||`zleceniodawcy`}.`,type:`epic`,icon:`scroll-text`,duration:4200})}$.ui.refreshQuestTracker(),$.ui.refreshHud(),aC(!0)}},$.onQuestChanged=()=>{var e,t;(e=$.ui)==null||e.refreshQuestTracker(),(t=$.ui)==null||t.refreshHud(),aC(!0)},$.onZoneChange=e=>{$.uiZoneName=e.name,$.active&&w7({title:e.name,sub:e.sub,duration:2200})},$.onBossAggro=e=>{var t,n,r;(t=$.sound)==null||(n=t.broadcast)==null||n.call(t),w7({title:e.name,sub:`Władca Cienia obudził się w Cytadeli!`,variant:`boss`,duration:3600}),Q({title:e.name,sub:`Boss zaatakował! Uważaj na jego potężne ciosy.`,type:`epic`,icon:`crown`,duration:4200}),(r=$.setTarget)==null||r.call($,e)},$.onBossDefeated=(e,t)=>{var n,r,i;w7({title:`VORTHRAX POKONANY!`,sub:`Cień nad Aetherią rzednie...`,variant:`boss`,duration:5600}),(n=$.sound)==null||(r=n.levelUp)==null||r.call(n);let a=t==null||(i=t.drops)==null?void 0:i.map(e=>{var t;return`${((t=hv[e.id])==null?void 0:t.name)||e.id} ×${e.qty}`}).join(`, `);Q({title:`Vorthrax, Cień Aetherii pokonany!`,sub:`+${uv((t==null?void 0:t.xpGain)||0)} PD · +${uv((t==null?void 0:t.goldGain)||0)} zł${a?` · ${a}`:``}`,type:`epic`,icon:`crown`,duration:6e3}),aC(!0)},$.onForgeSuccess=()=>{let e=$.state;if(!e)return;let t=i2(e,`upgrade`,null,1);t.changed.length&&($.ui.refreshQuestTracker(),t.ready.length&&$.onQuestReady(t.ready)),aC(!0)},$.completeQuest=e=>{var t,n;let r=$.state;if(!r)return null;let i=function(e,t){if(!r2(e,t))return null;let n=Sv[t];e.quests[t].status=`done`;for(let t of n.objectives)if(t.type===`collect`){let n=wy(e,t.item);n>0&&Ey(e,t.item,Math.min(t.count,n))}let r=n.rewards||{},i=[];for(let t of r.items||[]){let n=t.classWeapon?vv(t.id,e.cls):t.id,r=t.qty||1,a=Ty(e,n,r);i.push({id:n,qty:a,requested:r})}let a=Math.max(0,Math.round(r.gold||0));e.gold+=a;let o=a2(e,r.xp||0),s=null;return r.title&&(s=r.title,e.titles.includes(s)||e.titles.push(s),e.activeTitle=s),e.stats.questsDone=(e.stats.questsDone||0)+1,{id:t,title:n.title,xp:r.xp||0,gold:a,items:i,titleUnlocked:s,levels:o.levels}}(r,e);if(!i)return null;(t=$.sound)==null||(n=t.quest)==null||n.call(t);let a=[];i.xp&&a.push(`+${uv(i.xp)} PD`),i.gold&&a.push(`+${uv(i.gold)} zł`);for(let e of i.items||[]){var o;e.qty>0&&a.push(`${((o=hv[e.id])==null?void 0:o.name)||e.id} ×${e.qty}`)}return Q({title:`Zadanie ukończone: ${i.title}`,sub:a.join(` · `)||`Nagroda odebrana.`,type:`epic`,icon:`circle-check`,duration:4600}),i.titleUnlocked&&w7({title:`NOWY TYTUŁ`,sub:xv[i.titleUnlocked]||i.titleUnlocked,variant:`level`,duration:3600}),i.levels>0&&$.onLevelUp(i.levels),$.onStatsChanged(),aC(!0),i},$.useItem=(e,t)=>{if(!$.state||$.deathPending||$.worldSettings.maintenance)return!1;let n=$.combat.applyConsumable(e,!0);return n&&aC(!0),n},$.buyItem=(e,t)=>{var n,r;let i=$.state;if(!i)return;let a=hv[e];if(a){if($.worldSettings.maintenance){var o,s;Q({title:`Trwa konserwacja`,sub:`Handel jest chwilowo niedostępny.`,type:`info`,icon:`wrench`}),(o=$.sound)==null||(s=o.error)==null||s.call(o)}else if(i.gold<t){var c,l;Q({title:`Za mało złota`,sub:`Potrzebujesz ${uv(t)} zł.`,type:`error`,icon:`coins`}),(c=$.sound)==null||(l=c.error)==null||l.call(c)}else if(Ty(i,e,1)<=0){var u,d;Q({title:`Plecak pełny`,sub:`Zwolnij miejsce, aby kupić przedmiot.`,type:`error`,icon:`backpack`}),(u=$.sound)==null||(d=u.error)==null||d.call(u)}else i.gold-=t,(n=$.sound)==null||(r=n.coin)==null||r.call(n),Q({title:`Kupiono przedmiot`,sub:`${a.name} za ${uv(t)} zł`,type:`success`,icon:a.icon||`coins`}),$.onEquipmentChanged()}},$.sellItem=e=>{var t,n;let r=$.state;if(!r)return;let i=r.inventory[e];if(!i)return;let a=gy(i);if(!a)return;let o=Math.max(1,Math.round((a.sell||1)*(i.plus?1+i.plus*.18:1)));(i.qty||1)>1?--i.qty:r.inventory.splice(e,1),r.gold+=o,(t=$.sound)==null||(n=t.coin)==null||n.call(t),Q({title:`Sprzedano przedmiot`,sub:`${a.name}${i.plus?` +${i.plus}`:``} za ${uv(o)} zł`,type:`success`,icon:`coins`}),$.onEquipmentChanged()},$.applyAudioSettings=EC,$.teleportPlayer=(e,t)=>{let n=$.player;if(!n)return;let r=e,i=t;if(!_2(r,i)){let n=!1;for(let a=1;a<=16&&!n;a+=1)for(let o=0;o<16;o++){let s=o/16*S9,c=e+Math.cos(s)*a,l=t+Math.sin(s)*a;if(_2(c,l)&&!_w(c,l)){r=c,i=l,n=!0;break}}}n.x=r,n.z=i,n.y=g2(r,i),n.model.root.position.set(n.x,n.y,n.z),$.moveTarget=null,$.approachTarget=null,$.autoAttack=!1,$.fx.ring({x:n.x,y:n.y,z:n.z},`#c8a4ff`,3.2,.6),$.fx.burst({x:n.x,y:n.y+1.2,z:n.z},`#c8a4ff`,12,4.2),yw(),aC(!0)},$.adminLog=e=>{let t=new Date().toLocaleTimeString(`pl-PL`);$.adminLogEntries.unshift({time:t,text:e}),$.adminLogEntries.length>50&&($.adminLogEntries.length=50)},$.updateWorldSettings=e=>{var t,n;if(!e)return;let r=$.worldSettings;for(let[t,n]of Object.entries(e))t===`time`?$.setWorldTime(n):t===`weather`?$.setWorldWeather(n):r[t]=n;if(e.maintenance!=null){if(e.maintenance){var i,a;$.moveTarget=null,$.approachTarget=null,$.autoAttack=!1,$.keys.clear(),(i=$.fishing)==null||(a=i.cancel)==null||a.call(i),w7({title:`TRYB KONSERWACJI`,sub:`Walka i interakcje są chwilowo wyłączone.`,variant:`boss`,duration:3600})}Q({title:e.maintenance?`Konserwacja włączona`:`Konserwacja wyłączona`,type:`info`,icon:`wrench`})}if(e.chatLocked!=null){var o;(o=$.ui)==null||o.applyChatLock(),Q({title:e.chatLocked?`Czat globalny zablokowany`:`Czat globalny odblokowany`,type:`info`,icon:`lock`})}iC(),(t=$.ui)==null||t.refreshHud(),(n=$.ui)==null||n.updateTarget()},$.setWorldTime=e=>{var t,n,r,i,a;uy[e]&&($.worldSettings.time=e,(t=$.world)==null||t.applyTime(e),iC(),(n=$.adminLog)==null||n.call($,`Zmieniono porę dnia na <b>${X(uy[e].label)}</b>.`),(r=$.sound)==null||(i=r.admin)==null||i.call(r),(a=$.ui)==null||a.updateHud(0,0))},$.setWorldWeather=e=>{var t,n,r,i,a;dy[e]&&($.worldSettings.weather=e,(t=$.world)==null||t.applyWeather(e),iC(),(n=$.adminLog)==null||n.call($,`Zmieniono pogodę na <b>${X(dy[e].label)}</b>.`),(r=$.sound)==null||(i=r.admin)==null||i.call(r),(a=$.ui)==null||a.updateHud(0,0))},$.adminBroadcast=e=>{var t,n,r,i;let a=String(e||``).trim().slice(0,140);a&&((t=$.ui)==null||t.addChat({ch:`system`,name:``,text:`[OGŁOSZENIE] ${a}`,cls:`broadcast`}),w7({title:`OGŁOSZENIE SERWEROWE`,sub:a,variant:`admin`,duration:5400}),(n=$.sound)==null||(r=n.broadcast)==null||r.call(n),(i=$.adminLog)==null||i.call($,`Wysłano ogłoszenie: <i>${X(a)}</i>`),iC())},$.adminGrantXp=e=>{let t=$.state;if(!t)return;let n=function(e,t){let n=a2(e,t);return e.level>=40&&(e.xp=Math.min(e.xp,ov(40))),n}(t,Math.max(1,Math.floor(Number(e)||1)));Q({title:`+${uv(n.gained)} PD`,type:`success`,icon:`sparkles`}),n.levels>0&&$.onLevelUp(n.levels),$.onStatsChanged(),aC(!0)},$.zoneNameFor=(e,t)=>ey(e,t).name,$.uiZoneName=`Wilcza Polana`,$.setTarget=(e,t={})=>{var n,r,i;e&&!e.alive&&(e=null),$.target=e||null,$.target||($.autoAttack=!1),$.target&&t.silent!==!0&&((n=$.sound)==null||(r=n.ui)==null||r.call(n)),(i=$.ui)==null||i.updateTarget()};function ow(){var e;if(!$.active||!((e=$.player)!=null&&e.alive))return;let t=$.player,n=$.entities.enemies.filter(e=>e.alive&&Math.hypot(e.x-t.x,e.z-t.z)<52).sort((e,n)=>Math.hypot(e.x-t.x,e.z-t.z)-Math.hypot(n.x-t.x,n.z-t.z));if(!n.length){$.target&&$.setTarget(null),Q({title:`Brak przeciwników w pobliżu`,type:`info`,icon:`crosshair`,duration:1600});return}let r=n.indexOf($.target);r=(r+1)%n.length;let i=n[r];$.setTarget(i,{silent:r===0&&!$.target}),$.autoAttack=!1,$.approachTarget=null,i&&$.fx.ring({x:i.x,y:i.y,z:i.z},i.def.boss?`#ff8a55`:`#ffd36e`,Math.max(1.8,i.radius+1.1),.4)}var sw=$.keys,cw={yaw:0,pitch:.34,dist:10.5,target:new B(0,1.65,23.5)},lw={active:!1,pointerId:null,x:0,y:0,cx:0,cy:0,radius:40},uw={down:!1,button:0,x:0,y:0,startX:0,startY:0,moved:0,time:0,touch:!1,camDrag:!1,lastX:0,lastY:0,id:null};function dw(e){if($.active&&$.state){if(e===`admin`&&$.state.nick!==`Kuba`){var t,n;Q({title:`Brak uprawnień`,sub:`Panel administratora jest dostępny tylko dla nicku Kuba.`,type:`error`,icon:`lock`}),(t=$.sound)==null||(n=t.error)==null||n.call(t)}else $.modals.isOpen(e)?$.modals.close():($.keys.clear(),$.moveTarget=null,$.pendingTalk=null,$.approachTarget=null,$.autoAttack=!1,$.attackHeld=!1,$.modals.open(e,e===`dialogue`?{npcId:$.currentNpcId}:{})&&(document.body.classList.add(`modal-open`),e===`map`&&window.requestAnimationFrame(()=>{var e,t;$.modals.current===`map`&&$.modals.isOpen(`map`)&&((e=(t=$.ui).updateMinimap)==null||e.call(t,!0))})))}}$.onAction=e=>{if($.active&&$.state&&!$.modalOpen&&!$.deathPending){if($.worldSettings.maintenance)Q({title:`Trwa konserwacja`,sub:`Walka i interakcje są chwilowo wyłączone.`,type:`info`,icon:`wrench`,duration:1800});else if(e===`basic`)$.autoAttack=!0,$.combat.tryBasic();else if(e.startsWith(`skill:`)){let t=Number(e.split(`:`)[1]);$.combat.trySkill(t)}else e===`potion:hp`?$.combat.usePotion(`hp`):e===`potion:mp`?$.combat.usePotion(`mp`):e===`interact`&&iw()}};var fw=new B,pw=new am,mw=new cs(new B(0,1,0),0),hw=new B;function gw(e,t,n){let r=window.innerWidth,i=window.innerHeight;return fw.set(e,t,n).project($.camera),{x:(fw.x*.5+.5)*r,y:(-fw.y*.5+.5)*i,visible:fw.z>-1&&fw.z<1,depth:fw.z}}function _w(e,t,n=.38){var r;let i=((r=$.world)==null?void 0:r.colliders)||[];for(let r of i){let i=e-r.x,a=t-r.z;if(!(Math.abs(i)>r.r+1||Math.abs(a)>r.r+1)&&i*i+a*a<(r.r+n)*(r.r+n))return!0}return!1}$.tryMovePlayer=(e,t)=>{let n=$.player;return!n||Math.hypot(e-n.x,t-n.z)>5?!1:_2(e,t)&&!_w(e,t)?(n.x=e,n.z=t,!0):!1};function vw(e,t,n){let r=(t-e+Math.PI)%S9-Math.PI;return r<-Math.PI&&(r+=S9),e+r*sv(n,0,1)}function yw(){let e=$.player;e&&(cw.target.set(e.x,e.y+1.65,e.z),bw(0,!0))}function bw(e,t=!1){let n=$.player;if(!n)return;let r=cw.target.copy?{x:n.x,y:n.y+1.65,z:n.z}:null,i=t?1:1-Math.exp(-12*e);cw.target&&typeof cw.target.x==`number`||(cw.target=new B),cw.target.x+=(r.x-cw.target.x)*i,cw.target.y+=(r.y-cw.target.y)*i,cw.target.z+=(r.z-cw.target.z)*i;let a=Math.cos(cw.pitch),o=Math.sin(cw.pitch),s=cw.target.x+Math.sin(cw.yaw)*a*cw.dist,c=cw.target.y+o*cw.dist,l=cw.target.z+Math.cos(cw.yaw)*a*cw.dist,u=Math.max(g2(s,l),s2)+.85;c<u&&(c=u),$.camera.position.set(s,c,l),$.camera.lookAt(cw.target),pC()}function xw(e){let t=e*.045+.55,n=Math.sin(t)*24,r=20+Math.cos(t)*24,i=9.5+Math.sin(e*.17)*1.3;$.camera.position.set(n,i,r),$.camera.lookAt(0,3.2,20),pC()}var Sw=3.5,Cw=0,ww=0,Tw=new B;function Ew(e,t){var n;let r=$.state,i=$.player;if(!r||!i)return;r.stats.playTime=(r.stats.playTime||0)+e,$.basicCd=Math.max(0,$.basicCd-e),$.basicAnimT=Math.max(0,$.basicAnimT-e);for(let t=0;t<$.cooldowns.length;t++)$.cooldowns[t]=Math.max(0,$.cooldowns[t]-e);if($.buffs.warcry>0&&($.buffs.warcry=Math.max(0,$.buffs.warcry-e)),$.buffs.slowT>0&&($.buffs.slowT=Math.max(0,$.buffs.slowT-e)),$.deathT>0&&($.deathT=Math.max(0,$.deathT-e)),function(e){let t=$.timers;for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.cancelled)t.splice(n,1);else if(r.t-=e,r.t<=0){t.splice(n,1);try{r.fn()}catch(e){console.warn(`timer`,e)}}}}(e),!$.active||!$.state)return;if(i.alive&&!$.deathPending){let t=Sy(r);r.hp>0&&r.hp<t.maxHp&&(r.hp=Math.min(t.maxHp,r.hp+t.maxHp*t.regenHp*e)),r.mp<t.maxMp&&(r.mp=Math.min(t.maxMp,r.mp+t.maxMp*t.regenMp*e))}let a=!1,o=0,s=0,c=!i.alive||$.modalOpen||((n=$.fishing)==null?void 0:n.active)||$.deathPending||$.worldSettings.maintenance;if(!c){let t=(sw.has(`KeyD`)||sw.has(`ArrowRight`)?1:0)-(sw.has(`KeyA`)||sw.has(`ArrowLeft`)?1:0),n=(sw.has(`KeyW`)||sw.has(`ArrowUp`)?1:0)-(sw.has(`KeyS`)||sw.has(`ArrowDown`)?1:0),r=lw.active?lw.x:0,i=lw.active?-lw.y:0,c=t+r,l=n+i;if(Math.abs(c)>.02||Math.abs(l)>.02){$.moveTarget=null,$.pendingTalk=null;let t=-Math.sin(cw.yaw),n=-Math.cos(cw.yaw),r=Math.cos(cw.yaw),i=-Math.sin(cw.yaw);o=t*l+r*c,s=n*l+i*c;let u=Math.hypot(o,s);u>1&&(o/=u,s/=u),a=function(e,t,n){let r=$.player,i=$.combat.stats,a=Math.hypot(t,n);if(a<.001)return!1;t/=a,n/=a;let o=i.speed*e,s=r.x+t*o,c=r.z+n*o,l=!1;if(($.tryMovePlayer(s,c)||$.tryMovePlayer(s,r.z)||$.tryMovePlayer(r.x,c))&&(l=!0),l){let i=Math.atan2(t,n);r.facing=vw(r.facing,i,1-Math.exp(-14*e)),$.pendingTalk&&($.pendingTalk=null)}return l}(e,o,s)||a}!a&&$.moveTarget&&(a=function(e){let t=$.moveTarget,n=$.player;if(!t)return!1;let r=t.x-n.x,i=t.z-n.z,a=Math.hypot(r,i);if(a<=(t.stop||.25)){if($.moveTarget=null,$.pendingTalk){let e=$.pendingTalk;$.pendingTalk=null,Math.hypot(e.x-n.x,e.z-n.z)<=4.6&&tw(e)}return!1}let o=$.combat.stats,s=Math.min(a,o.speed*e),c=n.x+r/a*s,l=n.z+i/a*s,u=!1;return($.tryMovePlayer(c,l)||$.tryMovePlayer(c,n.z)||$.tryMovePlayer(n.x,l))&&(u=!0),u?n.facing=vw(n.facing,Math.atan2(r,i),1-Math.exp(-14*e)):$.moveTarget=null,u}(e)||a)}if(i.movingAuto=!1,c)$.approachTarget=null;else{let t=$.target;if(t&&(!t.alive||Math.hypot(t.x-i.x,t.z-i.z)>85)&&$.setTarget(null,{silent:!0}),$.target&&$.target.alive&&($.autoAttack||$.attackHeld)){let e=$.target,t=Math.hypot(e.x-i.x,e.z-i.z),n=t<=$.combat.stats.range+e.radius+.6;!n&&!$.approachTarget&&(t<46?$.approachTarget=e:($.approachTarget=null,$.autoAttack=!1)),n&&($.approachTarget=null)}if($.attackHeld&&!$.target){let e=$.combat.ensureTarget($.combat.stats.range+6);e?($.setTarget(e,{silent:!0}),$.autoAttack=!0):$.attackHeld=!1}if($.combat.update(e),i.movingAuto&&(a=!0),$.target&&$.target.alive&&($.autoAttack||$.attackHeld)&&$.basicCd<=.02){let e=$.target;Math.hypot(e.x-i.x,e.z-i.z)<=$.combat.stats.range+e.radius+.75&&$.combat.tryBasic()}}i.y=g2(i.x,i.z);let l=Sy(r);i.model.root.position.set(i.x,i.y,i.z),i.model.root.rotation.y=i.facing,i.alive,i.model.update(e,t,a&&i.alive,sv(l.speed/7,.65,1.3)),$.entities.update(e,t,i),Tw.set(i.x,i.y,i.z),$.world.update(e,t,Tw),$.fishing.update(e),$.fx.update(e,t);let u=$.targetRing,d=$.target;if(u){if(d&&d.alive){u.visible=!0,u.position.set(d.x,d.y+.09,d.z);let e=Math.max(1.1,d.radius*1.45),n=1+Math.sin(t*5)*.045;u.scale.setScalar(e*n),u.rotation.z=t*.7,u.material.color.set(d.def.boss?`#ff7a45`:d.def.elite?`#ffc65c`:d.def.stationary?`#c28cff`:`#ffd36e`),u.material.opacity=.7+Math.sin(t*5)*.15}else u.visible=!1}if(aw(),bw(e),$.ui.updateHud(e,t),(Sw-=e)<=0){Sw=11+Math.random()*9;let e=$.entities.bots.filter(e=>e.online);if(e.length){let t=Math.random()<.55?cy:ly.map(e=>({ch:`global`,name:``,text:e})),n=t[Math.floor(Math.random()*t.length)];if(n){let t=e[Math.floor(Math.random()*e.length)],r=n.ch||(Math.random()<.75?`global`:`guild`),i=n.name||t.def.nick,a=n.text;$.ui.addChat({ch:r,name:i,text:a})}}}(Cw-=e)<=0&&(Cw=1.8+Math.random()*1.6,$.ui.setPing(Math.round(19+Math.random()*20)),$.ui.setMetaOnline(1+$.entities.bots.filter(e=>e.online).length)),(ww+=e)>=15&&(ww=0,aC(!0))}$.onPlayerChat=function(e,t){var n;if(!$.active||!$.state||e===`system`)return;let r=((n=$.entities)==null?void 0:n.bots.filter(e=>e.online))||[];if(!r.length)return;let i=900+Math.random()*1600;$.after(i/1e3,()=>{if(!$.active)return;$.state.nick.toLowerCase();let n=[`witaj`,`cześć`,`hej`,`siema`,`pomoc`,`pomóż`,`gdzie`,`ktoś`,`szukam`,`kupię`,`sprzedam`,`polowanie`,`metin`,`boss`,`vorthrax`,`ryby`,`łowić`].some(e=>t.toLowerCase().includes(e)),i=r[Math.floor(Math.random()*r.length)];if(e===`guild`){let e=ly.filter(e=>!/przodkowie|szlaku|masz rację/i.test(e)),t=n||Math.random()<.8?e[Math.floor(Math.random()*e.length)]:ly[Math.floor(Math.random()*ly.length)];$.ui.addChat({ch:`guild`,name:i.def.nick,text:t})}else{let e=n||Math.random()<.7?ly[Math.floor(Math.random()*ly.length)]:`...`,t=Math.random()<.35?r.filter(e=>e!==i):[],a=t.length?t[Math.floor(Math.random()*t.length)]:i;$.ui.addChat({ch:`global`,name:a.def.nick,text:e})}})};var eT=0,tT=0,nT=performance.now();function rT(e=performance.now()){window.requestAnimationFrame(rT);try{let n=(e-nT)/1e3;nT=e;let r=Math.min(.05,Math.max(1e-4,n>0?n:.016));if(eT+=r,$.active&&$.state&&$.player)Ew(r,eT);else{var t;xw(eT),Tw.set(0,0,20),$.world.update(r,eT,Tw),(t=$.modals)==null||t.current}$.renderer.render($.scene,$.camera)}catch(e){++tT<=3&&console.error(`frame error`,e)}}function iT(e=document){try{x7(e)}catch(e){console.warn(`icons`,e)}}window.__AETHERIA__=$,function(){var e;if(/KronikiAetherii/i.test(navigator.userAgent||``)){var t;document.body.classList.add(`in-app`),(t=Y(`#link-apk`))==null||t.classList.add(`hidden`),ES&&(ES.textContent=`Aplikacja offline — wszystkie pliki gry są zapisane na tym urządzeniu.`)}(e=Y(`#btn-rotate-dismiss`))==null||e.addEventListener(`click`,()=>{dC=!0,fC()});try{lC()}catch(e){console.error(`Nie udało się zainicjalizować świata:`,e);let t=Y(`#loading-text`);t&&(t.textContent=`Nie udało się uruchomić grafiki 3D (WebGL). Spróbuj włączyć akcelerację sprzętową lub odświeżyć stronę.`);return}lS==null||lS.querySelectorAll(`[data-auth-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.authTab;t!==_C&&(o9.ui(),yC(t),fS==null||fS.focus())})}),uS==null||uS.addEventListener(`submit`,SC),[dS,fS,pS].forEach(e=>{e==null||e.addEventListener(`input`,()=>{hS&&!hS.classList.contains(`hidden`)&&vC(``)})}),yS==null||yS.addEventListener(`click`,()=>{if(!fS)return;let e=fS.type===`password`;fS.type=e?`text`:`password`,yS.innerHTML=Z(e?`eye-off`:`eye`),yS.setAttribute(`aria-label`,e?`Ukryj hasło`:`Pokaż hasło`),iT(yS)}),SS==null||SS.addEventListener(`click`,e=>{let t=e.target.closest(`[data-account-nick]`);t&&dS&&(dS.value=t.dataset.accountNick||``,vC(``),fS==null||fS.focus())}),bS==null||bS.addEventListener(`click`,()=>{xC({nick:`Wędrowiec`,guest:!0,admin:!1,createdAt:Date.now(),lastLogin:Date.now()})}),TS==null||TS.addEventListener(`click`,()=>{$.active||bC((tC==null?void 0:tC.nick)||``)}),bC(),CC(),EC(),iT(),fC(),window.requestAnimationFrame(()=>{T9==null||T9.classList.add(`fade`),window.setTimeout(()=>{var e;return T9==null||(e=T9.remove)==null?void 0:e.call(T9)},700)}),rT(),document.addEventListener(`visibilitychange`,()=>{document.hidden&&$.active&&aC(!0)}),window.addEventListener(`beforeunload`,()=>{$.active&&aC(!0)}),window.addEventListener(`pointerdown`,()=>{$.active&&o9.unlock()},{passive:!0})}();