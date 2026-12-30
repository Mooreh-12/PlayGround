(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const Oo="180",Uh=0,ul=1,Nh=2,Bo=1,Lc=2,$n=3,vn=0,jt=1,Tt=2,hi=0,zi=1,yn=2,dl=3,fl=4,Fh=5,Ai=100,Oh=101,Bh=102,Hh=103,Vh=104,Gh=200,Wh=201,qh=202,Xh=203,Gr=204,Wr=205,$h=206,jh=207,Yh=208,Kh=209,Zh=210,Jh=211,Qh=212,eu=213,tu=214,qr=0,Xr=1,$r=2,us=3,jr=4,Yr=5,Kr=6,Zr=7,zc=0,nu=1,iu=2,ui=0,su=1,au=2,ru=3,Ic=4,ou=5,lu=6,cu=7,Dc=300,ds=301,fs=302,Jr=303,Qr=304,qa=306,eo=1e3,Ri=1001,to=1002,un=1003,hu=1004,na=1005,zn=1006,Ka=1007,Pi=1008,Nn=1009,Uc=1010,Nc=1011,Vs=1012,Ho=1013,Di=1014,In=1015,Js=1016,Vo=1017,Go=1018,Gs=1020,Fc=35902,Oc=35899,Bc=1021,Hc=1022,Cn=1023,Ws=1026,qs=1027,Wo=1028,qo=1029,Vc=1030,Xo=1031,$o=1033,Ua=33776,Na=33777,Fa=33778,Oa=33779,no=35840,io=35841,so=35842,ao=35843,ro=36196,oo=37492,lo=37496,co=37808,ho=37809,uo=37810,fo=37811,po=37812,mo=37813,go=37814,xo=37815,vo=37816,bo=37817,yo=37818,_o=37819,Mo=37820,wo=37821,So=36492,Eo=36494,To=36495,Ao=36283,Co=36284,Ro=36285,Po=36286,uu=3200,du=3201,Gc=0,fu=1,oi="",cn="srgb",ps="srgb-linear",Va="linear",ct="srgb",Hi=7680,pl=519,pu=512,mu=513,gu=514,Wc=515,xu=516,vu=517,bu=518,yu=519,ml=35044,gl="300 es",Dn=2e3,Ga=2001;class vs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Za=Math.PI/180,ko=180/Math.PI;function bs(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[s&255]+Vt[s>>8&255]+Vt[s>>16&255]+Vt[s>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function Ze(s,e,t){return Math.max(e,Math.min(t,s))}function _u(s,e){return(s%e+e)%e}function Ja(s,e,t){return(1-t)*s+t*e}function Es(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Zt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class xe{constructor(e=0,t=0){xe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*i+e.x,this.y=a*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,r,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=a[r+0],f=a[r+1],g=a[r+2],x=a[r+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-o;const p=c*d+l*f+h*g+u*x,_=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const T=Math.sqrt(b),E=Math.atan2(T,p*_);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}const v=o*_;if(c=c*m+d*v,l=l*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-o){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,a,r){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=a[r],d=a[r+1],f=a[r+2],g=a[r+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,a=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(a/2),d=c(n/2),f=c(i/2),g=c(a/2);switch(r){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],a=t[8],r=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(a-l)*f,this._z=(r-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(a+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(a-l)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(r-i)/f,this._x=(a+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,a=e._z,r=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*o+i*l-a*c,this._y=i*h+r*c+a*o-n*l,this._z=a*h+r*l+n*c-i*o,this._w=r*h-n*o-i*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,a=this._z,r=this._w;let o=r*e._w+n*e._x+i*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,a=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*i-o*n),h=2*(o*t-a*i),u=2*(a*n-r*t);return this.x=t+c*l+r*u-o*h,this.y=n+c*h+o*l-a*u,this.z=i+c*u+a*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,a=e.z,r=t.x,o=t.y,c=t.z;return this.x=i*c-a*o,this.y=a*r-n*c,this.z=n*o-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qa.copy(this).projectOnVector(e),this.sub(Qa)}reflect(e){return this.sub(Qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qa=new L,xl=new Jn;class $e{constructor(e,t,n,i,a,r,o,c,l){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,c,l)}set(e,t,n,i,a,r,o,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],_=i[1],b=i[4],v=i[7],T=i[2],E=i[5],P=i[8];return a[0]=r*x+o*_+c*T,a[3]=r*m+o*b+c*E,a[6]=r*p+o*v+c*P,a[1]=l*x+h*_+u*T,a[4]=l*m+h*b+u*E,a[7]=l*p+h*v+u*P,a[2]=d*x+f*_+g*T,a[5]=d*m+f*b+g*E,a[8]=d*p+f*v+g*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*o*l-n*a*h+n*o*c+i*a*l-i*r*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*r-o*l,d=o*c-h*a,f=l*a-r*c,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(o*n-i*r)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*a-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(r*t-n*a)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-i*l,i*c,-i*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(er.makeScale(e,t)),this}rotate(e){return this.premultiply(er.makeRotation(-e)),this}translate(e,t){return this.premultiply(er.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const er=new $e;function qc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Wa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Mu(){const s=Wa("canvas");return s.style.display="block",s}const vl={};function Xs(s){s in vl||(vl[s]=!0,console.warn(s))}function wu(s,e,t){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const bl=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Su(){const s={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ct&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ct&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===oi?Va:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return Xs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return Xs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ps]:{primaries:e,whitePoint:n,transfer:Va,toXYZ:bl,fromXYZ:yl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:bl,fromXYZ:yl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),s}const nt=Su();function Zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ls(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Vi;class Eu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vi===void 0&&(Vi=Wa("canvas")),Vi.width=e.width,Vi.height=e.height;const i=Vi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Vi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Wa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=Zn(a[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Tu=0;class jo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(tr(i[r].image)):a.push(tr(i[r]))}else a=tr(i);n.url=a}return t||(e.images[this.uuid]=n),n}}function tr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Eu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Au=0;const nr=new L;class Yt extends vs{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=Ri,i=Ri,a=zn,r=Pi,o=Cn,c=Nn,l=Yt.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=bs(),this.name="",this.source=new jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case eo:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case eo:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Dc;Yt.DEFAULT_ANISOTROPY=1;class ut{constructor(e=0,t=0,n=0,i=1){ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,v=(f+1)/2,T=(p+1)/2,E=(h+d)/4,P=(u+x)/4,C=(g+m)/4;return b>v&&b>T?b<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(b),i=E/n,a=P/n):v>T?v<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(v),n=E/i,a=C/i):T<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(T),n=P/a,i=C/a),this.set(n,i,a,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cu extends vs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);const i={width:e,height:t,depth:n.depth},a=new Yt(i);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new jo(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends Cu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Xc extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ru extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oi{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,wn):wn.fromBufferAttribute(a,r),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}const i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ts),sa.subVectors(this.max,Ts),Gi.subVectors(e.a,Ts),Wi.subVectors(e.b,Ts),qi.subVectors(e.c,Ts),Qn.subVectors(Wi,Gi),ei.subVectors(qi,Wi),mi.subVectors(Gi,qi);let t=[0,-Qn.z,Qn.y,0,-ei.z,ei.y,0,-mi.z,mi.y,Qn.z,0,-Qn.x,ei.z,0,-ei.x,mi.z,0,-mi.x,-Qn.y,Qn.x,0,-ei.y,ei.x,0,-mi.y,mi.x,0];return!ir(t,Gi,Wi,qi,sa)||(t=[1,0,0,0,1,0,0,0,1],!ir(t,Gi,Wi,qi,sa))?!1:(aa.crossVectors(Qn,ei),t=[aa.x,aa.y,aa.z],ir(t,Gi,Wi,qi,sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hn=[new L,new L,new L,new L,new L,new L,new L,new L],wn=new L,ia=new Oi,Gi=new L,Wi=new L,qi=new L,Qn=new L,ei=new L,mi=new L,Ts=new L,sa=new L,aa=new L,gi=new L;function ir(s,e,t,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){gi.fromArray(s,a);const o=i.x*Math.abs(gi.x)+i.y*Math.abs(gi.y)+i.z*Math.abs(gi.z),c=e.dot(gi),l=t.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Pu=new Oi,As=new L,sr=new L;class ys{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Pu.setFromPoints(e).getCenter(n);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;As.subVectors(e,this.center);const t=As.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(As,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(As.copy(e.center).add(sr)),this.expandByPoint(As.copy(e.center).sub(sr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Vn=new L,ar=new L,ra=new L,ti=new L,rr=new L,oa=new L,or=new L;class $c{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ar.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),ti.copy(this.origin).sub(ar);const a=e.distanceTo(t)*.5,r=-this.direction.dot(ra),o=ti.dot(this.direction),c=-ti.dot(ra),l=ti.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*c-o,d=r*o-c,g=a*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+r*d+2*o)+d*(r*u+d+2*c)+l}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*c)+l;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-c),a),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-a,-c),a),f=d*(d+2*c)+l):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-c),a),f=-u*u+d*(d+2*c)+l);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ar).addScaledVector(ra,d),f}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);const n=Vn.dot(this.direction),i=Vn.dot(Vn)-n*n,a=e.radius*e.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,i,a){rr.subVectors(t,e),oa.subVectors(n,e),or.crossVectors(rr,oa);let r=this.direction.dot(or),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ti.subVectors(this.origin,e);const c=o*this.direction.dot(oa.crossVectors(ti,oa));if(c<0)return null;const l=o*this.direction.dot(rr.cross(ti));if(l<0||c+l>r)return null;const h=-o*ti.dot(or);return h<0?null:this.at(h/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class et{constructor(e,t,n,i,a,r,o,c,l,h,u,d,f,g,x,m){et.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,c,l,h,u,d,f,g,x,m)}set(e,t,n,i,a,r,o,c,l,h,u,d,f,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=a,p[5]=r,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new et().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Xi.setFromMatrixColumn(e,0).length(),a=1/Xi.setFromMatrixColumn(e,1).length(),r=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const d=r*h,f=r*u,g=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=r*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d+x*o,t[4]=g*o-f,t[8]=r*l,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=r*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d-x*o,t[4]=-r*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=r*h,t[9]=x-d*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){const d=r*h,f=r*u,g=o*h,x=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){const d=r*c,f=r*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){const d=r*c,f=r*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=r*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ku,e,Lu)}lookAt(e,t,n){const i=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),ni.crossVectors(n,on),ni.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ni.crossVectors(n,on)),ni.normalize(),la.crossVectors(on,ni),i[0]=ni.x,i[4]=la.x,i[8]=on.x,i[1]=ni.y,i[5]=la.y,i[9]=on.y,i[2]=ni.z,i[6]=la.z,i[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],b=n[7],v=n[11],T=n[15],E=i[0],P=i[4],C=i[8],M=i[12],w=i[1],R=i[5],I=i[9],O=i[13],G=i[2],W=i[6],q=i[10],K=i[14],V=i[3],re=i[7],de=i[11],ke=i[15];return a[0]=r*E+o*w+c*G+l*V,a[4]=r*P+o*R+c*W+l*re,a[8]=r*C+o*I+c*q+l*de,a[12]=r*M+o*O+c*K+l*ke,a[1]=h*E+u*w+d*G+f*V,a[5]=h*P+u*R+d*W+f*re,a[9]=h*C+u*I+d*q+f*de,a[13]=h*M+u*O+d*K+f*ke,a[2]=g*E+x*w+m*G+p*V,a[6]=g*P+x*R+m*W+p*re,a[10]=g*C+x*I+m*q+p*de,a[14]=g*M+x*O+m*K+p*ke,a[3]=_*E+b*w+v*G+T*V,a[7]=_*P+b*R+v*W+T*re,a[11]=_*C+b*I+v*q+T*de,a[15]=_*M+b*O+v*K+T*ke,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],r=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+a*c*u-i*l*u-a*o*d+n*l*d+i*o*f-n*c*f)+x*(+t*c*f-t*l*d+a*r*d-i*r*f+i*l*h-a*c*h)+m*(+t*l*u-t*o*f-a*r*u+n*r*f+a*o*h-n*l*h)+p*(-i*o*h-t*c*u+t*o*d+i*r*u-n*r*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=u*m*l-x*d*l+x*c*f-o*m*f-u*c*p+o*d*p,b=g*d*l-h*m*l-g*c*f+r*m*f+h*c*p-r*d*p,v=h*x*l-g*u*l+g*o*f-r*x*f-h*o*p+r*u*p,T=g*u*c-h*x*c-g*o*d+r*x*d+h*o*m-r*u*m,E=t*_+n*b+i*v+a*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/E;return e[0]=_*P,e[1]=(x*d*a-u*m*a-x*i*f+n*m*f+u*i*p-n*d*p)*P,e[2]=(o*m*a-x*c*a+x*i*l-n*m*l-o*i*p+n*c*p)*P,e[3]=(u*c*a-o*d*a-u*i*l+n*d*l+o*i*f-n*c*f)*P,e[4]=b*P,e[5]=(h*m*a-g*d*a+g*i*f-t*m*f-h*i*p+t*d*p)*P,e[6]=(g*c*a-r*m*a-g*i*l+t*m*l+r*i*p-t*c*p)*P,e[7]=(r*d*a-h*c*a+h*i*l-t*d*l-r*i*f+t*c*f)*P,e[8]=v*P,e[9]=(g*u*a-h*x*a-g*n*f+t*x*f+h*n*p-t*u*p)*P,e[10]=(r*x*a-g*o*a+g*n*l-t*x*l-r*n*p+t*o*p)*P,e[11]=(h*o*a-r*u*a-h*n*l+t*u*l+r*n*f-t*o*f)*P,e[12]=T*P,e[13]=(h*x*i-g*u*i+g*n*d-t*x*d-h*n*m+t*u*m)*P,e[14]=(g*o*i-r*x*i-g*n*c+t*x*c+r*n*m-t*o*m)*P,e[15]=(r*u*i-h*o*i+h*n*c-t*u*c-r*n*d+t*o*d)*P,this}scale(e){const t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),a=1-n,r=e.x,o=e.y,c=e.z,l=a*r,h=a*o;return this.set(l*r+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*r,0,l*c-i*o,h*c+i*r,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,r){return this.set(1,n,a,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,a=t._x,r=t._y,o=t._z,c=t._w,l=a+a,h=r+r,u=o+o,d=a*l,f=a*h,g=a*u,x=r*h,m=r*u,p=o*u,_=c*l,b=c*h,v=c*u,T=n.x,E=n.y,P=n.z;return i[0]=(1-(x+p))*T,i[1]=(f+v)*T,i[2]=(g-b)*T,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(d+p))*E,i[6]=(m+_)*E,i[7]=0,i[8]=(g+b)*P,i[9]=(m-_)*P,i[10]=(1-(d+x))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let a=Xi.set(i[0],i[1],i[2]).length();const r=Xi.set(i[4],i[5],i[6]).length(),o=Xi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),e.x=i[12],e.y=i[13],e.z=i[14],Sn.copy(this);const l=1/a,h=1/r,u=1/o;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,i,a,r,o=Dn,c=!1){const l=this.elements,h=2*a/(t-e),u=2*a/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i);let g,x;if(c)g=a/(r-a),x=r*a/(r-a);else if(o===Dn)g=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===Ga)g=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,a,r,o=Dn,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i);let g,x;if(c)g=1/(r-a),x=r/(r-a);else if(o===Dn)g=-2/(r-a),x=-(r+a)/(r-a);else if(o===Ga)g=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Xi=new L,Sn=new et,ku=new L(0,0,0),Lu=new L(1,1,1),ni=new L,la=new L,on=new L,_l=new et,Ml=new Jn;class _n{constructor(e=0,t=0,n=0,i=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,a=i[0],r=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _l.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_l,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class jc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zu=0;const wl=new L,$i=new Jn,Gn=new et,ca=new L,Cs=new L,Iu=new L,Du=new Jn,Sl=new L(1,0,0),El=new L(0,1,0),Tl=new L(0,0,1),Al={type:"added"},Uu={type:"removed"},ji={type:"childadded",child:null},lr={type:"childremoved",child:null};class zt extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new L,t=new _n,n=new Jn,i=new L(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new et},normalMatrix:{value:new $e}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(Sl,e)}rotateY(e){return this.rotateOnAxis(El,e)}rotateZ(e){return this.rotateOnAxis(Tl,e)}translateOnAxis(e,t){return wl.copy(e).applyQuaternion(this.quaternion),this.position.add(wl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sl,e)}translateY(e){return this.translateOnAxis(El,e)}translateZ(e){return this.translateOnAxis(Tl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Cs,ca,this.up):Gn.lookAt(ca,Cs,this.up),this.quaternion.setFromRotationMatrix(Gn),i&&(Gn.extractRotation(i.matrixWorld),$i.setFromRotationMatrix(Gn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Al),ji.child=e,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uu),lr.child=e,this.dispatchEvent(lr),lr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Al),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,e,Iu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,Du,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];a(e.shapes,u)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(a(e.animations,c))}}if(t){const o=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}zt.DEFAULT_UP=new L(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new L,Wn=new L,cr=new L,qn=new L,Yi=new L,Ki=new L,Cl=new L,hr=new L,ur=new L,dr=new L,fr=new ut,pr=new ut,mr=new ut;class Tn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),En.subVectors(e,t),i.cross(En);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){En.subVectors(i,t),Wn.subVectors(n,t),cr.subVectors(e,t);const r=En.dot(En),o=En.dot(Wn),c=En.dot(cr),l=Wn.dot(Wn),h=Wn.dot(cr),u=r*l-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,g=(r*h-o*c)*d;return a.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,i,a,r,o,c){return this.getBarycoord(e,t,n,i,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,qn.x),c.addScaledVector(r,qn.y),c.addScaledVector(o,qn.z),c)}static getInterpolatedAttribute(e,t,n,i,a,r){return fr.setScalar(0),pr.setScalar(0),mr.setScalar(0),fr.fromBufferAttribute(e,t),pr.fromBufferAttribute(e,n),mr.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(fr,a.x),r.addScaledVector(pr,a.y),r.addScaledVector(mr,a.z),r}static isFrontFacing(e,t,n,i){return En.subVectors(n,t),Wn.subVectors(e,t),En.cross(Wn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),En.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return Tn.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return Tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,a=this.c;let r,o;Yi.subVectors(i,n),Ki.subVectors(a,n),hr.subVectors(e,n);const c=Yi.dot(hr),l=Ki.dot(hr);if(c<=0&&l<=0)return t.copy(n);ur.subVectors(e,i);const h=Yi.dot(ur),u=Ki.dot(ur);if(h>=0&&u<=h)return t.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),t.copy(n).addScaledVector(Yi,r);dr.subVectors(e,a);const f=Yi.dot(dr),g=Ki.dot(dr);if(g>=0&&f<=g)return t.copy(a);const x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ki,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Cl.subVectors(a,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Cl,o);const p=1/(m+x+d);return r=x*p,o=d*p,t.copy(n).addScaledVector(Yi,r).addScaledVector(Ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Yc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},ha={h:0,s:0,l:0};function gr(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class me{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=nt.workingColorSpace){if(e=_u(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=gr(r,a,e+1/3),this.g=gr(r,a,e),this.b=gr(r,a,e-1/3)}return nt.colorSpaceToWorking(this,i),this}setStyle(e,t=cn){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){const n=Yc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return nt.workingToColorSpace(Gt.copy(this),e),Math.round(Ze(Gt.r*255,0,255))*65536+Math.round(Ze(Gt.g*255,0,255))*256+Math.round(Ze(Gt.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Gt.copy(this),t);const n=Gt.r,i=Gt.g,a=Gt.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const u=r-o;switch(l=h<=.5?u/(r+o):u/(2-r-o),r){case n:c=(i-a)/u+(i<a?6:0);break;case i:c=(a-n)/u+2;break;case a:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=cn){nt.workingToColorSpace(Gt.copy(this),e);const t=Gt.r,n=Gt.g,i=Gt.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(ha);const n=Ja(ii.h,ha.h,t),i=Ja(ii.s,ha.s,t),a=Ja(ii.l,ha.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new me;me.NAMES=Yc;let Nu=0;class _s extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=zi,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gr,this.blendDst=Wr,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gr&&(n.blendSrc=this.blendSrc),this.blendDst!==Wr&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(t){const a=i(e.textures),r=i(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class bt extends _s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kt=new L,ua=new xe;let Fu=0;class qt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ml,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Es(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Es(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Es(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Es(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Es(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),i=Zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),i=Zt(i,this.array),a=Zt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ml&&(e.usage=this.usage),e}}class Kc extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Zc extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ot extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Ou=0;const mn=new et,xr=new zt,Zi=new L,ln=new Oi,Rs=new Oi,Nt=new L;class Ot extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qc(e)?Zc:Kc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new $e().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return xr.lookAt(e),xr.updateMatrix(),this.applyMatrix4(xr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,a=e.length;i<a;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ot(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const a=t[n];ln.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(ln.min,Rs.min),ln.expandByPoint(Nt),Nt.addVectors(ln.max,Rs.max),ln.expandByPoint(Nt)):(ln.expandByPoint(Rs.min),ln.expandByPoint(Rs.max))}ln.getCenter(n);let i=0;for(let a=0,r=e.count;a<r;a++)Nt.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(Nt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Nt.fromBufferAttribute(o,l),c&&(Zi.fromBufferAttribute(e,l),Nt.add(Zi)),i=Math.max(i,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new L,c[C]=new L;const l=new L,h=new L,u=new L,d=new xe,f=new xe,g=new xe,x=new L,m=new L;function p(C,M,w){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),d.fromBufferAttribute(a,C),f.fromBufferAttribute(a,M),g.fromBufferAttribute(a,w),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[C].add(x),o[M].add(x),o[w].add(x),c[C].add(m),c[M].add(m),c[w].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,M=_.length;C<M;++C){const w=_[C],R=w.start,I=w.count;for(let O=R,G=R+I;O<G;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const b=new L,v=new L,T=new L,E=new L;function P(C){T.fromBufferAttribute(i,C),E.copy(T);const M=o[C];b.copy(M),b.sub(T.multiplyScalar(T.dot(M))).normalize(),v.crossVectors(E,M);const R=v.dot(c[C])<0?-1:1;r.setXYZW(C,b.x,b.y,b.z,R)}for(let C=0,M=_.length;C<M;++C){const w=_[C],R=w.start,I=w.count;for(let O=R,G=R+I;O<G;O+=3)P(e.getX(O+0)),P(e.getX(O+1)),P(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new L,a=new L,r=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,m),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new qt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const a=e.morphAttributes;for(const l in a){const h=[],u=a[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rl=new et,xi=new $c,da=new ys,Pl=new L,fa=new L,pa=new L,ma=new L,vr=new L,ga=new L,kl=new L,xa=new L;class ue extends zt{constructor(e=new Ot,t=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(a&&o){ga.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],u=a[c];h!==0&&(vr.fromBufferAttribute(u,e),r?ga.addScaledVector(vr,h):ga.addScaledVector(vr.sub(t),h))}t.add(ga)}return t}raycast(e,t){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(a),xi.copy(e.ray).recast(e.near),!(da.containsPoint(xi.origin)===!1&&(xi.intersectSphere(da,Pl)===null||xi.origin.distanceToSquared(Pl)>(e.far-e.near)**2))&&(Rl.copy(a).invert(),xi.copy(e.ray).applyMatrix4(Rl),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,n){let i;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=r[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,T=b;v<T;v+=3){const E=o.getX(v),P=o.getX(v+1),C=o.getX(v+2);i=va(this,p,e,n,l,h,u,E,P,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const _=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);i=va(this,r,e,n,l,h,u,_,b,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=r[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,T=b;v<T;v+=3){const E=v,P=v+1,C=v+2;i=va(this,p,e,n,l,h,u,E,P,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const _=m,b=m+1,v=m+2;i=va(this,r,e,n,l,h,u,_,b,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Bu(s,e,t,n,i,a,r,o){let c;if(e.side===jt?c=n.intersectTriangle(r,a,i,!0,o):c=n.intersectTriangle(i,a,r,e.side===vn,o),c===null)return null;xa.copy(o),xa.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(xa);return l<t.near||l>t.far?null:{distance:l,point:xa.clone(),object:s}}function va(s,e,t,n,i,a,r,o,c,l){s.getVertexPosition(o,fa),s.getVertexPosition(c,pa),s.getVertexPosition(l,ma);const h=Bu(s,e,t,n,fa,pa,ma,kl);if(h){const u=new L;Tn.getBarycoord(kl,fa,pa,ma,u),i&&(h.uv=Tn.getInterpolatedAttribute(i,o,c,l,u,new xe)),a&&(h.uv1=Tn.getInterpolatedAttribute(a,o,c,l,u,new xe)),r&&(h.normal=Tn.getInterpolatedAttribute(r,o,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new L,materialIndex:0};Tn.getNormal(fa,pa,ma,d.normal),h.face=d,h.barycoord=u}return h}class ve extends Ot{constructor(e=1,t=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,r,a,0),g("z","y","x",1,-1,n,t,-e,r,a,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,a,4),g("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function g(x,m,p,_,b,v,T,E,P,C,M){const w=v/P,R=T/C,I=v/2,O=T/2,G=E/2,W=P+1,q=C+1;let K=0,V=0;const re=new L;for(let de=0;de<q;de++){const ke=de*R-O;for(let Ke=0;Ke<W;Ke++){const pt=Ke*w-I;re[x]=pt*_,re[m]=ke*b,re[p]=G,l.push(re.x,re.y,re.z),re[x]=0,re[m]=0,re[p]=E>0?1:-1,h.push(re.x,re.y,re.z),u.push(Ke/P),u.push(1-de/C),K+=1}}for(let de=0;de<C;de++)for(let ke=0;ke<P;ke++){const Ke=d+ke+W*de,pt=d+ke+W*(de+1),yt=d+(ke+1)+W*(de+1),st=d+(ke+1)+W*de;c.push(Ke,pt,st),c.push(pt,yt,st),V+=6}o.addGroup(f,V,M),f+=V,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ve(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ms(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function $t(s){const e={};for(let t=0;t<s.length;t++){const n=ms(s[t]);for(const i in n)e[i]=n[i]}return e}function Hu(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Jc(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const Vu={clone:ms,merge:$t};var Gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends _s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gu,this.fragmentShader=Wu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=Hu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Qc extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new L,Ll=new xe,zl=new xe;class xn extends Qc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ko*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(si.x,si.y).multiplyScalar(-e/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-e/si.z)}getViewSize(e,t){return this.getViewBounds(e,Ll,zl),t.subVectors(zl,Ll)}setViewOffset(e,t,n,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Za*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*i/c,t-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ji=-90,Qi=1;class qu extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new xn(Ji,Qi,e,t);i.layers=this.layers,this.add(i);const a=new xn(Ji,Qi,e,t);a.layers=this.layers,this.add(a);const r=new xn(Ji,Qi,e,t);r.layers=this.layers,this.add(r);const o=new xn(Ji,Qi,e,t);o.layers=this.layers,this.add(o);const c=new xn(Ji,Qi,e,t);c.layers=this.layers,this.add(c);const l=new xn(Ji,Qi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,a,r,o,c]=t;for(const l of t)this.remove(l);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,a),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class eh extends Yt{constructor(e=[],t=ds,n,i,a,r,o,c,l,h){super(e,t,n,i,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xu extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new eh(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ve(5,5,5),a=new Mn({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:hi});a.uniforms.tEquirect.value=t;const r=new ue(i,a),o=t.minFilter;return t.minFilter===Pi&&(t.minFilter=zn),new qu(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(a)}}class it extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $u={type:"move"};class br{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($u)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Yo{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new me(e),this.near=t,this.far=n}clone(){return new Yo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ju extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Yu extends Yt{constructor(e=null,t=1,n=1,i,a,r,o,c,l=un,h=un,u,d){super(null,r,o,c,l,h,i,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Il extends qt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const es=new et,Dl=new et,ba=[],Ul=new Oi,Ku=new et,Ps=new ue,ks=new ys;class Zu extends ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Il(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ku)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),Ul.copy(e.boundingBox).applyMatrix4(es),this.boundingBox.union(Ul)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),ks.copy(e.boundingSphere).applyMatrix4(es),this.boundingSphere.union(ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Ps.geometry=this.geometry,Ps.material=this.material,Ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(n),e.ray.intersectsSphere(ks)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,es),Dl.multiplyMatrices(n,es),Ps.matrixWorld=Dl,Ps.raycast(e,ba);for(let r=0,o=ba.length;r<o;r++){const c=ba[r];c.instanceId=a,c.object=this,t.push(c)}ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yu(new Float32Array(i*this.count),i,this.count,Wo,In));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=i*e;a[c]=o,a.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const yr=new L,Ju=new L,Qu=new $e;class Ei{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=yr.subVectors(n,t).cross(Ju.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(yr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Qu.getNormalMatrix(e),i=this.coplanarPoint(yr).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new ys,ed=new xe(.5,.5),ya=new L;class Ko{constructor(e=new Ei,t=new Ei,n=new Ei,i=new Ei,a=new Ei,r=new Ei){this.planes=[e,t,n,i,a,r]}set(e,t,n,i,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){const i=this.planes,a=e.elements,r=a[0],o=a[1],c=a[2],l=a[3],h=a[4],u=a[5],d=a[6],f=a[7],g=a[8],x=a[9],m=a[10],p=a[11],_=a[12],b=a[13],v=a[14],T=a[15];if(i[0].setComponents(l-r,f-h,p-g,T-_).normalize(),i[1].setComponents(l+r,f+h,p+g,T+_).normalize(),i[2].setComponents(l+o,f+u,p+x,T+b).normalize(),i[3].setComponents(l-o,f-u,p-x,T-b).normalize(),n)i[4].setComponents(c,d,m,v).normalize(),i[5].setComponents(l-c,f-d,p-m,T-v).normalize();else if(i[4].setComponents(l-c,f-d,p-m,T-v).normalize(),t===Dn)i[5].setComponents(l+c,f+d,p+m,T+v).normalize();else if(t===Ga)i[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(e){vi.center.set(0,0,0);const t=ed.distanceTo(e.center);return vi.radius=.7071067811865476+t,vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(ya.x=i.normal.x>0?e.max.x:e.min.x,ya.y=i.normal.y>0?e.max.y:e.min.y,ya.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class th extends _s{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Nl=new et,Lo=new $c,_a=new ys,Ma=new L;class td extends zt{constructor(e=new Ot,t=new th){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(i),_a.radius+=a,e.ray.intersectsSphere(_a)===!1)return;Nl.copy(i).invert(),Lo.copy(e.ray).applyMatrix4(Nl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let g=d,x=f;g<x;g++){const m=l.getX(g);Ma.fromBufferAttribute(u,m),Fl(Ma,m,c,i,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,x=f;g<x;g++)Ma.fromBufferAttribute(u,g),Fl(Ma,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Fl(s,e,t,n,i,a,r){const o=Lo.distanceSqToPoint(s);if(o<t){const c=new L;Lo.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class nh extends Yt{constructor(e,t,n=Di,i,a,r,o=un,c=un,l,h=Ws,u=1){if(h!==Ws&&h!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,i,a,r,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ih extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class gs extends Ot{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const a=[],r=[],o=[],c=[],l=new L,h=new xe;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ae extends Ot{constructor(e=1,t=1,n=1,i=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),a=Math.floor(a);const h=[],u=[],d=[],f=[];let g=0;const x=[],m=n/2;let p=0;_(),r===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function _(){const v=new L,T=new L;let E=0;const P=(t-e)/n;for(let C=0;C<=a;C++){const M=[],w=C/a,R=w*(t-e)+e;for(let I=0;I<=i;I++){const O=I/i,G=O*c+o,W=Math.sin(G),q=Math.cos(G);T.x=R*W,T.y=-w*n+m,T.z=R*q,u.push(T.x,T.y,T.z),v.set(W,P,q).normalize(),d.push(v.x,v.y,v.z),f.push(O,1-w),M.push(g++)}x.push(M)}for(let C=0;C<i;C++)for(let M=0;M<a;M++){const w=x[M][C],R=x[M+1][C],I=x[M+1][C+1],O=x[M][C+1];(e>0||M!==0)&&(h.push(w,R,O),E+=3),(t>0||M!==a-1)&&(h.push(R,I,O),E+=3)}l.addGroup(p,E,0),p+=E}function b(v){const T=g,E=new xe,P=new L;let C=0;const M=v===!0?e:t,w=v===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;const R=g;for(let I=0;I<=i;I++){const G=I/i*c+o,W=Math.cos(G),q=Math.sin(G);P.x=M*q,P.y=m*w,P.z=M*W,u.push(P.x,P.y,P.z),d.push(0,w,0),E.x=W*.5+.5,E.y=q*.5*w+.5,f.push(E.x,E.y),g++}for(let I=0;I<i;I++){const O=T+I,G=R+I;v===!0?h.push(G,G+1,O):h.push(G+1,G,O),C+=3}l.addGroup(p,C,v===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ae(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nn extends Ae{constructor(e=1,t=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new nn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qs extends Ot{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const a=[],r=[];o(i),l(n),h(),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(a.slice(),3)),this.setAttribute("uv",new ot(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const b=new L,v=new L,T=new L;for(let E=0;E<t.length;E+=3)f(t[E+0],b),f(t[E+1],v),f(t[E+2],T),c(b,v,T,_)}function c(_,b,v,T){const E=T+1,P=[];for(let C=0;C<=E;C++){P[C]=[];const M=_.clone().lerp(v,C/E),w=b.clone().lerp(v,C/E),R=E-C;for(let I=0;I<=R;I++)I===0&&C===E?P[C][I]=M:P[C][I]=M.clone().lerp(w,I/R)}for(let C=0;C<E;C++)for(let M=0;M<2*(E-C)-1;M++){const w=Math.floor(M/2);M%2===0?(d(P[C][w+1]),d(P[C+1][w]),d(P[C][w])):(d(P[C][w+1]),d(P[C+1][w+1]),d(P[C+1][w]))}}function l(_){const b=new L;for(let v=0;v<a.length;v+=3)b.x=a[v+0],b.y=a[v+1],b.z=a[v+2],b.normalize().multiplyScalar(_),a[v+0]=b.x,a[v+1]=b.y,a[v+2]=b.z}function h(){const _=new L;for(let b=0;b<a.length;b+=3){_.x=a[b+0],_.y=a[b+1],_.z=a[b+2];const v=m(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;r.push(v,1-T)}g(),u()}function u(){for(let _=0;_<r.length;_+=6){const b=r[_+0],v=r[_+2],T=r[_+4],E=Math.max(b,v,T),P=Math.min(b,v,T);E>.9&&P<.1&&(b<.2&&(r[_+0]+=1),v<.2&&(r[_+2]+=1),T<.2&&(r[_+4]+=1))}}function d(_){a.push(_.x,_.y,_.z)}function f(_,b){const v=_*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function g(){const _=new L,b=new L,v=new L,T=new L,E=new xe,P=new xe,C=new xe;for(let M=0,w=0;M<a.length;M+=9,w+=6){_.set(a[M+0],a[M+1],a[M+2]),b.set(a[M+3],a[M+4],a[M+5]),v.set(a[M+6],a[M+7],a[M+8]),E.set(r[w+0],r[w+1]),P.set(r[w+2],r[w+3]),C.set(r[w+4],r[w+5]),T.copy(_).add(b).add(v).divideScalar(3);const R=m(T);x(E,w+0,_,R),x(P,w+2,b,R),x(C,w+4,v,R)}}function x(_,b,v,T){T<0&&_.x===1&&(r[b]=_.x-1),v.x===0&&v.z===0&&(r[b]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qs(e.vertices,e.indices,e.radius,e.details)}}class cs extends Qs{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cs(e.radius,e.detail)}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,c=a-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(a-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),o=this.getPoint(a),c=t||(r.isVector2?new xe:new L);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new L,i=[],a=[],r=[],o=new L,c=new et;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new L)}a[0]=new L,r[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ze(i[f-1].dot(i[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(o,g))}r[f].crossVectors(i[f],a[f])}if(t===!0){let f=Math.acos(Ze(a[0].dot(a[e]),-1,1));f/=e,i[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let g=1;g<=e;g++)a[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],a[g])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Zo extends On{constructor(e=0,t=0,n=1,i=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new xe){const n=t,i=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(r?a=0:a=i),this.aClockwise===!0&&!r&&(a===i?a=-i:a=a-i);const o=this.aStartAngle+e*a;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class nd extends Zo{constructor(e,t,n,i,a,r){super(e,t,n,n,i,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Jo(){let s=0,e=0,t=0,n=0;function i(a,r,o,c){s=a,e=o,t=-3*a+3*r-2*o-c,n=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){i(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,h,u){let d=(r-a)/l-(o-a)/(l+h)+(o-r)/h,f=(o-r)/h-(c-r)/(h+u)+(c-o)/u;d*=h,f*=h,i(r,o,d,f)},calc:function(a){const r=a*a,o=r*a;return s+e*a+t*r+n*o}}}const wa=new L,_r=new Jo,Mr=new Jo,wr=new Jo;class sh extends On{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){const n=t,i=this.points,a=i.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%a]:(wa.subVectors(i[0],i[1]).add(i[0]),l=wa);const u=i[o%a],d=i[(o+1)%a];if(this.closed||o+2<a?h=i[(o+2)%a]:(wa.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=wa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),_r.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),Mr.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),wr.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(_r.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Mr.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),wr.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(_r.calc(c),Mr.calc(c),wr.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ol(s,e,t,n,i){const a=(n-e)*.5,r=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+a+r)*c+(-3*t+3*n-2*a-r)*o+a*s+t}function id(s,e){const t=1-s;return t*t*e}function sd(s,e){return 2*(1-s)*s*e}function ad(s,e){return s*s*e}function Os(s,e,t,n){return id(s,e)+sd(s,t)+ad(s,n)}function rd(s,e){const t=1-s;return t*t*t*e}function od(s,e){const t=1-s;return 3*t*t*s*e}function ld(s,e){return 3*(1-s)*s*s*e}function cd(s,e){return s*s*s*e}function Bs(s,e,t,n,i){return rd(s,e)+od(s,t)+ld(s,n)+cd(s,i)}class ah extends On{constructor(e=new xe,t=new xe,n=new xe,i=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new xe){const n=t,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Bs(e,i.x,a.x,r.x,o.x),Bs(e,i.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hd extends On{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){const n=t,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Bs(e,i.x,a.x,r.x,o.x),Bs(e,i.y,a.y,r.y,o.y),Bs(e,i.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class rh extends On{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ud extends On{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class oh extends On{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){const n=t,i=this.v0,a=this.v1,r=this.v2;return n.set(Os(e,i.x,a.x,r.x),Os(e,i.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dd extends On{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,i=this.v0,a=this.v1,r=this.v2;return n.set(Os(e,i.x,a.x,r.x),Os(e,i.y,a.y,r.y),Os(e,i.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lh extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){const n=t,i=this.points,a=(i.length-1)*e,r=Math.floor(a),o=a-r,c=i[r===0?r:r-1],l=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Ol(o,c.x,l.x,h.x,u.x),Ol(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new xe().fromArray(i))}return this}}var Bl=Object.freeze({__proto__:null,ArcCurve:nd,CatmullRomCurve3:sh,CubicBezierCurve:ah,CubicBezierCurve3:hd,EllipseCurve:Zo,LineCurve:rh,LineCurve3:ud,QuadraticBezierCurve:oh,QuadraticBezierCurve3:dd,SplineCurve:lh});class fd extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let a=0;for(;a<i.length;){if(i[a]>=n){const r=i[a]-n,o=this.curves[a],c=o.getLength(),l=c===0?0:1-r/c;return o.getPointAt(l,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,a=this.curves;i<a.length;i++){const r=a[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Bl[i.type]().fromJSON(i))}return this}}class Hl extends fd{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new rh(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const a=new oh(this.currentPoint.clone(),new xe(e,t),new xe(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,a,r){const o=new ah(this.currentPoint.clone(),new xe(e,t),new xe(n,i),new xe(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new lh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,a,r){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,a,r),this}absarc(e,t,n,i,a,r){return this.absellipse(e,t,n,n,i,a,r),this}ellipse(e,t,n,i,a,r,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,a,r,o,c),this}absellipse(e,t,n,i,a,r,o,c){const l=new Zo(e,t,n,i,a,r,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ch extends Hl{constructor(e){super(e),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Hl().fromJSON(i))}return this}}function pd(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let a=hh(s,0,i,t,!0);const r=[];if(!a||a.next===a.prev)return r;let o,c,l;if(n&&(a=bd(s,e,a,t)),s.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){const f=s[d],g=s[d+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return $s(a,r,t,o,c,l,0),r}function hh(s,e,t,n,i){let a;if(i===Pd(s,e,t,n)>0)for(let r=e;r<t;r+=n)a=Vl(r/n|0,s[r],s[r+1],a);else for(let r=t-n;r>=e;r-=n)a=Vl(r/n|0,s[r],s[r+1],a);return a&&xs(a,a.next)&&(Ys(a),a=a.next),a}function Ni(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(xs(t,t.next)||At(t.prev,t,t.next)===0)){if(Ys(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $s(s,e,t,n,i,a,r){if(!s)return;!r&&a&&Sd(s,n,i,a);let o=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(a?gd(s,n,i,a):md(s)){e.push(c.i,s.i,l.i),Ys(s),s=l.next,o=l.next;continue}if(s=l,s===o){r?r===1?(s=xd(Ni(s),e),$s(s,e,t,n,i,a,2)):r===2&&vd(s,e,t,n,i,a):$s(Ni(s),e,t,n,i,a,1);break}}}function md(s){const e=s.prev,t=s,n=s.next;if(At(e,t,n)>=0)return!1;const i=e.x,a=t.x,r=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,a,r),u=Math.min(o,c,l),d=Math.max(i,a,r),f=Math.max(o,c,l);let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ns(i,o,a,c,r,l,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function gd(s,e,t,n){const i=s.prev,a=s,r=s.next;if(At(i,a,r)>=0)return!1;const o=i.x,c=a.x,l=r.x,h=i.y,u=a.y,d=r.y,f=Math.min(o,c,l),g=Math.min(h,u,d),x=Math.max(o,c,l),m=Math.max(h,u,d),p=zo(f,g,e,t,n),_=zo(x,m,e,t,n);let b=s.prevZ,v=s.nextZ;for(;b&&b.z>=p&&v&&v.z<=_;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=m&&b!==i&&b!==r&&Ns(o,h,c,u,l,d,b.x,b.y)&&At(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==r&&Ns(o,h,c,u,l,d,v.x,v.y)&&At(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=m&&b!==i&&b!==r&&Ns(o,h,c,u,l,d,b.x,b.y)&&At(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==r&&Ns(o,h,c,u,l,d,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function xd(s,e){let t=s;do{const n=t.prev,i=t.next.next;!xs(n,i)&&dh(n,t,t.next,i)&&js(n,i)&&js(i,n)&&(e.push(n.i,t.i,i.i),Ys(t),Ys(t.next),t=s=i),t=t.next}while(t!==s);return Ni(t)}function vd(s,e,t,n,i,a){let r=s;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Ad(r,o)){let c=fh(r,o);r=Ni(r,r.next),c=Ni(c,c.next),$s(r,e,t,n,i,a,0),$s(c,e,t,n,i,a,0);return}o=o.next}r=r.next}while(r!==s)}function bd(s,e,t,n){const i=[];for(let a=0,r=e.length;a<r;a++){const o=e[a]*n,c=a<r-1?e[a+1]*n:s.length,l=hh(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Td(l))}i.sort(yd);for(let a=0;a<i.length;a++)t=_d(i[a],t);return t}function yd(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function _d(s,e){const t=Md(s,e);if(!t)return e;const n=fh(t,s);return Ni(n,n.next),Ni(t,t.next)}function Md(s,e){let t=e;const n=s.x,i=s.y;let a=-1/0,r;if(xs(s,t))return t;do{if(xs(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>a&&(a=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,c=r.x,l=r.y;let h=1/0;t=r;do{if(n>=t.x&&t.x>=c&&n!==t.x&&uh(i<l?n:a,i,c,l,i<l?a:n,i,t.x,t.y)){const u=Math.abs(i-t.y)/(n-t.x);js(t,s)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&wd(r,t)))&&(r=t,h=u)}t=t.next}while(t!==o);return r}function wd(s,e){return At(s.prev,s,e.prev)<0&&At(e.next,s,s.next)<0}function Sd(s,e,t,n){let i=s;do i.z===0&&(i.z=zo(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ed(i)}function Ed(s){let e,t=1;do{let n=s,i;s=null;let a=null;for(e=0;n;){e++;let r=n,o=0;for(let l=0;l<t&&(o++,r=r.nextZ,!!r);l++);let c=t;for(;o>0||c>0&&r;)o!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,o--):(i=r,r=r.nextZ,c--),a?a.nextZ=i:s=i,i.prevZ=a,a=i;n=r}a.nextZ=null,t*=2}while(e>1);return s}function zo(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Td(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function uh(s,e,t,n,i,a,r,o){return(i-r)*(e-o)>=(s-r)*(a-o)&&(s-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(i-r)*(n-o)}function Ns(s,e,t,n,i,a,r,o){return!(s===r&&e===o)&&uh(s,e,t,n,i,a,r,o)}function Ad(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Cd(s,e)&&(js(s,e)&&js(e,s)&&Rd(s,e)&&(At(s.prev,s,e.prev)||At(s,e.prev,e))||xs(s,e)&&At(s.prev,s,s.next)>0&&At(e.prev,e,e.next)>0)}function At(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function xs(s,e){return s.x===e.x&&s.y===e.y}function dh(s,e,t,n){const i=Ea(At(s,e,t)),a=Ea(At(s,e,n)),r=Ea(At(t,n,s)),o=Ea(At(t,n,e));return!!(i!==a&&r!==o||i===0&&Sa(s,t,e)||a===0&&Sa(s,n,e)||r===0&&Sa(t,s,n)||o===0&&Sa(t,e,n))}function Sa(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ea(s){return s>0?1:s<0?-1:0}function Cd(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&dh(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function js(s,e){return At(s.prev,s,s.next)<0?At(s,e,s.next)>=0&&At(s,s.prev,e)>=0:At(s,e,s.prev)<0||At(s,s.next,e)<0}function Rd(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,a=(s.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&i<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function fh(s,e){const t=Io(s.i,s.x,s.y),n=Io(e.i,e.x,e.y),i=s.next,a=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Vl(s,e,t,n){const i=Io(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ys(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Io(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pd(s,e,t,n){let i=0;for(let a=e,r=t-n;a<t;a+=n)i+=(s[r]-s[a])*(s[a+1]+s[r+1]),r=a;return i}class kd{static triangulate(e,t,n=2){return pd(e,t,n)}}class Hs{static area(e){const t=e.length;let n=0;for(let i=t-1,a=0;a<t;i=a++)n+=e[i].x*e[a].y-e[a].x*e[i].y;return n*.5}static isClockWise(e){return Hs.area(e)<0}static triangulateShape(e,t){const n=[],i=[],a=[];Gl(e),Wl(n,e);let r=e.length;t.forEach(Gl);for(let c=0;c<t.length;c++)i.push(r),r+=t[c].length,Wl(n,t[c]);const o=kd.triangulate(n,i);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}}function Gl(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Wl(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Bt extends Qs{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Bt(e.radius,e.detail)}}class Fi extends Qs{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fi(e.radius,e.detail)}}class Fn extends Ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const a=e/2,r=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const _=p*d-r;for(let b=0;b<l;b++){const v=b*u-a;g.push(v,-_,0),x.push(0,0,1),m.push(b/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){const b=_+l*p,v=_+l*(p+1),T=_+1+l*(p+1),E=_+1+l*p;f.push(b,v,E),f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.width,e.height,e.widthSegments,e.heightSegments)}}class dn extends Ot{constructor(e=.5,t=1,n=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let u=e;const d=(t-e)/i,f=new L,g=new xe;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const p=a+m/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){const m=x*(n+1);for(let p=0;p<n;p++){const _=p+m,b=_,v=_+n+1,T=_+n+2,E=_+1;o.push(b,v,E),o.push(v,T,E)}}this.setIndex(o),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Qo extends Ot{constructor(e=new ch([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],a=[],r=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ot(i,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(r,2));function l(h){const u=i.length/3,d=h.extractPoints(t);let f=d.shape;const g=d.holes;Hs.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const _=g[m];Hs.isClockWise(_)===!0&&(g[m]=_.reverse())}const x=Hs.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const _=g[m];f=f.concat(_)}for(let m=0,p=f.length;m<p;m++){const _=f[m];i.push(_.x,_.y,0),a.push(0,0,1),r.push(_.x,_.y)}for(let m=0,p=x.length;m<p;m++){const _=x[m],b=_[0]+u,v=_[1]+u,T=_[2]+u;n.push(b,v,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Ld(t,e)}static fromJSON(e,t){const n=[];for(let i=0,a=e.shapes.length;i<a;i++){const r=t[e.shapes[i]];n.push(r)}return new Qo(n,e.curveSegments)}}function Ld(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class Ms extends Ot{constructor(e=1,t=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const h=[],u=new L,d=new L,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const _=[],b=p/n;let v=0;p===0&&r===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){const E=T/t;u.x=-e*Math.cos(i+E*a)*Math.sin(r+b*o),u.y=e*Math.cos(r+b*o),u.z=e*Math.sin(i+E*a)*Math.sin(r+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+v,1-b),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const b=h[p][_+1],v=h[p][_],T=h[p+1][_],E=h[p+1][_+1];(p!==0||r>0)&&f.push(b,v,E),(p!==n-1||c<Math.PI)&&f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class el extends Ot{constructor(e=1,t=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],c=[],l=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const x=g/i*a,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const x=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,_=(i+1)*f+g;r.push(x,m,_),r.push(m,p,_)}this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new el(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class bn extends _s{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zd extends _s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Id extends _s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Xa extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Dd extends Xa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Sr=new et,ql=new L,Xl=new L;class ph{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ko,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ql.setFromMatrixPosition(e.matrixWorld),t.position.copy(ql),Xl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xl),t.updateMatrixWorld(),Sr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sr,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const $l=new et,Ls=new L,Er=new L;class Ud extends ph{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Ls.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ls),Er.copy(n.position),Er.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Er),n.updateMatrixWorld(),i.makeTranslation(-Ls.x,-Ls.y,-Ls.z),$l.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($l,n.coordinateSystem,n.reversedDepth)}}class tl extends Xa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ud}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class nl extends Qc{constructor(e=-1,t=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Nd extends ph{constructor(){super(new nl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fd extends Xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Nd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Od extends Xa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Bd extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function jl(s,e,t,n){const i=Hd(n);switch(t){case Bc:return s*e;case Wo:return s*e/i.components*i.byteLength;case qo:return s*e/i.components*i.byteLength;case Vc:return s*e*2/i.components*i.byteLength;case Xo:return s*e*2/i.components*i.byteLength;case Hc:return s*e*3/i.components*i.byteLength;case Cn:return s*e*4/i.components*i.byteLength;case $o:return s*e*4/i.components*i.byteLength;case Ua:case Na:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fa:case Oa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case io:case ao:return Math.max(s,16)*Math.max(e,8)/4;case no:case so:return Math.max(s,8)*Math.max(e,8)/2;case ro:case oo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case lo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case uo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case fo:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case po:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case mo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case go:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case xo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case vo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case bo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case yo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case _o:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case wo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case So:case Eo:case To:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ao:case Co:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ro:case Po:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hd(s){switch(s){case Nn:case Uc:return{byteLength:1,components:1};case Vs:case Nc:case Js:return{byteLength:2,components:1};case Vo:case Go:return{byteLength:2,components:4};case Di:case Ho:case In:return{byteLength:4,components:1};case Fc:case Oc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oo);function mh(){let s=null,e=!1,t=null,n=null;function i(a,r){t(a,r),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function Vd(s){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:a,update:r}}var Gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wd=`#ifdef USE_ALPHAHASH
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
#endif`,qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yd=`#ifdef USE_AOMAP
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
#endif`,Kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zd=`#ifdef USE_BATCHING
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
#endif`,Jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nf=`#ifdef USE_IRIDESCENCE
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
#endif`,sf=`#ifdef USE_BUMPMAP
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ff=`#define PI 3.141592653589793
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
} // validated`,pf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mf=`vec3 transformedNormal = objectNormal;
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
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",_f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mf=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kf=`#ifdef USE_GRADIENTMAP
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
}`,Lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Df=`uniform bool receiveShadow;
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
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hf=`PhysicalMaterial material;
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
#endif`,Vf=`struct PhysicalMaterial {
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
}`,Gf=`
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
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qf=`#if defined( USE_POINTS_UV )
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
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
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
#endif`,rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dp=`#ifdef USE_NORMALMAP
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
#endif`,fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cp=`float getShadowMask() {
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
}`,Rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Np=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`#include <common>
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
}`,Kp=`#if DEPTH_PACKING == 3200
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
}`,Zp=`#define DISTANCE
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
}`,Jp=`#define DISTANCE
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,a0=`#define LAMBERT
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
}`,r0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,h0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,f0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,x0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,y0=`uniform vec3 color;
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
}`,_0=`uniform float rotation;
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
}`,M0=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Gd,alphahash_pars_fragment:Wd,alphamap_fragment:qd,alphamap_pars_fragment:Xd,alphatest_fragment:$d,alphatest_pars_fragment:jd,aomap_fragment:Yd,aomap_pars_fragment:Kd,batching_pars_vertex:Zd,batching_vertex:Jd,begin_vertex:Qd,beginnormal_vertex:ef,bsdfs:tf,iridescence_fragment:nf,bumpmap_pars_fragment:sf,clipping_planes_fragment:af,clipping_planes_pars_fragment:rf,clipping_planes_pars_vertex:of,clipping_planes_vertex:lf,color_fragment:cf,color_pars_fragment:hf,color_pars_vertex:uf,color_vertex:df,common:ff,cube_uv_reflection_fragment:pf,defaultnormal_vertex:mf,displacementmap_pars_vertex:gf,displacementmap_vertex:xf,emissivemap_fragment:vf,emissivemap_pars_fragment:bf,colorspace_fragment:yf,colorspace_pars_fragment:_f,envmap_fragment:Mf,envmap_common_pars_fragment:wf,envmap_pars_fragment:Sf,envmap_pars_vertex:Ef,envmap_physical_pars_fragment:Uf,envmap_vertex:Tf,fog_vertex:Af,fog_pars_vertex:Cf,fog_fragment:Rf,fog_pars_fragment:Pf,gradientmap_pars_fragment:kf,lightmap_pars_fragment:Lf,lights_lambert_fragment:zf,lights_lambert_pars_fragment:If,lights_pars_begin:Df,lights_toon_fragment:Nf,lights_toon_pars_fragment:Ff,lights_phong_fragment:Of,lights_phong_pars_fragment:Bf,lights_physical_fragment:Hf,lights_physical_pars_fragment:Vf,lights_fragment_begin:Gf,lights_fragment_maps:Wf,lights_fragment_end:qf,logdepthbuf_fragment:Xf,logdepthbuf_pars_fragment:$f,logdepthbuf_pars_vertex:jf,logdepthbuf_vertex:Yf,map_fragment:Kf,map_pars_fragment:Zf,map_particle_fragment:Jf,map_particle_pars_fragment:Qf,metalnessmap_fragment:ep,metalnessmap_pars_fragment:tp,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:sp,morphtarget_pars_vertex:ap,morphtarget_vertex:rp,normal_fragment_begin:op,normal_fragment_maps:lp,normal_pars_fragment:cp,normal_pars_vertex:hp,normal_vertex:up,normalmap_pars_fragment:dp,clearcoat_normal_fragment_begin:fp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:xp,packing:vp,premultiplied_alpha_fragment:bp,project_vertex:yp,dithering_fragment:_p,dithering_pars_fragment:Mp,roughnessmap_fragment:wp,roughnessmap_pars_fragment:Sp,shadowmap_pars_fragment:Ep,shadowmap_pars_vertex:Tp,shadowmap_vertex:Ap,shadowmask_pars_fragment:Cp,skinbase_vertex:Rp,skinning_pars_vertex:Pp,skinning_vertex:kp,skinnormal_vertex:Lp,specularmap_fragment:zp,specularmap_pars_fragment:Ip,tonemapping_fragment:Dp,tonemapping_pars_fragment:Up,transmission_fragment:Np,transmission_pars_fragment:Fp,uv_pars_fragment:Op,uv_pars_vertex:Bp,uv_vertex:Hp,worldpos_vertex:Vp,background_vert:Gp,background_frag:Wp,backgroundCube_vert:qp,backgroundCube_frag:Xp,cube_vert:$p,cube_frag:jp,depth_vert:Yp,depth_frag:Kp,distanceRGBA_vert:Zp,distanceRGBA_frag:Jp,equirect_vert:Qp,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:a0,meshlambert_frag:r0,meshmatcap_vert:o0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:h0,meshphong_vert:u0,meshphong_frag:d0,meshphysical_vert:f0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:x0,points_frag:v0,shadow_vert:b0,shadow_frag:y0,sprite_vert:_0,sprite_frag:M0},ce={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},kn={basic:{uniforms:$t([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:$t([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new me(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:$t([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:$t([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:$t([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new me(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:$t([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:$t([ce.points,ce.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:$t([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:$t([ce.common,ce.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:$t([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:$t([ce.sprite,ce.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:$t([ce.common,ce.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:$t([ce.lights,ce.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};kn.physical={uniforms:$t([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Ta={r:0,b:0,g:0},bi=new _n,w0=new et;function S0(s,e,t,n,i,a,r){const o=new me(0);let c=a===!0?0:1,l,h,u=null,d=0,f=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function x(b){let v=!1;const T=g(b);T===null?p(o,c):T&&T.isColor&&(p(T,1),v=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,v){const T=g(v);T&&(T.isCubeTexture||T.mapping===qa)?(h===void 0&&(h=new ue(new ve(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:ms(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),bi.copy(v.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(w0.makeRotationFromEuler(bi)),h.material.toneMapped=nt.getTransfer(T.colorSpace)!==ct,(u!==T||d!==T.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ue(new Fn(2,2),new Mn({name:"BackgroundMaterial",uniforms:ms(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=nt.getTransfer(T.colorSpace)!==ct,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,v){b.getRGB(Ta,Jc(s)),n.buffers.color.setClear(Ta.r,Ta.g,Ta.b,v,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:x,addToRenderList:m,dispose:_}}function E0(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let a=i,r=!1;function o(w,R,I,O,G){let W=!1;const q=u(O,I,R);a!==q&&(a=q,l(a.object)),W=f(w,O,I,G),W&&g(w,O,I,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,v(w,R,I,O),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,R,I){const O=I.wireframe===!0;let G=n[w.id];G===void 0&&(G={},n[w.id]=G);let W=G[R.id];W===void 0&&(W={},G[R.id]=W);let q=W[O];return q===void 0&&(q=d(c()),W[O]=q),q}function d(w){const R=[],I=[],O=[];for(let G=0;G<t;G++)R[G]=0,I[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:O,object:w,attributes:{},index:null}}function f(w,R,I,O){const G=a.attributes,W=R.attributes;let q=0;const K=I.getAttributes();for(const V in K)if(K[V].location>=0){const de=G[V];let ke=W[V];if(ke===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(ke=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(ke=w.instanceColor)),de===void 0||de.attribute!==ke||ke&&de.data!==ke.data)return!0;q++}return a.attributesNum!==q||a.index!==O}function g(w,R,I,O){const G={},W=R.attributes;let q=0;const K=I.getAttributes();for(const V in K)if(K[V].location>=0){let de=W[V];de===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(de=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(de=w.instanceColor));const ke={};ke.attribute=de,de&&de.data&&(ke.data=de.data),G[V]=ke,q++}a.attributes=G,a.attributesNum=q,a.index=O}function x(){const w=a.newAttributes;for(let R=0,I=w.length;R<I;R++)w[R]=0}function m(w){p(w,0)}function p(w,R){const I=a.newAttributes,O=a.enabledAttributes,G=a.attributeDivisors;I[w]=1,O[w]===0&&(s.enableVertexAttribArray(w),O[w]=1),G[w]!==R&&(s.vertexAttribDivisor(w,R),G[w]=R)}function _(){const w=a.newAttributes,R=a.enabledAttributes;for(let I=0,O=R.length;I<O;I++)R[I]!==w[I]&&(s.disableVertexAttribArray(I),R[I]=0)}function b(w,R,I,O,G,W,q){q===!0?s.vertexAttribIPointer(w,R,I,G,W):s.vertexAttribPointer(w,R,I,O,G,W)}function v(w,R,I,O){x();const G=O.attributes,W=I.getAttributes(),q=R.defaultAttributeValues;for(const K in W){const V=W[K];if(V.location>=0){let re=G[K];if(re===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(re=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(re=w.instanceColor)),re!==void 0){const de=re.normalized,ke=re.itemSize,Ke=e.get(re);if(Ke===void 0)continue;const pt=Ke.buffer,yt=Ke.type,st=Ke.bytesPerElement,j=yt===s.INT||yt===s.UNSIGNED_INT||re.gpuType===Ho;if(re.isInterleavedBufferAttribute){const Q=re.data,_e=Q.stride,Ve=re.offset;if(Q.isInstancedInterleavedBuffer){for(let ze=0;ze<V.locationSize;ze++)p(V.location+ze,Q.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ze=0;ze<V.locationSize;ze++)m(V.location+ze);s.bindBuffer(s.ARRAY_BUFFER,pt);for(let ze=0;ze<V.locationSize;ze++)b(V.location+ze,ke/V.locationSize,yt,de,_e*st,(Ve+ke/V.locationSize*ze)*st,j)}else{if(re.isInstancedBufferAttribute){for(let Q=0;Q<V.locationSize;Q++)p(V.location+Q,re.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Q=0;Q<V.locationSize;Q++)m(V.location+Q);s.bindBuffer(s.ARRAY_BUFFER,pt);for(let Q=0;Q<V.locationSize;Q++)b(V.location+Q,ke/V.locationSize,yt,de,ke*st,ke/V.locationSize*Q*st,j)}}else if(q!==void 0){const de=q[K];if(de!==void 0)switch(de.length){case 2:s.vertexAttrib2fv(V.location,de);break;case 3:s.vertexAttrib3fv(V.location,de);break;case 4:s.vertexAttrib4fv(V.location,de);break;default:s.vertexAttrib1fv(V.location,de)}}}}_()}function T(){C();for(const w in n){const R=n[w];for(const I in R){const O=R[I];for(const G in O)h(O[G].object),delete O[G];delete R[I]}delete n[w]}}function E(w){if(n[w.id]===void 0)return;const R=n[w.id];for(const I in R){const O=R[I];for(const G in O)h(O[G].object),delete O[G];delete R[I]}delete n[w.id]}function P(w){for(const R in n){const I=n[R];if(I[w.id]===void 0)continue;const O=I[w.id];for(const G in O)h(O[G].object),delete O[G];delete I[w.id]}}function C(){M(),r=!0,a!==i&&(a=i,l(a.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function T0(s,e,t){let n;function i(l){n=l}function a(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function r(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function A0(s,e,t,n){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(P){return!(P!==Cn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const C=P===Js&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Nn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==In&&!C)}function c(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:T,maxSamples:E}}function C0(s){const e=this;let t=null,n=0,i=!1,a=!1;const r=new Ei,o=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||a&&!m)a?h(null):l();else{const _=a?0:n,b=_*4;let v=p.clippingState||null;c.value=v,v=h(g,d,b,f);for(let T=0;T!==b;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=f;b!==x;++b,v+=4)r.copy(u[b]).applyMatrix4(_,o),r.normal.toArray(m,v),m[v+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function R0(s){let e=new WeakMap;function t(r,o){return o===Jr?r.mapping=ds:o===Qr&&(r.mapping=fs),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Jr||o===Qr)if(e.has(r)){const c=e.get(r).texture;return t(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Xu(c.height);return l.fromEquirectangularTexture(s,r),e.set(r,l),r.addEventListener("dispose",i),t(l.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}const rs=4,Yl=[.125,.215,.35,.446,.526,.582],Ci=20,Tr=new nl,Kl=new me;let Ar=null,Cr=0,Rr=0,Pr=!1;const Ti=(1+Math.sqrt(5))/2,ts=1/Ti,Zl=[new L(-Ti,ts,0),new L(Ti,ts,0),new L(-ts,0,Ti),new L(ts,0,Ti),new L(0,Ti,-ts),new L(0,Ti,ts),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],P0=new L;class Jl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,a={}){const{size:r=256,position:o=P0}=a;Ar=this._renderer.getRenderTarget(),Cr=this._renderer.getActiveCubeFace(),Rr=this._renderer.getActiveMipmapLevel(),Pr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ar,Cr,Rr),this._renderer.xr.enabled=Pr,e.scissorTest=!1,Aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ar=this._renderer.getRenderTarget(),Cr=this._renderer.getActiveCubeFace(),Rr=this._renderer.getActiveMipmapLevel(),Pr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:Js,format:Cn,colorSpace:ps,depthBuffer:!1},i=Ql(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ql(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k0(a)),this._blurMaterial=L0(a,e,t)}return i}_compileMaterial(e){const t=new ue(this._lodPlanes[0],e);this._renderer.compile(t,Tr)}_sceneToCubeUV(e,t,n,i,a){const c=new xn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Kl),u.toneMapping=ui,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const x=new bt({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),m=new ue(new ve,x);let p=!1;const _=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(Kl),p=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(c.up.set(0,l[b],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+h[b],a.y,a.z)):v===1?(c.up.set(0,0,l[b]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+h[b],a.z)):(c.up.set(0,l[b],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+h[b]));const T=this._cubeSize;Aa(i,v*T,b>2?T:0,T,T),u.setRenderTarget(i),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ds||e.mapping===fs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=tc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ec());const a=i?this._cubemapMaterial:this._equirectMaterial,r=new ue(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const c=this._cubeSize;Aa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,Tr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Zl[(i-a-1)%Zl.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",a),this._halfBlur(r,e,n,n,i,"longitudinal",a)}_halfBlur(e,t,n,i,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ue(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Ci-1),x=a/g,m=isFinite(a)?1+Math.floor(h*x):Ci;m>Ci&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ci}`);const p=[];let _=0;for(let P=0;P<Ci;++P){const C=P/x,M=Math.exp(-C*C/2);p.push(M),P===0?_+=M:P<m&&(_+=2*M)}for(let P=0;P<p.length;P++)p[P]=p[P]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const v=this._sizeLods[i],T=3*v*(i>b-rs?i-b+rs:0),E=4*(this._cubeSize-v);Aa(t,T,E,3*v,2*v),c.setRenderTarget(t),c.render(u,Tr)}}function k0(s){const e=[],t=[],n=[];let i=s;const a=s-rs+1+Yl.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);t.push(o);let c=1/o;r>s-rs?c=Yl[r-s+rs-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*f),b=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let E=0;E<f;E++){const P=E%3*2/3-1,C=E>2?0:-1,M=[P,C,0,P+2/3,C,0,P+2/3,C+1,0,P,C,0,P+2/3,C+1,0,P,C+1,0];_.set(M,x*g*E),b.set(d,m*g*E);const w=[E,E,E,E,E,E];v.set(w,p*g*E)}const T=new Ot;T.setAttribute("position",new qt(_,x)),T.setAttribute("uv",new qt(b,m)),T.setAttribute("faceIndex",new qt(v,p)),e.push(T),i>rs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ql(s,e,t){const n=new Ui(s,e,t);return n.texture.mapping=qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Aa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function L0(s,e,t){const n=new Float32Array(Ci),i=new L(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:il(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function ec(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function tc(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function il(){return`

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
	`}function z0(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Jr||c===Qr,h=c===ds||c===fs;if(l||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Jl(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Jl(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function I0(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Xs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function D0(s,e,t,n){const i={},a=new WeakMap;function r(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=a.get(d);f&&(e.remove(f),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const _=f.array;x=f.version;for(let b=0,v=_.length;b<v;b+=3){const T=_[b+0],E=_[b+1],P=_[b+2];d.push(T,E,E,P,P,T)}}else if(g!==void 0){const _=g.array;x=g.version;for(let b=0,v=_.length/3-1;b<v;b+=3){const T=b+0,E=b+1,P=b+2;d.push(T,E,E,P,P,T)}}else return;const m=new(qc(d)?Zc:Kc)(d,1);m.version=x;const p=a.get(u);p&&e.remove(p),a.set(u,m)}function h(u){const d=a.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return a.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function U0(s,e,t){let n;function i(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function c(d,f){s.drawElements(n,f,a,d*r),t.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,a,d*r,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/r,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,a,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*x[_];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function N0(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=o*(a/3);break;case s.LINES:t.lines+=o*(a/2);break;case s.LINE_STRIP:t.lines+=o*(a-1);break;case s.LINE_LOOP:t.lines+=o*a;break;case s.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function F0(s,e,t){const n=new WeakMap,i=new ut;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let w=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",w)};var f=w;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),m===!0&&(v=3);let T=o.attributes.position.count*v,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const P=new Float32Array(T*E*4*u),C=new Xc(P,T,E,u);C.type=In,C.needsUpdate=!0;const M=v*4;for(let R=0;R<u;R++){const I=p[R],O=_[R],G=b[R],W=T*E*4*R;for(let q=0;q<I.count;q++){const K=q*M;g===!0&&(i.fromBufferAttribute(I,q),P[W+K+0]=i.x,P[W+K+1]=i.y,P[W+K+2]=i.z,P[W+K+3]=0),x===!0&&(i.fromBufferAttribute(O,q),P[W+K+4]=i.x,P[W+K+5]=i.y,P[W+K+6]=i.z,P[W+K+7]=0),m===!0&&(i.fromBufferAttribute(G,q),P[W+K+8]=i.x,P[W+K+9]=i.y,P[W+K+10]=i.z,P[W+K+11]=G.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new xe(T,E)},n.set(o,d),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",x),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:a}}function O0(s,e,t,n){let i=new WeakMap;function a(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function r(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:r}}const gh=new Yt,nc=new nh(1,1),xh=new Xc,vh=new Ru,bh=new eh,ic=[],sc=[],ac=new Float32Array(16),rc=new Float32Array(9),oc=new Float32Array(4);function ws(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let a=ic[i];if(a===void 0&&(a=new Float32Array(i),ic[i]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,s[r].toArray(a,o)}return a}function It(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function $a(s,e){let t=sc[e];t===void 0&&(t=new Int32Array(e),sc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function B0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function H0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2fv(this.addr,e),Dt(t,e)}}function V0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;s.uniform3fv(this.addr,e),Dt(t,e)}}function G0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4fv(this.addr,e),Dt(t,e)}}function W0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;oc.set(n),s.uniformMatrix2fv(this.addr,!1,oc),Dt(t,n)}}function q0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;rc.set(n),s.uniformMatrix3fv(this.addr,!1,rc),Dt(t,n)}}function X0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;ac.set(n),s.uniformMatrix4fv(this.addr,!1,ac),Dt(t,n)}}function $0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function j0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2iv(this.addr,e),Dt(t,e)}}function Y0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3iv(this.addr,e),Dt(t,e)}}function K0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4iv(this.addr,e),Dt(t,e)}}function Z0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function J0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2uiv(this.addr,e),Dt(t,e)}}function Q0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3uiv(this.addr,e),Dt(t,e)}}function em(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4uiv(this.addr,e),Dt(t,e)}}function tm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(nc.compareFunction=Wc,a=nc):a=gh,t.setTexture2D(e||a,i)}function nm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||vh,i)}function im(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||bh,i)}function sm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||xh,i)}function am(s){switch(s){case 5126:return B0;case 35664:return H0;case 35665:return V0;case 35666:return G0;case 35674:return W0;case 35675:return q0;case 35676:return X0;case 5124:case 35670:return $0;case 35667:case 35671:return j0;case 35668:case 35672:return Y0;case 35669:case 35673:return K0;case 5125:return Z0;case 36294:return J0;case 36295:return Q0;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return tm;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return sm}}function rm(s,e){s.uniform1fv(this.addr,e)}function om(s,e){const t=ws(e,this.size,2);s.uniform2fv(this.addr,t)}function lm(s,e){const t=ws(e,this.size,3);s.uniform3fv(this.addr,t)}function cm(s,e){const t=ws(e,this.size,4);s.uniform4fv(this.addr,t)}function hm(s,e){const t=ws(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function um(s,e){const t=ws(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function dm(s,e){const t=ws(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function fm(s,e){s.uniform1iv(this.addr,e)}function pm(s,e){s.uniform2iv(this.addr,e)}function mm(s,e){s.uniform3iv(this.addr,e)}function gm(s,e){s.uniform4iv(this.addr,e)}function xm(s,e){s.uniform1uiv(this.addr,e)}function vm(s,e){s.uniform2uiv(this.addr,e)}function bm(s,e){s.uniform3uiv(this.addr,e)}function ym(s,e){s.uniform4uiv(this.addr,e)}function _m(s,e,t){const n=this.cache,i=e.length,a=$a(t,i);It(n,a)||(s.uniform1iv(this.addr,a),Dt(n,a));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||gh,a[r])}function Mm(s,e,t){const n=this.cache,i=e.length,a=$a(t,i);It(n,a)||(s.uniform1iv(this.addr,a),Dt(n,a));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||vh,a[r])}function wm(s,e,t){const n=this.cache,i=e.length,a=$a(t,i);It(n,a)||(s.uniform1iv(this.addr,a),Dt(n,a));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||bh,a[r])}function Sm(s,e,t){const n=this.cache,i=e.length,a=$a(t,i);It(n,a)||(s.uniform1iv(this.addr,a),Dt(n,a));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||xh,a[r])}function Em(s){switch(s){case 5126:return rm;case 35664:return om;case 35665:return lm;case 35666:return cm;case 35674:return hm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return xm;case 36294:return vm;case 36295:return bm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Sm}}class Tm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=am(t.type)}}class Am{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Em(t.type)}}class Cm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(e,t[o.id],n)}}}const kr=/(\w+)(\])?(\[|\.)?/g;function lc(s,e){s.seq.push(e),s.map[e.id]=e}function Rm(s,e,t){const n=s.name,i=n.length;for(kr.lastIndex=0;;){const a=kr.exec(n),r=kr.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===i){lc(t,l===void 0?new Tm(o,s,e):new Am(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Cm(o),lc(t,u)),t=u}}}class Ba{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=e.getActiveUniform(t,i),r=e.getUniformLocation(t,a.name);Rm(a,r,this)}}setValue(e,t,n,i){const a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,r=t.length;a!==r;++a){const o=t[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,a=e.length;i!==a;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function cc(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Pm=37297;let km=0;function Lm(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const hc=new $e;function zm(s){nt._getMatrix(hc,nt.workingColorSpace,s);const e=`mat3( ${hc.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(s)){case Va:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function uc(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Lm(s.getShaderSource(e),o)}else return a}function Im(s,e){const t=zm(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Dm(s,e){let t;switch(e){case su:t="Linear";break;case au:t="Reinhard";break;case ru:t="Cineon";break;case Ic:t="ACESFilmic";break;case lu:t="AgX";break;case cu:t="Neutral";break;case ou:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ca=new L;function Um(){nt.getLuminanceCoefficients(Ca);const s=Ca.x.toFixed(4),e=Ca.y.toFixed(4),t=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function Fm(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Om(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(e,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:s.getAttribLocation(e,r),locationSize:o}}return t}function Fs(s){return s!==""}function dc(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Bm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Do(s){return s.replace(Bm,Vm)}const Hm=new Map;function Vm(s,e){let t=Ye[e];if(t===void 0){const n=Hm.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Do(t)}const Gm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pc(s){return s.replace(Gm,Wm)}function Wm(s,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function mc(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function qm(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Bo?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Lc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===$n&&(e="SHADOWMAP_TYPE_VSM"),e}function Xm(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ds:case fs:e="ENVMAP_TYPE_CUBE";break;case qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $m(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===fs&&(e="ENVMAP_MODE_REFRACTION"),e}function jm(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case zc:e="ENVMAP_BLENDING_MULTIPLY";break;case nu:e="ENVMAP_BLENDING_MIX";break;case iu:e="ENVMAP_BLENDING_ADD";break}return e}function Ym(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Km(s,e,t,n){const i=s.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=qm(t),l=Xm(t),h=$m(t),u=jm(t),d=Ym(t),f=Nm(t),g=Fm(a),x=i.createProgram();let m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fs).join(`
`),p.length>0&&(p+=`
`)):(m=[mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),p=[mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ui?Dm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Im("linearToOutputTexel",t.outputColorSpace),Um(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fs).join(`
`)),r=Do(r),r=dc(r,t),r=fc(r,t),o=Do(o),o=dc(o,t),o=fc(o,t),r=pc(r),o=pc(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=_+m+r,v=_+p+o,T=cc(i,i.VERTEX_SHADER,b),E=cc(i,i.FRAGMENT_SHADER,v);i.attachShader(x,T),i.attachShader(x,E),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function P(R){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(x)||"",O=i.getShaderInfoLog(T)||"",G=i.getShaderInfoLog(E)||"",W=I.trim(),q=O.trim(),K=G.trim();let V=!0,re=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,T,E);else{const de=uc(i,T,"vertex"),ke=uc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+de+`
`+ke)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(q===""||K==="")&&(re=!1);re&&(R.diagnostics={runnable:V,programLog:W,vertexShader:{log:q,prefix:m},fragmentShader:{log:K,prefix:p}})}i.deleteShader(T),i.deleteShader(E),C=new Ba(i,x),M=Om(i,x)}let C;this.getUniforms=function(){return C===void 0&&P(this),C};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,Pm)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=km++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}let Zm=0;class Jm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Qm(e),t.set(e,n)),n}}class Qm{constructor(e){this.id=Zm++,this.code=e,this.usedTimes=0}}function eg(s,e,t,n,i,a,r){const o=new jc,c=new Jm,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,w,R,I,O){const G=I.fog,W=O.geometry,q=M.isMeshStandardMaterial?I.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||q),V=K&&K.mapping===qa?K.image.height:null,re=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const de=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ke=de!==void 0?de.length:0;let Ke=0;W.morphAttributes.position!==void 0&&(Ke=1),W.morphAttributes.normal!==void 0&&(Ke=2),W.morphAttributes.color!==void 0&&(Ke=3);let pt,yt,st,j;if(re){const at=kn[re];pt=at.vertexShader,yt=at.fragmentShader}else pt=M.vertexShader,yt=M.fragmentShader,c.update(M),st=c.getVertexShaderID(M),j=c.getFragmentShaderID(M);const Q=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),Ve=O.isInstancedMesh===!0,ze=O.isBatchedMesh===!0,Qe=!!M.map,Ht=!!M.matcap,k=!!K,_t=!!M.aoMap,We=!!M.lightMap,Be=!!M.bumpMap,Ee=!!M.normalMap,Mt=!!M.displacementMap,Te=!!M.emissiveMap,je=!!M.metalnessMap,Ut=!!M.roughnessMap,Pt=M.anisotropy>0,A=M.clearcoat>0,y=M.dispersion>0,F=M.iridescence>0,$=M.sheen>0,J=M.transmission>0,X=Pt&&!!M.anisotropyMap,Le=A&&!!M.clearcoatMap,se=A&&!!M.clearcoatNormalMap,Ce=A&&!!M.clearcoatRoughnessMap,Re=F&&!!M.iridescenceMap,ne=F&&!!M.iridescenceThicknessMap,pe=$&&!!M.sheenColorMap,Oe=$&&!!M.sheenRoughnessMap,Pe=!!M.specularMap,he=!!M.specularColorMap,Xe=!!M.specularIntensityMap,z=J&&!!M.transmissionMap,ie=J&&!!M.thicknessMap,oe=!!M.gradientMap,be=!!M.alphaMap,ee=M.alphaTest>0,Y=!!M.alphaHash,we=!!M.extensions;let Ge=ui;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ge=s.toneMapping);const mt={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:pt,fragmentShader:yt,defines:M.defines,customVertexShaderID:st,customFragmentShaderID:j,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ze,batchingColor:ze&&O._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&O.instanceColor!==null,instancingMorph:Ve&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ps,alphaToCoverage:!!M.alphaToCoverage,map:Qe,matcap:Ht,envMap:k,envMapMode:k&&K.mapping,envMapCubeUVHeight:V,aoMap:_t,lightMap:We,bumpMap:Be,normalMap:Ee,displacementMap:d&&Mt,emissiveMap:Te,normalMapObjectSpace:Ee&&M.normalMapType===fu,normalMapTangentSpace:Ee&&M.normalMapType===Gc,metalnessMap:je,roughnessMap:Ut,anisotropy:Pt,anisotropyMap:X,clearcoat:A,clearcoatMap:Le,clearcoatNormalMap:se,clearcoatRoughnessMap:Ce,dispersion:y,iridescence:F,iridescenceMap:Re,iridescenceThicknessMap:ne,sheen:$,sheenColorMap:pe,sheenRoughnessMap:Oe,specularMap:Pe,specularColorMap:he,specularIntensityMap:Xe,transmission:J,transmissionMap:z,thicknessMap:ie,gradientMap:oe,opaque:M.transparent===!1&&M.blending===zi&&M.alphaToCoverage===!1,alphaMap:be,alphaTest:ee,alphaHash:Y,combine:M.combine,mapUv:Qe&&x(M.map.channel),aoMapUv:_t&&x(M.aoMap.channel),lightMapUv:We&&x(M.lightMap.channel),bumpMapUv:Be&&x(M.bumpMap.channel),normalMapUv:Ee&&x(M.normalMap.channel),displacementMapUv:Mt&&x(M.displacementMap.channel),emissiveMapUv:Te&&x(M.emissiveMap.channel),metalnessMapUv:je&&x(M.metalnessMap.channel),roughnessMapUv:Ut&&x(M.roughnessMap.channel),anisotropyMapUv:X&&x(M.anisotropyMap.channel),clearcoatMapUv:Le&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&x(M.sheenRoughnessMap.channel),specularMapUv:Pe&&x(M.specularMap.channel),specularColorMapUv:he&&x(M.specularColorMap.channel),specularIntensityMapUv:Xe&&x(M.specularIntensityMap.channel),transmissionMapUv:z&&x(M.transmissionMap.channel),thicknessMapUv:ie&&x(M.thicknessMap.channel),alphaMapUv:be&&x(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ee||Pt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(Qe||be),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:O.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ke,morphTextureStride:Ke,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Qe&&M.map.isVideoTexture===!0&&nt.getTransfer(M.map.colorSpace)===ct,decodeVideoTextureEmissive:Te&&M.emissiveMap.isVideoTexture===!0&&nt.getTransfer(M.emissiveMap.colorSpace)===ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Tt,flipSided:M.side===jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:we&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&M.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function p(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)w.push(R),w.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(_(w,M),b(w,M),w.push(s.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function _(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function b(M,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){const w=g[M.type];let R;if(w){const I=kn[w];R=Vu.clone(I.uniforms)}else R=M.uniforms;return R}function T(M,w){let R;for(let I=0,O=h.length;I<O;I++){const G=h[I];if(G.cacheKey===w){R=G,++R.usedTimes;break}}return R===void 0&&(R=new Km(s,w,M,a),h.push(R)),R}function E(M){if(--M.usedTimes===0){const w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function P(M){c.remove(M)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:C}}function tg(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,c){s.get(r)[o]=c}function a(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:a}}function ng(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function gc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function xc(){const s=[];let e=0;const t=[],n=[],i=[];function a(){e=0,t.length=0,n.length=0,i.length=0}function r(u,d,f,g,x,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,d,f,g,x,m){const p=r(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,g,x,m){const p=r(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||ng),n.length>1&&n.sort(d||gc),i.length>1&&i.sort(d||gc)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:a,push:o,unshift:c,finish:h,sort:l}}function ig(){let s=new WeakMap;function e(n,i){const a=s.get(n);let r;return a===void 0?(r=new xc,s.set(n,[r])):i>=a.length?(r=new xc,a.push(r)):r=a[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function sg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new me};break;case"SpotLight":t={position:new L,direction:new L,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function ag(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let rg=0;function og(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function lg(s){const e=new sg,t=ag(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const i=new L,a=new et,r=new et;function o(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,_=0,b=0,v=0,T=0,E=0,P=0;l.sort(og);for(let M=0,w=l.length;M<w;M++){const R=l[M],I=R.color,O=R.intensity,G=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=I.r*O,u+=I.g*O,d+=I.b*O;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],O);P++}else if(R.isDirectionalLight){const q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const K=R.shadow,V=t.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=R.shadow.matrix,_++}n.directional[f]=q,f++}else if(R.isSpotLight){const q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(I).multiplyScalar(O),q.distance=G,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[x]=q;const K=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,K.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[x]=K.matrix,R.castShadow){const V=t.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=W,v++}x++}else if(R.isRectAreaLight){const q=e.get(R);q.color.copy(I).multiplyScalar(O),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=q,m++}else if(R.isPointLight){const q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){const K=R.shadow,V=t.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=q,g++}else if(R.isHemisphereLight){const q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(O),q.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[p]=q,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==b||C.numSpotShadows!==v||C.numSpotMaps!==T||C.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=b,C.numSpotShadows=v,C.numSpotMaps=T,C.numLightProbes=P,n.version=rg++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const b=l[p];if(b.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(b.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),r.identity(),a.copy(b.matrixWorld),a.premultiply(m),r.extractRotation(a),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(b.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function vc(s){const e=new lg(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function a(h){t.push(h)}function r(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function cg(s){let e=new WeakMap;function t(i,a=0){const r=e.get(i);let o;return r===void 0?(o=new vc(s),e.set(i,[o])):a>=r.length?(o=new vc(s),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ug=`uniform sampler2D shadow_pass;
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
}`;function dg(s,e,t){let n=new Ko;const i=new xe,a=new xe,r=new ut,o=new zd({depthPacking:du}),c=new Id,l={},h=t.maxTextureSize,u={[vn]:jt,[jt]:vn,[Tt]:Tt},d=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:hg,fragmentShader:ug}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ot;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ue(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bo;let p=this.type;this.render=function(E,P,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const M=s.getRenderTarget(),w=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),I=s.state;I.setBlending(hi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const O=p!==$n&&this.type===$n,G=p===$n&&this.type!==$n;for(let W=0,q=E.length;W<q;W++){const K=E[W],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const re=V.getFrameExtents();if(i.multiply(re),a.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/re.x),i.x=a.x*re.x,V.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/re.y),i.y=a.y*re.y,V.mapSize.y=a.y)),V.map===null||O===!0||G===!0){const ke=this.type!==$n?{minFilter:un,magFilter:un}:{};V.map!==null&&V.map.dispose(),V.map=new Ui(i.x,i.y,ke),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const de=V.getViewportCount();for(let ke=0;ke<de;ke++){const Ke=V.getViewport(ke);r.set(a.x*Ke.x,a.y*Ke.y,a.x*Ke.z,a.y*Ke.w),I.viewport(r),V.updateMatrices(K,ke),n=V.getFrustum(),v(P,C,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===$n&&_(V,C),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,w,R)};function _(E,P){const C=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ui(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(P,null,C,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(P,null,C,f,x,null)}function b(E,P,C,M){let w=null;const R=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)w=R;else if(w=C.isPointLight===!0?c:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const I=w.uuid,O=P.uuid;let G=l[I];G===void 0&&(G={},l[I]=G);let W=G[O];W===void 0&&(W=w.clone(),G[O]=W,P.addEventListener("dispose",T)),w=W}if(w.visible=P.visible,w.wireframe=P.wireframe,M===$n?w.side=P.shadowSide!==null?P.shadowSide:P.side:w.side=P.shadowSide!==null?P.shadowSide:u[P.side],w.alphaMap=P.alphaMap,w.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const I=s.properties.get(w);I.light=C}return w}function v(E,P,C,M,w){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===$n)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const O=e.update(E),G=E.material;if(Array.isArray(G)){const W=O.groups;for(let q=0,K=W.length;q<K;q++){const V=W[q],re=G[V.materialIndex];if(re&&re.visible){const de=b(E,re,M,w);E.onBeforeShadow(s,E,P,C,O,de,V),s.renderBufferDirect(C,null,O,de,E,V),E.onAfterShadow(s,E,P,C,O,de,V)}}}else if(G.visible){const W=b(E,G,M,w);E.onBeforeShadow(s,E,P,C,O,W,null),s.renderBufferDirect(C,null,O,W,E,null),E.onAfterShadow(s,E,P,C,O,W,null)}}const I=E.children;for(let O=0,G=I.length;O<G;O++)v(I[O],P,C,M,w)}function T(E){E.target.removeEventListener("dispose",T);for(const C in l){const M=l[C],w=E.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}const fg={[qr]:Xr,[$r]:Kr,[jr]:Zr,[us]:Yr,[Xr]:qr,[Kr]:$r,[Zr]:jr,[Yr]:us};function pg(s,e){function t(){let z=!1;const ie=new ut;let oe=null;const be=new ut(0,0,0,0);return{setMask:function(ee){oe!==ee&&!z&&(s.colorMask(ee,ee,ee,ee),oe=ee)},setLocked:function(ee){z=ee},setClear:function(ee,Y,we,Ge,mt){mt===!0&&(ee*=Ge,Y*=Ge,we*=Ge),ie.set(ee,Y,we,Ge),be.equals(ie)===!1&&(s.clearColor(ee,Y,we,Ge),be.copy(ie))},reset:function(){z=!1,oe=null,be.set(-1,0,0,0)}}}function n(){let z=!1,ie=!1,oe=null,be=null,ee=null;return{setReversed:function(Y){if(ie!==Y){const we=e.get("EXT_clip_control");Y?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),ie=Y;const Ge=ee;ee=null,this.setClear(Ge)}},getReversed:function(){return ie},setTest:function(Y){Y?Q(s.DEPTH_TEST):_e(s.DEPTH_TEST)},setMask:function(Y){oe!==Y&&!z&&(s.depthMask(Y),oe=Y)},setFunc:function(Y){if(ie&&(Y=fg[Y]),be!==Y){switch(Y){case qr:s.depthFunc(s.NEVER);break;case Xr:s.depthFunc(s.ALWAYS);break;case $r:s.depthFunc(s.LESS);break;case us:s.depthFunc(s.LEQUAL);break;case jr:s.depthFunc(s.EQUAL);break;case Yr:s.depthFunc(s.GEQUAL);break;case Kr:s.depthFunc(s.GREATER);break;case Zr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}be=Y}},setLocked:function(Y){z=Y},setClear:function(Y){ee!==Y&&(ie&&(Y=1-Y),s.clearDepth(Y),ee=Y)},reset:function(){z=!1,oe=null,be=null,ee=null,ie=!1}}}function i(){let z=!1,ie=null,oe=null,be=null,ee=null,Y=null,we=null,Ge=null,mt=null;return{setTest:function(at){z||(at?Q(s.STENCIL_TEST):_e(s.STENCIL_TEST))},setMask:function(at){ie!==at&&!z&&(s.stencilMask(at),ie=at)},setFunc:function(at,Bn,Pn){(oe!==at||be!==Bn||ee!==Pn)&&(s.stencilFunc(at,Bn,Pn),oe=at,be=Bn,ee=Pn)},setOp:function(at,Bn,Pn){(Y!==at||we!==Bn||Ge!==Pn)&&(s.stencilOp(at,Bn,Pn),Y=at,we=Bn,Ge=Pn)},setLocked:function(at){z=at},setClear:function(at){mt!==at&&(s.clearStencil(at),mt=at)},reset:function(){z=!1,ie=null,oe=null,be=null,ee=null,Y=null,we=null,Ge=null,mt=null}}}const a=new t,r=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,b=null,v=null,T=null,E=null,P=new me(0,0,0),C=0,M=!1,w=null,R=null,I=null,O=null,G=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,K=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),q=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),q=K>=2);let re=null,de={};const ke=s.getParameter(s.SCISSOR_BOX),Ke=s.getParameter(s.VIEWPORT),pt=new ut().fromArray(ke),yt=new ut().fromArray(Ke);function st(z,ie,oe,be){const ee=new Uint8Array(4),Y=s.createTexture();s.bindTexture(z,Y),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let we=0;we<oe;we++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(ie,0,s.RGBA,1,1,be,0,s.RGBA,s.UNSIGNED_BYTE,ee):s.texImage2D(ie+we,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ee);return Y}const j={};j[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Q(s.DEPTH_TEST),r.setFunc(us),Be(!1),Ee(ul),Q(s.CULL_FACE),_t(hi);function Q(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function _e(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function Ve(z,ie){return u[z]!==ie?(s.bindFramebuffer(z,ie),u[z]=ie,z===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ie),z===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ie),!0):!1}function ze(z,ie){let oe=f,be=!1;if(z){oe=d.get(ie),oe===void 0&&(oe=[],d.set(ie,oe));const ee=z.textures;if(oe.length!==ee.length||oe[0]!==s.COLOR_ATTACHMENT0){for(let Y=0,we=ee.length;Y<we;Y++)oe[Y]=s.COLOR_ATTACHMENT0+Y;oe.length=ee.length,be=!0}}else oe[0]!==s.BACK&&(oe[0]=s.BACK,be=!0);be&&s.drawBuffers(oe)}function Qe(z){return g!==z?(s.useProgram(z),g=z,!0):!1}const Ht={[Ai]:s.FUNC_ADD,[Oh]:s.FUNC_SUBTRACT,[Bh]:s.FUNC_REVERSE_SUBTRACT};Ht[Hh]=s.MIN,Ht[Vh]=s.MAX;const k={[Gh]:s.ZERO,[Wh]:s.ONE,[qh]:s.SRC_COLOR,[Gr]:s.SRC_ALPHA,[Zh]:s.SRC_ALPHA_SATURATE,[Yh]:s.DST_COLOR,[$h]:s.DST_ALPHA,[Xh]:s.ONE_MINUS_SRC_COLOR,[Wr]:s.ONE_MINUS_SRC_ALPHA,[Kh]:s.ONE_MINUS_DST_COLOR,[jh]:s.ONE_MINUS_DST_ALPHA,[Jh]:s.CONSTANT_COLOR,[Qh]:s.ONE_MINUS_CONSTANT_COLOR,[eu]:s.CONSTANT_ALPHA,[tu]:s.ONE_MINUS_CONSTANT_ALPHA};function _t(z,ie,oe,be,ee,Y,we,Ge,mt,at){if(z===hi){x===!0&&(_e(s.BLEND),x=!1);return}if(x===!1&&(Q(s.BLEND),x=!0),z!==Fh){if(z!==m||at!==M){if((p!==Ai||v!==Ai)&&(s.blendEquation(s.FUNC_ADD),p=Ai,v=Ai),at)switch(z){case zi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yn:s.blendFunc(s.ONE,s.ONE);break;case dl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case zi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case dl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,b=null,T=null,E=null,P.set(0,0,0),C=0,m=z,M=at}return}ee=ee||ie,Y=Y||oe,we=we||be,(ie!==p||ee!==v)&&(s.blendEquationSeparate(Ht[ie],Ht[ee]),p=ie,v=ee),(oe!==_||be!==b||Y!==T||we!==E)&&(s.blendFuncSeparate(k[oe],k[be],k[Y],k[we]),_=oe,b=be,T=Y,E=we),(Ge.equals(P)===!1||mt!==C)&&(s.blendColor(Ge.r,Ge.g,Ge.b,mt),P.copy(Ge),C=mt),m=z,M=!1}function We(z,ie){z.side===Tt?_e(s.CULL_FACE):Q(s.CULL_FACE);let oe=z.side===jt;ie&&(oe=!oe),Be(oe),z.blending===zi&&z.transparent===!1?_t(hi):_t(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),a.setMask(z.colorWrite);const be=z.stencilWrite;o.setTest(be),be&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Te(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):_e(s.SAMPLE_ALPHA_TO_COVERAGE)}function Be(z){w!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),w=z)}function Ee(z){z!==Uh?(Q(s.CULL_FACE),z!==R&&(z===ul?s.cullFace(s.BACK):z===Nh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):_e(s.CULL_FACE),R=z}function Mt(z){z!==I&&(q&&s.lineWidth(z),I=z)}function Te(z,ie,oe){z?(Q(s.POLYGON_OFFSET_FILL),(O!==ie||G!==oe)&&(s.polygonOffset(ie,oe),O=ie,G=oe)):_e(s.POLYGON_OFFSET_FILL)}function je(z){z?Q(s.SCISSOR_TEST):_e(s.SCISSOR_TEST)}function Ut(z){z===void 0&&(z=s.TEXTURE0+W-1),re!==z&&(s.activeTexture(z),re=z)}function Pt(z,ie,oe){oe===void 0&&(re===null?oe=s.TEXTURE0+W-1:oe=re);let be=de[oe];be===void 0&&(be={type:void 0,texture:void 0},de[oe]=be),(be.type!==z||be.texture!==ie)&&(re!==oe&&(s.activeTexture(oe),re=oe),s.bindTexture(z,ie||j[z]),be.type=z,be.texture=ie)}function A(){const z=de[re];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function y(){try{s.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function F(){try{s.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{s.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{s.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(){try{s.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{s.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{s.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(){try{s.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ne(){try{s.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(z){pt.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),pt.copy(z))}function Oe(z){yt.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),yt.copy(z))}function Pe(z,ie){let oe=l.get(ie);oe===void 0&&(oe=new WeakMap,l.set(ie,oe));let be=oe.get(z);be===void 0&&(be=s.getUniformBlockIndex(ie,z.name),oe.set(z,be))}function he(z,ie){const be=l.get(ie).get(z);c.get(ie)!==be&&(s.uniformBlockBinding(ie,be,z.__bindingPointIndex),c.set(ie,be))}function Xe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},re=null,de={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,b=null,v=null,T=null,E=null,P=new me(0,0,0),C=0,M=!1,w=null,R=null,I=null,O=null,G=null,pt.set(0,0,s.canvas.width,s.canvas.height),yt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Q,disable:_e,bindFramebuffer:Ve,drawBuffers:ze,useProgram:Qe,setBlending:_t,setMaterial:We,setFlipSided:Be,setCullFace:Ee,setLineWidth:Mt,setPolygonOffset:Te,setScissorTest:je,activeTexture:Ut,bindTexture:Pt,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:F,texImage2D:Re,texImage3D:ne,updateUBOMapping:Pe,uniformBlockBinding:he,texStorage2D:se,texStorage3D:Ce,texSubImage2D:$,texSubImage3D:J,compressedTexSubImage2D:X,compressedTexSubImage3D:Le,scissor:pe,viewport:Oe,reset:Xe}}function mg(s,e,t,n,i,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return f?new OffscreenCanvas(A,y):Wa("canvas")}function x(A,y,F){let $=1;const J=Pt(A);if((J.width>F||J.height>F)&&($=F/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const X=Math.floor($*J.width),Le=Math.floor($*J.height);u===void 0&&(u=g(X,Le));const se=y?g(X,Le):u;return se.width=X,se.height=Le,se.getContext("2d").drawImage(A,0,0,X,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+Le+")."),se}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(A,y,F,$,J=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let X=y;if(y===s.RED&&(F===s.FLOAT&&(X=s.R32F),F===s.HALF_FLOAT&&(X=s.R16F),F===s.UNSIGNED_BYTE&&(X=s.R8)),y===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(X=s.R8UI),F===s.UNSIGNED_SHORT&&(X=s.R16UI),F===s.UNSIGNED_INT&&(X=s.R32UI),F===s.BYTE&&(X=s.R8I),F===s.SHORT&&(X=s.R16I),F===s.INT&&(X=s.R32I)),y===s.RG&&(F===s.FLOAT&&(X=s.RG32F),F===s.HALF_FLOAT&&(X=s.RG16F),F===s.UNSIGNED_BYTE&&(X=s.RG8)),y===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(X=s.RG8UI),F===s.UNSIGNED_SHORT&&(X=s.RG16UI),F===s.UNSIGNED_INT&&(X=s.RG32UI),F===s.BYTE&&(X=s.RG8I),F===s.SHORT&&(X=s.RG16I),F===s.INT&&(X=s.RG32I)),y===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(X=s.RGB8UI),F===s.UNSIGNED_SHORT&&(X=s.RGB16UI),F===s.UNSIGNED_INT&&(X=s.RGB32UI),F===s.BYTE&&(X=s.RGB8I),F===s.SHORT&&(X=s.RGB16I),F===s.INT&&(X=s.RGB32I)),y===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),F===s.UNSIGNED_INT&&(X=s.RGBA32UI),F===s.BYTE&&(X=s.RGBA8I),F===s.SHORT&&(X=s.RGBA16I),F===s.INT&&(X=s.RGBA32I)),y===s.RGB&&(F===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),F===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),y===s.RGBA){const Le=J?Va:nt.getTransfer($);F===s.FLOAT&&(X=s.RGBA32F),F===s.HALF_FLOAT&&(X=s.RGBA16F),F===s.UNSIGNED_BYTE&&(X=Le===ct?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function v(A,y){let F;return A?y===null||y===Di||y===Gs?F=s.DEPTH24_STENCIL8:y===In?F=s.DEPTH32F_STENCIL8:y===Vs&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Di||y===Gs?F=s.DEPTH_COMPONENT24:y===In?F=s.DEPTH_COMPONENT32F:y===Vs&&(F=s.DEPTH_COMPONENT16),F}function T(A,y){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==un&&A.minFilter!==zn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function E(A){const y=A.target;y.removeEventListener("dispose",E),C(y),y.isVideoTexture&&h.delete(y)}function P(A){const y=A.target;y.removeEventListener("dispose",P),w(y)}function C(A){const y=n.get(A);if(y.__webglInit===void 0)return;const F=A.source,$=d.get(F);if($){const J=$[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&M(A),Object.keys($).length===0&&d.delete(F)}n.remove(A)}function M(A){const y=n.get(A);s.deleteTexture(y.__webglTexture);const F=A.source,$=d.get(F);delete $[y.__cacheKey],r.memory.textures--}function w(A){const y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let J=0;J<y.__webglFramebuffer[$].length;J++)s.deleteFramebuffer(y.__webglFramebuffer[$][J]);else s.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)s.deleteFramebuffer(y.__webglFramebuffer[$]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const F=A.textures;for(let $=0,J=F.length;$<J;$++){const X=n.get(F[$]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),r.memory.textures--),n.remove(F[$])}n.remove(A)}let R=0;function I(){R=0}function O(){const A=R;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),R+=1,A}function G(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function W(A,y){const F=n.get(A);if(A.isVideoTexture&&je(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){const $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(F,A,y);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+y)}function q(A,y){const F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){j(F,A,y);return}t.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+y)}function K(A,y){const F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){j(F,A,y);return}t.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+y)}function V(A,y){const F=n.get(A);if(A.version>0&&F.__version!==A.version){Q(F,A,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+y)}const re={[eo]:s.REPEAT,[Ri]:s.CLAMP_TO_EDGE,[to]:s.MIRRORED_REPEAT},de={[un]:s.NEAREST,[hu]:s.NEAREST_MIPMAP_NEAREST,[na]:s.NEAREST_MIPMAP_LINEAR,[zn]:s.LINEAR,[Ka]:s.LINEAR_MIPMAP_NEAREST,[Pi]:s.LINEAR_MIPMAP_LINEAR},ke={[pu]:s.NEVER,[yu]:s.ALWAYS,[mu]:s.LESS,[Wc]:s.LEQUAL,[gu]:s.EQUAL,[bu]:s.GEQUAL,[xu]:s.GREATER,[vu]:s.NOTEQUAL};function Ke(A,y){if(y.type===In&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===zn||y.magFilter===Ka||y.magFilter===na||y.magFilter===Pi||y.minFilter===zn||y.minFilter===Ka||y.minFilter===na||y.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,re[y.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,re[y.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,re[y.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,de[y.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,de[y.minFilter]),y.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,ke[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===un||y.minFilter!==na&&y.minFilter!==Pi||y.type===In&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function pt(A,y){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",E));const $=y.source;let J=d.get($);J===void 0&&(J={},d.set($,J));const X=G(y);if(X!==A.__cacheKey){J[X]===void 0&&(J[X]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,F=!0),J[X].usedTimes++;const Le=J[A.__cacheKey];Le!==void 0&&(J[A.__cacheKey].usedTimes--,Le.usedTimes===0&&M(y)),A.__cacheKey=X,A.__webglTexture=J[X].texture}return F}function yt(A,y,F){return Math.floor(Math.floor(A/F)/y)}function st(A,y,F,$){const X=A.updateRanges;if(X.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,F,$,y.data);else{X.sort((ne,pe)=>ne.start-pe.start);let Le=0;for(let ne=1;ne<X.length;ne++){const pe=X[Le],Oe=X[ne],Pe=pe.start+pe.count,he=yt(Oe.start,y.width,4),Xe=yt(pe.start,y.width,4);Oe.start<=Pe+1&&he===Xe&&yt(Oe.start+Oe.count-1,y.width,4)===he?pe.count=Math.max(pe.count,Oe.start+Oe.count-pe.start):(++Le,X[Le]=Oe)}X.length=Le+1;const se=s.getParameter(s.UNPACK_ROW_LENGTH),Ce=s.getParameter(s.UNPACK_SKIP_PIXELS),Re=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let ne=0,pe=X.length;ne<pe;ne++){const Oe=X[ne],Pe=Math.floor(Oe.start/4),he=Math.ceil(Oe.count/4),Xe=Pe%y.width,z=Math.floor(Pe/y.width),ie=he,oe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Xe),s.pixelStorei(s.UNPACK_SKIP_ROWS,z),t.texSubImage2D(s.TEXTURE_2D,0,Xe,z,ie,oe,F,$,y.data)}A.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,se),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ce),s.pixelStorei(s.UNPACK_SKIP_ROWS,Re)}}function j(A,y,F){let $=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=s.TEXTURE_3D);const J=pt(A,y),X=y.source;t.bindTexture($,A.__webglTexture,s.TEXTURE0+F);const Le=n.get(X);if(X.version!==Le.__version||J===!0){t.activeTexture(s.TEXTURE0+F);const se=nt.getPrimaries(nt.workingColorSpace),Ce=y.colorSpace===oi?null:nt.getPrimaries(y.colorSpace),Re=y.colorSpace===oi||se===Ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ne=x(y.image,!1,i.maxTextureSize);ne=Ut(y,ne);const pe=a.convert(y.format,y.colorSpace),Oe=a.convert(y.type);let Pe=b(y.internalFormat,pe,Oe,y.colorSpace,y.isVideoTexture);Ke($,y);let he;const Xe=y.mipmaps,z=y.isVideoTexture!==!0,ie=Le.__version===void 0||J===!0,oe=X.dataReady,be=T(y,ne);if(y.isDepthTexture)Pe=v(y.format===qs,y.type),ie&&(z?t.texStorage2D(s.TEXTURE_2D,1,Pe,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Pe,ne.width,ne.height,0,pe,Oe,null));else if(y.isDataTexture)if(Xe.length>0){z&&ie&&t.texStorage2D(s.TEXTURE_2D,be,Pe,Xe[0].width,Xe[0].height);for(let ee=0,Y=Xe.length;ee<Y;ee++)he=Xe[ee],z?oe&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,he.width,he.height,pe,Oe,he.data):t.texImage2D(s.TEXTURE_2D,ee,Pe,he.width,he.height,0,pe,Oe,he.data);y.generateMipmaps=!1}else z?(ie&&t.texStorage2D(s.TEXTURE_2D,be,Pe,ne.width,ne.height),oe&&st(y,ne,pe,Oe)):t.texImage2D(s.TEXTURE_2D,0,Pe,ne.width,ne.height,0,pe,Oe,ne.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){z&&ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,Pe,Xe[0].width,Xe[0].height,ne.depth);for(let ee=0,Y=Xe.length;ee<Y;ee++)if(he=Xe[ee],y.format!==Cn)if(pe!==null)if(z){if(oe)if(y.layerUpdates.size>0){const we=jl(he.width,he.height,y.format,y.type);for(const Ge of y.layerUpdates){const mt=he.data.subarray(Ge*we/he.data.BYTES_PER_ELEMENT,(Ge+1)*we/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,Ge,he.width,he.height,1,pe,mt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,he.width,he.height,ne.depth,pe,he.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ee,Pe,he.width,he.height,ne.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?oe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,he.width,he.height,ne.depth,pe,Oe,he.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ee,Pe,he.width,he.height,ne.depth,0,pe,Oe,he.data)}else{z&&ie&&t.texStorage2D(s.TEXTURE_2D,be,Pe,Xe[0].width,Xe[0].height);for(let ee=0,Y=Xe.length;ee<Y;ee++)he=Xe[ee],y.format!==Cn?pe!==null?z?oe&&t.compressedTexSubImage2D(s.TEXTURE_2D,ee,0,0,he.width,he.height,pe,he.data):t.compressedTexImage2D(s.TEXTURE_2D,ee,Pe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?oe&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,he.width,he.height,pe,Oe,he.data):t.texImage2D(s.TEXTURE_2D,ee,Pe,he.width,he.height,0,pe,Oe,he.data)}else if(y.isDataArrayTexture)if(z){if(ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,Pe,ne.width,ne.height,ne.depth),oe)if(y.layerUpdates.size>0){const ee=jl(ne.width,ne.height,y.format,y.type);for(const Y of y.layerUpdates){const we=ne.data.subarray(Y*ee/ne.data.BYTES_PER_ELEMENT,(Y+1)*ee/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Y,ne.width,ne.height,1,pe,Oe,we)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,pe,Oe,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Pe,ne.width,ne.height,ne.depth,0,pe,Oe,ne.data);else if(y.isData3DTexture)z?(ie&&t.texStorage3D(s.TEXTURE_3D,be,Pe,ne.width,ne.height,ne.depth),oe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,pe,Oe,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Pe,ne.width,ne.height,ne.depth,0,pe,Oe,ne.data);else if(y.isFramebufferTexture){if(ie)if(z)t.texStorage2D(s.TEXTURE_2D,be,Pe,ne.width,ne.height);else{let ee=ne.width,Y=ne.height;for(let we=0;we<be;we++)t.texImage2D(s.TEXTURE_2D,we,Pe,ee,Y,0,pe,Oe,null),ee>>=1,Y>>=1}}else if(Xe.length>0){if(z&&ie){const ee=Pt(Xe[0]);t.texStorage2D(s.TEXTURE_2D,be,Pe,ee.width,ee.height)}for(let ee=0,Y=Xe.length;ee<Y;ee++)he=Xe[ee],z?oe&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,pe,Oe,he):t.texImage2D(s.TEXTURE_2D,ee,Pe,pe,Oe,he);y.generateMipmaps=!1}else if(z){if(ie){const ee=Pt(ne);t.texStorage2D(s.TEXTURE_2D,be,Pe,ee.width,ee.height)}oe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,pe,Oe,ne)}else t.texImage2D(s.TEXTURE_2D,0,Pe,pe,Oe,ne);m(y)&&p($),Le.__version=X.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Q(A,y,F){if(y.image.length!==6)return;const $=pt(A,y),J=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+F);const X=n.get(J);if(J.version!==X.__version||$===!0){t.activeTexture(s.TEXTURE0+F);const Le=nt.getPrimaries(nt.workingColorSpace),se=y.colorSpace===oi?null:nt.getPrimaries(y.colorSpace),Ce=y.colorSpace===oi||Le===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Re=y.isCompressedTexture||y.image[0].isCompressedTexture,ne=y.image[0]&&y.image[0].isDataTexture,pe=[];for(let Y=0;Y<6;Y++)!Re&&!ne?pe[Y]=x(y.image[Y],!0,i.maxCubemapSize):pe[Y]=ne?y.image[Y].image:y.image[Y],pe[Y]=Ut(y,pe[Y]);const Oe=pe[0],Pe=a.convert(y.format,y.colorSpace),he=a.convert(y.type),Xe=b(y.internalFormat,Pe,he,y.colorSpace),z=y.isVideoTexture!==!0,ie=X.__version===void 0||$===!0,oe=J.dataReady;let be=T(y,Oe);Ke(s.TEXTURE_CUBE_MAP,y);let ee;if(Re){z&&ie&&t.texStorage2D(s.TEXTURE_CUBE_MAP,be,Xe,Oe.width,Oe.height);for(let Y=0;Y<6;Y++){ee=pe[Y].mipmaps;for(let we=0;we<ee.length;we++){const Ge=ee[we];y.format!==Cn?Pe!==null?z?oe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we,0,0,Ge.width,Ge.height,Pe,Ge.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we,Xe,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we,0,0,Ge.width,Ge.height,Pe,he,Ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we,Xe,Ge.width,Ge.height,0,Pe,he,Ge.data)}}}else{if(ee=y.mipmaps,z&&ie){ee.length>0&&be++;const Y=Pt(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,be,Xe,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(ne){z?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,pe[Y].width,pe[Y].height,Pe,he,pe[Y].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Xe,pe[Y].width,pe[Y].height,0,Pe,he,pe[Y].data);for(let we=0;we<ee.length;we++){const mt=ee[we].image[Y].image;z?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we+1,0,0,mt.width,mt.height,Pe,he,mt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we+1,Xe,mt.width,mt.height,0,Pe,he,mt.data)}}else{z?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Pe,he,pe[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Xe,Pe,he,pe[Y]);for(let we=0;we<ee.length;we++){const Ge=ee[we];z?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we+1,0,0,Pe,he,Ge.image[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we+1,Xe,Pe,he,Ge.image[Y])}}}m(y)&&p(s.TEXTURE_CUBE_MAP),X.__version=J.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function _e(A,y,F,$,J,X){const Le=a.convert(F.format,F.colorSpace),se=a.convert(F.type),Ce=b(F.internalFormat,Le,se,F.colorSpace),Re=n.get(y),ne=n.get(F);if(ne.__renderTarget=y,!Re.__hasExternalTextures){const pe=Math.max(1,y.width>>X),Oe=Math.max(1,y.height>>X);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?t.texImage3D(J,X,Ce,pe,Oe,y.depth,0,Le,se,null):t.texImage2D(J,X,Ce,pe,Oe,0,Le,se,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),Te(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,J,ne.__webglTexture,0,Mt(y)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,J,ne.__webglTexture,X),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ve(A,y,F){if(s.bindRenderbuffer(s.RENDERBUFFER,A),y.depthBuffer){const $=y.depthTexture,J=$&&$.isDepthTexture?$.type:null,X=v(y.stencilBuffer,J),Le=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=Mt(y);Te(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,X,y.width,y.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,se,X,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,X,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Le,s.RENDERBUFFER,A)}else{const $=y.textures;for(let J=0;J<$.length;J++){const X=$[J],Le=a.convert(X.format,X.colorSpace),se=a.convert(X.type),Ce=b(X.internalFormat,Le,se,X.colorSpace),Re=Mt(y);F&&Te(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,Ce,y.width,y.height):Te(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Re,Ce,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Ce,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ze(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(y.depthTexture);$.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),W(y.depthTexture,0);const J=$.__webglTexture,X=Mt(y);if(y.depthTexture.format===Ws)Te(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(y.depthTexture.format===qs)Te(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Qe(A){const y=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const $=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){const J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=$}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");const $=A.texture.mipmaps;$&&$.length>0?ze(y.__webglFramebuffer[0],A):ze(y.__webglFramebuffer,A)}else if(F){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=s.createRenderbuffer(),Ve(y.__webglDepthbuffer[$],A,!1);else{const J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,X)}}else{const $=A.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Ve(y.__webglDepthbuffer,A,!1);else{const J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,X)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ht(A,y,F){const $=n.get(A);y!==void 0&&_e($.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Qe(A)}function k(A){const y=A.texture,F=n.get(A),$=n.get(y);A.addEventListener("dispose",P);const J=A.textures,X=A.isWebGLCubeRenderTarget===!0,Le=J.length>1;if(Le||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=y.version,r.memory.textures++),X){F.__webglFramebuffer=[];for(let se=0;se<6;se++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[se]=[];for(let Ce=0;Ce<y.mipmaps.length;Ce++)F.__webglFramebuffer[se][Ce]=s.createFramebuffer()}else F.__webglFramebuffer[se]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let se=0;se<y.mipmaps.length;se++)F.__webglFramebuffer[se]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(Le)for(let se=0,Ce=J.length;se<Ce;se++){const Re=n.get(J[se]);Re.__webglTexture===void 0&&(Re.__webglTexture=s.createTexture(),r.memory.textures++)}if(A.samples>0&&Te(A)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let se=0;se<J.length;se++){const Ce=J[se];F.__webglColorRenderbuffer[se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[se]);const Re=a.convert(Ce.format,Ce.colorSpace),ne=a.convert(Ce.type),pe=b(Ce.internalFormat,Re,ne,Ce.colorSpace,A.isXRRenderTarget===!0),Oe=Mt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe,pe,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,F.__webglColorRenderbuffer[se])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),Ve(F.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Ke(s.TEXTURE_CUBE_MAP,y);for(let se=0;se<6;se++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ce=0;Ce<y.mipmaps.length;Ce++)_e(F.__webglFramebuffer[se][Ce],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce);else _e(F.__webglFramebuffer[se],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(y)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let se=0,Ce=J.length;se<Ce;se++){const Re=J[se],ne=n.get(Re);let pe=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pe=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,ne.__webglTexture),Ke(pe,Re),_e(F.__webglFramebuffer,A,Re,s.COLOR_ATTACHMENT0+se,pe,0),m(Re)&&p(pe)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(se=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,$.__webglTexture),Ke(se,y),y.mipmaps&&y.mipmaps.length>0)for(let Ce=0;Ce<y.mipmaps.length;Ce++)_e(F.__webglFramebuffer[Ce],A,y,s.COLOR_ATTACHMENT0,se,Ce);else _e(F.__webglFramebuffer,A,y,s.COLOR_ATTACHMENT0,se,0);m(y)&&p(se),t.unbindTexture()}A.depthBuffer&&Qe(A)}function _t(A){const y=A.textures;for(let F=0,$=y.length;F<$;F++){const J=y[F];if(m(J)){const X=_(A),Le=n.get(J).__webglTexture;t.bindTexture(X,Le),p(X),t.unbindTexture()}}}const We=[],Be=[];function Ee(A){if(A.samples>0){if(Te(A)===!1){const y=A.textures,F=A.width,$=A.height;let J=s.COLOR_BUFFER_BIT;const X=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=n.get(A),se=y.length>1;if(se)for(let Re=0;Re<y.length;Re++)t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);const Ce=A.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Re=0;Re<y.length;Re++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);const ne=n.get(y[Re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ne,0)}s.blitFramebuffer(0,0,F,$,0,0,F,$,J,s.NEAREST),c===!0&&(We.length=0,Be.length=0,We.push(s.COLOR_ATTACHMENT0+Re),A.depthBuffer&&A.resolveDepthBuffer===!1&&(We.push(X),Be.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Be)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),se)for(let Re=0;Re<y.length;Re++){t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);const ne=n.get(y[Re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,ne,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Mt(A){return Math.min(i.maxSamples,A.samples)}function Te(A){const y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function je(A){const y=r.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Ut(A,y){const F=A.colorSpace,$=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==ps&&F!==oi&&(nt.getTransfer(F)===ct?($!==Cn||J!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function Pt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=I,this.setTexture2D=W,this.setTexture2DArray=q,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=Ht,this.setupRenderTarget=k,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Te}function gg(s,e){function t(n,i=oi){let a;const r=nt.getTransfer(i);if(n===Nn)return s.UNSIGNED_BYTE;if(n===Vo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Go)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uc)return s.BYTE;if(n===Nc)return s.SHORT;if(n===Vs)return s.UNSIGNED_SHORT;if(n===Ho)return s.INT;if(n===Di)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===Js)return s.HALF_FLOAT;if(n===Bc)return s.ALPHA;if(n===Hc)return s.RGB;if(n===Cn)return s.RGBA;if(n===Ws)return s.DEPTH_COMPONENT;if(n===qs)return s.DEPTH_STENCIL;if(n===Wo)return s.RED;if(n===qo)return s.RED_INTEGER;if(n===Vc)return s.RG;if(n===Xo)return s.RG_INTEGER;if(n===$o)return s.RGBA_INTEGER;if(n===Ua||n===Na||n===Fa||n===Oa)if(r===ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Ua)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Ua)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Na)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===no||n===io||n===so||n===ao)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===no)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===io)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===so)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ao)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ro||n===oo||n===lo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ro||n===oo)return r===ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===lo)return r===ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===vo||n===bo||n===yo||n===_o||n===Mo||n===wo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===co)return r===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ho)return r===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uo)return r===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fo)return r===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===po)return r===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mo)return r===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===go)return r===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xo)return r===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vo)return r===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bo)return r===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yo)return r===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_o)return r===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return r===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wo)return r===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===Eo||n===To)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===So)return r===ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Eo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===Co||n===Ro||n===Po)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ao)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Co)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Po)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vg=`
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

}`;class bg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new ih(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Mn({vertexShader:xg,fragmentShader:vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ue(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yg extends vs{constructor(e,t){super();const n=this;let i=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",m=new bg,p={},_=t.getContextAttributes();let b=null,v=null;const T=[],E=[],P=new xe;let C=null;const M=new xn;M.viewport=new ut;const w=new xn;w.viewport=new ut;const R=[M,w],I=new Bd;let O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Q=T[j];return Q===void 0&&(Q=new br,T[j]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(j){let Q=T[j];return Q===void 0&&(Q=new br,T[j]=Q),Q.getGripSpace()},this.getHand=function(j){let Q=T[j];return Q===void 0&&(Q=new br,T[j]=Q),Q.getHandSpace()};function W(j){const Q=E.indexOf(j.inputSource);if(Q===-1)return;const _e=T[Q];_e!==void 0&&(_e.update(j.inputSource,j.frame,l||r),_e.dispatchEvent({type:j.type,data:j.inputSource}))}function q(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",K);for(let j=0;j<T.length;j++){const Q=E[j];Q!==null&&(E[j]=null,T[j].disconnect(Q))}O=null,G=null,m.reset();for(const j in p)delete p[j];e.setRenderTarget(b),f=null,d=null,u=null,i=null,v=null,st.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",q),i.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ve=null,ze=null;_.depth&&(ze=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=_.stencil?qs:Ws,Ve=_.stencil?Gs:Di);const Qe={colorFormat:t.RGBA8,depthFormat:ze,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Qe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Ui(d.textureWidth,d.textureHeight,{format:Cn,type:Nn,depthTexture:new nh(d.textureWidth,d.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const _e={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(i,t,_e),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ui(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(o),st.setContext(i),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(j){for(let Q=0;Q<j.removed.length;Q++){const _e=j.removed[Q],Ve=E.indexOf(_e);Ve>=0&&(E[Ve]=null,T[Ve].disconnect(_e))}for(let Q=0;Q<j.added.length;Q++){const _e=j.added[Q];let Ve=E.indexOf(_e);if(Ve===-1){for(let Qe=0;Qe<T.length;Qe++)if(Qe>=E.length){E.push(_e),Ve=Qe;break}else if(E[Qe]===null){E[Qe]=_e,Ve=Qe;break}if(Ve===-1)break}const ze=T[Ve];ze&&ze.connect(_e)}}const V=new L,re=new L;function de(j,Q,_e){V.setFromMatrixPosition(Q.matrixWorld),re.setFromMatrixPosition(_e.matrixWorld);const Ve=V.distanceTo(re),ze=Q.projectionMatrix.elements,Qe=_e.projectionMatrix.elements,Ht=ze[14]/(ze[10]-1),k=ze[14]/(ze[10]+1),_t=(ze[9]+1)/ze[5],We=(ze[9]-1)/ze[5],Be=(ze[8]-1)/ze[0],Ee=(Qe[8]+1)/Qe[0],Mt=Ht*Be,Te=Ht*Ee,je=Ve/(-Be+Ee),Ut=je*-Be;if(Q.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ut),j.translateZ(je),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ze[10]===-1)j.projectionMatrix.copy(Q.projectionMatrix),j.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Pt=Ht+je,A=k+je,y=Mt-Ut,F=Te+(Ve-Ut),$=_t*k/A*Pt,J=We*k/A*Pt;j.projectionMatrix.makePerspective(y,F,$,J,Pt,A),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ke(j,Q){Q===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Q.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let Q=j.near,_e=j.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),I.near=w.near=M.near=Q,I.far=w.far=M.far=_e,(O!==I.near||G!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,G=I.far),I.layers.mask=j.layers.mask|6,M.layers.mask=I.layers.mask&3,w.layers.mask=I.layers.mask&5;const Ve=j.parent,ze=I.cameras;ke(I,Ve);for(let Qe=0;Qe<ze.length;Qe++)ke(ze[Qe],Ve);ze.length===2?de(I,M,w):I.projectionMatrix.copy(M.projectionMatrix),Ke(j,I,Ve)};function Ke(j,Q,_e){_e===null?j.matrix.copy(Q.matrixWorld):(j.matrix.copy(_e.matrixWorld),j.matrix.invert(),j.matrix.multiply(Q.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Q.projectionMatrix),j.projectionMatrixInverse.copy(Q.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ko*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(j){return p[j]};let pt=null;function yt(j,Q){if(h=Q.getViewerPose(l||r),g=Q,h!==null){const _e=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ve=!1;_e.length!==I.cameras.length&&(I.cameras.length=0,Ve=!0);for(let k=0;k<_e.length;k++){const _t=_e[k];let We=null;if(f!==null)We=f.getViewport(_t);else{const Ee=u.getViewSubImage(d,_t);We=Ee.viewport,k===0&&(e.setRenderTargetTextures(v,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(v))}let Be=R[k];Be===void 0&&(Be=new xn,Be.layers.enable(k),Be.viewport=new ut,R[k]=Be),Be.matrix.fromArray(_t.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(_t.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(We.x,We.y,We.width,We.height),k===0&&(I.matrix.copy(Be.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ve===!0&&I.cameras.push(Be)}const ze=i.enabledFeatures;if(ze&&ze.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const k=u.getDepthInformation(_e[0]);k&&k.isValid&&k.texture&&m.init(k,i.renderState)}if(ze&&ze.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let k=0;k<_e.length;k++){const _t=_e[k].camera;if(_t){let We=p[_t];We||(We=new ih,p[_t]=We);const Be=u.getCameraImage(_t);We.sourceTexture=Be}}}}for(let _e=0;_e<T.length;_e++){const Ve=E[_e],ze=T[_e];Ve!==null&&ze!==void 0&&ze.update(Ve,Q,l||r)}pt&&pt(j,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const st=new mh;st.setAnimationLoop(yt),this.setAnimationLoop=function(j){pt=j},this.dispose=function(){}}}const yi=new _n,_g=new et;function Mg(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Jc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),u(m,p)):p.isMeshPhongMaterial?(a(m,p),h(m,p)):p.isMeshStandardMaterial?(a(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),x(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),b=_.envMap,v=_.envMapRotation;b&&(m.envMap.value=b,yi.copy(v),yi.x*=-1,yi.y*=-1,yi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),m.envMapRotation.value.setFromMatrix4(_g.makeRotationFromEuler(yi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function wg(s,e,t,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){const v=b.program;n.uniformBlockBinding(_,v)}function l(_,b){let v=i[_.id];v===void 0&&(g(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",m));const T=b.program;n.updateUBOMapping(_,T);const E=e.render.frame;a[_.id]!==E&&(d(_),a[_.id]=E)}function h(_){const b=u();_.__bindingPointIndex=b;const v=s.createBuffer(),T=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,T,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function u(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const b=i[_.id],v=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let E=0,P=v.length;E<P;E++){const C=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,w=C.length;M<w;M++){const R=C[M];if(f(R,E,M,T)===!0){const I=R.__offset,O=Array.isArray(R.value)?R.value:[R.value];let G=0;for(let W=0;W<O.length;W++){const q=O[W],K=x(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,I+G,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,G),G+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,b,v,T){const E=_.value,P=b+"_"+v;if(T[P]===void 0)return typeof E=="number"||typeof E=="boolean"?T[P]=E:T[P]=E.clone(),!0;{const C=T[P];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return T[P]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(_){const b=_.uniforms;let v=0;const T=16;for(let P=0,C=b.length;P<C;P++){const M=Array.isArray(b[P])?b[P]:[b[P]];for(let w=0,R=M.length;w<R;w++){const I=M[w],O=Array.isArray(I.value)?I.value:[I.value];for(let G=0,W=O.length;G<W;G++){const q=O[G],K=x(q),V=v%T,re=V%K.boundary,de=V+re;v+=re,de!==0&&T-de<K.storage&&(v+=T-de),I.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=K.storage}}}const E=v%T;return E>0&&(v+=T-E),_.__size=v,_.__cache={},this}function x(_){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function m(_){const b=_.target;b.removeEventListener("dispose",m);const v=r.indexOf(b.__bindingPointIndex);r.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete a[b.id]}function p(){for(const _ in i)s.deleteBuffer(i[_]);r=[],i={},a={}}return{bind:c,update:l,dispose:p}}class Sg{constructor(e={}){const{canvas:t=Mu(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const _=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=cn;let E=0,P=0,C=null,M=-1,w=null;const R=new ut,I=new ut;let O=null;const G=new me(0);let W=0,q=t.width,K=t.height,V=1,re=null,de=null;const ke=new ut(0,0,q,K),Ke=new ut(0,0,q,K);let pt=!1;const yt=new Ko;let st=!1,j=!1;const Q=new et,_e=new L,Ve=new ut,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qe=!1;function Ht(){return C===null?V:1}let k=n;function _t(S,U){return t.getContext(S,U)}try{const S={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Oo}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ee,!1),k===null){const U="webgl2";if(k=_t(U,S),k===null)throw _t(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let We,Be,Ee,Mt,Te,je,Ut,Pt,A,y,F,$,J,X,Le,se,Ce,Re,ne,pe,Oe,Pe,he,Xe;function z(){We=new I0(k),We.init(),Pe=new gg(k,We),Be=new A0(k,We,e,Pe),Ee=new pg(k,We),Be.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),Mt=new N0(k),Te=new tg,je=new mg(k,We,Ee,Te,Be,Pe,Mt),Ut=new R0(v),Pt=new z0(v),A=new Vd(k),he=new E0(k,A),y=new D0(k,A,Mt,he),F=new O0(k,y,A,Mt),ne=new F0(k,Be,je),se=new C0(Te),$=new eg(v,Ut,Pt,We,Be,he,se),J=new Mg(v,Te),X=new ig,Le=new cg(We),Re=new S0(v,Ut,Pt,Ee,F,f,c),Ce=new dg(v,F,Be),Xe=new wg(k,Mt,Be,Ee),pe=new T0(k,We,Mt),Oe=new U0(k,We,Mt),Mt.programs=$.programs,v.capabilities=Be,v.extensions=We,v.properties=Te,v.renderLists=X,v.shadowMap=Ce,v.state=Ee,v.info=Mt}z();const ie=new yg(v,k);this.xr=ie,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const S=We.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=We.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(q,K,!1))},this.getSize=function(S){return S.set(q,K)},this.setSize=function(S,U,B=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,K=U,t.width=Math.floor(S*V),t.height=Math.floor(U*V),B===!0&&(t.style.width=S+"px",t.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(q*V,K*V).floor()},this.setDrawingBufferSize=function(S,U,B){q=S,K=U,V=B,t.width=Math.floor(S*B),t.height=Math.floor(U*B),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(ke)},this.setViewport=function(S,U,B,H){S.isVector4?ke.set(S.x,S.y,S.z,S.w):ke.set(S,U,B,H),Ee.viewport(R.copy(ke).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(Ke)},this.setScissor=function(S,U,B,H){S.isVector4?Ke.set(S.x,S.y,S.z,S.w):Ke.set(S,U,B,H),Ee.scissor(I.copy(Ke).multiplyScalar(V).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(S){Ee.setScissorTest(pt=S)},this.setOpaqueSort=function(S){re=S},this.setTransparentSort=function(S){de=S},this.getClearColor=function(S){return S.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,B=!0){let H=0;if(S){let N=!1;if(C!==null){const te=C.texture.format;N=te===$o||te===Xo||te===qo}if(N){const te=C.texture.type,fe=te===Nn||te===Di||te===Vs||te===Gs||te===Vo||te===Go,Me=Re.getClearColor(),ge=Re.getClearAlpha(),Fe=Me.r,He=Me.g,Ie=Me.b;fe?(g[0]=Fe,g[1]=He,g[2]=Ie,g[3]=ge,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=Fe,x[1]=He,x[2]=Ie,x[3]=ge,k.clearBufferiv(k.COLOR,0,x))}else H|=k.COLOR_BUFFER_BIT}U&&(H|=k.DEPTH_BUFFER_BIT),B&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),Re.dispose(),X.dispose(),Le.dispose(),Te.dispose(),Ut.dispose(),Pt.dispose(),F.dispose(),he.dispose(),Xe.dispose(),$.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Pn),ie.removeEventListener("sessionend",al),fi.stop()};function oe(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const S=Mt.autoReset,U=Ce.enabled,B=Ce.autoUpdate,H=Ce.needsUpdate,N=Ce.type;z(),Mt.autoReset=S,Ce.enabled=U,Ce.autoUpdate=B,Ce.needsUpdate=H,Ce.type=N}function ee(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Y(S){const U=S.target;U.removeEventListener("dispose",Y),we(U)}function we(S){Ge(S),Te.remove(S)}function Ge(S){const U=Te.get(S).programs;U!==void 0&&(U.forEach(function(B){$.releaseProgram(B)}),S.isShaderMaterial&&$.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,B,H,N,te){U===null&&(U=ze);const fe=N.isMesh&&N.matrixWorld.determinant()<0,Me=Ph(S,U,B,H,N);Ee.setMaterial(H,fe);let ge=B.index,Fe=1;if(H.wireframe===!0){if(ge=y.getWireframeAttribute(B),ge===void 0)return;Fe=2}const He=B.drawRange,Ie=B.attributes.position;let Je=He.start*Fe,lt=(He.start+He.count)*Fe;te!==null&&(Je=Math.max(Je,te.start*Fe),lt=Math.min(lt,(te.start+te.count)*Fe)),ge!==null?(Je=Math.max(Je,0),lt=Math.min(lt,ge.count)):Ie!=null&&(Je=Math.max(Je,0),lt=Math.min(lt,Ie.count));const Ct=lt-Je;if(Ct<0||Ct===1/0)return;he.setup(N,H,Me,B,ge);let vt,dt=pe;if(ge!==null&&(vt=A.get(ge),dt=Oe,dt.setIndex(vt)),N.isMesh)H.wireframe===!0?(Ee.setLineWidth(H.wireframeLinewidth*Ht()),dt.setMode(k.LINES)):dt.setMode(k.TRIANGLES);else if(N.isLine){let De=H.linewidth;De===void 0&&(De=1),Ee.setLineWidth(De*Ht()),N.isLineSegments?dt.setMode(k.LINES):N.isLineLoop?dt.setMode(k.LINE_LOOP):dt.setMode(k.LINE_STRIP)}else N.isPoints?dt.setMode(k.POINTS):N.isSprite&&dt.setMode(k.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))dt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const De=N._multiDrawStarts,St=N._multiDrawCounts,tt=N._multiDrawCount,an=ge?A.get(ge).bytesPerElement:1,Bi=Te.get(H).currentProgram.getUniforms();for(let rn=0;rn<tt;rn++)Bi.setValue(k,"_gl_DrawID",rn),dt.render(De[rn]/an,St[rn])}else if(N.isInstancedMesh)dt.renderInstances(Je,Ct,N.count);else if(B.isInstancedBufferGeometry){const De=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,St=Math.min(B.instanceCount,De);dt.renderInstances(Je,Ct,St)}else dt.render(Je,Ct)};function mt(S,U,B){S.transparent===!0&&S.side===Tt&&S.forceSinglePass===!1?(S.side=jt,S.needsUpdate=!0,ta(S,U,B),S.side=vn,S.needsUpdate=!0,ta(S,U,B),S.side=Tt):ta(S,U,B)}this.compile=function(S,U,B=null){B===null&&(B=S),p=Le.get(B),p.init(U),b.push(p),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),S!==B&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const H=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const te=N.material;if(te)if(Array.isArray(te))for(let fe=0;fe<te.length;fe++){const Me=te[fe];mt(Me,B,N),H.add(Me)}else mt(te,B,N),H.add(te)}),p=b.pop(),H},this.compileAsync=function(S,U,B=null){const H=this.compile(S,U,B);return new Promise(N=>{function te(){if(H.forEach(function(fe){Te.get(fe).currentProgram.isReady()&&H.delete(fe)}),H.size===0){N(S);return}setTimeout(te,10)}We.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let at=null;function Bn(S){at&&at(S)}function Pn(){fi.stop()}function al(){fi.start()}const fi=new mh;fi.setAnimationLoop(Bn),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(S){at=S,ie.setAnimationLoop(S),S===null?fi.stop():fi.start()},ie.addEventListener("sessionstart",Pn),ie.addEventListener("sessionend",al),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(U),U=ie.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,U,C),p=Le.get(S,b.length),p.init(U),b.push(p),Q.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),yt.setFromProjectionMatrix(Q,Dn,U.reversedDepth),j=this.localClippingEnabled,st=se.init(this.clippingPlanes,j),m=X.get(S,_.length),m.init(),_.push(m),ie.enabled===!0&&ie.isPresenting===!0){const te=v.xr.getDepthSensingMesh();te!==null&&ja(te,U,-1/0,v.sortObjects)}ja(S,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(re,de),Qe=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Qe&&Re.addToRenderList(m,S),this.info.render.frame++,st===!0&&se.beginShadows();const B=p.state.shadowsArray;Ce.render(B,S,U),st===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const te=U.cameras;if(N.length>0)for(let fe=0,Me=te.length;fe<Me;fe++){const ge=te[fe];ol(H,N,S,ge)}Qe&&Re.render(S);for(let fe=0,Me=te.length;fe<Me;fe++){const ge=te[fe];rl(m,S,ge,ge.viewport)}}else N.length>0&&ol(H,N,S,U),Qe&&Re.render(S),rl(m,S,U);C!==null&&P===0&&(je.updateMultisampleRenderTarget(C),je.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(v,S,U),he.resetDefaultState(),M=-1,w=null,b.pop(),b.length>0?(p=b[b.length-1],st===!0&&se.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function ja(S,U,B,H){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||yt.intersectsSprite(S)){H&&Ve.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Q);const fe=F.update(S),Me=S.material;Me.visible&&m.push(S,fe,Me,B,Ve.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||yt.intersectsObject(S))){const fe=F.update(S),Me=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ve.copy(S.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ve.copy(fe.boundingSphere.center)),Ve.applyMatrix4(S.matrixWorld).applyMatrix4(Q)),Array.isArray(Me)){const ge=fe.groups;for(let Fe=0,He=ge.length;Fe<He;Fe++){const Ie=ge[Fe],Je=Me[Ie.materialIndex];Je&&Je.visible&&m.push(S,fe,Je,B,Ve.z,Ie)}}else Me.visible&&m.push(S,fe,Me,B,Ve.z,null)}}const te=S.children;for(let fe=0,Me=te.length;fe<Me;fe++)ja(te[fe],U,B,H)}function rl(S,U,B,H){const N=S.opaque,te=S.transmissive,fe=S.transparent;p.setupLightsView(B),st===!0&&se.setGlobalState(v.clippingPlanes,B),H&&Ee.viewport(R.copy(H)),N.length>0&&ea(N,U,B),te.length>0&&ea(te,U,B),fe.length>0&&ea(fe,U,B),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function ol(S,U,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Ui(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?Js:Nn,minFilter:Pi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const te=p.state.transmissionRenderTarget[H.id],fe=H.viewport||R;te.setSize(fe.z*v.transmissionResolutionScale,fe.w*v.transmissionResolutionScale);const Me=v.getRenderTarget(),ge=v.getActiveCubeFace(),Fe=v.getActiveMipmapLevel();v.setRenderTarget(te),v.getClearColor(G),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),Qe&&Re.render(B);const He=v.toneMapping;v.toneMapping=ui;const Ie=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),st===!0&&se.setGlobalState(v.clippingPlanes,H),ea(S,B,H),je.updateMultisampleRenderTarget(te),je.updateRenderTargetMipmap(te),We.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let lt=0,Ct=U.length;lt<Ct;lt++){const vt=U[lt],dt=vt.object,De=vt.geometry,St=vt.material,tt=vt.group;if(St.side===Tt&&dt.layers.test(H.layers)){const an=St.side;St.side=jt,St.needsUpdate=!0,ll(dt,B,H,De,St,tt),St.side=an,St.needsUpdate=!0,Je=!0}}Je===!0&&(je.updateMultisampleRenderTarget(te),je.updateRenderTargetMipmap(te))}v.setRenderTarget(Me,ge,Fe),v.setClearColor(G,W),Ie!==void 0&&(H.viewport=Ie),v.toneMapping=He}function ea(S,U,B){const H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,te=S.length;N<te;N++){const fe=S[N],Me=fe.object,ge=fe.geometry,Fe=fe.group;let He=fe.material;He.allowOverride===!0&&H!==null&&(He=H),Me.layers.test(B.layers)&&ll(Me,U,B,ge,He,Fe)}}function ll(S,U,B,H,N,te){S.onBeforeRender(v,U,B,H,N,te),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(v,U,B,H,S,te),N.transparent===!0&&N.side===Tt&&N.forceSinglePass===!1?(N.side=jt,N.needsUpdate=!0,v.renderBufferDirect(B,U,H,N,S,te),N.side=vn,N.needsUpdate=!0,v.renderBufferDirect(B,U,H,N,S,te),N.side=Tt):v.renderBufferDirect(B,U,H,N,S,te),S.onAfterRender(v,U,B,H,N,te)}function ta(S,U,B){U.isScene!==!0&&(U=ze);const H=Te.get(S),N=p.state.lights,te=p.state.shadowsArray,fe=N.state.version,Me=$.getParameters(S,N.state,te,U,B),ge=$.getProgramCacheKey(Me);let Fe=H.programs;H.environment=S.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(S.isMeshStandardMaterial?Pt:Ut).get(S.envMap||H.environment),H.envMapRotation=H.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Fe===void 0&&(S.addEventListener("dispose",Y),Fe=new Map,H.programs=Fe);let He=Fe.get(ge);if(He!==void 0){if(H.currentProgram===He&&H.lightsStateVersion===fe)return hl(S,Me),He}else Me.uniforms=$.getUniforms(S),S.onBeforeCompile(Me,v),He=$.acquireProgram(Me,ge),Fe.set(ge,He),H.uniforms=Me.uniforms;const Ie=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ie.clippingPlanes=se.uniform),hl(S,Me),H.needsLights=Lh(S),H.lightsStateVersion=fe,H.needsLights&&(Ie.ambientLightColor.value=N.state.ambient,Ie.lightProbe.value=N.state.probe,Ie.directionalLights.value=N.state.directional,Ie.directionalLightShadows.value=N.state.directionalShadow,Ie.spotLights.value=N.state.spot,Ie.spotLightShadows.value=N.state.spotShadow,Ie.rectAreaLights.value=N.state.rectArea,Ie.ltc_1.value=N.state.rectAreaLTC1,Ie.ltc_2.value=N.state.rectAreaLTC2,Ie.pointLights.value=N.state.point,Ie.pointLightShadows.value=N.state.pointShadow,Ie.hemisphereLights.value=N.state.hemi,Ie.directionalShadowMap.value=N.state.directionalShadowMap,Ie.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ie.spotShadowMap.value=N.state.spotShadowMap,Ie.spotLightMatrix.value=N.state.spotLightMatrix,Ie.spotLightMap.value=N.state.spotLightMap,Ie.pointShadowMap.value=N.state.pointShadowMap,Ie.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=He,H.uniformsList=null,He}function cl(S){if(S.uniformsList===null){const U=S.currentProgram.getUniforms();S.uniformsList=Ba.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function hl(S,U){const B=Te.get(S);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function Ph(S,U,B,H,N){U.isScene!==!0&&(U=ze),je.resetTextureUnits();const te=U.fog,fe=H.isMeshStandardMaterial?U.environment:null,Me=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ps,ge=(H.isMeshStandardMaterial?Pt:Ut).get(H.envMap||fe),Fe=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,He=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ie=!!B.morphAttributes.position,Je=!!B.morphAttributes.normal,lt=!!B.morphAttributes.color;let Ct=ui;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ct=v.toneMapping);const vt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,dt=vt!==void 0?vt.length:0,De=Te.get(H),St=p.state.lights;if(st===!0&&(j===!0||S!==w)){const Xt=S===w&&H.id===M;se.setState(H,S,Xt)}let tt=!1;H.version===De.__version?(De.needsLights&&De.lightsStateVersion!==St.state.version||De.outputColorSpace!==Me||N.isBatchedMesh&&De.batching===!1||!N.isBatchedMesh&&De.batching===!0||N.isBatchedMesh&&De.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&De.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&De.instancing===!1||!N.isInstancedMesh&&De.instancing===!0||N.isSkinnedMesh&&De.skinning===!1||!N.isSkinnedMesh&&De.skinning===!0||N.isInstancedMesh&&De.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&De.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&De.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&De.instancingMorph===!1&&N.morphTexture!==null||De.envMap!==ge||H.fog===!0&&De.fog!==te||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==se.numPlanes||De.numIntersection!==se.numIntersection)||De.vertexAlphas!==Fe||De.vertexTangents!==He||De.morphTargets!==Ie||De.morphNormals!==Je||De.morphColors!==lt||De.toneMapping!==Ct||De.morphTargetsCount!==dt)&&(tt=!0):(tt=!0,De.__version=H.version);let an=De.currentProgram;tt===!0&&(an=ta(H,U,N));let Bi=!1,rn=!1,Ss=!1;const Et=an.getUniforms(),fn=De.uniforms;if(Ee.useProgram(an.program)&&(Bi=!0,rn=!0,Ss=!0),H.id!==M&&(M=H.id,rn=!0),Bi||w!==S){Ee.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Et.setValue(k,"projectionMatrix",S.projectionMatrix),Et.setValue(k,"viewMatrix",S.matrixWorldInverse);const Kt=Et.map.cameraPosition;Kt!==void 0&&Kt.setValue(k,_e.setFromMatrixPosition(S.matrixWorld)),Be.logarithmicDepthBuffer&&Et.setValue(k,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Et.setValue(k,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,rn=!0,Ss=!0)}if(N.isSkinnedMesh){Et.setOptional(k,N,"bindMatrix"),Et.setOptional(k,N,"bindMatrixInverse");const Xt=N.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Et.setValue(k,"boneTexture",Xt.boneTexture,je))}N.isBatchedMesh&&(Et.setOptional(k,N,"batchingTexture"),Et.setValue(k,"batchingTexture",N._matricesTexture,je),Et.setOptional(k,N,"batchingIdTexture"),Et.setValue(k,"batchingIdTexture",N._indirectTexture,je),Et.setOptional(k,N,"batchingColorTexture"),N._colorsTexture!==null&&Et.setValue(k,"batchingColorTexture",N._colorsTexture,je));const pn=B.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&ne.update(N,B,an),(rn||De.receiveShadow!==N.receiveShadow)&&(De.receiveShadow=N.receiveShadow,Et.setValue(k,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(fn.envMap.value=ge,fn.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(fn.envMapIntensity.value=U.environmentIntensity),rn&&(Et.setValue(k,"toneMappingExposure",v.toneMappingExposure),De.needsLights&&kh(fn,Ss),te&&H.fog===!0&&J.refreshFogUniforms(fn,te),J.refreshMaterialUniforms(fn,H,V,K,p.state.transmissionRenderTarget[S.id]),Ba.upload(k,cl(De),fn,je)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ba.upload(k,cl(De),fn,je),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Et.setValue(k,"center",N.center),Et.setValue(k,"modelViewMatrix",N.modelViewMatrix),Et.setValue(k,"normalMatrix",N.normalMatrix),Et.setValue(k,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Xt=H.uniformsGroups;for(let Kt=0,Ya=Xt.length;Kt<Ya;Kt++){const pi=Xt[Kt];Xe.update(pi,an),Xe.bind(pi,an)}}return an}function kh(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Lh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,U,B){const H=Te.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Te.get(S.texture).__webglTexture=U,Te.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:B,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){const B=Te.get(S);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0};const zh=k.createFramebuffer();this.setRenderTarget=function(S,U=0,B=0){C=S,E=U,P=B;let H=!0,N=null,te=!1,fe=!1;if(S){const ge=Te.get(S);if(ge.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(k.FRAMEBUFFER,null),H=!1;else if(ge.__webglFramebuffer===void 0)je.setupRenderTarget(S);else if(ge.__hasExternalTextures)je.rebindTextures(S,Te.get(S.texture).__webglTexture,Te.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ie=S.depthTexture;if(ge.__boundDepthTexture!==Ie){if(Ie!==null&&Te.has(Ie)&&(S.width!==Ie.image.width||S.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(S)}}const Fe=S.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(fe=!0);const He=Te.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(He[U])?N=He[U][B]:N=He[U],te=!0):S.samples>0&&je.useMultisampledRTT(S)===!1?N=Te.get(S).__webglMultisampledFramebuffer:Array.isArray(He)?N=He[B]:N=He,R.copy(S.viewport),I.copy(S.scissor),O=S.scissorTest}else R.copy(ke).multiplyScalar(V).floor(),I.copy(Ke).multiplyScalar(V).floor(),O=pt;if(B!==0&&(N=zh),Ee.bindFramebuffer(k.FRAMEBUFFER,N)&&H&&Ee.drawBuffers(S,N),Ee.viewport(R),Ee.scissor(I),Ee.setScissorTest(O),te){const ge=Te.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,ge.__webglTexture,B)}else if(fe){const ge=U;for(let Fe=0;Fe<S.textures.length;Fe++){const He=Te.get(S.textures[Fe]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Fe,He.__webglTexture,B,ge)}}else if(S!==null&&B!==0){const ge=Te.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ge.__webglTexture,B)}M=-1},this.readRenderTargetPixels=function(S,U,B,H,N,te,fe,Me=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(ge=ge[fe]),ge){Ee.bindFramebuffer(k.FRAMEBUFFER,ge);try{const Fe=S.textures[Me],He=Fe.format,Ie=Fe.type;if(!Be.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-H&&B>=0&&B<=S.height-N&&(S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Me),k.readPixels(U,B,H,N,Pe.convert(He),Pe.convert(Ie),te))}finally{const Fe=C!==null?Te.get(C).__webglFramebuffer:null;Ee.bindFramebuffer(k.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(S,U,B,H,N,te,fe,Me=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(ge=ge[fe]),ge)if(U>=0&&U<=S.width-H&&B>=0&&B<=S.height-N){Ee.bindFramebuffer(k.FRAMEBUFFER,ge);const Fe=S.textures[Me],He=Fe.format,Ie=Fe.type;if(!Be.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Je),k.bufferData(k.PIXEL_PACK_BUFFER,te.byteLength,k.STREAM_READ),S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Me),k.readPixels(U,B,H,N,Pe.convert(He),Pe.convert(Ie),0);const lt=C!==null?Te.get(C).__webglFramebuffer:null;Ee.bindFramebuffer(k.FRAMEBUFFER,lt);const Ct=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await wu(k,Ct,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Je),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,te),k.deleteBuffer(Je),k.deleteSync(Ct),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,B=0){const H=Math.pow(2,-B),N=Math.floor(S.image.width*H),te=Math.floor(S.image.height*H),fe=U!==null?U.x:0,Me=U!==null?U.y:0;je.setTexture2D(S,0),k.copyTexSubImage2D(k.TEXTURE_2D,B,0,0,fe,Me,N,te),Ee.unbindTexture()};const Ih=k.createFramebuffer(),Dh=k.createFramebuffer();this.copyTextureToTexture=function(S,U,B=null,H=null,N=0,te=null){te===null&&(N!==0?(Xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=N,N=0):te=0);let fe,Me,ge,Fe,He,Ie,Je,lt,Ct;const vt=S.isCompressedTexture?S.mipmaps[te]:S.image;if(B!==null)fe=B.max.x-B.min.x,Me=B.max.y-B.min.y,ge=B.isBox3?B.max.z-B.min.z:1,Fe=B.min.x,He=B.min.y,Ie=B.isBox3?B.min.z:0;else{const pn=Math.pow(2,-N);fe=Math.floor(vt.width*pn),Me=Math.floor(vt.height*pn),S.isDataArrayTexture?ge=vt.depth:S.isData3DTexture?ge=Math.floor(vt.depth*pn):ge=1,Fe=0,He=0,Ie=0}H!==null?(Je=H.x,lt=H.y,Ct=H.z):(Je=0,lt=0,Ct=0);const dt=Pe.convert(U.format),De=Pe.convert(U.type);let St;U.isData3DTexture?(je.setTexture3D(U,0),St=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(je.setTexture2DArray(U,0),St=k.TEXTURE_2D_ARRAY):(je.setTexture2D(U,0),St=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);const tt=k.getParameter(k.UNPACK_ROW_LENGTH),an=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Bi=k.getParameter(k.UNPACK_SKIP_PIXELS),rn=k.getParameter(k.UNPACK_SKIP_ROWS),Ss=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,vt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,vt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Fe),k.pixelStorei(k.UNPACK_SKIP_ROWS,He),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ie);const Et=S.isDataArrayTexture||S.isData3DTexture,fn=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){const pn=Te.get(S),Xt=Te.get(U),Kt=Te.get(pn.__renderTarget),Ya=Te.get(Xt.__renderTarget);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,Kt.__webglFramebuffer),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ya.__webglFramebuffer);for(let pi=0;pi<ge;pi++)Et&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.get(S).__webglTexture,N,Ie+pi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.get(U).__webglTexture,te,Ct+pi)),k.blitFramebuffer(Fe,He,fe,Me,Je,lt,fe,Me,k.DEPTH_BUFFER_BIT,k.NEAREST);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(N!==0||S.isRenderTargetTexture||Te.has(S)){const pn=Te.get(S),Xt=Te.get(U);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,Ih),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,Dh);for(let Kt=0;Kt<ge;Kt++)Et?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pn.__webglTexture,N,Ie+Kt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pn.__webglTexture,N),fn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xt.__webglTexture,te,Ct+Kt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Xt.__webglTexture,te),N!==0?k.blitFramebuffer(Fe,He,fe,Me,Je,lt,fe,Me,k.COLOR_BUFFER_BIT,k.NEAREST):fn?k.copyTexSubImage3D(St,te,Je,lt,Ct+Kt,Fe,He,fe,Me):k.copyTexSubImage2D(St,te,Je,lt,Fe,He,fe,Me);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else fn?S.isDataTexture||S.isData3DTexture?k.texSubImage3D(St,te,Je,lt,Ct,fe,Me,ge,dt,De,vt.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(St,te,Je,lt,Ct,fe,Me,ge,dt,vt.data):k.texSubImage3D(St,te,Je,lt,Ct,fe,Me,ge,dt,De,vt):S.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,te,Je,lt,fe,Me,dt,De,vt.data):S.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,te,Je,lt,vt.width,vt.height,dt,vt.data):k.texSubImage2D(k.TEXTURE_2D,te,Je,lt,fe,Me,dt,De,vt);k.pixelStorei(k.UNPACK_ROW_LENGTH,tt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,an),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Bi),k.pixelStorei(k.UNPACK_SKIP_ROWS,rn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ss),te===0&&U.generateMipmaps&&k.generateMipmap(St),Ee.unbindTexture()},this.initRenderTarget=function(S){Te.get(S).__webglFramebuffer===void 0&&je.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?je.setTextureCube(S,0):S.isData3DTexture?je.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?je.setTexture2DArray(S,0):je.setTexture2D(S,0),Ee.unbindTexture()},this.resetState=function(){E=0,P=0,C=null,Ee.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const yh={meta:{htmlLang:"pl",title:"WYSPA ŚWIT — gra przetrwania",description:"WYSPA ŚWIT — oryginalna gra przetrwania i rozbierania świata. Rozbijaj wszystko, wytwarzaj broń, połącz trzy wieże i pokonaj Namiestnika Świtu.",gameTitle:"WYSPA ŚWIT",logo1:"WYSPA",logo2:"ŚWIT"},ui:{canvasAria:"Świat gry Wyspa Świt",loading:{wake:"Budzenie wyspy…",raise:"Wznoszenie wyspy…",tune:"Strojenie światła…",noWebgl:"Twoja przeglądarka nie obsługuje WebGL. Włącz akcelerację grafiki i odśwież stronę.",bootFail:"Nie udało się uruchomić gry. Sprawdź konsolę i odśwież stronę."},hud:{levelCap:"POZ.",mainQuest:"Główne zadanie",questStarter:"Przebudzenie",bag:"Ekwipunek",map:"Mapa",sound:"Dźwięk",menu:"Menu",minimap:"Mini mapa",bossName:"Namiestnik Świtu",heal:"Ulecz się",bomb:"Rzuć petardę",quickHeal:"Apteczka",quickBomb:"Petarda",desktopHints:"WASD – ruch · J / LPM – atak · Spacja – unik · E – interakcja · Q – leczenie · R – petarda · Z/X – zoom · Tab – ekwipunek · M – mapa",interact:"Interakcja",joystick:"Drążek ruchu",attack:"Atak",dodge:"Unik",touchInteract:"Interakcja",touchHeal:"Ulecz się",touchBomb:"Petarda",noFood:"Brak jedzenia",sideQuest:"Bursztyny Barnaby: {n}/3",level:"Poziom",damage:"Obrażenia",life:"Życie",time:"Czas",xp:"Doświadczenie",weapons:"Broń",dmgBadge:"{n} obr.",equipped:"Wyposażona",craftWeaponHint:"Wytwórz tę broń w zakładce Wytwarzanie.",equip:"Załóż",healFood:"Leczenie i jedzenie",use:"Użyj",noFoodHint:"Nie masz przy sobie jedzenia ani apteczek. Szukaj konserw w skrzyniach i beczkach albo wytwórz apteczkę z tkaniny i ziół.",materials:"Surowce",emptyMats:"Plecak na surowce jest pusty. Rozbij skrzynie i beczki w obozie, atakując je bronią.",special:"Przedmioty specjalne"},title:{kicker:"Oryginalna gra przetrwania",tag:"Wieczny świt. Trzy wieże. Jedno echo, które może go wreszcie zagłuszyć. Rozbierz wyspę, złom wszystko i dociągnij zmierzch.",feat1Title:"Rozbieraj wszystko",feat1Sub:"Skrzynie, auta, wieże, totemy",feat2Title:"Rzemiosło i poziomy",feat2Sub:"5 broni, petardy, umiejętności",feat3Title:"Trzy wieże i boss",feat3Sub:"Fabuła, sekrety, bursztyny",play:"GRAJ",continue:"Kontynuuj",howto:"Sterowanie",foot:"Telefon, tablet i komputer · Dotyk, klawiatura i pad · Zapis automatyczny w przeglądarce"},language:{label:"Język"},common:{close:"Zamknij"},tabs:{eq:{label:"Ekwipunek",title:"EKWIPUNEK",sub:"Broń, zapasy i surowce"},craft:{label:"Wytwarzanie",title:"WYTWARZANIE",sub:"Broń, apteczki i petardy"},skills:{label:"Umiejętności",title:"UMIEJĘTNOŚCI",sub:"Rozwijaj Marę za punkty z poziomów"},quests:{label:"Zadania",title:"ZADANIA",sub:"Główny wątek i zlecenia"},journal:{label:"Dziennik",title:"DZIENNIK",sub:"Pamiętniki znalezione na wyspie"},map:{label:"Mapa",title:"MAPA WYSPY",sub:"Świt, trzy wieże i Świątynia"},more:{label:"Więcej",title:"MENU GRY",sub:"Zapis, dźwięk i pomoc"}},craft:{hint:"<b>Warsztat:</b> wytwarzaj broń, apteczki, grillowaną rybę i petardy. Surowce zdobywasz, rozbijając wszystko na wyspie. Broń po wytworzeniu zostaje z tobą na stałe.",weapon:"Broń",item:"Przedmiot",owned:"Posiadasz tę broń",can:"Masz wszystkie surowce",missing:"Brakuje surowców",crafted:"Wytworzono",craft:"Wytwórz"},skills:{available:"Dostępne punkty:",max:"MAX",upgrade:"+ Rozwiń",pointsHint:"<b>Punkty umiejętności</b> zdobywasz za każdy nowy poziom. Zabijaj wrogów, rozbijaj przedmioty i wykonuj zadania, aby zdobywać doświadczenie."},quests:{main:"Główny wątek",side:"Zadanie poboczne",sideDone:"Zadanie poboczne ukończone",sideHint:"<b>Zadanie poboczne:</b> Porozmawiaj z Barnabą przy ognisku w obozie Ocalałych.",progress:"Postęp wyspy",notes:"Pamiętniki",broken:"Rozbite",kills:"Pokonani",campfires:"Ogniska"},journal:{title:"Pamiętniki",locked:"Nieodkryty pamiętnik",hint:"Złote znaczniki w świecie oznaczają pamiętniki. Podejdź do nich i użyj interakcji, aby przeczytać."},map:{aria:"Mapa Wyspy Świt",north:"N",player:"Mara",towerOn:"Wieża aktywna",towerOff:"Wieża nieaktywna",camp:"Ognisko",note:"Pamiętnik",amber:"Bursztyn",fishing:"Łowisko",boss:"Namiestnik",bossLabel:"NAMIESTNIK",labelTemple:"ŚWIĄTYNIA ŚWITU",labelCamp:"OCALALI",labelCity:"RUINY PORTU",labelForest:"SOSNOWY LAS",labelMarsh:"MGŁY BAGNA",labelBeach:"PLAŻA ROZBITKÓW"},more:{resume:"Wróć do gry",resumeSub:"Zamknij menu i wróć na wyspę",save:"Zapisz grę",saveSub:"Zapis lokalny · automatycznie co 10 s",help:"Sterowanie i pomoc",helpSub:"Dotyk, klawiatura, mysz i pad",soundOn:"Dźwięk: włączony",soundOff:"Dźwięk: wyłączony",soundSub:"Muzyka, morze i efekty dźwiękowe",fullscreenOn:"Pełny ekran: włączony",fullscreenOff:"Pełny ekran: wyłączony",fullscreenSub:"Ukrywa paski przeglądarki i dolną nawigację telefonu",landscapeOn:"Gra w poziomie: włączona",landscapeOff:"Gra w poziomie: wyłączona",landscapeSub:"Blokuje orientację poziomą na telefonie",autoSaveInfo:"Zapis automatyczny co 10 s · ostatni zapis: {time}",restart:"Nowa gra",restartConfirm:"Kliknij ponownie, aby potwierdzić",restartSub:"Rozpoczyna wyspę od początku (z potwierdzeniem)",restartConfirmSub:"Cały dotychczasowy postęp zostanie utracony",tip:"<b>Wskazówka:</b> {tip}",credits:"WYSPA ŚWIT · oryginalna gra przeglądarkowa<br>Three.js · proceduralna grafika, modele i dźwięk · zero zewnętrznych assetów<br>Postęp zapisuje się automatycznie po ważnych wydarzeniach, przy odpoczynku i co kilkanaście sekund."},help:{title:"STEROWANIE",sub:"Dotyk · klawiatura i mysz · pad",touchTitle:"Dotyk",keyboardTitle:"Klawiatura i mysz",padTitle:"Pad",move:"Ruch",attack:"Atak",dodge:"Unik",interact:"Interakcja",heal:"Leczenie",bomb:"Petarda",camera:"Kamera",menuRow:"Menu",touchMoveVal:"<kbd>Lewy drążek</kbd>",touchAttackVal:"Płomień (można przytrzymać)",touchDodgeVal:"Przycisk ze strzałkami",touchInteractVal:"Ręka — świeci, gdy coś jest w zasięgu",touchHealVal:"Serce",touchBombVal:"Bomba",touchCameraVal:"Stały rzut izometryczny",keyMoveVal:"<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / strzałki",keyAttackVal:"<kbd>J</kbd> / <kbd>LPM</kbd>",keyDodgeVal:"<kbd>Spacja</kbd>",keyInteractVal:"<kbd>E</kbd>",keyHealVal:"<kbd>Q</kbd>",keyBombVal:"<kbd>R</kbd>",keyCameraVal:"Stały rzut izometryczny · <kbd>Z</kbd><kbd>X</kbd> / kółko = zoom",keyMenuVal:"<kbd>Tab</kbd> ekwipunek · <kbd>M</kbd> mapa · <kbd>Esc</kbd> pauza",padMoveVal:"Lewy drążek / D-pad",padAttackVal:"<kbd>X</kbd> / <kbd>RT</kbd>",padDodgeVal:"<kbd>B</kbd> / <kbd>RB</kbd>",padInteractVal:"<kbd>A</kbd>",padHealVal:"<kbd>Y</kbd>",padBombVal:"<kbd>LB</kbd>",padCameraVal:"Prawy drążek: zoom w grze · przewijanie w menu",padMenuVal:"<kbd>Start</kbd> pauza · <kbd>Back</kbd> mapa · <kbd>L3</kbd> ekwipunek · <kbd>R3</kbd> pełny ekran · <kbd>Strzałki</kbd> wybór · <kbd>A</kbd> zatwierdź · <kbd>B</kbd> wstecz · <kbd>LB</kbd>/<kbd>RB</kbd> zakładki",tip:"<b>Wskazówka:</b> Prawie wszystko na wyspie można rozbić. Atakuj skrzynie, beczki, wraki aut, a nawet totemy — zdobędziesz surowce na broń i naprawę wież. Czerwony krąg na ziemi oznacza atak obszarowy: odejdź, zanim się zamknie."},camp:{sub:"Odpoczynek i podróż między ogniskami",unknownRegion:"Wyspa Świt",restInfo:"<b>Odpoczynek</b> przywraca pełne zdrowie i głód, zapisuje grę oraz odradza przeciwników na wyspie.",rest:"Odpocznij",restSub:"Pełne zdrowie, zapis gry, odrodzenie wrogów",travel:"Podróż",noOthers:"Nie odkryto jeszcze innych ognisk. Rozpal ognisko w terenie (2 drewna), aby móc do niego podróżować.",back:"Wróć"},dialogue:{next:"Dalej",end:"Zakończ"},death:{kicker:"Wyspa cię nie puściła",title:"CIEMNOŚĆ",text:"Padłeś na wiecznym świtem. Ognisko w obozie wciąż płonie.",respawn:"Odrodź się"},ending:{kicker:"Namiestnik pokonany",title:"NOWY ŚWIT",text:"Sygnał trzech wież rozlał się po wyspie. Bariera zniknęła, a nad Świątynią po raz pierwszy od czterystu dni coś się poruszyło — chłodny wiatr i zapowiedź prawdziwej nocy. Wyspa może wreszcie odetchnąć. Zostały jeszcze pamiętniki, bursztyny i miejsca, których nie zdążyłaś rozebrać.",statsTime:"Czas gry",statsLevel:"Poziom Mary",statsKills:"Pokonani wrogowie",statsBroken:"Rozbite przedmioty",statsNotes:"Pamiętniki",statsAmber:"Bursztyny",continue:"Kontynuuj eksplorację"},msg:{saveFight:"Nie można zapisać podczas walki o życie",saveFailed:"Nie udało się zapisać gry w tej przeglądarce",saved:"Zapisano grę",padConnected:"Pad podłączony — ikony przycisków na ekranie",fullscreenFail:"Pełny ekran nie jest dostępny w tej przeglądarce",landscapeOn:"Gra w poziomie włączona",landscapeOff:"Gra w poziomie wyłączona",landscapeUnsupported:"Ta przeglądarka nie blokuje orientacji — obróć telefon lub włącz pełny ekran",newQuest:"Nowe zadanie: {name}",newGameQuest:"Nowe zadanie: Przebudzenie",controlsTouch:"Drążek – ruch, płomień – atak. Porozmawiaj z Barnabą przy ognisku.",controlsKeys:"WASD – ruch, J – atak. Porozmawiaj z Barnabą przy ognisku.",loaded:"Wczytano zapis gry",hungry:"Jesteś głodna. Zjedz coś z ekwipunku (Q).",levelUp:"Poziom {level}! Masz nowy punkt umiejętności.",newLevel:"NOWY POZIOM",missingMats:"Brakuje surowców do wytworzenia tego przedmiotu",craftedEquip:"Wytworzono i założono: {name}",crafted:"Wytworzono: {name}",equipped:"Założono: {name}",skillLevel:"{name}: poziom {level}",dontNeed:"Nie potrzebujesz tego teraz",used:"Użyto: {name}",noHeal:"Brak apteczek i jedzenia. Szukaj konserw albo wytwórz apteczkę.",bossDefeated:"Namiestnik Świtu pokonany!",victory:"ZWYCIĘSTWO",islandYours:"Wyspa należy do ciebie. Odkrywaj dalej!",amberFound:"Bursztyn!",crystalFound:"Kryształ!",promptTalk:"Porozmawiaj z Barnabą",promptWorkbench:"Warsztat — wytwarzanie",promptRest:"Odpocznij: {name}",promptLight:"Rozpal: {name} (2 drewna)",promptActivate:"Aktywuj: {name} ({scrap} złomu, {electronics} elektroniki)",promptRead:"Przeczytaj: {title}",promptFish:"Złów rybę ({name})",sideQuestNew:"Nowe zadanie poboczne: Bursztyny Barnaby",amulet:"Amulet Bursztynowy: +30 maks. zdrowia i punkt umiejętności!",campfireLit:"Rozpalono ognisko: {name}",needWood:"Potrzebujesz 2 drewna, aby rozpalić to ognisko",missingList:"Brakuje surowców: {list}",scrapShort:"złom {have}/{need}",electronicsShort:"elektronika {have}/{need}",towerActive:"{name} aktywna!",barrierName:"Bariera opadła",barrierSub:"Świątynia Świtu czeka na północnym wschodzie",allTowers:"Wszystkie trzy wieże płoną! Bariera Świątyni opadła.",allNotes:"Odkryto wszystkie pamiętniki wyspy!",fishFloater:"+{n} Ryba",bossSub:"Strażnik wiecznego świtu",bossWakes:"Namiestnik budzi się! Unikaj czerwonych kręgów.",deathStats:"Padłeś na wiecznym świtcie po {time}. Poziom {level}, pokonani wrogowie: {kills}. Ognisko w obozie wciąż płonie.",respawned:"Odrodzono się przy ognisku Ocalałych",soundOff:"Dźwięk wyłączony",soundOn:"Dźwięk włączony",restFloater:"Odpoczynek",rested:"Odpoczywasz przy ognisku. Zdrowie i głód odnowione, wrogowie wrócili na wyspę.",travel:"Podróż: {name}",newGameStarted:"Nowa gra rozpoczęta",noStamina:"Brak kondycji na unik",noBombs:"Brak petard. Wytwórz je w menu (złom, tkanina, elektronika)."}},content:{names:{barnaba:"Barnaba"},items:{scrap:{name:"Złom",desc:"Kawałki metalu z rozbitych maszyn. Podstawa każdego rzemiosła."},wood:{name:"Drewno",desc:"Deski i gałęzie. Przydaje się w warsztacie i przy ognisku."},cloth:{name:"Tkanina",desc:"Strzępy ubrań i płótna. Do opatrunków i wzmocnień broni."},electronics:{name:"Elektronika",desc:"Układy, cewki i kondensatory. Niezbędne do naprawy wież."},herbs:{name:"Zioła",desc:"Lecznicze zioła z łąk i krzaków. Pachną gorzko, ale działają."},mushroom:{name:"Grzyby",desc:"Jadalne grzyby z wilgotnych zakątków wyspy."},canned:{name:"Konserwa",desc:"Konserwa z dawnych zapasów. Przywraca 25 zdrowia i zaspokaja głód."},fish:{name:"Ryba",desc:"Świeża ryba. Można ją upiec nad ogniskiem."},crystal:{name:"Kryształ",desc:"Świeci chłodnym błękitem. Wzmacnia broń elektryczną."},amber:{name:"Bursztyn",desc:"Ciepły, złocisty kamień z głębi wyspy. Barnaba zbiera takie od lat."},relic:{name:"Relikt",desc:"Tajemniczy przedmiot z czasów przed „Świtem”. Można go sprzedać lub zostawić na pamiątkę."},apteczka:{name:"Apteczka",desc:"Bandaże i zioła. Przywraca 60 zdrowia."},grilled_fish:{name:"Grillowana ryba",desc:"Chrupiąca skórka, miękki środek. Przywraca 40 zdrowia i zaspokaja głód."},firecracker:{name:"Petarda",desc:"Wybucha przed tobą. Rani wrogów i kruszy wszystko w promieniu 4 metrów."}},weapons:{kij:{name:"Kij podróżny",desc:"Zwykły kij. Nie wygląda groźnie, ale lepszy niż gołe ręce."},topor:{name:"Topór podróżny",desc:"Ostro nabijany topór. Radzi sobie z drewnem i z tym, co chodzi."},lom:{name:"Łom",desc:"Ciężki, stalowy łom. Kruszy beton, kości i złą passę."},bejsbol:{name:"Kij z gwoździami",desc:"Drewniany kij obity gwoździami. Szybki i bolesny."},taser:{name:"Tasak elektryczny",desc:"Naładowany kryształem tasak. Poraża wrogów na chwilę i tnie jak złoto."}},recipes:{topor:{name:"Topór podróżny",desc:"Solidny topór na początek. Otwiera drogę do cięższych narzędzi."},lom:{name:"Łom",desc:"Więcej siły przy każdym ciosie. Świetny do wraku i wandalizmu."},bejsbol:{name:"Kij z gwoździami",desc:"Szybki, złośliwy i skuteczny przeciwko biegaczom."},taser:{name:"Tasak elektryczny",desc:"Najlepsza broń na wyspie. Poraża cel prądem."},apteczka:{name:"Apteczka",desc:"Więcej opatrunków na ciężkie chwile."},grillowana_ryba:{name:"Grillowana ryba",desc:"Posiłek, który leczy i dodaje sił."},firecracker:{name:"Petarda",desc:"Wybuchowa rozrywka w podręcznej wersji."}},skills:{sila:{name:"Siła",desc:"+12% obrażeń od broni za każdy poziom."},kondycja:{name:"Kondycja",desc:"+22 maksymalnego zdrowia za każdy poziom."},zwinnosc:{name:"Zwinność",desc:"+16 maksymalnej kondycji i tańszy unik."},zlomiarz:{name:"Złomiarz",desc:"+18% szansy na dodatkowy przedmiot z każdego wraku."}},enemies:{shambler:{name:"Zbłąkany"},runner:{name:"Biegacz"},brute:{name:"Kolos"},spitter:{name:"Plujka"},boss:{name:"Namiestnik Świtu"}},regions:{temple:{name:"Świątynia Świtu",sub:"Serce wyspy bije pod kamieniem"},camp:{name:"Ocalali",sub:"Ostatnie bezpieczne ognisko"},city:{name:"Ruiny Portu",sub:"Miasto, które zasnęło w betonie"},forest:{name:"Sosnowy Las",sub:"Cisza gęstsza niż mgła"},beach:{name:"Plaża Rozbitków",sub:"Tam, gdzie morze oddaje wraki"},marsh:{name:"Mgliste Bagno",sub:"Coś tu wciąż pamięta..."},meadow:{name:"Łąki Pamięci",sub:"Środek wyspy, gdzie wszystko się zaczyna"}},campfires:{camp:{name:"Ognisko Ocalałych"},forest:{name:"Polana w Sosnowym Lesie"},bog:{name:"Szałas na Bagnie"},city:{name:"Stacja Portowa"}},towers:{city:{name:"Wieża Portowa",region:"Ruiny Portu"},forest:{name:"Wieża Leśna",region:"Sosnowy Las"},bog:{name:"Wieża Bagnenna",region:"Mgliste Bagno"}},notes:{note_1:{title:"Dziennik pokładowy „Aster”",place:"Wrak na plaży",text:`Dzień 17. Mgła gęstsza niż mapa. Kapitan kazał trzymać kurs na światło, które wcale nie gaśnie. O trzeciej nad ranem poczuliśmy ten dźwięk — niski, jakby cała woda dzwoniła.

Statek uderzył w mieliznę. Zostałam sama w szalupie. Gdy otworzyłam oczy, na horyzoncie wciąż był ten sam świt. Jakby noc nigdy nie przyszła.`},note_2:{title:"Notatka ratownika",place:"Wiatrak na Łąkach",text:`Nie zamienili się w potwory w jedną noc. Najpierw przestali spać. Potem przestali odróżniać twarze. Na końcu przestali słyszeć własne imiona.

Zostało nas siedmioro. Barnaba mówi, że to sygnał z wież. Ja mówię, że to klątwa. Wiatrak nadal się kręci, chociaż nikt go nie nakręca. To chyba nie jest dobry znak.`},note_3:{title:"Protokół wieży",place:"Ruiny Dworca",text:`PROTOKÓŁ SERWISOWY — WIEŻA PORT-01
Trzy przekaźniki tworzą jedno Echo. Każdy potrzebuje czterech jednostek złomu i dwóch modułów elektroniki, żeby wrócić do sieci.

Uwaga: Namiestnik zablokował Świątynię. Bariera zejdzie tylko wtedy, gdy wszystkie trzy wieże odpowiedzą. Jeśli to czytasz — nie idź tam sam.`},note_4:{title:"List leśnika",place:"Chata w Sosnowym Lesie",text:`Ptaki odleciały pierwsze. Potem zniknęły sarny, a w lesie zostały tylko te chude, biegające sylwetki. Nie atakują, dopóki nie staniesz w miejscu.

Zostawiłem w chacie zapas płótna i puszek. Jeśli tu wejdziesz, weź wszystko. I nie ufaj ciszy — w tym lesie cisza zawsze coś obserwuje.`},note_5:{title:"Modlitwa bagienna",place:"Szałas na Bagnie",text:`Światło jest obietnicą, że jeszcze nie wszystko się skończyło. Namiestnik obiecał nam wieczny świt. Mówił, że noc jest ciemnością, a ciemność jest strachem.

Nie zauważyliśmy, kiedy przestał mówić „my”. Bagno pamięta jego prawdziwe imię. Ja już nie.`},note_6:{title:"Ostatni wpis Namiestnika",place:"Brama Świątyni",text:`Chciałem tylko, żeby wreszcie nastał spokój. Bez snów, bez koszmarów, bez poranków, w których trzeba wstawać. Projekt ŚWIT miał odebrać ludziom lęk.

Odebrał im wszystko inne. Gdy stałem w obserwatorium i patrzyłem na martwe twarze, zrozumiałem, że boję się już tylko jednego: że ktoś w końcu zgasi światło.

Jeśli tu dotarłeś — zrób to. Dokończ zmierzch.`}},dialogues:{barnaba_intro:["Mara... dobrze, że się obudziłaś. Morze wyrzuciło cię na brzeg trzy dni temu. Ledwo zipałaś.","Ta wyspa nazywa się Świt. I od czterystu dni naprawdę nie miała świtu — tylko to wieczne, mętne światło. Ludzie przestali spać, a potem przestali być sobą.","W mieście, w lesie i na bagnie stoją trzy wieże przekaźnikowe. Połącz je, a ich Echo zagłuszy sygnał Namiestnika. Tylko wtedy brama Świątyni się otworzy.","Zanim tam pójdziesz... wybacz, gardło mi wyschło. Zbierz złom i drewno, zrób sobie topór. Rozbijaj wszystko, co się rusza. Albo i nie rusza."],barnaba_amber_offer:["Jest jeszcze coś. Na plaży, w lesie i na bagnie leżą bursztynowe głazy. Za trzy takie kamienie dam ci coś, co doda ci sił."],barnaba_amber_wait:["Bursztyn świeci ciepłem, którego tu brakuje. Szukaj go na plaży, w lesie i na bagnie. Trzy kamienie wystarczą."],barnaba_amber_done:["Trzy bursztyny... Piękne. Weź ten amulet. Nie wiem, kto go zrobił, ale nosi w sobie dawny blask."],barnaba_after:["Trzymaj się, Mara. Jeśli światło w wieżach znów się zapali, może doczekamy prawdziwej nocy."]},tips:["Atakuj wszystko — niemal każdy przedmiot na wyspie można rozbić i przetworzyć na surowce.","Unik kosztuje kondycję, ale daje chwilę nietykalności. Używaj go, gdy wróg się zamachnie.","Odpoczynek przy ognisku leczy, zapisuje grę i odradza wrogów. Możesz też podróżować między ogniskami.","Elektronika jest kluczowa: szukaj jej w automatach, telewizorach, komputerach i wrakach aut.","Petardy możesz wytworzyć w ekwipunku. Świetnie radzą sobie z grupami wrogów i twardymi przeszkodami.","Czerwony okrąg na ziemi oznacza atak obszarowy. Odejdź, zanim się zamknie."],quests:{q_talk:{title:"Przebudzenie",desc:"Ktoś musiał wyciągnąć cię z wody. Rozejrzyj się po obozowisku.",steps:["Porozmawiaj z Barnabą przy ognisku"]},q_gather:{title:"Narzędzia przetrwania",desc:"Bez porządnego narzędzia nie przetrwasz na wyspie. Rozbijaj skrzynie, beczki i wszystko, co da się rozebrać.",steps:["Zbierz surowce na topór (drewno 3, złom 4)","Wytwórz Topór podróżny w zakładce Wytwarzanie"]},q_towers:{title:"Trzy wieże",desc:"Echo trzech wież zagłuszy sygnał Namiestnika. Każda wieża potrzebuje 4 złomu i 2 elektroniki.",step:"Aktywuj: {tower} ({region})"},q_boss:{title:"Serce Świtu",desc:"Bariera opadła. Wejdź do Świątyni Świtu na północnym wschodzie i zmierz się z Namiestnikiem.",steps:["Pokonaj Namiestnika Świtu w obserwatorium"]},q_done:{title:"Nowy świt",desc:"Sygnał ruszył w świat. Wyspa wreszcie może odetchnąć. Zostały jeszcze sekrety, które warto odkryć.",steps:["Odkryj wszystkie pamiętniki (znaleziono: patrz Dziennik)"]}},sideQuest:{s_amber:{title:"Bursztyny Barnaby",desc:"Trzy bursztynowe głazy ukryto na plaży, w lesie i na bagnie. Rozbij je i przynieś bursztyny staremu rybakowi.",steps:["Znajdź bursztynowe głazy (szukaj bursztynowego blasku)","Oddaj bursztyny Barnabie ({n}/3)"]}},props:{crate:"Skrzynia",barrel:"Beczka",fence:"Parkan",table:"Stół",chair:"Krzesło",mailbox:"Skrzynka pocztowa",trash:"Kosz",sign:"Drewniany znak",vending:"Automat",tv:"Telewizor",computer:"Komputer",car:"Wrak auta",grave:"Nagrobek",bush:"Krzak",mushroom:"Grzyby",amber:"Bursztynowy głaz",crystal:"Kryształowa żyła",totem:"Totem bagienny",chest:"Skrzynia skarbów"},fishing:{lake:"Łowisko nad jeziorem",beach:"Brzeg morza"},buildings:{station:"Dworzec",pharmacy:"Apteka",forester:"Chata leśnika"}}},Eg={meta:{htmlLang:"en",title:"DAWN ISLE — survival game",description:"DAWN ISLE — an original survival and world-dismantling game. Break everything, craft weapons, link three towers and defeat the Steward of Dawn.",gameTitle:"DAWN ISLE",logo1:"DAWN",logo2:"ISLE"},ui:{canvasAria:"Dawn Isle game world",loading:{wake:"Waking the island…",raise:"Raising the island…",tune:"Tuning the light…",noWebgl:"Your browser does not support WebGL. Enable graphics acceleration and reload the page.",bootFail:"The game failed to start. Check the console and reload the page."},hud:{levelCap:"LVL",mainQuest:"Main quest",questStarter:"Awakening",bag:"Inventory",map:"Map",sound:"Sound",menu:"Menu",minimap:"Minimap",bossName:"Steward of Dawn",heal:"Heal yourself",bomb:"Throw a firecracker",quickHeal:"Medkit",quickBomb:"Firecracker",desktopHints:"WASD – move · J / LMB – attack · Space – dodge · E – interact · Q – heal · R – firecracker · Z/X – zoom · Tab – inventory · M – map",interact:"Interact",joystick:"Movement stick",attack:"Attack",dodge:"Dodge",touchInteract:"Interact",touchHeal:"Heal yourself",touchBomb:"Firecracker",noFood:"No food",sideQuest:"Barnaba's ambers: {n}/3",level:"Level",damage:"Damage",life:"Health",time:"Time",xp:"Experience",weapons:"Weapons",dmgBadge:"{n} dmg",equipped:"Equipped",craftWeaponHint:"Craft this weapon in the Crafting tab.",equip:"Equip",healFood:"Healing and food",use:"Use",noFoodHint:"You are carrying no food or medkits. Look for cans in crates and barrels, or craft a medkit from cloth and herbs.",materials:"Materials",emptyMats:"Your material bag is empty. Attack crates and barrels around the camp with your weapon to break them open.",special:"Special items"},title:{kicker:"An original survival game",tag:"Endless dawn. Three towers. One echo that can finally drown it out. Dismantle the island, scrap everything and bring on the dusk.",feat1Title:"Break everything",feat1Sub:"Crates, cars, towers, totems",feat2Title:"Crafting and levels",feat2Sub:"5 weapons, firecrackers, skills",feat3Title:"Three towers and a boss",feat3Sub:"Story, secrets, amber",play:"PLAY",continue:"Continue",howto:"Controls",foot:"Phone, tablet and computer · Touch, keyboard and gamepad · Automatic saving in your browser"},language:{label:"Language"},common:{close:"Close"},tabs:{eq:{label:"Inventory",title:"INVENTORY",sub:"Weapons, supplies and materials"},craft:{label:"Crafting",title:"CRAFTING",sub:"Weapons, medkits and firecrackers"},skills:{label:"Skills",title:"SKILLS",sub:"Develop Mara with level points"},quests:{label:"Quests",title:"QUESTS",sub:"Main storyline and side jobs"},journal:{label:"Journal",title:"JOURNAL",sub:"Diaries found on the island"},map:{label:"Map",title:"ISLAND MAP",sub:"Dawn, three towers and the Temple"},more:{label:"More",title:"GAME MENU",sub:"Save, sound and help"}},craft:{hint:"<b>Workbench:</b> craft weapons, medkits, grilled fish and firecrackers. Gather materials by breaking everything on the island. Once crafted, weapons stay with you for good.",weapon:"Weapon",item:"Item",owned:"You own this weapon",can:"You have all the materials",missing:"Missing materials",crafted:"Crafted",craft:"Craft"},skills:{available:"Available points:",max:"MAX",upgrade:"+ Upgrade",pointsHint:"<b>Skill points</b> are earned with every new level. Defeat enemies, break objects and complete quests to gain experience."},quests:{main:"Main storyline",side:"Side quest",sideDone:"Side quest complete",sideHint:"<b>Side quest:</b> Talk to Barnaba at the campfire in the Survivors' camp.",progress:"Island progress",notes:"Diaries",broken:"Broken",kills:"Defeated",campfires:"Campfires"},journal:{title:"Diaries",locked:"Undiscovered diary",hint:"Golden markers in the world indicate diaries. Walk up to them and interact to read."},map:{aria:"Map of Dawn Isle",north:"N",player:"Mara",towerOn:"Tower active",towerOff:"Tower inactive",camp:"Campfire",note:"Diary",amber:"Amber",fishing:"Fishing spot",boss:"Steward",bossLabel:"STEWARD",labelTemple:"TEMPLE OF DAWN",labelCamp:"SURVIVORS",labelCity:"PORT RUINS",labelForest:"PINE FOREST",labelMarsh:"MISTY MARSH",labelBeach:"CASTAWAYS' BEACH"},more:{resume:"Back to game",resumeSub:"Close the menu and return to the island",save:"Save game",saveSub:"Local save · autosaved every 10 s",help:"Controls and help",helpSub:"Touch, keyboard, mouse and gamepad",soundOn:"Sound: on",soundOff:"Sound: off",soundSub:"Music, sea and sound effects",fullscreenOn:"Fullscreen: on",fullscreenOff:"Fullscreen: off",fullscreenSub:"Hides browser bars and the phone navigation bar",landscapeOn:"Landscape play: on",landscapeOff:"Landscape play: off",landscapeSub:"Locks the phone to landscape orientation",autoSaveInfo:"Autosave every 10 s · last save: {time}",restart:"New game",restartConfirm:"Click again to confirm",restartSub:"Starts the island over (with confirmation)",restartConfirmSub:"All current progress will be lost",tip:"<b>Tip:</b> {tip}",credits:"DAWN ISLE · an original browser game<br>Three.js · procedural graphics, models and sound · zero external assets<br>Progress saves automatically after important events, when resting, and every few seconds."},help:{title:"CONTROLS",sub:"Touch · keyboard and mouse · gamepad",touchTitle:"Touch",keyboardTitle:"Keyboard and mouse",padTitle:"Gamepad",move:"Move",attack:"Attack",dodge:"Dodge",interact:"Interact",heal:"Heal",bomb:"Firecracker",camera:"Camera",menuRow:"Menu",touchMoveVal:"<kbd>Left stick</kbd>",touchAttackVal:"Flame (hold to keep attacking)",touchDodgeVal:"Arrow button",touchInteractVal:"Hand — glows when something is in reach",touchHealVal:"Heart",touchBombVal:"Bomb",touchCameraVal:"Fixed isometric view",keyMoveVal:"<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / arrow keys",keyAttackVal:"<kbd>J</kbd> / <kbd>LMB</kbd>",keyDodgeVal:"<kbd>Space</kbd>",keyInteractVal:"<kbd>E</kbd>",keyHealVal:"<kbd>Q</kbd>",keyBombVal:"<kbd>R</kbd>",keyCameraVal:"Fixed isometric view · <kbd>Z</kbd><kbd>X</kbd> / wheel = zoom",keyMenuVal:"<kbd>Tab</kbd> inventory · <kbd>M</kbd> map · <kbd>Esc</kbd> pause",padMoveVal:"Left stick / D-pad",padAttackVal:"<kbd>X</kbd> / <kbd>RT</kbd>",padDodgeVal:"<kbd>B</kbd> / <kbd>RB</kbd>",padInteractVal:"<kbd>A</kbd>",padHealVal:"<kbd>Y</kbd>",padBombVal:"<kbd>LB</kbd>",padCameraVal:"Right stick: zoom in game · scroll in menus",padMenuVal:"<kbd>Start</kbd> pause · <kbd>Back</kbd> map · <kbd>L3</kbd> inventory · <kbd>R3</kbd> fullscreen · <kbd>D-pad</kbd> select · <kbd>A</kbd> confirm · <kbd>B</kbd> back · <kbd>LB</kbd>/<kbd>RB</kbd> tabs",tip:"<b>Tip:</b> Almost everything on the island can be smashed. Attack crates, barrels, car wrecks and even totems — you will get materials for weapons and tower repairs. A red circle on the ground marks an area attack: step away before it closes."},camp:{sub:"Rest and travel between campfires",unknownRegion:"Dawn Isle",restInfo:"<b>Resting</b> restores full health and hunger, saves the game and respawns enemies on the island.",rest:"Rest",restSub:"Full health, save game, respawn enemies",travel:"Travel",noOthers:"No other campfires discovered yet. Light a campfire in the wild (2 wood) to be able to travel to it.",back:"Back"},dialogue:{next:"Next",end:"Finish"},death:{kicker:"The island would not let you go",title:"DARKNESS",text:"You fell in the endless dawn. The campfire in the camp is still burning.",respawn:"Respawn"},ending:{kicker:"Steward defeated",title:"A NEW DAWN",text:"The signal of three towers spread across the island. The barrier vanished, and above the Temple something stirred for the first time in four hundred days — a cool wind and the promise of a real night. The island can finally breathe. Diaries, amber and places you had no time to dismantle remain.",statsTime:"Play time",statsLevel:"Mara's level",statsKills:"Enemies defeated",statsBroken:"Objects broken",statsNotes:"Diaries",statsAmber:"Amber",continue:"Continue exploring"},msg:{saveFight:"You cannot save while fighting for your life",saveFailed:"Could not save the game in this browser",saved:"Game saved",padConnected:"Gamepad connected — button icons shown on screen",fullscreenFail:"Fullscreen is not available in this browser",landscapeOn:"Landscape play enabled",landscapeOff:"Landscape play disabled",landscapeUnsupported:"This browser cannot lock orientation — rotate your phone or enable fullscreen",newQuest:"New quest: {name}",newGameQuest:"New quest: Awakening",controlsTouch:"Stick – move, flame – attack. Talk to Barnaba at the campfire.",controlsKeys:"WASD – move, J – attack. Talk to Barnaba at the campfire.",loaded:"Game loaded",hungry:"You are hungry. Eat something from your inventory (Q).",levelUp:"Level {level}! You have a new skill point.",newLevel:"NEW LEVEL",missingMats:"Not enough materials to craft this item",craftedEquip:"Crafted and equipped: {name}",crafted:"Crafted: {name}",equipped:"Equipped: {name}",skillLevel:"{name}: level {level}",dontNeed:"You don't need this right now",used:"Used: {name}",noHeal:"No medkits or food. Look for cans or craft a medkit.",bossDefeated:"The Steward of Dawn is defeated!",victory:"VICTORY",islandYours:"The island is yours. Keep exploring!",amberFound:"Amber!",crystalFound:"Crystal!",promptTalk:"Talk to Barnaba",promptWorkbench:"Workbench — crafting",promptRest:"Rest: {name}",promptLight:"Light: {name} (2 wood)",promptActivate:"Activate: {name} ({scrap} scrap, {electronics} electronics)",promptRead:"Read: {title}",promptFish:"Catch a fish ({name})",sideQuestNew:"New side quest: Barnaba's Ambers",amulet:"Amber Amulet: +30 max health and a skill point!",campfireLit:"Campfire lit: {name}",needWood:"You need 2 wood to light this campfire",missingList:"Missing materials: {list}",scrapShort:"scrap {have}/{need}",electronicsShort:"electronics {have}/{need}",towerActive:"{name} active!",barrierName:"The barrier has fallen",barrierSub:"The Temple of Dawn awaits in the northeast",allTowers:"All three towers are burning! The Temple barrier has fallen.",allNotes:"All diaries on the island discovered!",fishFloater:"+{n} Fish",bossSub:"Guardian of the endless dawn",bossWakes:"The Steward is waking! Avoid the red circles.",deathStats:"You fell in the endless dawn after {time}. Level {level}, enemies defeated: {kills}. The campfire in the camp is still burning.",respawned:"Respawned at the Survivors' campfire",soundOff:"Sound off",soundOn:"Sound on",restFloater:"Rest",rested:"You rest by the campfire. Health and hunger restored, enemies have returned to the island.",travel:"Travel: {name}",newGameStarted:"New game started",noStamina:"Not enough stamina to dodge",noBombs:"No firecrackers. Craft them in the menu (scrap, cloth, electronics)."}},content:{names:{barnaba:"Barnaba"},items:{scrap:{name:"Scrap",desc:"Pieces of metal from broken machines. The basis of all crafting."},wood:{name:"Wood",desc:"Planks and branches. Useful at the workbench and the campfire."},cloth:{name:"Cloth",desc:"Rags of clothing and canvas. For bandages and weapon reinforcements."},electronics:{name:"Electronics",desc:"Circuits, coils and capacitors. Essential for repairing towers."},herbs:{name:"Herbs",desc:"Medicinal herbs from meadows and bushes. They taste bitter, but they work."},mushroom:{name:"Mushrooms",desc:"Edible mushrooms from the damp corners of the island."},canned:{name:"Canned food",desc:"Canned food from old supplies. Restores 25 health and satisfies hunger."},fish:{name:"Fish",desc:"Fresh fish. It can be grilled over a campfire."},crystal:{name:"Crystal",desc:"Glows with a cool blue light. Empowers electric weapons."},amber:{name:"Amber",desc:"A warm, golden stone from deep within the island. Barnaba has collected these for years."},relic:{name:"Relic",desc:"A mysterious object from before the “Dawn”. You can sell it or keep it as a keepsake."},apteczka:{name:"Medkit",desc:"Bandages and herbs. Restores 60 health."},grilled_fish:{name:"Grilled fish",desc:"Crispy skin, tender middle. Restores 40 health and satisfies hunger."},firecracker:{name:"Firecracker",desc:"Explodes in front of you. Hurts enemies and shatters everything within 4 metres."}},weapons:{kij:{name:"Traveler's stick",desc:"An ordinary stick. It doesn't look dangerous, but it's better than bare hands."},topor:{name:"Traveler's axe",desc:"A sharply forged axe. Handles wood and anything that walks."},lom:{name:"Crowbar",desc:"A heavy steel crowbar. Crushes concrete, bones and bad luck."},bejsbol:{name:"Nail bat",desc:"A wooden bat studded with nails. Fast and painful."},taser:{name:"Electric cleaver",desc:"A crystal-charged cleaver. Stuns enemies for a moment and cuts like gold."}},recipes:{topor:{name:"Traveler's axe",desc:"A solid axe to start with. Opens the way to heavier tools."},lom:{name:"Crowbar",desc:"More force with every blow. Great for wrecks and vandalism."},bejsbol:{name:"Nail bat",desc:"Fast, spiteful and effective against runners."},taser:{name:"Electric cleaver",desc:"The best weapon on the island. Shocks the target with electricity."},apteczka:{name:"Medkit",desc:"More bandages for hard times."},grillowana_ryba:{name:"Grilled fish",desc:"A meal that heals and restores strength."},firecracker:{name:"Firecracker",desc:"Explosive entertainment in a pocket-sized form."}},skills:{sila:{name:"Strength",desc:"+12% weapon damage per level."},kondycja:{name:"Endurance",desc:"+22 maximum health per level."},zwinnosc:{name:"Agility",desc:"+16 maximum stamina and cheaper dodges."},zlomiarz:{name:"Scrapper",desc:"+18% chance of an extra item from every wreck."}},enemies:{shambler:{name:"Shambler"},runner:{name:"Runner"},brute:{name:"Brute"},spitter:{name:"Spitter"},boss:{name:"Steward of Dawn"}},regions:{temple:{name:"Temple of Dawn",sub:"The heart of the island beats beneath the stone"},camp:{name:"Survivors",sub:"The last safe campfire"},city:{name:"Port Ruins",sub:"A city that fell asleep in concrete"},forest:{name:"Pine Forest",sub:"A silence thicker than fog"},beach:{name:"Castaways' Beach",sub:"Where the sea gives back wrecks"},marsh:{name:"Misty Marsh",sub:"Something here still remembers..."},meadow:{name:"Meadows of Memory",sub:"The middle of the island, where everything begins"}},campfires:{camp:{name:"Survivors' Campfire"},forest:{name:"Clearing in the Pine Forest"},bog:{name:"Swamp Hut"},city:{name:"Port Station"}},towers:{city:{name:"Port Tower",region:"Port Ruins"},forest:{name:"Forest Tower",region:"Pine Forest"},bog:{name:"Swamp Tower",region:"Misty Marsh"}},notes:{note_1:{title:"Ship's log of the “Aster”",place:"Wreck on the beach",text:`Day 17. The fog is thicker than the map. The captain ordered us to hold course toward a light that never goes out. At three in the morning we felt that sound — low, as if all the water were ringing.

The ship struck a shoal. I was left alone in the lifeboat. When I opened my eyes, the same dawn was still on the horizon. As if night had never come.`},note_2:{title:"Rescuer's note",place:"Windmill in the Meadows",text:`They didn't turn into monsters in one night. First they stopped sleeping. Then they stopped telling faces apart. In the end they stopped hearing their own names.

Seven of us were left. Barnaba says it's a signal from the towers. I say it's a curse. The windmill keeps turning even though nobody winds it. That's probably not a good sign.`},note_3:{title:"Tower protocol",place:"Station ruins",text:`SERVICE PROTOCOL — PORT TOWER-01
Three relays make one Echo. Each needs four units of scrap and two electronics modules to return to the network.

Warning: the Steward has sealed the Temple. The barrier will fall only when all three towers respond. If you are reading this — do not go there alone.`},note_4:{title:"Forester's letter",place:"Cabin in the Pine Forest",text:`The birds left first. Then the deer vanished, and only those thin, running silhouettes remained in the forest. They don't attack until you stand still.

I left a supply of canvas and cans in the cabin. If you come in here, take everything. And don't trust the silence — in this forest, silence is always watching something.`},note_5:{title:"Swamp prayer",place:"Swamp Hut",text:`Light is a promise that not everything is over yet. The Steward promised us endless dawn. He said night is darkness, and darkness is fear.

We didn't notice when he stopped saying “we”. The swamp remembers his real name. I no longer do.`},note_6:{title:"The Steward's last entry",place:"Temple gate",text:`I only wanted peace at last. No dreams, no nightmares, no mornings when you have to get up. Project DAWN was meant to take fear away from people.

It took everything else from them. When I stood in the observatory and looked at the dead faces, I understood that only one fear remained in me: that someone would finally turn off the light.

If you have made it here — do it. Finish the dusk.`}},dialogues:{barnaba_intro:["Mara... good to see you awake. The sea washed you ashore three days ago. You were barely breathing.","This island is called Dawn. And for four hundred days it has had no real dawn — only this endless, hazy light. People stopped sleeping, and then they stopped being themselves.","There are three relay towers: in the city, in the forest and in the swamp. Link them, and their Echo will drown out the Steward's signal. Only then will the Temple gate open.","Before you go there... forgive me, my throat is dry. Gather scrap and wood, make yourself an axe. Break everything that moves. Or doesn't move."],barnaba_amber_offer:["There is something else. Amber boulders lie on the beach, in the forest and in the swamp. Bring me three of those stones and I'll give you something to make you stronger."],barnaba_amber_wait:["Amber glows with a warmth this place lacks. Look for it on the beach, in the forest and in the swamp. Three stones will be enough."],barnaba_amber_done:["Three ambers... Beautiful. Take this amulet. I don't know who made it, but it carries an old shine within."],barnaba_after:["Take care, Mara. If the light in the towers burns again, maybe we'll live to see a real night."]},tips:["Attack everything — almost every object on the island can be broken down into materials.","Dodging costs stamina, but grants a moment of invulnerability. Use it when an enemy winds up a swing.","Resting at a campfire heals, saves the game and respawns enemies. You can also travel between campfires.","Electronics are crucial: look for them in vending machines, TVs, computers and car wrecks.","You can craft firecrackers in your inventory. They are great against groups of enemies and tough obstacles.","A red circle on the ground marks an area attack. Step away before it closes."],quests:{q_talk:{title:"Awakening",desc:"Someone must have pulled you out of the water. Look around the camp.",steps:["Talk to Barnaba at the campfire"]},q_gather:{title:"Tools of survival",desc:"Without a proper tool you won't survive on the island. Smash crates, barrels and everything that can be dismantled.",steps:["Gather materials for an axe (wood 3, scrap 4)","Craft the Traveler's axe in the Crafting tab"]},q_towers:{title:"Three towers",desc:"The echo of three towers will drown out the Steward's signal. Each tower needs 4 scrap and 2 electronics.",step:"Activate: {tower} ({region})"},q_boss:{title:"Heart of Dawn",desc:"The barrier has fallen. Enter the Temple of Dawn in the northeast and face the Steward.",steps:["Defeat the Steward of Dawn in the observatory"]},q_done:{title:"A new dawn",desc:"The signal has spread across the world. The island can finally breathe. Secrets still remain to be discovered.",steps:["Discover all diaries (found: see Journal)"]}},sideQuest:{s_amber:{title:"Barnaba's Ambers",desc:"Three amber boulders are hidden on the beach, in the forest and in the swamp. Break them and bring the amber to the old fisherman.",steps:["Find the amber boulders (look for an amber glow)","Give the amber to Barnaba ({n}/3)"]}},props:{crate:"Crate",barrel:"Barrel",fence:"Fence",table:"Table",chair:"Chair",mailbox:"Mailbox",trash:"Bin",sign:"Wooden sign",vending:"Vending machine",tv:"Television",computer:"Computer",car:"Car wreck",grave:"Gravestone",bush:"Bush",mushroom:"Mushrooms",amber:"Amber boulder",crystal:"Crystal vein",totem:"Swamp totem",chest:"Treasure chest"},fishing:{lake:"Lake fishing spot",beach:"Seashore"},buildings:{station:"Station",pharmacy:"Pharmacy",forester:"Forester's cabin"}}},Tg={meta:{htmlLang:"fr",title:"ÎLE DE L'AUBE — jeu de survie",description:"ÎLE DE L'AUBE — un jeu original de survie et de démontage du monde. Brisez tout, fabriquez des armes, reliez trois tours et vainquez l'Intendant de l'Aube.",gameTitle:"ÎLE DE L'AUBE",logo1:"ÎLE DE",logo2:"L'AUBE"},ui:{canvasAria:"Monde du jeu Île de l'Aube",loading:{wake:"Réveil de l'île…",raise:"Élévation de l'île…",tune:"Réglage de la lumière…",noWebgl:"Votre navigateur ne prend pas en charge WebGL. Activez l'accélération graphique et rechargez la page.",bootFail:"Le jeu n'a pas pu démarrer. Vérifiez la console et rechargez la page."},hud:{levelCap:"NIV.",mainQuest:"Quête principale",questStarter:"Éveil",bag:"Inventaire",map:"Carte",sound:"Son",menu:"Menu",minimap:"Mini-carte",bossName:"Intendant de l'Aube",heal:"Soignez-vous",bomb:"Lancer un pétard",quickHeal:"Trousse de soins",quickBomb:"Pétard",desktopHints:"ZQSD – déplacement · J / Clic gauche – attaque · Espace – esquive · E – interaction · Q – soin · R – pétard · Z/X – zoom · Tab – inventaire · M – carte",interact:"Interaction",joystick:"Joystick de déplacement",attack:"Attaque",dodge:"Esquive",touchInteract:"Interaction",touchHeal:"Soignez-vous",touchBomb:"Pétard",noFood:"Pas de nourriture",sideQuest:"Ambres de Barnaba : {n}/3",level:"Niveau",damage:"Dégâts",life:"Vie",time:"Temps",xp:"Expérience",weapons:"Armes",dmgBadge:"{n} dég.",equipped:"Équipée",craftWeaponHint:"Fabriquez cette arme dans l'onglet Fabrication.",equip:"Équiper",healFood:"Soins et nourriture",use:"Utiliser",noFoodHint:"Vous n'avez ni nourriture ni trousse de soins. Cherchez des conserves dans les caisses et les tonneaux, ou fabriquez une trousse avec du tissu et des herbes.",materials:"Matériaux",emptyMats:"Votre sac de matériaux est vide. Attaquez les caisses et les tonneaux du camp avec votre arme pour les briser.",special:"Objets spéciaux"},title:{kicker:"Un jeu de survie original",tag:"Aube éternelle. Trois tours. Un écho qui peut enfin la couvrir. Démontez l'île, mettez tout à la casse et amenez le crépuscule.",feat1Title:"Brisez tout",feat1Sub:"Caisses, voitures, tours, totems",feat2Title:"Artisanat et niveaux",feat2Sub:"5 armes, pétards, compétences",feat3Title:"Trois tours et un boss",feat3Sub:"Histoire, secrets, ambres",play:"JOUER",continue:"Continuer",howto:"Commandes",foot:"Téléphone, tablette et ordinateur · Tactile, clavier et manette · Sauvegarde automatique dans le navigateur"},language:{label:"Langue"},common:{close:"Fermer"},tabs:{eq:{label:"Inventaire",title:"INVENTAIRE",sub:"Armes, vivres et matériaux"},craft:{label:"Fabrication",title:"FABRICATION",sub:"Armes, trousses de soins et pétards"},skills:{label:"Compétences",title:"COMPÉTENCES",sub:"Développez Mara avec les points de niveau"},quests:{label:"Quêtes",title:"QUÊTES",sub:"Intrigue principale et missions"},journal:{label:"Journal",title:"JOURNAL",sub:"Journaux trouvés sur l'île"},map:{label:"Carte",title:"CARTE DE L'ÎLE",sub:"L'Aube, trois tours et le Temple"},more:{label:"Plus",title:"MENU DU JEU",sub:"Sauvegarde, son et aide"}},craft:{hint:"<b>Établi :</b> fabriquez armes, trousses de soins, poisson grillé et pétards. Récupérez des matériaux en brisant tout sur l'île. Une arme fabriquée reste à vous pour toujours.",weapon:"Arme",item:"Objet",owned:"Vous possédez cette arme",can:"Vous avez tous les matériaux",missing:"Matériaux manquants",crafted:"Fabriquée",craft:"Fabriquer"},skills:{available:"Points disponibles :",max:"MAX",upgrade:"+ Améliorer",pointsHint:"<b>Points de compétence</b> gagnés à chaque nouveau niveau. Vainquez des ennemis, brisez des objets et accomplissez des quêtes pour gagner de l'expérience."},quests:{main:"Intrigue principale",side:"Quête secondaire",sideDone:"Quête secondaire terminée",sideHint:"<b>Quête secondaire :</b> Parlez à Barnaba près du feu de camp, au camp des Survivants.",progress:"Progression de l'île",notes:"Journaux",broken:"Brisés",kills:"Vaincus",campfires:"Feux de camp"},journal:{title:"Journaux",locked:"Journal non découvert",hint:"Les marqueurs dorés dans le monde indiquent les journaux. Approchez-vous et utilisez l'interaction pour les lire."},map:{aria:"Carte de l'Île de l'Aube",north:"N",player:"Mara",towerOn:"Tour active",towerOff:"Tour inactive",camp:"Feu de camp",note:"Journal",amber:"Ambre",fishing:"Pêche",boss:"Intendant",bossLabel:"INTENDANT",labelTemple:"TEMPLE DE L'AUBE",labelCamp:"SURVIVANTS",labelCity:"RUINES DU PORT",labelForest:"FORÊT DE PINS",labelMarsh:"MARAIS BRUMEUX",labelBeach:"PLAGE DES NAUFRAGÉS"},more:{resume:"Retour au jeu",resumeSub:"Fermer le menu et revenir sur l'île",save:"Sauvegarder",saveSub:"Sauvegarde locale · automatique toutes les 10 s",help:"Commandes et aide",helpSub:"Tactile, clavier, souris et manette",soundOn:"Son : activé",soundOff:"Son : désactivé",soundSub:"Musique, mer et effets sonores",fullscreenOn:"Plein écran : activé",fullscreenOff:"Plein écran : désactivé",fullscreenSub:"Masque les barres du navigateur et la navigation du téléphone",landscapeOn:"Jeu en paysage : activé",landscapeOff:"Jeu en paysage : désactivé",landscapeSub:"Verrouille le téléphone en orientation paysage",autoSaveInfo:"Sauvegarde auto toutes les 10 s · dernière : {time}",restart:"Nouvelle partie",restartConfirm:"Cliquez à nouveau pour confirmer",restartSub:"Recommence l'île depuis le début (avec confirmation)",restartConfirmSub:"Toute la progression actuelle sera perdue",tip:"<b>Astuce :</b> {tip}",credits:"ÎLE DE L'AUBE · jeu de navigateur original<br>Three.js · graphismes, modèles et sons procéduraux · aucun asset externe<br>La progression est sauvegardée automatiquement après les événements importants, au repos et toutes les quelques secondes."},help:{title:"COMMANDES",sub:"Tactile · clavier et souris · manette",touchTitle:"Tactile",keyboardTitle:"Clavier et souris",padTitle:"Manette",move:"Déplacement",attack:"Attaque",dodge:"Esquive",interact:"Interaction",heal:"Soin",bomb:"Pétard",camera:"Caméra",menuRow:"Menu",touchMoveVal:"<kbd>Joystick gauche</kbd>",touchAttackVal:"Flamme (maintenir pour attaquer)",touchDodgeVal:"Bouton flèches",touchInteractVal:"Main — brille quand quelque chose est à portée",touchHealVal:"Cœur",touchBombVal:"Bombe",touchCameraVal:"Vue isométrique fixe",keyMoveVal:"<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / flèches",keyAttackVal:"<kbd>J</kbd> / <kbd>Clic gauche</kbd>",keyDodgeVal:"<kbd>Espace</kbd>",keyInteractVal:"<kbd>E</kbd>",keyHealVal:"<kbd>Q</kbd>",keyBombVal:"<kbd>R</kbd>",keyCameraVal:"Vue isométrique fixe · <kbd>Z</kbd><kbd>X</kbd> / molette = zoom",keyMenuVal:"<kbd>Tab</kbd> inventaire · <kbd>M</kbd> carte · <kbd>Échap</kbd> pause",padMoveVal:"Joystick gauche / Croix",padAttackVal:"<kbd>X</kbd> / <kbd>RT</kbd>",padDodgeVal:"<kbd>B</kbd> / <kbd>RB</kbd>",padInteractVal:"<kbd>A</kbd>",padHealVal:"<kbd>Y</kbd>",padBombVal:"<kbd>LB</kbd>",padCameraVal:"Joystick droit : zoom en jeu · défilement dans les menus",padMenuVal:"<kbd>Start</kbd> pause · <kbd>Back</kbd> carte · <kbd>L3</kbd> inventaire · <kbd>R3</kbd> plein écran · <kbd>Croix</kbd> sélection · <kbd>A</kbd> valider · <kbd>B</kbd> retour · <kbd>LB</kbd>/<kbd>RB</kbd> onglets",tip:"<b>Astuce :</b> Presque tout sur l'île peut être brisé. Attaquez caisses, tonneaux, épaves de voitures et même totems — vous obtiendrez des matériaux pour les armes et la réparation des tours. Un cercle rouge au sol indique une attaque de zone : éloignez-vous avant qu'il se referme."},camp:{sub:"Repos et voyage entre les feux de camp",unknownRegion:"Île de l'Aube",restInfo:"<b>Le repos</b> restaure toute la vie et la faim, sauvegarde la partie et fait réapparaître les ennemis sur l'île.",rest:"Se reposer",restSub:"Vie complète, sauvegarde, retour des ennemis",travel:"Voyager",noOthers:"Aucun autre feu de camp découvert. Allumez un feu de camp en pleine nature (2 bois) pour pouvoir vous y rendre.",back:"Retour"},dialogue:{next:"Suivant",end:"Terminer"},death:{kicker:"L'île ne vous a pas lâché",title:"OBSCURITÉ",text:"Vous êtes tombé dans l'aube éternelle. Le feu de camp brûle toujours.",respawn:"Réapparaître"},ending:{kicker:"Intendant vaincu",title:"UNE NOUVELLE AUBE",text:"Le signal des trois tours s'est répandu sur l'île. La barrière a disparu, et au-dessus du Temple quelque chose a bougé pour la première fois depuis quatre cents jours — un vent frais et la promesse d'une vraie nuit. L'île peut enfin respirer. Il reste encore des journaux, de l'ambre et des lieux que vous n'avez pas eu le temps de démonter.",statsTime:"Temps de jeu",statsLevel:"Niveau de Mara",statsKills:"Ennemis vaincus",statsBroken:"Objets brisés",statsNotes:"Journaux",statsAmber:"Ambres",continue:"Continuer l'exploration"},msg:{saveFight:"Impossible de sauvegarder en pleine lutte pour la vie",saveFailed:"Impossible de sauvegarder la partie dans ce navigateur",saved:"Partie sauvegardée",padConnected:"Manette connectée — icônes des boutons affichées à l'écran",fullscreenFail:"Le plein écran n'est pas disponible dans ce navigateur",landscapeOn:"Jeu en paysage activé",landscapeOff:"Jeu en paysage désactivé",landscapeUnsupported:"Ce navigateur ne verrouille pas l'orientation — tournez le téléphone ou activez le plein écran",newQuest:"Nouvelle quête : {name}",newGameQuest:"Nouvelle quête : Éveil",controlsTouch:"Joystick – déplacement, flamme – attaque. Parlez à Barnaba près du feu de camp.",controlsKeys:"WASD – déplacement, J – attaque. Parlez à Barnaba près du feu de camp.",loaded:"Partie chargée",hungry:"Vous avez faim. Mangez quelque chose dans votre inventaire (Q).",levelUp:"Niveau {level} ! Vous avez un nouveau point de compétence.",newLevel:"NOUVEAU NIVEAU",missingMats:"Matériaux insuffisants pour fabriquer cet objet",craftedEquip:"Fabriquée et équipée : {name}",crafted:"Fabriqué : {name}",equipped:"Équipé : {name}",skillLevel:"{name} : niveau {level}",dontNeed:"Vous n'en avez pas besoin maintenant",used:"Utilisé : {name}",noHeal:"Pas de trousses de soins ni de nourriture. Cherchez des conserves ou fabriquez une trousse.",bossDefeated:"L'Intendant de l'Aube est vaincu !",victory:"VICTOIRE",islandYours:"L'île est à vous. Continuez l'exploration !",amberFound:"Ambre !",crystalFound:"Cristal !",promptTalk:"Parler à Barnaba",promptWorkbench:"Établi — fabrication",promptRest:"Se reposer : {name}",promptLight:"Allumer : {name} (2 bois)",promptActivate:"Activer : {name} ({scrap} ferraille, {electronics} électronique)",promptRead:"Lire : {title}",promptFish:"Pêcher un poisson ({name})",sideQuestNew:"Nouvelle quête secondaire : Ambres de Barnaba",amulet:"Amulette d'ambre : +30 vie max et un point de compétence !",campfireLit:"Feu de camp allumé : {name}",needWood:"Il vous faut 2 bois pour allumer ce feu de camp",missingList:"Matériaux manquants : {list}",scrapShort:"ferraille {have}/{need}",electronicsShort:"électronique {have}/{need}",towerActive:"{name} active !",barrierName:"La barrière est tombée",barrierSub:"Le Temple de l'Aube vous attend au nord-est",allTowers:"Les trois tours brûlent ! La barrière du Temple est tombée.",allNotes:"Tous les journaux de l'île ont été découverts !",fishFloater:"+{n} Poisson",bossSub:"Gardien de l'aube éternelle",bossWakes:"L'Intendant se réveille ! Évitez les cercles rouges.",deathStats:"Vous êtes tombé dans l'aube éternelle après {time}. Niveau {level}, ennemis vaincus : {kills}. Le feu de camp brûle toujours.",respawned:"Réapparu au feu de camp des Survivants",soundOff:"Son désactivé",soundOn:"Son activé",restFloater:"Repos",rested:"Vous vous reposez près du feu de camp. Vie et faim restaurées, les ennemis sont revenus sur l'île.",travel:"Voyage : {name}",newGameStarted:"Nouvelle partie commencée",noStamina:"Pas assez d'endurance pour esquiver",noBombs:"Pas de pétards. Fabriquez-en dans le menu (ferraille, tissu, électronique)."}},content:{names:{barnaba:"Barnaba"},items:{scrap:{name:"Ferraille",desc:"Morceaux de métal issus de machines brisées. La base de tout artisanat."},wood:{name:"Bois",desc:"Planches et branches. Utile à l'établi et au feu de camp."},cloth:{name:"Tissu",desc:"Lambeaux de vêtements et de toile. Pour les bandages et les renforts d'armes."},electronics:{name:"Électronique",desc:"Circuits, bobines et condensateurs. Indispensables pour réparer les tours."},herbs:{name:"Herbes",desc:"Herbes médicinales des prairies et des buissons. Au goût amer, mais efficaces."},mushroom:{name:"Champignons",desc:"Champignons comestibles des coins humides de l'île."},canned:{name:"Conserve",desc:"Conserve des anciennes réserves. Rend 25 points de vie et calme la faim."},fish:{name:"Poisson",desc:"Poisson frais. On peut le griller au feu de camp."},crystal:{name:"Cristal",desc:"Brille d'un bleu froid. Renforce les armes électriques."},amber:{name:"Ambre",desc:"Pierre chaude et dorée venue des profondeurs de l'île. Barnaba en collectionne depuis des années."},relic:{name:"Relique",desc:"Objet mystérieux d'avant « l'Aube ». On peut le vendre ou le garder en souvenir."},apteczka:{name:"Trousse de soins",desc:"Bandages et herbes. Rend 60 points de vie."},grilled_fish:{name:"Poisson grillé",desc:"Peau croustillante, cœur tendre. Rend 40 points de vie et calme la faim."},firecracker:{name:"Pétard",desc:"Explose devant vous. Blesse les ennemis et brise tout dans un rayon de 4 mètres."}},weapons:{kij:{name:"Bâton de voyage",desc:"Un bâton ordinaire. Il n'a pas l'air dangereux, mais c'est mieux que les mains nues."},topor:{name:"Hache de voyage",desc:"Une hache solidement forgée. Elle vient à bout du bois et de ce qui marche."},lom:{name:"Pied-de-biche",desc:"Un lourd pied-de-biche en acier. Brise le béton, les os et la malchance."},bejsbol:{name:"Bataille à clous",desc:"Une batte en bois cloutée. Rapide et douloureuse."},taser:{name:"Hachoir électrique",desc:"Un hachoir chargé de cristal. Étourdit les ennemis un instant et coupe comme l'or."}},recipes:{topor:{name:"Hache de voyage",desc:"Une hache solide pour commencer. Ouvre la voie aux outils plus lourds."},lom:{name:"Pied-de-biche",desc:"Plus de force à chaque coup. Idéal pour les épaves et le vandalisme."},bejsbol:{name:"Bataille à clous",desc:"Rapide, hargneuse et efficace contre les coureurs."},taser:{name:"Hachoir électrique",desc:"La meilleure arme de l'île. Électrise la cible."},apteczka:{name:"Trousse de soins",desc:"Plus de bandages pour les moments difficiles."},grillowana_ryba:{name:"Poisson grillé",desc:"Un repas qui soigne et redonne des forces."},firecracker:{name:"Pétard",desc:"Divertissement explosif en format de poche."}},skills:{sila:{name:"Force",desc:"+12 % de dégâts d'arme par niveau."},kondycja:{name:"Endurance",desc:"+22 points de vie maximum par niveau."},zwinnosc:{name:"Agilité",desc:"+16 d'endurance maximale et esquives moins coûteuses."},zlomiarz:{name:"Ferrailleur",desc:"+18 % de chances d'obtenir un objet supplémentaire de chaque épave."}},enemies:{shambler:{name:"Égaré"},runner:{name:"Coureur"},brute:{name:"Colosse"},spitter:{name:"Cracheur"},boss:{name:"Intendant de l'Aube"}},regions:{temple:{name:"Temple de l'Aube",sub:"Le cœur de l'île bat sous la pierre"},camp:{name:"Survivants",sub:"Le dernier feu de camp sûr"},city:{name:"Ruines du Port",sub:"Une ville endormie dans le béton"},forest:{name:"Forêt de Pins",sub:"Un silence plus épais que le brouillard"},beach:{name:"Plage des Naufragés",sub:"Là où la mer rend les épaves"},marsh:{name:"Marais Brumeux",sub:"Quelque chose se souvient encore ici..."},meadow:{name:"Prairies du Souvenir",sub:"Au centre de l'île, là où tout commence"}},campfires:{camp:{name:"Feu de camp des Survivants"},forest:{name:"Clairière dans la Forêt de Pins"},bog:{name:"Cabane du Marais"},city:{name:"Gare du Port"}},towers:{city:{name:"Tour du Port",region:"Ruines du Port"},forest:{name:"Tour de la Forêt",region:"Forêt de Pins"},bog:{name:"Tour du Marais",region:"Marais Brumeux"}},notes:{note_1:{title:"Journal de bord de l'« Aster »",place:"Épave sur la plage",text:`Jour 17. Le brouillard est plus épais que la carte. Le capitaine a ordonné de garder le cap sur une lumière qui ne s'éteint jamais. À trois heures du matin, nous avons entendu ce son — bas, comme si toute l'eau sonnait.

Le navire a heurté un haut-fond. Je suis restée seule dans le canot. Quand j'ai ouvert les yeux, la même aube était toujours à l'horizon. Comme si la nuit n'était jamais venue.`},note_2:{title:"Note du sauveteur",place:"Moulin des Prairies",text:`Ils ne se sont pas transformés en monstres en une nuit. D'abord ils ont arrêté de dormir. Puis ils ont arrêté de distinguer les visages. Enfin ils ont arrêté d'entendre leurs propres noms.

Nous étions sept. Barnaba dit que c'est le signal des tours. Moi je dis que c'est une malédiction. Le moulin tourne toujours, même si personne ne le remonte. Ce n'est sans doute pas bon signe.`},note_3:{title:"Protocole des tours",place:"Ruines de la gare",text:`PROTOCOLE D'ENTRETIEN — TOUR PORT-01
Trois relais forment un seul Écho. Chacun a besoin de quatre unités de ferraille et de deux modules électroniques pour revenir au réseau.

Attention : l'Intendant a scellé le Temple. La barrière ne tombera que lorsque les trois tours répondront. Si vous lisez ceci — n'y allez pas seul.`},note_4:{title:"Lettre du forestier",place:"Cabane de la Forêt de Pins",text:`Les oiseaux sont partis les premiers. Puis les chevreuils ont disparu, et il ne restait plus dans la forêt que ces silhouettes maigres et filantes. Elles n'attaquent pas tant que vous ne restez pas immobile.

J'ai laissé dans la cabane un stock de toile et de boîtes de conserve. Si vous entrez ici, prenez tout. Et ne vous fiez pas au silence — dans cette forêt, le silence observe toujours quelque chose.`},note_5:{title:"Prière du marais",place:"Cabane du Marais",text:`La lumière est la promesse que tout n'est pas encore fini. L'Intendant nous a promis l'aube éternelle. Il disait que la nuit est l'obscurité, et l'obscurité la peur.

Nous n'avons pas remarqué quand il a cessé de dire « nous ». Le marais se souvient de son vrai nom. Moi plus.`},note_6:{title:"Dernière entrée de l'Intendant",place:"Porte du Temple",text:`Je voulais seulement qu'enfin règne la paix. Sans rêves, sans cauchemars, sans matins où il faut se lever. Le Projet AUBE devait ôter la peur aux gens.

Il leur a ôté tout le reste. Quand je me tenais dans l'observatoire et regardais les visages morts, j'ai compris qu'il ne me restait plus qu'une peur : que quelqu'un finisse par éteindre la lumière.

Si tu es arrivé jusqu'ici — fais-le. Achève le crépuscule.`}},dialogues:{barnaba_intro:["Mara... content de te voir réveillée. La mer t'a rejetée sur la plage il y a trois jours. Tu respirais à peine.","Cette île s'appelle Aube. Et depuis quatre cents jours, elle n'a pas eu de vraie aube — seulement cette lumière éternelle et trouble. Les gens ont arrêté de dormir, puis ils ont arrêté d'être eux-mêmes.","Dans la ville, la forêt et le marais se dressent trois tours relais. Relie-les, et leur Écho couvrira le signal de l'Intendant. Alors seulement la porte du Temple s'ouvrira.","Avant d'y aller... excuse-moi, j'ai la gorge sèche. Ramasse de la ferraille et du bois, fabrique-toi une hache. Brise tout ce qui bouge. Ou même ce qui ne bouge pas."],barnaba_amber_offer:["Il y a autre chose. Des rochers d'ambre reposent sur la plage, dans la forêt et dans le marais. Apporte-moi trois de ces pierres et je te donnerai quelque chose qui te rendra plus forte."],barnaba_amber_wait:["L'ambre brille d'une chaleur qui manque ici. Cherche-le sur la plage, dans la forêt et dans le marais. Trois pierres suffiront."],barnaba_amber_done:["Trois ambres... Magnifiques. Prends cette amulette. Je ne sais pas qui l'a faite, mais elle porte en elle un ancien éclat."],barnaba_after:["Tiens bon, Mara. Si la lumière des tours se rallume, peut-être connaîtrons-nous enfin une vraie nuit."]},tips:["Attaquez tout — presque chaque objet sur l'île peut être brisé et transformé en matériaux.","L'esquive coûte de l'endurance, mais offre un instant d'invulnérabilité. Utilisez-la quand un ennemi arme son coup.","Le repos près d'un feu de camp soigne, sauvegarde la partie et fait réapparaître les ennemis. Vous pouvez aussi voyager entre les feux de camp.","L'électronique est essentielle : cherchez-la dans les distributeurs, téléviseurs, ordinateurs et épaves de voitures.","Vous pouvez fabriquer des pétards dans l'inventaire. Ils sont excellents contre les groupes d'ennemis et les obstacles résistants.","Un cercle rouge au sol indique une attaque de zone. Éloignez-vous avant qu'il se referme."],quests:{q_talk:{title:"Éveil",desc:"Quelqu'un a dû te sortir de l'eau. Regarde autour du campement.",steps:["Parler à Barnaba près du feu de camp"]},q_gather:{title:"Outils de survie",desc:"Sans bon outil, tu ne survivras pas sur l'île. Brise les caisses, les tonneaux et tout ce qui peut être démonté.",steps:["Rassembler les matériaux pour une hache (bois 3, ferraille 4)","Fabriquer la Hache de voyage dans l'onglet Fabrication"]},q_towers:{title:"Trois tours",desc:"L'écho des trois tours couvrira le signal de l'Intendant. Chaque tour a besoin de 4 ferrailles et de 2 électroniques.",step:"Activer : {tower} ({region})"},q_boss:{title:"Cœur de l'Aube",desc:"La barrière est tombée. Entre dans le Temple de l'Aube au nord-est et affronte l'Intendant.",steps:["Vaincre l'Intendant de l'Aube dans l'observatoire"]},q_done:{title:"Une nouvelle aube",desc:"Le signal s'est répandu dans le monde. L'île peut enfin respirer. Des secrets restent à découvrir.",steps:["Découvrir tous les journaux (trouvés : voir Journal)"]}},sideQuest:{s_amber:{title:"Ambres de Barnaba",desc:"Trois rochers d'ambre sont cachés sur la plage, dans la forêt et dans le marais. Brise-les et apporte l'ambre au vieux pêcheur.",steps:["Trouver les rochers d'ambre (chercher une lueur ambrée)","Remettre l'ambre à Barnaba ({n}/3)"]}},props:{crate:"Caisse",barrel:"Tonneau",fence:"Clôture",table:"Table",chair:"Chaise",mailbox:"Boîte aux lettres",trash:"Poubelle",sign:"Panneau en bois",vending:"Distributeur",tv:"Téléviseur",computer:"Ordinateur",car:"Épave de voiture",grave:"Pierre tombale",bush:"Buisson",mushroom:"Champignons",amber:"Rocher d'ambre",crystal:"Filon de cristal",totem:"Totem du marais",chest:"Coffre au trésor"},fishing:{lake:"Pêche au lac",beach:"Bord de mer"},buildings:{station:"Gare",pharmacy:"Pharmacie",forester:"Cabane du forestier"}}},Ag={meta:{htmlLang:"ru",title:"ОСТРОВ РАССВЕТА — игра на выживание",description:"ОСТРОВ РАССВЕТА — оригинальная игра о выживании и разборе мира. Разбивайте всё, создавайте оружие, соедините три башни и победите Наместника Рассвета.",gameTitle:"ОСТРОВ РАССВЕТА",logo1:"ОСТРОВ",logo2:"РАССВЕТА"},ui:{canvasAria:"Игровой мир «Остров Рассвета»",loading:{wake:"Пробуждение острова…",raise:"Подъём острова…",tune:"Настройка света…",noWebgl:"Ваш браузер не поддерживает WebGL. Включите аппаратное ускорение и обновите страницу.",bootFail:"Не удалось запустить игру. Проверьте консоль и обновите страницу."},hud:{levelCap:"УР.",mainQuest:"Главное задание",questStarter:"Пробуждение",bag:"Инвентарь",map:"Карта",sound:"Звук",menu:"Меню",minimap:"Мини-карта",bossName:"Наместник Рассвета",heal:"Лечение",bomb:"Бросить петарду",quickHeal:"Аптечка",quickBomb:"Петарда",desktopHints:"WASD – движение · J / ЛКМ – атака · Пробел – уклонение · E – взаимодействие · Q – лечение · R – петарда · Z/X – масштаб · Tab – инвентарь · M – карта",interact:"Взаимодействие",joystick:"Джойстик движения",attack:"Атака",dodge:"Уклонение",touchInteract:"Взаимодействие",touchHeal:"Лечение",touchBomb:"Петарда",noFood:"Нет еды",sideQuest:"Янтари Барнабы: {n}/3",level:"Уровень",damage:"Урон",life:"Здоровье",time:"Время",xp:"Опыт",weapons:"Оружие",dmgBadge:"{n} урона",equipped:"Экипировано",craftWeaponHint:"Создайте это оружие во вкладке «Создание».",equip:"Взять",healFood:"Лечение и еда",use:"Использовать",noFoodHint:"У вас нет еды и аптечек. Ищите консервы в ящиках и бочках или создайте аптечку из ткани и трав.",materials:"Материалы",emptyMats:"Мешок для материалов пуст. Атакуйте ящики и бочки в лагере оружием, чтобы разбить их.",special:"Особые предметы"},title:{kicker:"Оригинальная игра на выживание",tag:"Вечный рассвет. Три башни. Одно эхо, которое наконец сможет его заглушить. Разберите остров, сдайте всё в металлолом и приблизьте сумерки.",feat1Title:"Разбивайте всё",feat1Sub:"Ящики, машины, башни, тотемы",feat2Title:"Ремесло и уровни",feat2Sub:"5 видов оружия, петарды, навыки",feat3Title:"Три башни и босс",feat3Sub:"Сюжет, секреты, янтарь",play:"ИГРАТЬ",continue:"Продолжить",howto:"Управление",foot:"Телефон, планшет и компьютер · Сенсор, клавиатура и геймпад · Автосохранение в браузере"},language:{label:"Язык"},common:{close:"Закрыть"},tabs:{eq:{label:"Инвентарь",title:"ИНВЕНТАРЬ",sub:"Оружие, припасы и материалы"},craft:{label:"Создание",title:"СОЗДАНИЕ",sub:"Оружие, аптечки и петарды"},skills:{label:"Навыки",title:"НАВЫКИ",sub:"Развивайте Мару за очки уровней"},quests:{label:"Задания",title:"ЗАДАНИЯ",sub:"Основная сюжетная линия и поручения"},journal:{label:"Дневник",title:"ДНЕВНИК",sub:"Дневники, найденные на острове"},map:{label:"Карта",title:"КАРТА ОСТРОВА",sub:"Рассвет, три башни и Храм"},more:{label:"Ещё",title:"МЕНЮ ИГРЫ",sub:"Сохранение, звук и помощь"}},craft:{hint:"<b>Верстак:</b> создавайте оружие, аптечки, жареную рыбу и петарды. Материалы добываются разборкой всего на острове. Созданное оружие остаётся с вами навсегда.",weapon:"Оружие",item:"Предмет",owned:"У вас есть это оружие",can:"Все материалы в наличии",missing:"Не хватает материалов",crafted:"Создано",craft:"Создать"},skills:{available:"Доступные очки:",max:"МАКС",upgrade:"+ Улучшить",pointsHint:"<b>Очки навыков</b> даются за каждый новый уровень. Побеждайте врагов, разбивайте предметы и выполняйте задания, чтобы получать опыт."},quests:{main:"Основной сюжет",side:"Побочное задание",sideDone:"Побочное задание выполнено",sideHint:"<b>Побочное задание:</b> Поговорите с Барнабой у костра в лагере Выживших.",progress:"Прогресс острова",notes:"Дневники",broken:"Разбито",kills:"Побеждено",campfires:"Костры"},journal:{title:"Дневники",locked:"Ненайденный дневник",hint:"Золотые метки в мире обозначают дневники. Подойдите к ним и используйте взаимодействие, чтобы прочитать."},map:{aria:"Карта острова Рассвета",north:"С",player:"Мара",towerOn:"Башня активна",towerOff:"Башня неактивна",camp:"Костёр",note:"Дневник",amber:"Янтарь",fishing:"Рыбалка",boss:"Наместник",bossLabel:"НАМЕСТНИК",labelTemple:"ХРАМ РАССВЕТА",labelCamp:"ВЫЖИВШИЕ",labelCity:"РУИНЫ ПОРТА",labelForest:"СОСНОВЫЙ ЛЕС",labelMarsh:"ТУМАННОЕ БОЛОТО",labelBeach:"ПЛЯЖ ПОТЕРПЕВШИХ КРУШЕНИЕ"},more:{resume:"Вернуться в игру",resumeSub:"Закрыть меню и вернуться на остров",save:"Сохранить игру",saveSub:"Локальное сохранение · автосохранение каждые 10 с",help:"Управление и помощь",helpSub:"Сенсор, клавиатура, мышь и геймпад",soundOn:"Звук: включён",soundOff:"Звук: выключен",soundSub:"Музыка, море и звуковые эффекты",fullscreenOn:"Полный экран: включён",fullscreenOff:"Полный экран: выключен",fullscreenSub:"Скрывает панели браузера и нижнюю навигацию телефона",landscapeOn:"Игра в альбомной ориентации: вкл.",landscapeOff:"Игра в альбомной ориентации: выкл.",landscapeSub:"Фиксирует альбомную ориентацию телефона",autoSaveInfo:"Автосохранение каждые 10 с · последнее: {time}",restart:"Новая игра",restartConfirm:"Нажмите ещё раз для подтверждения",restartSub:"Начинает остров заново (с подтверждением)",restartConfirmSub:"Весь текущий прогресс будет потерян",tip:"<b>Совет:</b> {tip}",credits:"ОСТРОВ РАССВЕТА · оригинальная браузерная игра<br>Three.js · процедурная графика, модели и звук · без внешних ассетов<br>Прогресс сохраняется автоматически после важных событий, при отдыхе и каждые несколько секунд."},help:{title:"УПРАВЛЕНИЕ",sub:"Сенсор · клавиатура и мышь · геймпад",touchTitle:"Сенсор",keyboardTitle:"Клавиатура и мышь",padTitle:"Геймпад",move:"Движение",attack:"Атака",dodge:"Уклонение",interact:"Взаимодействие",heal:"Лечение",bomb:"Петарда",camera:"Камера",menuRow:"Меню",touchMoveVal:"<kbd>Левый джойстик</kbd>",touchAttackVal:"Пламя (можно удерживать)",touchDodgeVal:"Кнопка со стрелками",touchInteractVal:"Рука — светится, когда что-то в зоне досягаемости",touchHealVal:"Сердце",touchBombVal:"Бомба",touchCameraVal:"Фиксированный изометрический вид",keyMoveVal:"<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / стрелки",keyAttackVal:"<kbd>J</kbd> / <kbd>ЛКМ</kbd>",keyDodgeVal:"<kbd>Пробел</kbd>",keyInteractVal:"<kbd>E</kbd>",keyHealVal:"<kbd>Q</kbd>",keyBombVal:"<kbd>R</kbd>",keyCameraVal:"Фиксированный изометрический вид · <kbd>Z</kbd><kbd>X</kbd> / колесо = масштаб",keyMenuVal:"<kbd>Tab</kbd> инвентарь · <kbd>M</kbd> карта · <kbd>Esc</kbd> пауза",padMoveVal:"Левый джойстик / крестовина",padAttackVal:"<kbd>X</kbd> / <kbd>RT</kbd>",padDodgeVal:"<kbd>B</kbd> / <kbd>RB</kbd>",padInteractVal:"<kbd>A</kbd>",padHealVal:"<kbd>Y</kbd>",padBombVal:"<kbd>LB</kbd>",padCameraVal:"Правый джойстик: масштаб в игре · прокрутка в меню",padMenuVal:"<kbd>Start</kbd> пауза · <kbd>Back</kbd> карта · <kbd>L3</kbd> инвентарь · <kbd>R3</kbd> полный экран · <kbd>Крестовина</kbd> выбор · <kbd>A</kbd> подтвердить · <kbd>B</kbd> назад · <kbd>LB</kbd>/<kbd>RB</kbd> вкладки",tip:"<b>Совет:</b> Почти всё на острове можно разбить. Атакуйте ящики, бочки, разбитые машины и даже тотемы — вы получите материалы для оружия и ремонта башен. Красный круг на земле означает атаку по площади: отойдите, пока он не сомкнулся."},camp:{sub:"Отдых и путешествие между кострами",unknownRegion:"Остров Рассвета",restInfo:"<b>Отдых</b> полностью восстанавливает здоровье и сытость, сохраняет игру и возрождает врагов на острове.",rest:"Отдохнуть",restSub:"Полное здоровье, сохранение, возрождение врагов",travel:"Путешествие",noOthers:"Другие костры ещё не найдены. Разожгите костёр на местности (2 древесины), чтобы можно было к нему путешествовать.",back:"Назад"},dialogue:{next:"Далее",end:"Завершить"},death:{kicker:"Остров тебя не отпустил",title:"ТЬМА",text:"Ты пал(а) в вечном рассвете. Костёр в лагере всё ещё горит.",respawn:"Возродиться"},ending:{kicker:"Наместник побеждён",title:"НОВЫЙ РАССВЕТ",text:"Сигнал трёх башен разлился по острову. Барьер исчез, и над Храмом впервые за четыреста дней что-то шевельнулось — прохладный ветер и предвестие настоящей ночи. Остров наконец может вздохнуть. Остались ещё дневники, янтарь и места, которые ты не успел(а) разобрать.",statsTime:"Время игры",statsLevel:"Уровень Мары",statsKills:"Побеждённые враги",statsBroken:"Разбитые предметы",statsNotes:"Дневники",statsAmber:"Янтари",continue:"Продолжить исследование"},msg:{saveFight:"Нельзя сохранить игру, пока идёт борьба за жизнь",saveFailed:"Не удалось сохранить игру в этом браузере",saved:"Игра сохранена",padConnected:"Геймпад подключён — на экране показаны значки кнопок",fullscreenFail:"Полноэкранный режим недоступен в этом браузере",landscapeOn:"Альбомная ориентация включена",landscapeOff:"Альбомная ориентация выключена",landscapeUnsupported:"Браузер не блокирует ориентацию — поверните телефон или включите полный экран",newQuest:"Новое задание: {name}",newGameQuest:"Новое задание: Пробуждение",controlsTouch:"Джойстик – движение, пламя – атака. Поговорите с Барнабой у костра.",controlsKeys:"WASD – движение, J – атака. Поговорите с Барнабой у костра.",loaded:"Сохранение загружено",hungry:"Ты голоден(на). Съешь что-нибудь из инвентаря (Q).",levelUp:"Уровень {level}! У тебя новое очко навыков.",newLevel:"НОВЫЙ УРОВЕНЬ",missingMats:"Не хватает материалов для создания этого предмета",craftedEquip:"Создано и экипировано: {name}",crafted:"Создано: {name}",equipped:"Экипировано: {name}",skillLevel:"{name}: уровень {level}",dontNeed:"Сейчас это тебе не нужно",used:"Использовано: {name}",noHeal:"Нет аптечек и еды. Ищи консервы или создай аптечку.",bossDefeated:"Наместник Рассвета побеждён!",victory:"ПОБЕДА",islandYours:"Остров принадлежит тебе. Исследуй дальше!",amberFound:"Янтарь!",crystalFound:"Кристалл!",promptTalk:"Поговорить с Барнабой",promptWorkbench:"Верстак — создание",promptRest:"Отдохнуть: {name}",promptLight:"Разжечь: {name} (2 древесины)",promptActivate:"Активировать: {name} ({scrap} металлолома, {electronics} электроники)",promptRead:"Прочитать: {title}",promptFish:"Поймать рыбу ({name})",sideQuestNew:"Новое побочное задание: Янтари Барнабы",amulet:"Янтарный амулет: +30 к макс. здоровью и очко навыков!",campfireLit:"Костёр разожжён: {name}",needWood:"Чтобы разжечь этот костёр, нужно 2 древесины",missingList:"Не хватает материалов: {list}",scrapShort:"металлолом {have}/{need}",electronicsShort:"электроника {have}/{need}",towerActive:"{name} активна!",barrierName:"Барьер пал",barrierSub:"Храм Рассвета ждёт на северо-востоке",allTowers:"Все три башни горят! Барьер Храма пал.",allNotes:"Найдены все дневники острова!",fishFloater:"+{n} Рыба",bossSub:"Страж вечного рассвета",bossWakes:"Наместник пробуждается! Избегайте красных кругов.",deathStats:"Ты пал(а) в вечном рассвете спустя {time}. Уровень {level}, побеждено врагов: {kills}. Костёр в лагере всё ещё горит.",respawned:"Возрождение у костра Выживших",soundOff:"Звук выключен",soundOn:"Звук включён",restFloater:"Отдых",rested:"Ты отдыхаешь у костра. Здоровье и сытость восстановлены, враги вернулись на остров.",travel:"Путешествие: {name}",newGameStarted:"Новая игра начата",noStamina:"Не хватает выносливости для уклонения",noBombs:"Нет петард. Создайте их в меню (металлолом, ткань, электроника)."}},content:{names:{barnaba:"Барнаба"},items:{scrap:{name:"Металлолом",desc:"Куски металла из разбитых машин. Основа любого ремесла."},wood:{name:"Древесина",desc:"Доски и ветки. Пригодится у верстака и костра."},cloth:{name:"Ткань",desc:"Обрывки одежды и парусины. Для перевязок и укрепления оружия."},electronics:{name:"Электроника",desc:"Схемы, катушки и конденсаторы. Необходимы для ремонта башен."},herbs:{name:"Травы",desc:"Лечебные травы с лугов и кустов. Горчат, но помогают."},mushroom:{name:"Грибы",desc:"Съедобные грибы из сырых уголков острова."},canned:{name:"Консервы",desc:"Консервы из старых запасов. Восстанавливают 25 здоровья и утоляют голод."},fish:{name:"Рыба",desc:"Свежая рыба. Её можно зажарить на костре."},crystal:{name:"Кристалл",desc:"Светится холодным синим светом. Усиливает электрическое оружие."},amber:{name:"Янтарь",desc:"Тёплый золотистый камень из глубины острова. Барнаба собирает такие годами."},relic:{name:"Реликвия",desc:"Таинственный предмет времён до «Рассвета». Можно продать или оставить на память."},apteczka:{name:"Аптечка",desc:"Бинты и травы. Восстанавливает 60 здоровья."},grilled_fish:{name:"Жареная рыба",desc:"Хрустящая корочка, мягкая середина. Восстанавливает 40 здоровья и утоляет голод."},firecracker:{name:"Петарда",desc:"Взрывается перед тобой. Ранит врагов и разбивает всё в радиусе 4 метров."}},weapons:{kij:{name:"Дорожная палка",desc:"Обычная палка. Выглядит не грозно, но лучше, чем голые руки."},topor:{name:"Дорожный топор",desc:"Остро откованный топор. Справляется с деревом и с тем, что ходит."},lom:{name:"Лом",desc:"Тяжёлый стальной лом. Крошит бетон, кости и полосу невезения."},bejsbol:{name:"Шипастая бита",desc:"Деревянная бита, утыканная гвоздями. Быстрая и болезненная."},taser:{name:"Электрический тесак",desc:"Тесак, заряженный кристаллом. На миг парализует врагов и режет как золото."}},recipes:{topor:{name:"Дорожный топор",desc:"Надёжный топор для начала. Открывает путь к более тяжёлым инструментам."},lom:{name:"Лом",desc:"Больше силы в каждом ударе. Отлично подходит для развалин и вандализма."},bejsbol:{name:"Шипастая бита",desc:"Быстрая, злая и эффективная против бегунов."},taser:{name:"Электрический тесак",desc:"Лучшее оружие на острове. Бьёт цель током."},apteczka:{name:"Аптечка",desc:"Больше перевязок на тяжёлые времена."},grillowana_ryba:{name:"Жареная рыба",desc:"Блюдо, которое лечит и придаёт сил."},firecracker:{name:"Петарда",desc:"Взрывное развлечение в карманном формате."}},skills:{sila:{name:"Сила",desc:"+12% урона от оружия за каждый уровень."},kondycja:{name:"Выносливость",desc:"+22 к максимальному здоровью за каждый уровень."},zwinnosc:{name:"Ловкость",desc:"+16 к максимальной выносливости и более дешёвое уклонение."},zlomiarz:{name:"Мусорщик",desc:"+18% шанса получить дополнительный предмет из каждого разбитого объекта."}},enemies:{shambler:{name:"Бродяга"},runner:{name:"Бегун"},brute:{name:"Громила"},spitter:{name:"Плевун"},boss:{name:"Наместник Рассвета"}},regions:{temple:{name:"Храм Рассвета",sub:"Сердце острова бьётся под камнем"},camp:{name:"Выжившие",sub:"Последний безопасный костёр"},city:{name:"Руины Порта",sub:"Город, уснувший в бетоне"},forest:{name:"Сосновый лес",sub:"Тишина гуще тумана"},beach:{name:"Пляж потерпевших крушение",sub:"Там, где море отдаёт обломки"},marsh:{name:"Туманное болото",sub:"Что-то здесь всё ещё помнит..."},meadow:{name:"Луга Памяти",sub:"Середина острова, где всё начинается"}},campfires:{camp:{name:"Костёр выживших"},forest:{name:"Поляна в Сосновом лесу"},bog:{name:"Хижина на болоте"},city:{name:"Портовая станция"}},towers:{city:{name:"Портовая башня",region:"Руины Порта"},forest:{name:"Лесная башня",region:"Сосновый лес"},bog:{name:"Болотная башня",region:"Туманное болото"}},notes:{note_1:{title:"Судовой журнал «Астер»",place:"Обломки на пляже",text:`День 17. Туман гуще карты. Капитан приказал держать курс на свет, который вовсе не гаснет. В три часа ночи мы услышали этот звук — низкий, будто вся вода звенела.

Корабль налетел на мель. Я осталась одна в шлюпке. Когда я открыла глаза, на горизонте всё тот же рассвет. Словно ночь так и не наступила.`},note_2:{title:"Записка спасателя",place:"Мельница на Лугах",text:`Они не превратились в монстров за одну ночь. Сначала перестали спать. Потом перестали различать лица. В конце перестали слышать собственные имена.

Нас осталось семеро. Барнаба говорит, что это сигнал с башен. Я говорю, что это проклятие. Мельница всё ещё крутится, хотя её никто не заводит. Наверное, это нехороший знак.`},note_3:{title:"Протокол башни",place:"Руины вокзала",text:`СЕРВИСНЫЙ ПРОТОКОЛ — БАШНЯ ПОРТ-01
Три ретранслятора образуют одно Эхо. Каждому нужно четыре единицы металлолома и два модуля электроники, чтобы вернуться в сеть.

Внимание: Наместник заблокировал Храм. Барьер падёт только тогда, когда ответят все три башни. Если ты это читаешь — не ходи туда один.`},note_4:{title:"Письмо лесника",place:"Домик в Сосновом лесу",text:`Птицы улетели первыми. Потом исчезли косули, и в лесу остались только эти худые бегущие силуэты. Они не нападают, пока ты стоишь на месте.

Я оставил в домике запас парусины и консервов. Если зайдёшь сюда — забирай всё. И не доверяй тишине — в этом лесу тишина всегда за чем-то наблюдает.`},note_5:{title:"Болотная молитва",place:"Хижина на болоте",text:`Свет — обещание, что ещё не всё кончено. Наместник обещал нам вечный рассвет. Он говорил, что ночь — это тьма, а тьма — это страх.

Мы не заметили, когда он перестал говорить «мы». Болото помнит его настоящее имя. Я уже нет.`},note_6:{title:"Последняя запись Наместника",place:"Ворота Храма",text:`Я хотел лишь, чтобы наконец наступил покой. Без снов, без кошмаров, без утра, когда нужно вставать. Проект РАССВЕТ должен был избавить людей от страха.

Он забрал у них всё остальное. Когда я стоял в обсерватории и смотрел на мёртвые лица, я понял, что боюсь уже только одного: что кто-то наконец погасит свет.

Если ты добрался сюда — сделай это. Доведи сумерки до конца.`}},dialogues:{barnaba_intro:["Мара... хорошо, что ты очнулась. Море выбросило тебя на берег три дня назад. Ты еле дышала.","Этот остров называется Рассвет. И вот уже четыреста дней у него нет настоящего рассвета — только этот вечный мутный свет. Люди перестали спать, а потом перестали быть собой.","В городе, в лесу и на болоте стоят три ретрансляционные башни. Соедини их, и их Эхо заглушит сигнал Наместника. Только тогда ворота Храма откроются.","Перед тем как туда пойти... прости, в горле пересохло. Собери металлолом и дерево, сделай себе топор. Разбивай всё, что движется. Или даже не движется."],barnaba_amber_offer:["Есть ещё кое-что. На пляже, в лесу и на болоте лежат янтарные валуны. Принеси мне три таких камня, и я дам тебе кое-что, что прибавит сил."],barnaba_amber_wait:["Янтарь светится теплом, которого здесь не хватает. Ищи его на пляже, в лесу и на болоте. Трёх камней хватит."],barnaba_amber_done:["Три янтаря... Прекрасные. Возьми этот амулет. Не знаю, кто его сделал, но в нём живёт прежний блеск."],barnaba_after:["Держись, Мара. Если свет в башнях снова загорится, может, мы дождёмся настоящей ночи."]},tips:["Атакуй всё — почти каждый предмет на острове можно разбить и переработать в материалы.","Уклонение тратит выносливость, но даёт миг неуязвимости. Используй его, когда враг замахивается.","Отдых у костра лечит, сохраняет игру и возрождает врагов. Между кострами можно путешествовать.","Электроника важна: ищи её в автоматах, телевизорах, компьютерах и разбитых машинах.","Петарды можно создать в инвентаре. Они отлично справляются с группами врагов и крепкими препятствиями.","Красный круг на земле означает атаку по площади. Отойди, пока он не сомкнулся."],quests:{q_talk:{title:"Пробуждение",desc:"Кто-то должен был вытащить тебя из воды. Осмотрись в лагере.",steps:["Поговорить с Барнабой у костра"]},q_gather:{title:"Инструменты выживания",desc:"Без хорошего инструмента на острове не выжить. Разбивай ящики, бочки и всё, что можно разобрать.",steps:["Собрать материалы на топор (древесина 3, металлолом 4)","Создать Дорожный топор во вкладке «Создание»"]},q_towers:{title:"Три башни",desc:"Эхо трёх башен заглушит сигнал Наместника. Каждой башне нужно 4 металлолома и 2 электроники.",step:"Активировать: {tower} ({region})"},q_boss:{title:"Сердце Рассвета",desc:"Барьер пал. Войди в Храм Рассвета на северо-востоке и сразись с Наместником.",steps:["Победить Наместника Рассвета в обсерватории"]},q_done:{title:"Новый рассвет",desc:"Сигнал ушёл в мир. Остров наконец может вздохнуть. Остались ещё секреты, которые стоит открыть.",steps:["Найти все дневники (найдено: см. Дневник)"]}},sideQuest:{s_amber:{title:"Янтари Барнабы",desc:"Три янтарных валуна спрятаны на пляже, в лесу и на болоте. Разбей их и принеси янтарь старому рыбаку.",steps:["Найти янтарные валуны (ищи янтарное свечение)","Отдать янтарь Барнабе ({n}/3)"]}},props:{crate:"Ящик",barrel:"Бочка",fence:"Забор",table:"Стол",chair:"Стул",mailbox:"Почтовый ящик",trash:"Мусорка",sign:"Деревянный знак",vending:"Автомат",tv:"Телевизор",computer:"Компьютер",car:"Разбитая машина",grave:"Надгробие",bush:"Куст",mushroom:"Грибы",amber:"Янтарный валун",crystal:"Кристальная жила",totem:"Болотный тотем",chest:"Сундук с сокровищами"},fishing:{lake:"Рыбалка на озере",beach:"Морской берег"},buildings:{station:"Вокзал",pharmacy:"Аптека",forester:"Домик лесника"}}},Ks={pl:yh,en:Eg,fr:Tg,ru:Ag},Cg=["pl","en","fr","ru"],bc={pl:"Polski",en:"English",fr:"Français",ru:"Русский"},Rg={pl:"PL",en:"EN",fr:"FR",ru:"RU"},_h="wyspa_swit_lang";let Ii="pl";try{const s=typeof localStorage<"u"?localStorage.getItem(_h):null;s&&Ks[s]&&(Ii=s)}catch{}function yc(s,e){let t=s;for(const n of String(e).split(".")){if(t==null)return;t=t[n]}return t}function Pg(){return Ii}function kg(s){if(!Ks[s])return Ii;Ii=s;try{localStorage.setItem(_h,s)}catch{}return typeof document<"u"&&(document.documentElement.lang=Ks[s].meta.htmlLang),Ii}function Mh(s,e){return typeof s!="string"||!e?s:s.replace(/\{(\w+)\}/g,(t,n)=>e[n]!=null?String(e[n]):t)}function D(s,e){let t=yc(Ks[Ii],s);return t===void 0&&(t=yc(yh,s)),t===void 0?s:e?Mh(t,e):t}function wt(s,e){return Mh(D(s),e||{})}function Lg(){typeof document>"u"||(document.documentElement.lang=Ks[Ii].meta.htmlLang)}const Ra="wyspa_swit_save_v2",Jt=(s,e)=>({...e,get name(){return D(`content.items.${s}.name`)},get desc(){return D(`content.items.${s}.desc`)}}),ri={scrap:Jt("scrap",{cat:"material",color:"#a9bcc7"}),wood:Jt("wood",{cat:"material",color:"#c58b52"}),cloth:Jt("cloth",{cat:"material",color:"#e8d8bb"}),electronics:Jt("electronics",{cat:"material",color:"#62d8e8"}),herbs:Jt("herbs",{cat:"material",color:"#8ed36b"}),mushroom:Jt("mushroom",{cat:"material",color:"#e7a56d"}),canned:Jt("canned",{cat:"food",color:"#f2b24b",heal:25,hunger:35}),fish:Jt("fish",{cat:"material",color:"#83c7de"}),crystal:Jt("crystal",{cat:"material",color:"#7aecdf"}),amber:Jt("amber",{cat:"quest",color:"#ffb23e"}),relic:Jt("relic",{cat:"material",color:"#e3c78a"}),apteczka:Jt("apteczka",{cat:"food",color:"#ff7a6e",heal:60,hunger:0}),grilled_fish:Jt("grilled_fish",{cat:"food",color:"#ffc36b",heal:40,hunger:55}),firecracker:Jt("firecracker",{cat:"throwable",color:"#ff8d4a"})},zg=["scrap","wood","cloth","electronics","herbs","mushroom","crystal","amber","relic","apteczka","canned","grilled_fish","fish","firecracker"],zs=(s,e)=>({...e,get name(){return D(`content.weapons.${s}.name`)},get desc(){return D(`content.weapons.${s}.desc`)}}),li={kij:zs("kij",{dmg:12,range:2.05,arc:1.35,cd:.5,tier:0}),topor:zs("topor",{dmg:19,range:2.2,arc:1.48,cd:.48,tier:1}),lom:zs("lom",{dmg:27,range:2.3,arc:1.28,cd:.46,tier:2}),bejsbol:zs("bejsbol",{dmg:35,range:2.5,arc:1.52,cd:.44,tier:3}),taser:zs("taser",{dmg:48,range:2.45,arc:1.65,cd:.4,tier:4,stun:.55})},Lr=["kij","topor","lom","bejsbol","taser"],_i=(s,e,t)=>({id:s,type:e,need:t,get name(){return D(`content.recipes.${s}.name`)},get desc(){return D(`content.recipes.${s}.desc`)}}),wh=[_i("topor","weapon",{wood:3,scrap:4}),_i("lom","weapon",{scrap:7,wood:2,cloth:1}),_i("bejsbol","weapon",{wood:4,scrap:6,cloth:2}),_i("taser","weapon",{scrap:8,electronics:4,crystal:1}),_i("apteczka","item",{cloth:2,herbs:2}),_i("grillowana_ryba","item",{fish:1,wood:1}),_i("firecracker","item",{scrap:2,cloth:1,electronics:1})],Ha=["apteczka","grilled_fish","canned"],Pa=(s,e,t)=>({id:s,icon:e,max:t,get name(){return D(`content.skills.${s}.name`)},get desc(){return D(`content.skills.${s}.desc`)}}),Sh=[Pa("sila","topor",4),Pa("kondycja","heart",4),Pa("zwinnosc","dodge",4),Pa("zlomiarz","scrap",4)],Is=(s,e)=>({...e,get name(){return D(`content.enemies.${s}.name`)}}),zr={shambler:Is("shambler",{hp:44,speed:2.25,dmg:8,range:1.6,atkCd:1.45,xp:16,scale:1,color:8297575,eye:16762204,aggro:11,radius:.48,loot:{scrap:[0,1]}}),runner:Is("runner",{hp:32,speed:3.9,dmg:9,range:1.5,atkCd:1,xp:20,scale:.92,color:13134925,eye:16769162,aggro:13,radius:.42,loot:{cloth:[1,1],scrap:[0,1]}}),brute:Is("brute",{hp:150,speed:1.7,dmg:19,range:2.15,atkCd:1.85,xp:55,scale:1.5,color:8085657,eye:16747866,aggro:10.5,radius:.72,loot:{scrap:[1,2],cloth:[0,1],crystal:[0,1]}}),spitter:Is("spitter",{hp:54,speed:2.15,dmg:9,range:8.5,atkCd:2.2,xp:30,scale:.98,color:5220510,eye:14090108,aggro:12,radius:.46,ranged:!0,loot:{herbs:[1,2],cloth:[0,1]}}),boss:Is("boss",{hp:950,speed:2.55,dmg:22,range:2.8,atkCd:1.55,xp:600,scale:2.25,color:10111573,eye:16769161,aggro:18,radius:1.05,boss:!0,loot:{relic:[2,2],crystal:[2,2]}})},Mi=(s,e)=>({id:s,test:e,get name(){return D(`content.regions.${s}.name`)},get sub(){return D(`content.regions.${s}.sub`)}}),Ig=[Mi("temple",(s,e)=>Math.hypot(s-38,e+48)<14.5),Mi("camp",(s,e)=>Math.hypot(s,e-46)<13),Mi("city",(s,e)=>s>27&&e>-2&&e<37),Mi("forest",(s,e)=>s<-25&&e>8),Mi("beach",(s,e)=>e>57),Mi("marsh",(s,e)=>e<-14&&s<27),Mi("meadow",()=>!0)];function hn(s,e){return Ig.find(t=>t.test(s,e))}const ka=(s,e,t,n)=>({id:s,x:e,z:t,active:n,get name(){return D(`content.campfires.${s}.name`)}}),ci=[ka("camp",0,45.2,!0),ka("forest",-42,38,!1),ka("bog",-18,-36,!1),ka("city",55,9.5,!1)],Ir=(s,e,t)=>({id:s,x:e,z:t,get name(){return D(`content.towers.${s}.name`)},get region(){return D(`content.towers.${s}.region`)}}),Ln=[Ir("city",58.5,18.5),Ir("forest",-58,31),Ir("bog",-8,-53)],Dr={scrap:4,electronics:2},Uo=[{x:-14,z:64,get region(){return D("content.regions.beach.name")}},{x:-34,z:52,get region(){return D("content.regions.forest.name")}},{x:-26,z:-24,get region(){return D("content.regions.marsh.name")}}],ns=(s,e,t)=>({id:s,x:e,z:t,get title(){return D(`content.notes.${s}.title`)},get place(){return D(`content.notes.${s}.place`)},get text(){return D(`content.notes.${s}.text`)}}),en=[ns("note_1",17.5,67.5),ns("note_2",-6.2,8.2),ns("note_3",38.2,9),ns("note_4",-51.4,41.8),ns("note_5",-15.4,-35.2),ns("note_6",23.5,-37)],Ds={get barnaba_intro(){return D("content.dialogues.barnaba_intro")},get barnaba_amber_offer(){return D("content.dialogues.barnaba_amber_offer")},get barnaba_amber_wait(){return D("content.dialogues.barnaba_amber_wait")},get barnaba_amber_done(){return D("content.dialogues.barnaba_amber_done")},get barnaba_after(){return D("content.dialogues.barnaba_after")}};function Dg(){const s=D("content.tips");return Array.isArray(s)?s:[]}const Us=(s,e)=>({get title(){return D(`content.quests.${s}.title`)},get desc(){return D(`content.quests.${s}.desc`)},steps:e}),ki={q_talk:Us("q_talk",()=>[D("content.quests.q_talk.steps.0")]),q_gather:Us("q_gather",s=>[{text:D("content.quests.q_gather.steps.0"),done:s.inv.wood>=3&&s.inv.scrap>=4},{text:D("content.quests.q_gather.steps.1"),done:s.quests.craftedAxe}]),q_towers:Us("q_towers",s=>Ln.map(e=>({text:wt("content.quests.q_towers.step",{tower:e.name,region:e.region}),done:s.towers[e.id]}))),q_boss:Us("q_boss",s=>[{text:D("content.quests.q_boss.steps.0"),done:s.quests.bossDefeated}]),q_done:Us("q_done",()=>[{text:D("content.quests.q_done.steps.0"),done:!1}])},Ug={s_amber:{get title(){return D("content.sideQuest.s_amber.title")},get desc(){return D("content.sideQuest.s_amber.desc")},steps:s=>[{text:D("content.sideQuest.s_amber.steps.0"),done:s.quests.amberFound>=3},{text:wt("content.sideQuest.s_amber.steps.1",{n:s.inv.amber}),done:s.quests.amberDone}]}};function No(s){return 70+(s-1)*55}function Eh(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,c=new Ot;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(const h in a){const u=_c(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<r[h].length;++x)f.push(r[h][x][d]);const g=_c(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function _c(s){let e,t,n,i=-1,a=0;for(let l=0;l<s.length;++l){const h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}const r=new e(a),o=new qt(r,t,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const x=h.getComponent(d,g);o.setComponent(d+u,g,x)}}else r.set(h.array,c);c+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function Se(s=0,e=0,t=0,n=0,i=0,a=0,r=1,o=r,c=r){return new et().compose(new L(s,e,t),new Jn().setFromEuler(new _n(n,i,a)),new L(r,o,c))}function ye(s,e,t=null){const n=s.index?s.toNonIndexed():s.clone();t&&n.applyMatrix4(t);const i=new me(e),a=n.attributes.position.count,r=new Float32Array(a*3);for(let o=0;o<a;o++)r[o*3]=i.r,r[o*3+1]=i.g,r[o*3+2]=i.b;n.setAttribute("color",new qt(r,3));for(const o of Object.keys(n.attributes))["position","normal","color"].includes(o)||n.deleteAttribute(o);return n}function rt(s){const e=Eh(s,!1);return s.forEach(t=>t.dispose()),e}function An(s,e,t,n,i,a=4){const r=new L(...s),o=new L(...e),c=o.clone().sub(r),l=c.length(),h=new Ae(n,t,l,a,1),u=new Jn().setFromUnitVectors(new L(0,1,0),c.normalize()),d=new et().compose(r.clone().add(o).multiplyScalar(.5),u,new L(1,1,1)),f=ye(h,i,d);return h.dispose(),f}const sn=new bn({vertexColors:!0,roughness:.84,metalness:.04,flatShading:!0}),Ng=new bn({vertexColors:!0,roughness:.48,metalness:.35,flatShading:!0});function is(s,e,t,n,i,a=6,r=0,o=0){const c=new Ae(s,e,t,a,1);return ye(c,n,Se(r,o,i,Math.PI/2,0,0))}function Ne(s,e,t,n,i,a,r,o=0,c=0,l=0){return ye(new ve(s,e,t),n,Se(i,a,r,o,c,l))}function ht(s,e,t,n,i,a=1,r=a,o=a,c=1){return ye(new Bt(s,c),e,Se(t,n,i,0,0,0,a,r,o))}function Fg(){const s={};return s.kij=rt([is(.05,.075,1.45,11895888,.56),ht(.095,10119743,0,0,1.27,1,1,.9,0),is(.068,.068,.18,14270618,.06)]),s.topor=rt([is(.045,.06,1.28,11039811,.5),Ne(.48,.085,.34,12371915,.24,0,1.03),Ne(.11,.1,.46,14937070,.48,0,1.03),Ne(.16,.11,.22,8293265,-.1,0,1.03),Ne(.2,.071,.3,7162421,0,0,1)]),s.lom=rt([Ne(.085,.085,1.42,10134955,0,0,.56),Ne(.4,.075,.11,11450814,.18,0,1.27),Ne(.12,.075,.3,11450814,.37,0,1.14,.35),Ne(.1,.08,.2,6253424,-.14,0,1.24,0,0,.3)]),s.bejsbol=rt([is(.052,.072,.62,11895888,.28),is(.078,.095,.92,13804138,.98),Ne(.36,.045,.06,3947065,0,0,.04),Ne(.07,.17,.07,13095381,.09,0,1.04,0,0,.5),Ne(.07,.17,.07,13095381,-.09,0,1.18,0,0,.5),Ne(.07,.17,.07,13095381,.08,0,1.32,0,0,.5),Ne(.07,.17,.07,13095381,-.06,0,1.44,0,0,.5)]),s.taser=rt([is(.05,.06,.42,3885392,.1),Ne(.17,.07,1.15,14016482,0,0,.86),Ne(.19,.1,.52,15726070,.02,0,1.05),Ne(.27,.15,.12,4741216,0,0,.33),ht(.085,5103584,.15,.05,.35,1,1,1,0),Ne(.06,.15,.62,8014649,0,0,.05)]),s}const Mc=Fg();function Og(s){const e=new it,t=new ue(Mc[s]||Mc.kij,Ng);if(t.castShadow=!0,e.add(t),s==="taser"){const n=new bt({color:8060914});for(const[i,a,r,o]of[[.09,0,.74,.5],[-.05,.05,.36,.16],[0,.055,1.2,.3]]){const c=new ue(new ve(.035,.035,o),n);c.position.set(i,a,r),e.add(c)}}return e}function Bg(){const s=new it,e=new it;s.add(e);const t=rt([ye(new Ae(.31,.38,.68,7),3116168,Se(0,.93,0)),ye(new Ae(.38,.38,.13,7),8016440,Se(0,.63,0)),Ne(.13,.1,.06,15119180,0,.63,.37),Ne(.08,.64,.05,7031347,.13,.96,.32,0,0,-.55),ye(new Ae(.35,.36,.16,7),15114810,Se(0,1.28,0)),Ne(.18,.06,.5,14257966,-.2,1.22,-.38,.25,.15,.1),Ne(.52,.58,.3,9067068,0,.98,-.37),Ne(.42,.25,.08,7227441,0,.82,-.54),ye(new Ae(.13,.13,.58,6),14266746,Se(0,1.34,-.4,0,0,Math.PI/2)),ye(new Ae(.1,.12,.14,6),13999480,Se(0,1.36,0)),ht(.255,15382159,0,1.61,0,1,1.05,.95,1),ht(.265,6502953,0,1.7,-.06,1,.82,1,1),ht(.11,6502953,0,1.6,-.32,.9,1.3,.9,0),Ne(.5,.065,.1,15114810,0,1.69,.2),ht(.032,2433054,.085,1.62,.235,1,1.1,.6,0),ht(.032,2433054,-.085,1.62,.235,1,1.1,.6,0),ht(.04,13932146,0,1.54,.25,1.3,.8,.8,0)]),n=new ue(t,sn);n.castShadow=!0,e.add(n);const i=rt([Ne(.19,.5,.23,2832712,0,-.25,0),Ne(.22,.18,.34,4600876,0,-.47,.05)]),a=x=>{const m=new it;m.position.set(x,.58,0);const p=new ue(i,sn);return p.castShadow=!0,m.add(p),e.add(m),m},r=a(-.17),o=a(.17),l=rt([ye(new Ae(.1,.115,.36,5),3116168,Se(0,-.18,0)),ye(new Ae(.085,.075,.26,5),14855046,Se(0,-.47,0)),Ne(.18,.13,.18,7031347,0,-.61,0)]),h=new it;h.position.set(-.43,1.2,0);const u=new ue(l,sn);u.castShadow=!0,h.add(u),h.rotation.set(.15,0,-.14),e.add(h);const d=new it;d.position.set(.43,1.2,0);const f=new ue(l,sn);f.castShadow=!0,d.add(f),d.rotation.set(-.35,0,.14),e.add(d);const g=new it;return g.position.set(0,-.59,.12),d.add(g),s.scale.setScalar(1.12),s.userData={visual:e,legL:r,legR:o,armL:h,armR:d,weaponMount:g,swing:0,swingDur:.26},s}const La={};function Hg(s){if(La[s])return La[s];const e={shambler:8297575,runner:13134925,brute:8085657,spitter:5220510,boss:10111573}[s],t={shambler:4147780,runner:5060146,brute:3813448,spitter:3361611,boss:3548719}[s],n={shambler:10390118,runner:9388082,brute:6180722,spitter:11978600,boss:7222081}[s],i={shambler:10204039,runner:13732456,brute:9795507,spitter:7714728,boss:12083048}[s],a=[],r=s==="runner"?.44:s==="brute"?.56:s==="boss"?.62:.5,o=r;for(const _ of[-1,1])a.push(Ne(s==="brute"||s==="boss"?.25:.19,r,.24,t,_*.17,r/2,0)),a.push(Ne(s==="brute"||s==="boss"?.28:.22,.16,.36,3813164,_*.17,.08,.06));const c=s==="brute"?.43:s==="boss"?.35:.33,l=s==="runner"?.58:s==="brute"?.8:s==="boss"?.82:.68,h=o+l/2;a.push(ye(new Ae(c*.82,c,l,6),e,Se(0,h,0))),a.push(Ne(c*1.75,.14,c*1.2,n,0,o+.1,0)),a.push(Ne(c*.7,l*.36,.07,n,0,h+l*.16,c*.76,.08,0,.12));const u=s==="brute"?.5:.4,d=s==="runner"?.76:s==="brute"?.78:.64;for(const _ of[-1,1])a.push(ye(new Ae(.1,.125,d,5),i,Se(_*u,h+.2,.16,-.95,0,_*.14))),a.push(ht(.13,i,_*(u+.05),h-.02,.42+(s==="runner"?.08:0),1,.85,1.1,0));const f=s==="brute"?.21:s==="boss"?.27:.25,g=h+l/2+f+.04;if(a.push(ye(new Ae(.1,.13,.16,6),i,Se(0,g-f-.02,.02))),a.push(ht(f,i,0,g,.1,1,1.05,.95,1)),a.push(Ne(f*1.15,.07,.1,3810854,0,g-f*.5,.1+f*.82)),a.push(ht(f*.95,n,0,g+f*.5,.02,1,.5,1,0)),s==="shambler")a.push(Ne(.4,.3,.14,9402965,.02,h+.1,-c*.9,.12,0,.15)),a.push(ye(new nn(.1,.22,5),7232063,Se(0,h+.32,.26,.5,0,0)));else if(s==="runner"){for(let _=-1;_<=1;_++)a.push(ye(new nn(.08,.42,5),15778666,Se(_*.13,g+.22,-.04,-.35,0,_*-.25)));a.push(Ne(.3,.14,.5,14918727,.2,h+.25,-.32,.3,.2,.25))}else if(s==="brute"){a.push(Ne(.48,.34,.46,5127265,-.5,h+.32,0,0,0,.15)),a.push(Ne(.48,.34,.46,5127265,.5,h+.32,0,0,0,-.15)),a.push(Ne(.58,.48,.14,4864093,0,h+.08,c*.85));for(let _=-1;_<=1;_++)a.push(ye(new nn(.09,.32,4),14271904,Se(_*.2,h+.38,-.28,-.45,0,0)));a.push(Ne(.2,.12,.36,3090739,0,h+.2,.38,.05,0,.6))}else if(s==="spitter")a.push(ht(.42,10799464,0,h-.02,-.28,1.15,1.05,.95,1)),a.push(ht(.22,14214026,.12,h+.16,-.42,1,.9,.8,1)),a.push(ye(new nn(.16,.4,6),3112311,Se(0,g+.3,.02,-.2,0,0))),a.push(ht(.1,13103213,0,h+.25,.3,1.2,1.2,.8,0));else if(s==="boss"){for(let b=-2;b<=2;b++)a.push(ye(new nn(.07,.36+(b===0?.18:0),4),15778666,Se(b*.11,g+f+.17,.08,0,0,b*-.08)));a.push(ye(new Ae(f*.92,f*.98,.14,7),15778666,Se(0,g+f*.62,.06))),a.push(Ne(.52,.3,.5,4927034,-.52,h+.38,0,0,0,.18)),a.push(Ne(.52,.3,.5,4927034,.52,h+.38,0,0,0,-.18)),a.push(Ne(.98,1.5,.09,3941683,0,h-.1,-.36,.12,0,0));const _=.72;a.push(ye(new Ae(.045,.055,2.95,5),4011065,Se(_,1.52,.28,.14,0,-.06))),a.push(Ne(.62,.12,.26,14858078,_+.16,3.02,.46,0,0,.4)),a.push(Ne(.22,.4,.1,14858078,_+.42,2.88,.46,0,0,-.4)),a.push(ht(.14,16769161,0,h+.05,c*.92,1,1.15,.6,1)),a.push(Ne(.58,.12,.16,9329199,.72,1.35,.28,0,0,.3))}const x=rt(a),m=[ht(.048,16777215,.095,g+.02,.1+f*.86,1.2,.8,.6,0),ht(.048,16777215,-.095,g+.02,.1+f*.86,1.2,.8,.6,0)];s==="brute"&&m.push(ht(.06,16777215,0,h+.2,.48,1,1,.6,0)),s==="boss"&&m.push(ht(.11,16777215,0,h+.68,.08,1,.5,.5,0));const p=rt(m);return La[s]={geo:x,eyes:p,height:g+f+.35},La[s]}const Ur={},Vg=new bt({color:1317660,transparent:!0,opacity:.78,depthTest:!1,fog:!1}),Gg=new bt({color:16739159,transparent:!0,opacity:.98,depthTest:!1,fog:!1}),Wg=new bt({color:16761933,transparent:!0,opacity:.98,depthTest:!1,fog:!1}),qg=new Fn(1,1),Xg=new Fn(1,1);new Fn(1,1);function wc(s,e){const t=Hg(s),n=new it,i=new it;i.scale.setScalar(e.scale);const a=new ue(t.geo,sn);a.castShadow=!0,i.add(a),Ur[e.eye]||(Ur[e.eye]=new bt({color:e.eye}));const r=new ue(t.eyes,Ur[e.eye]);i.add(r),s==="runner"&&(i.rotation.x=.16),s==="brute"&&(i.rotation.x=.06),n.add(i);const o=new it,c=s==="boss"?2.6:1.2,l=new ue(qg,Vg);l.scale.set(c,s==="boss"?.2:.14,1),l.renderOrder=20,o.add(l);const h=new ue(Xg,s==="boss"?Wg:Gg);h.scale.set(c-.12,s==="boss"?.11:.08,1),h.renderOrder=21,o.add(h),o.position.y=t.height*e.scale+.18,o.visible=!1,n.add(o);let u=null;if(s==="boss"){const d=new bt({color:16734792,transparent:!0,opacity:.3,side:Tt,depthWrite:!1,blending:yn});u=new ue(new dn(1.35,1.75,36),d),u.rotation.x=-Math.PI/2,u.position.y=.06,n.add(u)}return n.userData={bodyGroup:i,body:a,eyes:r,hp:o,fill:h,hpWidth:c-.12,def:e,type:s,aura:u},n}function $g(s,e){const t=s.userData,n=Math.max(0,Math.min(1,e));t.fill.scale.x=t.hpWidth*n,t.fill.position.x=-(t.hpWidth*(1-n))/2}function jg(){const s=[Ne(.2,.52,.24,3426646,-.16,.3,0),Ne(.2,.52,.24,3426646,.16,.3,0),Ne(.24,.17,.36,3813417,-.16,.085,.05),Ne(.24,.17,.36,3813417,.16,.085,.05),ye(new Ae(.34,.5,1.05,7),14459452,Se(0,.98,0)),ye(new Ae(.5,.52,.16,7),12419623,Se(0,.52,0)),Ne(.1,1,.08,11040292,0,.98,.39,.03,0,0),ht(.035,4602926,.09,1.16,.42,1,1,.5,0),ht(.035,4602926,.09,.9,.45,1,1,.5,0),ht(.035,4602926,.09,.65,.44,1,1,.5,0),ye(new Ae(.1,.12,.6,5),14459452,Se(-.44,1.05,.1,-.5,0,-.22)),ht(.095,14855816,-.49,.78,.36,1,1,1,0),ye(new Ae(.1,.12,.6,5),14459452,Se(.44,1.05,.12,-.75,0,.2)),ht(.095,14855816,.52,.8,.45,1,1,1,0),ht(.25,15118729,0,1.68,.04,1,1.05,.95,1),ht(.2,15328214,0,1.5,.23,1.1,1.15,.72,1),Ne(.22,.07,.1,15328214,0,1.7,.29),ye(new Ae(.42,.44,.08,8),2967634,Se(0,1.92,.04,.12,0,0)),ye(new Ae(.26,.3,.2,8),3431014,Se(0,2.04,0,.08,0,0)),Ne(.16,.08,.04,15778652,0,2.06,.27),Ne(.05,.04,.04,15778652,.08,1.94,.42),ht(.03,2761762,.085,1.72,.26,1,1,.6,0),ht(.03,2761762,-.085,1.72,.26,1,1,.6,0),ye(new Ae(.018,.03,2.3,5),9136709,Se(.62,1.55,.35,.55,0,-.35))],e=new ue(rt(s),sn);e.castShadow=!0;const t=new it;return t.add(e),t.userData={mesh:e},t}const Nr=new Map;function ai(s,e,t,n,i,a,r,o=0,c=0,l=0){return ye(new ve(s,e,t),n,Se(i,a,r,o,c,l))}function Sc(s,e,t,n,i,a,r,o,c=0,l=0,h=0){return ye(new Ae(s,e,t,n),i,Se(a,r,o,c,l,h))}function Yg(s,e,t,n,i,a=1,r=a,o=a,c=0){return ye(new Bt(s,c),e,Se(t,n,i,0,0,0,a,r,o))}function wi(s,e,t,n,i,a=1.8,r=0,o=0,c=0){return ye(new Fi(s,0),e,Se(t,n,i,r,o,c,1,a,1))}function Ec(s,e,t,n,i,a=1,r=1,o=1){return ye(new Ms(s,7,4,0,Math.PI*2,0,Math.PI/2),e,Se(t,n,i,0,0,0,a,r,o))}const Kg={vending:16765562,tv:10478575,computer:8710380,car:16768911,amber:16753978,crystal:5898224,totem:10485736};function Zg(s,e){const t=[],n=[],i=(...h)=>t.push(ai(...h)),a=(...h)=>t.push(Sc(...h)),r=(...h)=>t.push(Yg(...h)),o=(...h)=>n.push(...h);switch(s){case"crate":{i(.85,.68,.85,11105348,0,.38,0);for(const h of[-1,1])for(const u of[-1,1])i(.11,.76,.11,8739380,h*.39,.4,u*.39);for(const h of[-1,1])i(.86,.1,.06,9199160,0,.12,h*.44),i(.86,.1,.06,9199160,0,.68,h*.44),i(.74,.07,.05,9462331,0,.4,h*.445,0,0,h*.65);for(const h of[-1,1])i(.06,.1,.86,9199160,h*.44,.12,0),i(.06,.1,.86,9199160,h*.44,.68,0),i(.05,.07,.74,9462331,h*.445,.4,0,0,0,0);i(.87,.055,.17,10118972,0,.755,.25),i(.87,.055,.17,10118972,0,.755,-.25),i(.87,.055,.17,10513728,0,.755,0);break}case"barrel":{a(.35,.35,.9,10,5075072,0,.46,0);for(const h of[.16,.46,.76])a(.385,.385,.065,10,2965320,0,h,0);a(.3,.3,.025,10,3890026,0,.918,0),a(.09,.09,.04,8,2504254,.17,.925,.05);break}case"fence":{for(const h of[-1,1])i(.13,1.06,.13,7754550,h*.68,.53,0),a(.01,.075,.12,4,7754550,h*.68,1.1,0);i(1.56,.16,.065,11962455,0,.4,.05),i(1.56,.16,.065,11962455,0,.77,.05),i(1.25,.09,.055,10186565,0,.58,0,0,0,.27);break}case"table":{i(1.28,.1,.8,11106381,0,.83,0);for(const h of[-1,1])for(const u of[-1,1])i(.095,.8,.095,8280377,h*.53,.4,u*.31);i(1.08,.09,.07,9134912,0,.72,.32),i(.4,.04,.5,13874052,-.2,.9,.02,0,.25,0),a(.06,.07,.22,7,5206140,.35,.98,-.1);break}case"chair":{i(.54,.085,.54,11106381,0,.52,0),i(.54,.58,.085,9922625,0,.82,-.25),i(.36,.34,.04,11106381,0,.82,-.2);for(const h of[-1,1])for(const u of[-1,1])i(.075,.5,.075,8280377,h*.21,.25,u*.21);break}case"mailbox":{i(.13,1.12,.13,8083772,0,.56,0),i(.58,.34,.44,4947852,0,1.22,0),a(.22,.22,.58,8,4947852,0,1.39,0,0,0,Math.PI/2),i(.44,.26,.04,6461861,0,1.2,.23),i(.1,.06,.03,2241338,0,1.3,.26),i(.045,.32,.045,13979963,.31,1.34,.07),i(.2,.1,.04,13979963,.4,1.45,.07);break}case"trash":{a(.3,.25,.8,9,5205849,0,.42,0);for(const h of[.14,.5,.8])a(.325,.325,.055,9,3954246,0,h,0);a(.2,.33,.12,9,6192744,0,.93,0),i(.13,.07,.13,3888453,0,1.02,0),a(.24,.22,.04,8,2961454,.2,.02,.24);break}case"sign":{i(.11,1.5,.11,7623736,0,.75,0),i(1.02,.54,.08,12751961,0,1.33,0),i(.88,.41,.045,15324590,0,1.33,.055),i(.6,.055,.02,6179901,-.07,1.43,.085),i(.42,.055,.02,6179901,-.16,1.31,.085),i(.24,.055,.02,10312258,.2,1.21,.085),a(.08,.09,.16,6,7367522,0,.06,0);break}case"vending":{i(1.15,1.95,.72,11620165,0,.99,0),i(1.19,.17,.77,8206386,0,1.88,0),i(1.19,.14,.77,8206386,0,.13,0),i(.72,1.2,.05,2506569,-.16,1.1,.36);for(const h of[.75,1.08,1.42])i(.64,.035,.06,15775835,-.16,h,.385);for(let h=0;h<4;h++)i(.1,.16,.06,[15909198,6472888,15039070,13162194][h],-.4+h*.16,1.26,.39);i(.26,.42,.05,3423038,.37,.9,.365),i(.06,.06,.05,15976542,.37,1.02,.395),i(.13,.04,.04,1909798,.37,.94,.395),i(.46,.19,.06,2501678,-.12,.4,.375),i(.88,.15,.05,16765306,0,1.76,.37),i(.98,.16,.06,9386805,0,1.97,.3),o(ai(.62,1.08,.025,16765562,-.16,1.1,.375));break}case"tv":{i(.95,.46,.48,8216131,0,.23,0),i(1.03,.66,.2,3949900,0,.83,0),i(.09,.52,.05,6121583,.43,.84,.095),i(.07,.07,.04,14266967,.43,.96,.13),r(.05,14266967,.43,.82,.13),a(.02,.02,.7,4,3094074,-.18,1.32,-.02,0,0,.5),a(.02,.02,.6,4,3094074,.12,1.32,-.02,0,0,-.45),i(.22,.06,.2,7164224,.15,.49,.12),o(ai(.82,.48,.03,10478575,-.04,.84,.11));break}case"computer":{i(1.25,.1,.72,10911060,0,.78,0);for(const h of[-1,1])for(const u of[-1,1])i(.09,.76,.09,8215358,h*.53,.38,u*.27);i(.36,.08,.22,2239537,0,.87,-.12),i(.64,.5,.1,3095363,0,1.15,-.12),i(.7,.58,.05,2239538,0,1.15,-.19),i(.62,.06,.22,14209988,0,.86,.16);for(let h=0;h<5;h++)i(.032,.035,.035,15853520,-.24+h*.04,.9,.21);i(.24,.45,.45,3885136,.43,.98,0),i(.04,.05,.04,8188134,.56,1.1,.05),i(.12,.02,.06,1844263,.4,.83,.26,0,-.2,0),o(ai(.54,.38,.025,8710380,0,1.16,-.065));break}case"car":{const[[h,u],[d,f],[g,x]]=[[8212047,6766401],[5138293,4281954],[9337682,7693378]],m=e===1?d:e===2?g:h,p=e===1?f:e===2?x:u;i(1.78,.54,3.5,m,0,.6,0),i(1.66,.2,1.05,m,0,.9,1.2),i(1.66,.2,.95,m,0,.9,-1.25),i(1.52,.56,1.78,p,0,1.14,-.2),i(1.36,.08,1.38,m,0,1.45,-.24),i(1.34,.38,.06,1913147,0,1.16,.7,-.28,0,0),i(1.3,.34,.06,1913147,0,1.17,-1.1,.24,0,0);for(const _ of[-1,1]){i(.05,.34,1.12,1913147,_*.77,1.17,-.2);for(const b of[-1,1])a(.36,.36,.24,10,1777700,_*.9,.36,b*1.12,0,0,Math.PI/2),a(.16,.16,.255,8,9410716,_*.905,.36,b*1.12,0,0,Math.PI/2)}i(1.82,.15,.2,6054501,0,.38,1.72),i(1.82,.15,.2,6054501,0,.38,-1.72),i(.5,.03,.62,10115897,.28,1.5,.3,0,.2,0),i(.3,.03,.4,10115897,-.4,.92,1.45,0,.4,0),i(.08,.04,1.3,3818054,-.5,1.51,-.24),i(.08,.04,1.3,3818054,.5,1.51,-.24),o(ai(.28,.14,.04,16768911,.55,.75,1.765)),o(ai(.28,.14,.04,16768911,-.55,.75,1.765));break}case"grave":{i(.86,.16,.58,7631207,0,.08,0),i(.64,.92,.24,10263183,0,.6,0),a(.32,.32,.24,10,10263183,0,1.05,0,Math.PI/2,0,0),i(.09,.48,.05,13091765,0,1.02,.135),i(.34,.09,.05,13091765,0,1.1,.135),i(.28,.035,.28,7311188,-.23,.17,.13),i(.2,.035,.16,6455883,.26,1.22,-.02,0,.3,.2),i(.34,.2,.12,8223344,.52,.1,.22,0,.3,.15);break}case"bush":{r(.46,6130762,0,.48,0,1,.88,1,1),r(.36,7774552,.36,.42,.12,1,.9,1,1),r(.33,5078083,-.36,.4,-.1,1,.9,1,1),r(.27,8695134,.08,.74,-.2,1,.9,1,1),r(.07,15975260,.3,.66,.32),r(.065,15765397,-.25,.62,.28),r(.06,15975260,-.05,.86,-.05),r(.055,15765397,.48,.5,-.05);break}case"mushroom":{for(const[h,u,d,f]of[[0,0,1,13918796],[.24,.12,.72,15048796],[-.2,.16,.62,13918796]])a(.045*d,.065*d,.26*d,5,15720643,h,.13*d,u),t.push(Ec(.22*d,f,h,.24*d,u,1,.75,1)),r(.035*d,16247506,h+.08*d,.37*d,u+.08*d),r(.028*d,16247506,h-.09*d,.34*d,u+.03*d);break}case"amber":{r(.5,7039329,0,.32,0,1.1,.75,1,0),r(.32,8223344,.36,.22,.16,1,.7,1,0),r(.25,5591885,-.34,.2,-.12,1,.7,1,0),o(wi(.33,16753978,0,.86,0,1.9,.1,.4,.12)),o(wi(.2,16761178,.29,.64,.1,1.7,.15,.2,-.35)),o(wi(.17,16748334,-.26,.6,.14,1.6,-.1,.5,.45));break}case"crystal":{r(.44,5067865,0,.22,0,1.15,.58,1,0),r(.27,4146762,.32,.16,.16,1,.6,1,0),o(wi(.3,5898224,0,.86,0,2.2,.12,.3,.1)),o(wi(.22,9306101,-.26,.62,.12,2,.15,.2,-.3)),o(wi(.2,4386265,.24,.58,-.1,1.9,-.15,.4,.32)),o(wi(.14,9306101,.02,.52,.3,1.5,.5,.2,-.2));break}case"totem":{a(.36,.45,.32,7,6046518,0,.16,0),i(.52,.72,.44,7622719,0,.68,0),i(.55,.13,.47,12802626,0,.5,0),i(.55,.07,.47,14922844,0,.86,0),i(1.18,.17,.24,6571574,0,1.26,0,0,0,.05),i(.64,.46,.5,8148546,0,1.42,0),i(.26,.22,.36,6112053,0,1.75,0);for(const h of[-1,1])a(.045,.075,.32,5,14207656,h*.27,1.72,0,0,0,h*-.45),i(.13,.07,.04,2762018,h*.17,1.38,.255);i(.22,.06,.04,2762018,0,1.26,.255);for(const h of[-1,1])for(const u of[0,1])i(.13,.18,.05,u?14922844:12802626,h*(.12+u*.17),.85,.23);o(ai(.1,.06,.03,10485736,.17,1.46,.265)),o(ai(.1,.06,.03,10485736,-.17,1.46,.265)),o(Sc(.12,.12,.05,8,10485736,0,.68,.27,Math.PI/2,0,0));break}case"chest":{i(1,.56,.68,8014644,0,.31,0),i(1.02,.28,.7,9066302,0,.7,0),t.push(Ec(.35,9066302,0,.7,0,1,.62,1));for(const h of[-.29,.29])i(.1,.6,.72,14856266,h,.32,0,0,0,0),i(.1,.08,.73,14856266,h,.61,0),i(.1,.3,.5,14856266,h,.82,0,.5,0,0);i(.98,.08,.69,5124388,0,.03,0),i(.17,.2,.08,15778652,0,.54,.37),i(.05,.08,.03,3811874,0,.53,.415);break}default:i(.6,.6,.6,11565637,0,.3,0)}const c=rt(t),l=n.length?rt(n):null;return{geo:c,glowGeo:l,glowColor:Kg[s]||16777215}}function Jg(s,e=0){const t=`${s}|${e}`;return Nr.has(t)||Nr.set(t,Zg(s,e)),Nr.get(t)}function xt(s,e,t){return Math.max(e,Math.min(t,s))}function Yn(s,e,t){return s+(e-s)*t}function Zs(s){return s=xt(s,0,1),s*s*(3-2*s)}function hs(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function za(s,e){let t=Math.imul(s,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),t^=t>>>16,(t>>>0)/4294967296}function di(s,e){const t=Math.floor(s),n=Math.floor(e),i=Zs(s-t),a=Zs(e-n),r=za(t,n),o=za(t+1,n),c=za(t,n+1),l=za(t+1,n+1);return Yn(Yn(r,o,i),Yn(c,l,i),a)}function Th(s,e){return di(s,e)*.58+di(s*2.13+11.3,e*2.13-4.2)*.28+di(s*4.31-3.7,e*4.31+8.1)*.14}const ss=98,tn={x:-18,z:-6,r:10.5},Wt={x:38,z:-48,r:12.2,h:5.2},gn={x:48,z:18.2,r:8},Qt={x:21,z:70.5,rot:-.35},Qg=[{x:0,z:46,r:11.5,h:2.5,core:.42},{x:-9,z:11,r:5.8,h:2.9,core:.45},{x:46,z:16,r:23,h:2.2,core:.62},{x:-46,z:37,r:18,h:2.5,core:.42},{x:-8,z:-45,r:23,h:1.9,core:.6},{x:38,z:-48,r:13.5,h:5.2,core:.64},{x:10,z:67,r:16,h:1.05,core:.55},{x:21,z:70.5,r:8,h:1.05,core:.6},{x:-58,z:31,r:4.6,h:2.5,core:.55},{x:58.5,z:18.5,r:5,h:2.2,core:.55},{x:-8,z:-53,r:5,h:1.9,core:.55},{x:tn.x,z:tn.z,r:tn.r,h:-2.6,core:.55}];function le(s,e){const t=Math.hypot(s,e),n=Math.atan2(s,e),i=86+5*(di(Math.cos(n)*2.1+31.7,Math.sin(n)*2.1-12.4)-.5)*2+2*(di(s*.045+5,e*.045-7)-.5),a=Zs(xt((i-t)/14,0,1));let r=2.75+1.5*(Th(s*.032+3.1,e*.032-8.7)-.48)+.55*(di(s*.085+1.7,e*.085+4.4)-.5);for(const o of Qg){const c=Math.hypot(s-o.x,e-o.z);if(c>=o.r)continue;const l=Zs(xt((o.r-c)/(o.r*(1-o.core)),0,1));r=Yn(r,o.h,l)}return Yn(-3.1,r,a)}const sl=[{id:"main",width:3.5,kind:"dirt",pts:[[0,45],[.2,36],[.5,20],[-3,8],[-4.5,-8],[-5.5,-24],[-11,-36],[-10,-43],[-8,-50]]},{id:"city",width:3.4,kind:"asphalt",pts:[[.5,20],[14,19],[27,18],[38,17],[48,18],[57.5,18.3]]},{id:"forest",width:3.1,kind:"dirt",pts:[[0,32],[-16,33],[-28,36],[-40,38],[-50,37],[-57,33]]},{id:"temple",width:3.1,kind:"dirt",pts:[[-8,-50],[-9,-45],[4,-43],[15,-41],[23,-38],[30,-39],[38,-47]]},{id:"beach",width:3,kind:"sand",pts:[[0,46],[4,54],[10,60],[15,66]]},{id:"lake",width:2.6,kind:"dirt",pts:[[-3,8],[-8,3],[-9.3,-3]]}],Z=(s,e,t,n=0,i={})=>({kind:s,x:e,z:t,rot:n,...i}),ex=[Z("crate",8.2,47.2,.3),Z("barrel",-3.2,42.8),Z("crate",7.8,50.4,-.2),Z("barrel",-3.8,50.6),Z("crate",-9.4,46.3,.2),Z("mailbox",2.3,41.2,.15),Z("fence",9.8,51.4,.15),Z("bush",10.6,42.8),Z("crate",-11.5,8,.3),Z("barrel",-6,13.4),Z("crate",-12.3,12.7,-.2),Z("bush",8,37),Z("bush",-9,29),Z("bush",11,24),Z("bush",-10,22),Z("bush",14,18),Z("bush",-14,18),Z("bush",7,6),Z("bush",-13,4),Z("bush",9,-4),Z("bush",-12,-16),Z("bush",7,-20),Z("bush",16,-26),Z("bush",-16,-24),Z("mushroom",2,-10),Z("mushroom",-7.6,0),Z("mushroom",-27,-13),Z("mushroom",3.5,-22),Z("sign",2.3,31.6,.15),Z("sign",2.4,17.2,.15),Z("bush",-19,30),Z("bush",-20,40),Z("mushroom",-22,38.8),Z("crate",-44.3,35.7,.3),Z("barrel",-39.4,39.6),Z("crate",-40.2,34.4,-.2),Z("mushroom",-33.2,31.2),Z("mushroom",-38.4,42.2),Z("mushroom",-48.2,33.8),Z("bush",-30,41.5),Z("bush",-36.5,34.2),Z("fence",-16.2,35.6,.18),Z("fence",-13.2,35.2,.2),Z("fence",-19,36.9,.25),Z("chest",-52.9,44.2,.15,{special:"chest_forest"}),Z("crate",-49.6,42.4,.2),Z("table",-55.4,40.8,.25),Z("chair",-55.8,39.7,.5),Z("chest",23,67.2,.5,{special:"chest_beach"}),Z("crate",16,65.5,.2),Z("crate",25.6,70.8,.6),Z("barrel",17.9,71.9),Z("barrel",27.6,67.4),Z("sign",9,63.8,.3),Z("crate",6.2,56.4,-.3),Z("computer",41.4,8.1,.05),Z("tv",36.9,7,.3),Z("crate",42.2,9.8,.2),Z("vending",58.6,24.2,-Math.PI/2),Z("tv",57.8,27.2,Math.PI),Z("crate",54.3,27.1,-.2),Z("barrel",54.1,23),Z("vending",31.4,21.6,.15),Z("tv",45.1,12.9,.2),Z("car",33.2,14.8,.25,{variant:0}),Z("car",42.3,23,-.5,{variant:1}),Z("car",51,29.9,1.1,{variant:2}),Z("crate",50.9,22.6,-.2),Z("barrel",50.2,14.2),Z("crate",53.7,15.2,.3),Z("mailbox",44.3,15,.2),Z("trash",50.4,16.4),Z("trash",37,20.6),Z("sign",29,15.6,.1),Z("table",40.4,26.6,.2),Z("chair",39.4,26.3,.6),Z("chair",41.4,27.1,-.5),Z("chest",44.9,30.3,.35,{special:"chest_city"}),Z("barrel",46.4,24.2),Z("fence",52.2,31.6,.1),Z("fence",53.9,31.4,.1),Z("chest",-21.6,-33,.3,{special:"chest_bog"}),Z("crate",-14.3,-38,.2),Z("barrel",-20.2,-34.6),Z("crate",-12.2,-33.6,-.3),Z("grave",-28,-38,.05),Z("grave",-30,-40.4,.5),Z("grave",-26,-41.2,-.2),Z("grave",-28.4,-43.2,.15),Z("totem",-24,-45,.3,{special:"totem"}),Z("totem",5,-40,-.2,{special:"totem"}),Z("totem",16,-52,.5,{special:"totem"}),Z("crystal",-26,-49,.2,{special:"crystal"}),Z("crystal",24,-34,-.3,{special:"crystal"}),Z("mushroom",-15.5,-40.2),Z("mushroom",-23,-31.5),Z("mushroom",-3.5,-40.5),Z("bush",-30.5,-30.5),Z("bush",9.5,-30),Z("fence",9,-35,.5),Z("fence",7.4,-35.4,.55),Z("car",10,-27.5,.7,{variant:2}),...Uo.map((s,e)=>Z("amber",s.x,s.z,e*.7,{special:"amber"}))],Lt=(s,e)=>({...e,get label(){return D(`content.props.${s}`)}}),tx={crate:Lt("crate",{hp:24,xp:6,radius:.58,solid:!0,loot:{wood:[1,2],scrap:[1,2],canned:[0,1]}}),barrel:Lt("barrel",{hp:20,xp:5,radius:.42,solid:!0,loot:{wood:[1,1],scrap:[0,2],cloth:[0,1]}}),fence:Lt("fence",{hp:18,xp:4,radius:.55,solid:!0,loot:{wood:[2,2]}}),table:Lt("table",{hp:22,xp:5,radius:.65,solid:!0,loot:{wood:[2,3],scrap:[0,1]}}),chair:Lt("chair",{hp:14,xp:3,radius:.38,solid:!0,loot:{wood:[1,1]}}),mailbox:Lt("mailbox",{hp:16,xp:5,radius:.38,solid:!0,loot:{scrap:[1,1],electronics:[0,1],cloth:[0,1]}}),trash:Lt("trash",{hp:12,xp:3,radius:.38,solid:!0,loot:{scrap:[0,1],canned:[0,1],cloth:[0,1]}}),sign:Lt("sign",{hp:14,xp:4,radius:.4,solid:!0,loot:{wood:[1,2],scrap:[0,1]}}),vending:Lt("vending",{hp:50,xp:15,radius:.75,solid:!0,loot:{scrap:[2,3],electronics:[1,2],canned:[0,1]}}),tv:Lt("tv",{hp:24,xp:8,radius:.55,solid:!0,loot:{scrap:[1,2],electronics:[1,1]}}),computer:Lt("computer",{hp:34,xp:11,radius:.6,solid:!0,loot:{scrap:[1,2],electronics:[2,2]}}),car:Lt("car",{hp:76,xp:28,radius:1.55,solid:!0,loot:{scrap:[4,6],electronics:[1,1],cloth:[0,1],canned:[0,1]}}),grave:Lt("grave",{hp:42,xp:11,radius:.5,solid:!0,loot:{relic:[0,1],scrap:[0,1]}}),bush:Lt("bush",{hp:8,xp:3,radius:.4,solid:!1,loot:{herbs:[1,2],wood:[0,1]}}),mushroom:Lt("mushroom",{hp:5,xp:3,radius:.3,solid:!1,loot:{mushroom:[2,2]}}),amber:Lt("amber",{hp:38,xp:22,radius:.6,solid:!0,loot:{amber:[1,1],scrap:[0,1]}}),crystal:Lt("crystal",{hp:32,xp:20,radius:.55,solid:!0,loot:{crystal:[2,2],scrap:[0,1]}}),totem:Lt("totem",{hp:50,xp:22,radius:.55,solid:!0,loot:{crystal:[1,1],relic:[1,1],wood:[1,2]}}),chest:Lt("chest",{hp:44,xp:24,radius:.65,solid:!0,loot:{crystal:[1,1],relic:[1,2],electronics:[1,1],canned:[1,1],apteczka:[0,1],scrap:[2,3]}})},Rt={deepSand:new me(3762013),sand:new me(14861711),sandLight:new me(15784359),sandDark:new me(13215864),grass:new me(8365391),grassLight:new me(11124322),grassDark:new me(6656843),gold:new me(13023073),forest:new me(5143878),forestLight:new me(7313746),needle:new me(9144917),marsh:new me(7372368),marshLight:new me(9410656),marshWet:new me(5071179),urban:new me(8753530),urbanLight:new me(10329486),urbanGrass:new me(8232035),stone:new me(11182734),stoneLight:new me(12300956),stoneDark:new me(9538425)};function Ah(s,e,t,n){const i=Th(s*.11+9.2,e*.11-3.4),a=di(s*.37-2.1,e*.37+5.5),r=di(s*.07+21.3,e*.07+4.9);if(t<.2)return n.copy(Rt.deepSand).lerp(Rt.sandDark,xt((t+2.2)/2.4,0,1)*.35),n;const o=hn(s,e).id,c=Math.hypot(s-Wt.x,e-Wt.z);if(c<14.6||t>4.6&&s>22&&e<-30)return n.copy(Rt.stoneDark).lerp(Rt.stoneLight,xt(i*1.2-.1,0,1)),a>.62&&c>8&&n.lerp(Rt.grassDark,.25),n;if(o==="beach"||t<1.15)return n.copy(Rt.sandDark).lerp(Rt.sand,xt(i*1.4-.1,0,1)).lerp(Rt.sandLight,xt(a-.55,0,1)*.7),n;if(o==="city"){const l=xt((s-27)/8,0,1);return n.copy(Rt.urbanGrass).lerp(Rt.urban,xt(l*.9+i*.3-.1,0,1)),n.lerp(Rt.urbanLight,xt(a-.55,0,1)*.5),n}return o==="marsh"||e<-18&&s<27?(n.copy(Rt.marshWet).lerp(Rt.marsh,xt(i*1.5-.15,0,1)).lerp(Rt.marshLight,xt(a-.5,0,1)*.55),r>.62&&n.lerp(Rt.marshWet,.45),n):o==="forest"||s<-22&&e>6?(n.copy(Rt.forest).lerp(Rt.forestLight,xt(i*1.3-.12,0,1)),r>.6&&n.lerp(Rt.needle,(r-.6)*1.6),n):(n.copy(Rt.grassDark).lerp(Rt.grass,xt(i*1.6-.2,0,1)).lerp(Rt.grassLight,xt(a-.35,0,1)*.65),r>.6&&n.lerp(Rt.gold,(r-.6)*1.7),n)}function Ch(s,e=10){return new sh(s.pts.map(([n,i])=>new L(n,0,i)),!1,"catmullrom",.5).getPoints((s.pts.length-1)*e).map(n=>({x:n.x,z:n.z}))}const Rh=sl.map(s=>({...s,samples:Ch(s)}));function jn(s,e){let t=1/0;for(const n of Rh){const i=n.samples;for(let a=0;a<i.length-1;a++){const r=i[a].x,o=i[a].z,c=i[a+1].x,l=i[a+1].z,h=c-r,u=l-o,d=h*h+u*u||1,f=xt(((s-r)*h+(e-o)*u)/d,0,1),g=Math.hypot(s-(r+h*f),e-(o+u*f))-n.width/2;g<t&&(t=g)}}return t}function Tc(s,e,t,n,i,a,r=.28,o=.55){const c=Math.hypot(t,n);t/=c,n/=c;for(let l=i;l<=a;l+=.12){const h=s+t*l,u=e+n*l,d=le(h,u);if(d>=r&&d<=o)return{x:h,z:u,h:d}}return{x:s+t*a,z:e+n*a,h:le(s+t*a,e+n*a)}}function nx(s,e,t,n=1){const i=[],a=[],r=[],o=new me(t),c=hs(n);for(let h=0;h<s.length;h++){const u=s[Math.max(0,h-1)],d=s[Math.min(s.length-1,h+1)];let f=d.x-u.x,g=d.z-u.z;const x=Math.hypot(f,g)||1;f/=x,g/=x;const m=-g,p=f,_=e*(.5+(c()-.5)*.13);for(const b of[-1,1]){const v=s[h].x+m*_*b*.5,T=s[h].z+p*_*b*.5;i.push(v,le(v,T)+.075,T);const E=o.clone().multiplyScalar(.9+c()*.2);a.push(E.r,E.g,E.b)}if(h<s.length-1){const b=h*2;r.push(b,b+1,b+2,b+1,b+3,b+2)}}const l=new Ot;return l.setAttribute("position",new ot(i,3)),l.setAttribute("color",new ot(a,3)),l.setIndex(r),l.computeVertexNormals(),l}class ft{constructor(e,t={}){this.scene=e,this.lowPower=!!t.lowPower,this.colliders=[],this.props=[],this.notes=[],this.campfires=[],this.towers=[],this.fishing=[],this.fireflies=[],this.barrierActive=!0,this.barrierFade=0,this.towerOn={city:!1,forest:!1,bog:!1},this.mats=new Map,this.basicMats=new Map,this.staticBatches=new Map,this.staticVertexMat=new bn({vertexColors:!0,roughness:.94,metalness:0,flatShading:!0}),this._staticFinalized=!1,this.rectExclusions=[],this.circleExclusions=[],this.mapData={paths:sl,buildings:[],towers:Ln,campfires:ci,notes:en,fishing:[]},this.root=new it,e.add(this.root),this.clock=0,this.shore={lake:Tc(tn.x,tn.z,1,.08,5,14,.25,.5),beach:Tc(10,67,.12,1,4,30,.22,.48)},this.buildWater(),this.buildTerrain(),this.buildRoads(),this.buildArchitecture(),this.buildInteractables(),this.buildProps(),this.buildBarrier(),this.buildScatter(),this.buildAtmosphere(),this.finalizeStatic()}mat(e,t={}){const n=`${e}|${t.rough??.94}|${t.metal??0}|${t.emissive??0}|${t.ei??1}|${t.opacity??1}|${t.flat??1}`;if(!this.mats.has(n)){const i=t.rough??.94,a=t.metal??0,r=t.opacity??1,o=new bn({color:e,roughness:i,metalness:a,emissive:t.emissive??0,emissiveIntensity:t.ei??1,transparent:r<1,opacity:r,flatShading:t.flat??!0,side:t.side??vn});o.userData.plainStatic=i===.94&&a===0&&!t.emissive&&r===1&&(t.flat??!0)===!0&&(t.side??vn)===vn,this.mats.set(n,o)}return this.mats.get(n)}basic(e,t={}){const n=`${e}|${t.opacity??1}|${t.additive?1:0}|${t.side??0}|${t.depthWrite??1}`;return this.basicMats.has(n)||this.basicMats.set(n,new bt({color:e,transparent:(t.opacity??1)<1||!!t.additive,opacity:t.opacity??1,blending:t.additive?yn:zi,side:t.side??vn,depthWrite:t.depthWrite??!0,fog:t.fog??!1})),this.basicMats.get(n)}addMesh(e,t,n,i,a,{cast:r=!0,receive:o=!0,parent:c=this.root,rot:l=null,dynamic:h=!1}={}){if(c===this.root&&!h&&!this._staticFinalized){const d=e.index?e.toNonIndexed():e;d!==e&&e.dispose();const f=l&&l[0]||0,g=l&&l[1]||0,x=l&&l[2]||0,m=new et().makeRotationFromEuler(new _n(f,g,x));m.setPosition(n,i,a),d.applyMatrix4(m);const p=!!(t.userData&&t.userData.plainStatic);for(const v of Object.keys(d.attributes))v!=="position"&&v!=="normal"&&d.deleteAttribute(v);if(p){const v=t.color,T=d.attributes.position.count,E=new Float32Array(T*3);for(let P=0;P<T;P++)E[P*3]=v.r,E[P*3+1]=v.g,E[P*3+2]=v.b;d.setAttribute("color",new qt(E,3))}const _=p?`v|${r?1:0}|${o?1:0}`:`${t.uuid}|${r?1:0}|${o?1:0}`;let b=this.staticBatches.get(_);return b||(b={material:p?this.staticVertexMat:t,cast:r,receive:o,geos:[]},this.staticBatches.set(_,b)),b.geos.push(d),null}const u=new ue(e,t);return u.position.set(n,i,a),l&&u.rotation.set(l[0]||0,l[1]||0,l[2]||0),u.castShadow=r,u.receiveShadow=o,c.add(u),u}finalizeStatic(){this._staticFinalized=!0;let e=0;for(const t of this.staticBatches.values()){const n=t.geos;if(!n.length)continue;const i=n.length===1?n[0]:Eh(n,!1);if(n.length>1&&n.forEach(r=>r.dispose()),!i)continue;const a=new ue(i,t.material);a.castShadow=t.cast,a.receiveShadow=t.receive,a.matrixAutoUpdate=!1,this.root.add(a),e++}this.staticBatches.clear(),this.staticMeshCount=e}addBox(e,t,n,i,a,r,{dy:o=0,rotY:c=0,matOpts:l={},collider:h=!1,cast:u=!0,receive:d=!0,parent:f=this.root}={}){const g=le(e,t)+o+i/2,x=this.addMesh(new ve(n,i,a),this.mat(r,l),e,g,t,{cast:u,receive:d,parent:f,rot:[0,c,0]});return h&&this.addBoxCollider(e,t,n/2,a/2),x}addCircleCollider(e,t,n){const i={type:"circle",x:e,z:t,r:n,active:!0};return this.colliders.push(i),i}addBoxCollider(e,t,n,i){const a={type:"box",x:e,z:t,hx:n,hz:i,active:!0};return this.colliders.push(a),a}buildTerrain(){const t=this.lowPower?96:140,n=new Fn(198,198,t,t);n.rotateX(-Math.PI/2);const i=n.attributes.position,a=new Float32Array(i.count*3),r=new me;for(let l=0;l<i.count;l++){const h=i.getX(l),u=i.getZ(l),d=le(h,u);i.setY(l,d),Ah(h,u,d,r),a[l*3]=r.r,a[l*3+1]=r.g,a[l*3+2]=r.b}n.setAttribute("color",new qt(a,3)),n.computeVertexNormals();const o=new bn({vertexColors:!0,roughness:.98,metalness:0,flatShading:!0}),c=new ue(n,o);c.receiveShadow=!0,this.root.add(c),this.terrain=c}buildWater(){const e={uTime:{value:0}},t=new Mn({uniforms:e,transparent:!0,vertexShader:"varying vec3 vWorld; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`
        uniform float uTime; varying vec3 vWorld;
        void main(){
          float w1 = sin(vWorld.x*0.21 + uTime*0.72);
          float w2 = sin(vWorld.z*0.27 - uTime*0.58);
          float w3 = sin((vWorld.x+vWorld.z)*0.12 + uTime*0.35);
          float n = (w1+w2+w3)/3.0;
          float r = length(vWorld.xz);
          float shore = smoothstep(98.0, 76.0, r);
          vec3 deep = vec3(0.055, 0.31, 0.37);
          vec3 mid = vec3(0.08, 0.43, 0.45);
          vec3 shal = vec3(0.27, 0.69, 0.64);
          vec3 col = mix(deep, mid, n*0.32+0.5);
          col = mix(col, shal, shore*0.72);
          float swash = sin(vWorld.x*0.55 + uTime*1.05) * sin(vWorld.z*0.6 - uTime*0.9);
          float foam = smoothstep(0.64, 0.84, shore + swash*0.08) * smoothstep(0.98, 0.86, shore);
          col = mix(col, vec3(1.0, 0.94, 0.82), foam*0.5);
          float spark = pow(max(0.0, sin(vWorld.x*1.15+uTime*1.3) * sin(vWorld.z*0.95-uTime*1.1)), 10.0);
          col += vec3(1.0, 0.86, 0.62) * spark * 0.5;
          float lakeR = length(vWorld.xz - vec2(-18.0, -6.0));
          float lakeRim = smoothstep(9.6, 8.3, lakeR);
          col = mix(col, vec3(0.13, 0.48, 0.5), lakeRim*0.55);
          col = mix(col, vec3(0.9, 0.93, 0.8), smoothstep(8.9, 8.35, lakeR) * 0.35);
          gl_FragColor = vec4(col, 0.95);
        }`}),n=new ue(new Fn(800,800,1,1),t);n.rotation.x=-Math.PI/2,n.position.y=0,n.renderOrder=1,this.root.add(n),this.water=n,this.waterMat=t}buildRoads(){const e={dirt:13280878,asphalt:8291192,sand:14466953};Rh.forEach((t,n)=>{const i=nx(t.samples,t.width,e[t.kind]||e.dirt,11+n*7),a=new bn({vertexColors:!0,roughness:.97,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),r=new ue(i,a);r.receiveShadow=!0,this.root.add(r)})}blocked(e,t,n,i=!1){if(le(e,t)<.34||e*e+t*t>8836||!i&&this.barrierActive&&Math.hypot(e-Wt.x,t-Wt.z)<Wt.r-.1)return!0;for(const a of this.colliders)if(a.active){if(a.type==="circle"){const r=a.r+n,o=e-a.x,c=t-a.z;if(o*o+c*c<r*r)return!0}else if(Math.abs(e-a.x)<a.hx+n&&Math.abs(t-a.z)<a.hz+n)return!0}return!1}tryMove(e,t,n,i,a){let r=e+n,o=t+i;return this.blocked(r,o,a)?n!==0&&!this.blocked(e+n,t,a)?{x:e+n,z:t,hit:!0}:i!==0&&!this.blocked(e,t+i,a)?{x:e,z:t+i,hit:!0}:{x:e,z:t,hit:!0}:{x:r,z:o,hit:!1}}setCampfireActive(e,t){const n=this.campfires.find(i=>i.id===e);n&&(n.active=t,n.flames.visible=t,n.light.visible=t)}setTowerActive(e,t){const n=this.towers.find(i=>i.id===e);n&&(n.active=t,this.towerOn[e]=t,n.beam.visible=t,n.ring.visible=t,n.beaconMat.color.set(t?9175024:5913132),n.beaconMat.emissive.set(t?4849648:16734780),n.beaconMat.emissiveIntensity=t?1.8:.55,n.screenMat.color.set(t?734263:1907737),n.screenMat.emissive.set(t?5239268:16757575),n.screenMat.emissiveIntensity=t?.95:.45)}openBarrier(e=!1){this.barrierActive=!1,e&&(this.barrierFade=1,this.barrierGroup&&(this.barrierGroup.visible=!1))}}ft.prototype.buildAtmosphere=function(){const s=this.scene;s.background=new me(12574941),s.fog=new Yo(13625055,150,255);const e=new Dd(15398898,6122325,1.3);s.add(e),this.hemiLight=e,s.add(new Od(9418677,.24));const t=new Fd(16769720,2.35);t.position.set(-28,48,22),t.castShadow=!0;const n=this.lowPower?1024:2048;t.shadow.mapSize.set(n,n),t.shadow.camera.near=1,t.shadow.camera.far=150;const i=this.lowPower?26:32;t.shadow.camera.left=-i,t.shadow.camera.right=i,t.shadow.camera.top=i,t.shadow.camera.bottom=-i,t.shadow.bias=-5e-4,t.shadow.normalBias=.04,s.add(t),s.add(t.target),this.sun=t;const a=new Mn({side:jt,depthWrite:!1,fog:!1,uniforms:{top:{value:new me(5215149)},mid:{value:new me(12574941)},bot:{value:new me(16177070)},sunDir:{value:new L(-.45,.3,.36).normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform vec3 top; uniform vec3 mid; uniform vec3 bot; uniform vec3 sunDir; varying vec3 vDir;
      void main(){
        float h = clamp(vDir.y, -0.2, 1.0);
        vec3 col = mix(bot, mid, smoothstep(-0.02, 0.22, h));
        col = mix(col, top, smoothstep(0.2, 0.85, h));
        float s = max(0.0, dot(normalize(vDir), sunDir));
        col += vec3(1.0, 0.78, 0.48) * pow(s, 14.0) * 0.35;
        col += vec3(1.0, 0.92, 0.74) * pow(s, 180.0) * 0.9;
        gl_FragColor = vec4(col, 1.0);
      }`}),r=new ue(new Ms(360,24,12),a);r.renderOrder=-10,r.frustumCulled=!1,s.add(r),this.sky=r;const o=new bt({color:16774370,transparent:!0,opacity:.62,fog:!1,depthWrite:!1});this.clouds=[];const c=hs(7719);for(let _=0;_<11;_++){const b=[],v=3+Math.floor(c()*3);for(let C=0;C<v;C++)b.push(ye(new Bt(4+c()*4,1),16777215,Se((C-v/2)*5.5+c()*2,c()*2,c()*4-2,0,c()*3,0,1.7,.52,1.1)));const T=new ue(rt(b),o),E=c()*Math.PI*2,P=60+c()*190;T.position.set(Math.cos(E)*P,46+c()*26,Math.sin(E)*P),T.rotation.y=c()*Math.PI,T.userData={speed:.5+c()*.8},this.root.add(T),this.clouds.push(T)}const l=this.lowPower?30:64,h=new Float32Array(l*3);this.fireflies=[];const u=hs(5521);for(let _=0;_<l;_++){let b,v,T=0;do{const P=u();P<.45?(b=-34+u()*40,v=-52+u()*34):P<.78?(b=-64+u()*38,v=14+u()*40):(b=tn.x-13+u()*26,v=tn.z-13+u()*26)}while(le(b,v)<.5&&T++<20);const E=Math.max(.9,le(b,v))+.7+u()*2.2;this.fireflies.push({bx:b,by:E,bz:v,ph:u()*Math.PI*2,sp:.4+u()*.7}),h[_*3]=b,h[_*3+1]=E,h[_*3+2]=v}const d=new Ot;d.setAttribute("position",new qt(h,3));const f=new th({color:14483354,size:.42,sizeAttenuation:!0,transparent:!0,opacity:.85,depthWrite:!1,blending:yn,fog:!1}),g=new td(d,f);g.frustumCulled=!1,this.root.add(g),this.fireflyPoints=g,this.fireflyMat=f,this.birds=[];const x=rt([ye(new ve(.16,.04,.95),16052710,Se(.44,0,0,0,.42,.12)),ye(new ve(.16,.04,.95),16052710,Se(-.44,0,0,0,-.42,-.12)),ye(new ve(.2,.1,.42),14275781,Se(0,0,0))]),m=new bt({vertexColors:!0,fog:!1}),p=hs(9091);for(let _=0;_<6;_++){const b=new ue(x,m);b.scale.setScalar(1.1+p()*.5);const v={mesh:b,cx:-30+p()*80,cz:-30+p()*90,r:14+p()*26,y:26+p()*14,sp:.1+p()*.08,ph:p()*Math.PI*2};b.position.set(v.cx+v.r,v.y,v.cz),this.root.add(b),this.birds.push(v)}};ft.prototype.update=function(s,e=0,t=0){const n=this.clock+=s;if(this.waterMat&&(this.waterMat.uniforms.uTime.value=n),this.sun&&(this.sun.position.set(e-26,48,t+21),this.sun.target.position.set(e,0,t),this.sun.target.updateMatrixWorld()),this.sky&&this.sky.position.set(e,0,t),this.barrierUniforms)if(this.barrierUniforms.uTime.value=n,!this.barrierActive&&this.barrierFade<1){this.barrierFade=Math.min(1,this.barrierFade+s/1.9);const i=1-Zs(this.barrierFade);this.barrierUniforms.uOpacity.value=i,this.barrierGroup&&(this.barrierGroup.scale.set(1,.55+.45*i,1),this.barrierFade>=1&&(this.barrierGroup.visible=!1))}else this.barrierActive&&(this.barrierUniforms.uOpacity.value=1);this.windmill&&(this.windmill.blades.rotation.z=.35+n*.52),this.flag&&(this.flag.rotation.y=Math.sin(n*1.7)*.16,this.flag.rotation.z=Math.sin(n*2.3)*.03);for(let i=0;i<this.campfires.length;i++){const a=this.campfires[i],r=!!a.active&&(a.x-e)*(a.x-e)+(a.z-t)*(a.z-t)<576;if(a.light.visible!==r&&(a.light.visible=r),!a.active)continue;const o=i*1.9,c=.86+.16*Math.sin(n*9.2+o)+.07*Math.sin(n*15.7+o*2);a.flames.scale.set(.94+.1*Math.sin(n*7+o),c,.94+.1*Math.cos(n*8+o)),a.flames.rotation.y=n*.55+o,r&&(a.light.intensity=20+5*Math.sin(n*10+o))}for(let i=0;i<this.towers.length;i++){const a=this.towers[i],r=i*2.1,o=!!a.active&&(a.x-e)*(a.x-e)+(a.z-t)*(a.z-t)<1024;if(a.light.visible!==o&&(a.light.visible=o),a.beacon.scale.setScalar(.9+.16*Math.sin(n*2.6+r)),a.active){a.beam.rotation.y=n*.55,a.beamMat.opacity=.2+.08*Math.sin(n*3.1+r);const c=1+.07*Math.sin(n*2.8+r);a.ring.scale.setScalar(c),a.ringMat.opacity=.45+.18*Math.sin(n*2.8+r),o&&(a.light.intensity=11+4*Math.sin(n*3+r))}}for(let i=0;i<this.notes.length;i++){const a=this.notes[i];a.collected||(a.diamond.position.y=a.baseY+Math.sin(n*2.1+i*1.3)*.13,a.diamond.rotation.y=n*1.5+i,a.halo.scale.setScalar(1+.14*Math.sin(n*2.6+i)),a.halo.material.opacity=.42+.2*Math.sin(n*2.6+i))}for(let i=0;i<this.fishing.length;i++){const a=this.fishing[i];for(let r=0;r<a.rings.length;r++){const o=a.rings[r],c=(n*.42+r/a.rings.length+i*.2)%1;o.scale.setScalar(.75+c*1.5),o.material.opacity=.5*(1-c)}}if(this.braziers){const i=(e-Wt.x)*(e-Wt.x)+(t-Wt.z)*(t-Wt.z)<1156;for(const a of this.braziers)a.light.visible!==i&&(a.light.visible=i),a.flame.scale.set(.9+.1*Math.sin(n*8+a.phase),.9+.2*Math.sin(n*10+a.phase*2),.9+.1*Math.cos(n*7+a.phase)),i&&(a.light.intensity=13+4*Math.sin(n*9+a.phase))}this.echoCrystal&&(this.echoBaseY===void 0&&(this.echoBaseY=this.echoCrystal.position.y),this.echoCrystal.rotation.y=n*.65,this.echoCrystal.position.y=this.echoBaseY+Math.sin(n*1.35)*.16),this.runeMat&&(this.runeMat.opacity=.4+.16*Math.sin(n*1.6)),this.runeMat2&&(this.runeMat2.opacity=.32+.12*Math.sin(n*2.1+1));for(const i of this.props)if(i.shake>0)if(i.alive){i.shake=Math.max(0,i.shake-s*4.5);const a=i.shake;i.group.position.x=i.x+Math.sin(n*72+i.x)*.055*a,i.group.position.z=i.z+Math.cos(n*64+i.z)*.045*a,i.group.rotation.z=Math.sin(n*58)*.05*a}else i.shake=0;else(i.group.rotation.z!==0||i.group.position.x!==i.x)&&(i.group.position.x=i.x,i.group.position.z=i.z,i.group.rotation.z=0);this.barnaba&&(this.barnaba.group.position.y=this.barnaba.y+Math.abs(Math.sin(n*.9))*.02,this.barnaba.group.rotation.y=this.barnaba.baseRot+Math.sin(n*.45)*.16);for(const i of this.clouds)i.position.x+=i.userData.speed*s,i.position.x>280&&(i.position.x=-280);for(const i of this.birds){const a=n*i.sp+i.ph;i.mesh.position.set(i.cx+Math.cos(a)*i.r,i.y+Math.sin(n*.6+i.ph)*1.5,i.cz+Math.sin(a)*i.r),i.mesh.rotation.y=-a,i.mesh.rotation.z=Math.sin(n*5+i.ph)*.16}if(this.fireflyPoints){const i=this.fireflyPoints.geometry.attributes.position;for(let a=0;a<this.fireflies.length;a++){const r=this.fireflies[a],o=n*r.sp+r.ph;i.array[a*3]=r.bx+Math.sin(o*.9)*1.7,i.array[a*3+1]=r.by+Math.sin(o*1.7)*.55,i.array[a*3+2]=r.bz+Math.cos(o*.8)*1.7}i.needsUpdate=!0,this.fireflyMat.opacity=.68+.22*Math.sin(n*1.7)}};ft.prototype.buildArchitecture=function(){this.buildCampArch(),this.buildCityArch(),this.buildForestArch(),this.buildMarshArch(),this.buildBeachArch(),this.buildWindmillArch(),this.buildTempleArch(),this.buildLakeDressing()};ft.prototype.addStreetLamp=function(s,e,t=3.6){const n=le(s,e);this.addMesh(new Ae(.07,.11,t,6),this.mat(3884876,{metal:.3,rough:.6}),s,n+t/2,e),this.addMesh(new ve(.62,.07,.07),this.mat(3884876,{metal:.3,rough:.6}),s+.25,n+t-.06,e),this.addMesh(new ve(.34,.23,.34),this.mat(16770216,{emissive:16758869,ei:1.1}),s+.5,n+t-.2,e),this.addMesh(new ve(.42,.08,.42),this.mat(3095360,{metal:.3}),s+.5,n+t-.04,e)};ft.prototype.buildCampArch=function(){const t=le(-6.5,49.6),n=Math.atan2(2.18,1.36);this.addMesh(new ve(2.78,.1,3.75),this.mat(13200201),-6.5-.68,t+1.1,49.6,{rot:[0,0,n]}),this.addMesh(new ve(2.78,.1,3.75),this.mat(14387034),-6.5+.68,t+1.1,49.6,{rot:[0,0,-n]}),this.addMesh(new ve(.16,.12,3.95),this.mat(7096883),-6.5,t+2.27,49.6),this.addMesh(new Ae(.065,.065,4,6),this.mat(7096883),-6.5,t+2.3,49.6,{rot:[Math.PI/2,0,0]}),this.addMesh(new ve(2.35,.07,3.45),this.mat(8083264),-6.5,t+.1,49.6);for(const[u,d]of[[-.55,14266746],[.52,9416370]])this.addMesh(new Ae(.25,.25,1.65,7),this.mat(d),-6.5+u,t+.28,49.6+.35,{rot:[Math.PI/2,0,0]}),this.addMesh(new ve(.42,.16,.32),this.mat(15918281),-6.5+u,t+.42,49.6-.72);this.addMesh(new ve(.72,.04,.72),this.mat(15250535),-6.5-.83,t+1.47,49.6+.5,{rot:[0,0,n]}),this.addBoxCollider(-6.5,49.6,1.36,1.9),this.circleExclusions.push({x:-6.5,z:49.6,r:4.2});const i=9.8,a=45.1,r=le(i,a);this.addMesh(new Ae(.07,.1,5.2,6),this.mat(6112820),i,r+2.6,a);const o=new it;o.position.set(i+.05,r+4.55,a);const c=new ue(new ve(1.5,.86,.055),this.mat(3126437,{rough:.8}));c.position.x=.78,c.castShadow=!0,o.add(c);const l=new ue(new ve(.28,.86,.065),this.mat(15770170,{rough:.8}));l.position.x=.2,l.castShadow=!0,o.add(l);const h=new ue(new ve(.22,.22,.06),this.mat(16773328,{emissive:5913618,ei:.2}));h.position.set(.86,.05,.03),h.rotation.z=Math.PI/4,o.add(h),this.root.add(o),this.flag=o,this.addCircleCollider(i,a,.24),this.addStreetLamp(3.2,51.6,3.4)};ft.prototype.buildCityArch=function(){const s=le(gn.x,gn.z),e=this.mat(11840409,{rough:.95});this.addMesh(new gs(gn.r,48),e,gn.x,s+.075,gn.z,{cast:!1,rot:[-Math.PI/2,0,0]}),this.addMesh(new dn(5.45,5.8,48),this.mat(9340791),gn.x,s+.095,gn.z,{cast:!1,rot:[-Math.PI/2,0,0]}),this.addMesh(new dn(2.4,2.58,40),this.mat(10064255),gn.x,s+.097,gn.z,{cast:!1,rot:[-Math.PI/2,0,0]}),this.circleExclusions.push({x:gn.x,z:gn.z,r:gn.r+.5});const t=47,n=21.5,i=le(t,n);this.addMesh(new Ae(2.05,2.22,.56,14),this.mat(11116685),t,i+.33,n),this.addMesh(new Ae(1.68,1.68,.1,16),this.mat(3111805,{rough:.25,metal:.1,emissive:933187,ei:.35}),t,i+.62,n),this.addMesh(new Ae(.3,.48,1.15,8),this.mat(10327170),t,i+1.1,n),this.addMesh(new Ae(1.05,.6,.3,12),this.mat(11840408),t,i+1.76,n),this.addMesh(new Bt(.26,0),this.mat(7249049,{rough:.4,metal:.2}),t,i+2.15,n),this.addCircleCollider(t,n,2.28),this.fountain={x:t,z:n,y:i+.68};const a=10392965,r=le(39.5,8.75);this.addBox(39.5,8.75,9,.12,5.5,9274999,{dy:.02,cast:!1}),this.addBox(37.6,6,5.2,2.05,.45,a,{collider:!0}),this.addBox(42.1,6,3.8,1.55,.45,9735036,{collider:!0}),this.addBox(35,8.75,.45,2.1,5.5,9932414,{collider:!0}),this.addBox(44,8.75,.45,1.9,5.5,a,{collider:!0}),this.addBox(36.5,11.5,3,1.95,.45,a,{collider:!0}),this.addBox(42.5,11.5,3,1.85,.45,9800828,{collider:!0}),this.addBox(38,11.5,.32,2.25,.55,8353641),this.addBox(41,11.5,.32,2.25,.55,8353641),this.addBox(37,6.27,.95,.6,.06,2046534,{dy:1.22,cast:!1,matOpts:{rough:.35,emissive:1918548,ei:.55}}),this.addBox(42.4,6.27,.95,.6,.06,2046534,{dy:1.06,cast:!1,matOpts:{rough:.35,emissive:1918548,ei:.55}}),this.addMesh(new ve(6.4,.15,.19),this.mat(7232071),38.3,r+2.38,7.8,{rot:[0,.28,.14]}),this.addMesh(new ve(4.6,.14,.18),this.mat(6705727),41.4,r+2.3,9.6,{rot:[0,-.7,-.11]}),this.addBox(35.5,6.45,1.6,.16,2.4,7827558,{dy:2.1,rotY:.04}),this.mapData.buildings.push({x:39.5,z:8.75,w:9.4,d:5.9,get name(){return D("content.buildings.station")}}),this.rectExclusions.push({x0:34.2,x1:44.8,z0:5.2,z1:12.3});const o=9213064,c=le(56.5,25);this.addBox(56.5,25,7,.12,6,8946035,{dy:.02,cast:!1}),this.addBox(56.5,22,7,1.9,.45,o,{collider:!0}),this.addBox(56.5,28,7,1.75,.45,8752514,{collider:!0}),this.addBox(60,25,.45,2,6,o,{collider:!0}),this.addBox(53,23.075,.45,1.9,2.15,o,{collider:!0}),this.addBox(53,27.125,.45,1.8,1.75,8752514,{collider:!0}),this.addBox(53,24.15,.34,2.2,.5,7370349),this.addBox(53,26.25,.34,2.2,.5,7370349),this.addBox(56.2,22.27,1,.6,.06,2046534,{dy:1.1,cast:!1,matOpts:{rough:.35,emissive:1918548,ei:.55}}),this.addMesh(new ve(5.1,.15,.19),this.mat(7232071),56.4,c+2.25,24.6,{rot:[0,-.35,.12]}),this.addBox(59.1,22.65,1.6,.16,2.1,7827558,{dy:1.95});const l=51.7,h=25.2,u=le(l,h);this.addMesh(new Ae(.07,.09,3.5,6),this.mat(4674135),l,u+1.75,h);const d=this.mat(4113293,{emissive:2080122,ei:.9});this.addMesh(new ve(.3,1.15,.16),d,l,u+3.4,h,{rot:[0,.45,0]}),this.addMesh(new ve(.95,.3,.16),d,l,u+3.4,h,{rot:[0,.45,0]}),this.addCircleCollider(l,h,.22),this.mapData.buildings.push({x:56.5,z:25,w:7.4,d:6.4,get name(){return D("content.buildings.pharmacy")}}),this.rectExclusions.push({x0:52.1,x1:60.8,z0:21.2,z1:28.8}),this.addBox(39.5,30.6,3.5,.95,.45,9341308,{collider:!0}),this.addBox(37.8,29.2,.45,.85,2.8,9078136,{collider:!0}),this.addBox(39.5,30.6,3,.2,.64,8219994,{dy:.8}),this.addBox(37.8,29.2,.64,.2,2.3,8219994,{dy:.72});for(const[f,g]of[[38.5,30.6],[40.5,30.6],[37.8,28.6]])this.addMesh(new Bt(.36,0),this.mat(7315029),f,le(f,g)+1.2,g);this.rectExclusions.push({x0:37,x1:41.4,z0:27.6,z1:31});for(const[f,g]of[[30.2,20.6],[38.2,15.7],[45,20],[52.2,16.1],[56,20.4]])this.addStreetLamp(f,g)};ft.prototype.buildForestArch=function(){const t=le(-46,40.8);for(const[c,l]of[[-1.6,-1.3],[1.6,-1.3],[-1.6,1.3],[1.6,1.3]])this.addMesh(new Ae(.085,.11,l>0?2:2.85,6),this.mat(6244148),-46+c,t+(l>0?1:1.42),40.8+l),this.addCircleCollider(-46+c,40.8+l,.16);this.addMesh(new ve(3.7,.12,3.1),this.mat(13138514,{rough:.86}),-46,t+2.42,40.8,{rot:[.26,0,.03]}),this.addMesh(new ve(.55,.14,3.15),this.mat(15254396,{rough:.86}),-46-.9,t+2.42,40.8,{rot:[.26,0,.03]}),this.addMesh(new Ae(.24,.24,1.75,7),this.mat(14266746),-46-.25,t+.26,40.8+.25,{rot:[Math.PI/2,0,0]}),this.addMesh(new ve(1.9,.06,.7),this.mat(9268556),-46+.2,t+.08,40.8-.6),this.circleExclusions.push({x:-46,z:40.8,r:3.3});const n=-51.5,i=42.9,a=le(n,i),r=8216389,o=7624253;this.addBox(n,i,5,.12,4.8,6966841,{dy:.02,cast:!1}),this.addBox(n,40.5,5.36,2.15,.36,r,{collider:!0}),this.addBox(-54,i,.36,2.1,5.16,o,{collider:!0}),this.addBox(-49,i,.36,2.05,5.16,o,{collider:!0}),this.addBox(-53.15,45.3,1.7,2,.36,r,{collider:!0}),this.addBox(-49.85,45.3,1.7,1.95,.36,r,{collider:!0}),this.addBox(-52.3,45.3,.26,2.25,.44,6309683),this.addBox(-50.7,45.3,.26,2.25,.44,6309683),this.addBox(n,41.1,4.9,.15,.18,6112563,{dy:2.28}),this.addBox(n,43.6,4.9,.15,.18,6112563,{dy:2.28}),this.addMesh(new ve(4.6,.14,.2),this.mat(6112563),n+.2,a+2.36,42.4,{rot:[0,.15,.08]}),this.addBox(n-1.8,41.1,1.4,.13,2.4,9069648,{dy:2.38,rotY:.05}),this.addBox(n+.6,40.7,.95,.66,.06,2178121,{dy:1.15,cast:!1,matOpts:{rough:.35,emissive:1918548,ei:.45}}),this.mapData.buildings.push({x:n,z:i,w:5.4,d:5.2,get name(){return D("content.buildings.forester")}}),this.rectExclusions.push({x0:-56.2,x1:-46.6,z0:39.1,z1:47}),this.circleExclusions.push({x:-42,z:38,r:4.4})};ft.prototype.buildMarshArch=function(){const t=le(-22.6,-39.6),n=5850165;for(const[i,a]of[[-1.4,-1.1],[1.4,-1.1],[-1.4,1.1],[1.4,1.1]])this.addMesh(new Ae(.1,.13,3,6),this.mat(n),-22.6+i,t+1.5,-39.6+a);this.addMesh(new ve(3.3,.18,2.7),this.mat(7756098),-22.6,t+1.42,-39.6),this.addMesh(new ve(3.05,.6,.12),this.mat(6835513),-22.6,t+1.82,-39.6-1.22),this.addMesh(new Bt(.3,0),this.mat(9272410),-22.6-.9,t+1.78,-39.6-.8),this.addMesh(new Ae(.2,.16,.36,7),this.mat(4143670),-22.6+.9,t+1.69,-39.6+.6),this.addMesh(new nn(2.75,1.3,4),this.mat(9136706),-22.6,t+3.22,-39.6,{rot:[0,Math.PI/4,0]}),this.addMesh(new ve(.5,.08,1.9),this.mat(9137229),-22.6+1.2,t+1.05,-39.6+1.05,{rot:[.85,.8,0]}),this.addCircleCollider(-22.6,-39.6,1.9),this.circleExclusions.push({x:-22.6,z:-39.6,r:3.3});for(let i=0;i<4;i++)this.addMesh(new ve(.85,.08,.5),this.mat(9071951),-20.2+i*.05-i*.38,le(-20.2-i*.38,-37.4+i*.25)+.1,-37.4+i*.25,{rot:[0,.65,0]});for(const[i,a]of[[2.5,-40.5],[10.5,-37.4],[-1.5,-45.2],[18,-44.5]]){if(Math.abs(jn(i,a))<1.5)continue;const r=le(i,a);this.addMesh(new Ae(.06,.09,1.7,5),this.mat(6179387),i,r+.85,a,{rot:[Math.sin(i*7)*.18,0,Math.cos(a*5)*.22]}),this.addMesh(new Bt(.19,0),this.mat(14537398),i+.12,r+1.68,a+.02,{rot:[.2,.5,.1]})}this.circleExclusions.push({x:-18,z:-36,r:4.2})};ft.prototype.buildBeachArch=function(){const s=new it;s.position.set(Qt.x,le(Qt.x,Qt.z),Qt.z),s.rotation.y=Qt.rot;const e=[],t=(c,l,h,u,d,f,g,x=0,m=0,p=0)=>e.push(ye(new ve(c,l,h),u,Se(d,f,g,x,m,p))),n=(c,l,h,u,d,f,g,x=0,m=0,p=0,_=6)=>e.push(ye(new Ae(c,l,h,_),u,Se(d,f,g,x,m,p)));t(3.15,.85,7.2,5850167,0,.38,0),t(2.45,.12,5.7,8546386,0,1,0),t(3.3,.3,6.9,4995374,0,.12,0),t(2.7,.55,1.15,6902079,0,1.25,-3.65,-.08),t(.34,1.6,7.05,6244665,-1.62,1.02,0,0,0,.32),t(.34,1.6,7.05,6244665,1.62,1.02,0,0,0,-.32),t(.3,.95,7,8020044,-1.44,1.05,0,0,0,.32),t(.3,.8,6.7,8020044,1.44,1.05,.1,0,0,-.32),t(.34,1.5,2.5,6047287,-.73,1,4.22,0,.48,.3),t(.34,1.5,2.5,6047287,.73,1,4.22,0,-.48,-.3),t(1.6,.5,.16,5060909,0,.72,5.45);for(const c of[-2.9,-1.5,0,1.5,2.9])t(.17,1.72,.18,4732202,-1.6,1.05,c,0,0,.32),t(.17,1.72,.18,4732202,1.6,1.05,c,0,0,-.32);n(.15,.25,6.4,5981750,-.15,3.95,-.7,.07,0,.2),t(3.3,.14,.16,5981750,-.5,6,-.95,.05,0,.24),t(.75,.55,.75,9068866,1.1,1.3,2.1,.2,.4,.2),t(.6,.6,.6,8017467,-1,1.25,-2.5,.1,.6,.1);const i=new ue(rt(e),sn);i.castShadow=!0,i.receiveShadow=!0,s.add(i);const a=new ch;a.moveTo(-.25,0),a.lineTo(1.95,.05),a.lineTo(2.15,-2.45),a.lineTo(1.45,-2.2),a.lineTo(.85,-2.75),a.lineTo(.1,-2.35),a.lineTo(-.25,-2.55),a.closePath();const r=new ue(new Qo(a),new bn({color:14930091,roughness:.95,side:Tt}));r.position.set(.52,5.92,-.72),r.rotation.set(.06,.18,.14),r.castShadow=!0,s.add(r);const o=new ue(new ve(.24,.3,.24),this.basic(16762987,{opacity:.95}));o.position.set(0,1.95,-3.75),s.add(o),this.root.add(s),this.ship=s;for(const c of[-2.2,0,2.2]){const l=Qt.x+c*Math.sin(Qt.rot),h=Qt.z+c*Math.cos(Qt.rot);this.addCircleCollider(l,h,1.5)}this.circleExclusions.push({x:Qt.x,z:Qt.z,r:8.6}),this.mapData.ship={x:Qt.x,z:Qt.z,rot:Qt.rot};for(const[c,l,h,u]of[[-6,62.5,.5,3.2],[29.5,63,-.4,2.8],[5,72.5,1,3.4],[-17.5,70,-.6,2.6]])le(c,l)<.4||(this.addMesh(new Ae(.17,.25,u,6),this.mat(10191461),c,le(c,l)+.22,l,{rot:[0,h,Math.PI/2]}),this.circleExclusions.push({x:c,z:l,r:1.8}))};ft.prototype.buildWindmillArch=function(){const t=le(-9,11);this.addMesh(new Ae(1.58,2.15,5.8,10),this.mat(13615267),-9,t+2.9,11),this.addMesh(new Ae(1.72,1.86,.72,10),this.mat(9072469),-9,t+4.72,11),this.addMesh(new nn(2.18,2.25,10),this.mat(10242621),-9,t+6.92,11),this.addMesh(new Bt(.22,0),this.mat(5457464),-9,t+8.15,11),this.addMesh(new ve(.85,1.55,.16),this.mat(5980208),-9,t+.8,11+2.06,{rot:[-.09,0,0]}),this.addMesh(new ve(.55,.62,.1),this.mat(2178121,{rough:.35,emissive:1918548,ei:.5}),-9-.04,t+3.3,11+1.76,{rot:[-.16,0,0]}),this.addCircleCollider(-9,11,2.3),this.circleExclusions.push({x:-9,z:11,r:5.8});const n=new it;n.position.set(-9,t+5.42,11+2.15),n.rotation.z=.35;for(let a=0;a<4;a++){const r=new it;r.rotation.z=a*Math.PI/2;const o=new ue(new ve(.24,4.45,.14),this.mat(6178614));o.position.y=2.2,o.castShadow=!0,r.add(o);const c=new ue(new ve(.84,2.8,.07),this.mat(a%2?15390647:15917765,{rough:.88}));c.position.set(.5,2.5,.07),c.castShadow=!0,r.add(c);for(const l of[1.25,2.5,3.75]){const h=new ue(new ve(.95,.1,.1),this.mat(7033664));h.position.set(.48,l,.02),r.add(h)}n.add(r)}const i=new ue(new Ae(.36,.36,.42,10),this.mat(5915699));i.rotation.x=Math.PI/2,i.position.z=.15,i.castShadow=!0,n.add(i),this.root.add(n),this.windmill={blades:n},this.mapData.windmill={x:-9,z:11}};ft.prototype.buildTempleArch=function(){const{x:s,z:e,r:t,h:n}=Wt,i=Math.atan2(29.5-s,-39-e);this.gateAngle=i;const a=Math.sin(i),r=Math.cos(i);this.templeGate={x:s+a*t,z:e+r*t,dirX:a,dirZ:r},this.addMesh(new Ae(12.22,12.55,.1,48),this.mat(11774357),s,n+.02,e,{cast:!1});const o=new bt({color:7861215,transparent:!0,opacity:.42,side:Tt,depthWrite:!1,blending:yn}),c=new bt({color:16762478,transparent:!0,opacity:.34,side:Tt,depthWrite:!1,blending:yn}),l=this.addMesh(new dn(5.9,6.14,72),o,s,n+.09,e,{cast:!1,receive:!1,rot:[-Math.PI/2,0,0]}),h=this.addMesh(new dn(2.35,2.5,48),c,s,n+.095,e,{cast:!1,receive:!1,rot:[-Math.PI/2,0,0]});for(let b=0;b<12;b++){const v=b/12*Math.PI*2;this.addMesh(new ve(.1,.02,1.3),o,s+Math.sin(v)*6.55,n+.09,e+Math.cos(v)*6.55,{cast:!1,receive:!1,rot:[0,v,0]})}this.runeMat=o,this.runeMat2=c,this.rune1=l,this.rune2=h;for(let b=0;b<3;b++){const v=t+.5+b*.82,T=n+.02-b*.16;this.addMesh(new ve(5.1-b*.25,.28,.9),this.mat(b%2?10919306:11642771),s+a*v,T-.14,e+r*v,{rot:[0,i,0]})}const u=[4.3,2.5,4,3.2,4.3,2.7,3.9];let d=0;for(let b=0;b<8;b++){const v=b/8*Math.PI*2+.15;let T=Math.atan2(Math.sin(v-i),Math.cos(v-i));if(Math.abs(T)<.48)continue;const E=u[d%u.length];d++;const P=s+Math.sin(v)*10.35,C=e+Math.cos(v)*10.35;this.addMesh(new ve(1.55,.3,1.55),this.mat(9406327),P,n+.19,C,{rot:[0,v,0]}),this.addMesh(new Ae(.52,.65,E,8),this.mat(d%2?11774357:11050634),P,n+.08+E/2,C,{rot:[0,v+.2,0]}),E>3.6?(this.addMesh(new ve(1.45,.26,1.45),this.mat(9800826),P,n+.08+E+.13,C,{rot:[0,v,0]}),this.addMesh(new ve(.95,.16,.95),this.mat(10919306),P,n+.08+E+.33,C,{rot:[0,v,0]})):this.addMesh(new Bt(.45,0),this.mat(11050634),P+Math.cos(v)*.2,n+.08+E+.12,C+Math.sin(v)*.2,{rot:[.4,v,.2]}),this.addCircleCollider(P,C,.82)}this.addMesh(new Ae(3.05,3.25,.12,20),this.mat(10261376),s,n+.12,e,{cast:!1}),this.addMesh(new dn(2.5,2.64,36),this.basic(16765567,{opacity:.38,additive:!0}),s,n+.187,e,{cast:!1,receive:!1,rot:[-Math.PI/2,0,0]});const f=s,g=e-7.25,x=le(f,g);this.addMesh(new Ae(1,1.35,.8,8),this.mat(8353639),f,x+.4,g),this.addMesh(new Ae(.55,.8,.36,8),this.mat(7169367),f,x+.95,g);const m=new bn({color:7337442,emissive:4122324,emissiveIntensity:1.2,roughness:.25,metalness:.15,flatShading:!0}),p=new ue(new Fi(.62,0),m);p.scale.set(.75,1.9,.75),p.position.set(f,x+2.05,g),p.castShadow=!0,this.root.add(p);for(const b of[-1,1]){const v=new ue(new Fi(.28,0),m);v.scale.set(.7,1.5,.7),v.position.set(f+b*.55,x+1.35,g+.22),v.rotation.z=b*.3,v.castShadow=!0,this.root.add(v)}this.echoCrystal=p,this.addCircleCollider(f,g,1.3),this.braziers=[];const _={x:-r,z:a};for(const b of[-1,1]){const v=s+a*(t+.15)+_.x*3*b,T=e+r*(t+.15)+_.z*3*b,E=le(v,T);this.addMesh(new Ae(.35,.55,.9,7),this.mat(7827556),v,E+.45,T),this.addMesh(new Ae(.62,.38,.3,8),this.mat(6117198),v,E+1.03,T);const P=this.addMesh(new nn(.3,.9,5),this.basic(9435625,{opacity:.9}),v,E+1.55,T,{cast:!1,dynamic:!0}),C=new tl(7337442,16,12,2);C.position.set(v,E+1.8,T),C.visible=!1,this.root.add(C),this.braziers.push({flame:P,light:C,ox:v,oz:T,oy:E,phase:b}),this.addCircleCollider(v,T,.55)}this.circleExclusions.push({x:s,z:e,r:15.8}),this.mapData.temple={x:s,z:e,r:t,gate:this.templeGate}};ft.prototype.buildLakeDressing=function(){const s=this.shore.lake.x-1.45,e=this.shore.lake.z-1.9,t=.9;for(let l=0;l<4;l++)this.addMesh(new ve(.78,.1,.95),this.mat(l%2?10123863:9269071),this.shore.lake.x-.3-l*.82,t,e,{rot:[0,.02*l,0]});for(const[l,h]of[[.1,2],[-3.1,2],[.1,-2],[-3.1,-2]]){const u=s-.1+l,d=e+h*.5;this.addMesh(new Ae(.1,.13,2,6),this.mat(6507321),u,t-.55,d)}const n=this.shore.lake.x+2.2,i=this.shore.lake.z+2.8,a=le(n,i),r=new it,o=new ue(new Ms(.85,8,6,0,Math.PI*2,Math.PI/2,Math.PI/2),this.mat(9394758,{side:Tt}));o.scale.set(.8,.55,1.9),o.castShadow=!0,r.add(o);const c=new ue(new el(.72,.06,5,12),this.mat(7095864));c.rotation.x=Math.PI/2,c.scale.set(.82,1.9,1),c.position.y=.02,r.add(c),r.position.set(n,a+.28,i),r.rotation.y=.8,this.root.add(r),this.circleExclusions.push({x:n,z:i,r:2.2})};ft.prototype.buildProps=function(){const s=new Map;ex.forEach((e,t)=>{const n=tx[e.kind],i=le(e.x,e.z),a=new it;a.position.set(e.x,i,e.z),a.rotation.y=e.rot||0;const r=Jg(e.kind,e.variant||0),o=new ue(r.geo,sn);if(o.castShadow=!this.lowPower,a.add(o),r.glowGeo){s.has(r.glowColor)||s.set(r.glowColor,new bt({color:r.glowColor}));const l=new ue(r.glowGeo,s.get(r.glowColor));a.add(l)}this.root.add(a);const c={id:`p${t}`,kind:e.kind,def:n,x:e.x,z:e.z,y:i,rot:e.rot||0,group:a,body:o,hp:n.hp,maxHp:n.hp,alive:!0,radius:n.radius,special:e.special||null,variant:e.variant||0,collider:null,shake:0};n.solid&&(c.collider=this.addCircleCollider(e.x,e.z,n.radius)),this.props.push(c),this.circleExclusions.push({x:e.x,z:e.z,r:Math.max(1.15,n.radius+.85)})})};ft.prototype.destroyProp=function(s){return s.alive?(s.alive=!1,s.group.visible=!1,s.collider&&(s.collider.active=!1),!0):!1};ft.prototype.restoreProp=function(s){s.alive=!0,s.hp=s.maxHp,s.group.visible=!0,s.collider&&(s.collider.active=!0)};ft.prototype.buildInteractables=function(){this.buildCampfires(),this.buildTowers(),this.buildWorkbench(),this.buildBarnabaNPC(),this.buildNotes(),this.buildFishingSpots()};ft.prototype.buildCampfires=function(){for(const s of ci){const e=le(s.x,s.z),t=new it;t.position.set(s.x,e,s.z);const n=[];for(let u=0;u<9;u++){const d=u/9*Math.PI*2;n.push(ye(new cs(.22,0),u%2?9013376:7631725,Se(Math.cos(d)*.82,.11,Math.sin(d)*.82,0,d,0,1,.7,.9)))}for(let u=0;u<4;u++)n.push(ye(new Ae(.085,.105,1.05,6),5913643,Se(0,.17+u*.075,0,0,u*Math.PI/4,Math.PI/2-.18)));const i=new ue(rt(n),sn);i.castShadow=!0,i.receiveShadow=!0,t.add(i);const a=new it,r=new ue(new nn(.34,.95,5),this.basic(16747834,{opacity:.9}));r.position.y=.7,a.add(r);const o=new ue(new nn(.19,.62,5),this.basic(16769155,{opacity:.96}));o.position.set(.03,.56,.05),a.add(o);const c=new ue(new nn(.16,.55,4),this.basic(16755525,{opacity:.85}));c.position.set(-.25,.48,.08),c.rotation.z=.28,a.add(c),t.add(a);const l=new tl(16751178,24,12,2);l.position.set(0,1.35,0),t.add(l),this.root.add(t);const h={id:s.id,get name(){return s.name},x:s.x,z:s.z,y:e,group:t,flames:a,light:l,active:!1,radius:2.35};this.addCircleCollider(s.x,s.z,.82),this.campfires.push(h),this.circleExclusions.push({x:s.x,z:s.z,r:2.4}),this.setCampfireActive(s.id,s.active)}};ft.prototype.buildTowers=function(){const s={city:[-1.95,-.2],forest:[1.75,.75],bog:[1.35,1.55]};for(const e of Ln){const t=le(e.x,e.z),n=new it;n.position.set(e.x,t,e.z);const i=[],a=(R,I,O,G,W,q,K,V=0,re=0,de=0)=>i.push(ye(new ve(R,I,O),G,Se(W,q,K,V,re,de))),r=(R,I,O,G,W,q,K,V,re=0,de=0,ke=0)=>i.push(ye(new Ae(R,I,O,G),W,Se(q,K,V,re,de,ke)));r(3,3.14,.14,20,9211011,0,.07,0),r(2.1,2.1,.035,20,10066319,0,.15,0);const o=[[-1,-1],[1,-1],[1,1],[-1,1]],c=(R,I,O)=>{const G=1.15-O/7.15*.67;return[R*G,O,I*G]};for(const[R,I]of o)i.push(An(c(R,I,.14),c(R,I,7.15),.075,.06,6122097,4));for(const R of[2.45,4.65,6.75])for(let I=0;I<4;I++){const[O,G]=o[I],[W,q]=o[(I+1)%4];i.push(An(c(O,G,R),c(W,q,R),.045,.045,7438471,4))}for(let R=0;R<3;R++){const I=[.16,2.45,4.65][R],O=[2.45,4.65,6.75][R];for(let G=0;G<4;G++){const[W,q]=o[G],[K,V]=o[(G+1)%4];(G+R)%2?i.push(An(c(W,q,I),c(K,V,O),.032,.032,8096143,4)):i.push(An(c(K,V,I),c(W,q,O),.032,.032,8096143,4))}}a(2.15,.15,2.15,5727339,0,7.24,0);for(const[R,I]of o)a(.06,.68,.06,6582905,R*1,7.66,I*1);for(const R of[-1,1])a(2.05,.06,.06,6582905,0,7.98,R*1),a(.06,.06,2.05,6582905,R*1,7.98,0);a(.09,2.7,.09,7306628,-.3,5.6,1.35,-.09,0,0),a(.09,2.7,.09,7306628,.3,5.6,1.35,-.09,0,0),r(.055,.085,3.35,6,7372164,0,8.95,0),r(.015,.015,1.9,4,9279903,.15,9.85,.08,0,0,-.32),r(.5,.16,.28,10,14209989,.52,8.55,.42,Math.PI/2,.6,0),a(.08,.08,.48,6714234,.34,8.55,.24,0,.6,0),r(.34,.12,.2,9,13158591,-.42,9.1,-.3,Math.PI/2,-.7,0);const l=new ue(rt(i),sn);l.castShadow=!0,l.receiveShadow=!0,n.add(l);const[h,u]=s[e.id],d=new it;d.position.set(h,0,u),d.rotation.y=Math.atan2(h,u);const f=[],g=(R,I,O,G,W,q,K,V=0,re=0,de=0)=>f.push(ye(new ve(R,I,O),G,Se(W,q,K,V,re,de)));g(.76,.94,.46,4543066,0,.55,0),g(.8,.1,.62,3226948,0,.96,.06,.25,0,0),g(.7,.08,.24,2897468,0,1.05,.38);for(let R=0;R<4;R++)g(.1,.04,.08,[15249487,5818552,14246224,15195070][R],-.23+R*.15,1.1,.39);g(.62,.2,.04,1778729,0,.64,.24),g(.5,.07,.07,7108991,0,1.56,-.06),g(.07,.06,.3,5069408,-.3,1.05,-.1,-.5,0,0),g(.07,.06,.3,5069408,.3,1.05,-.1,-.5,0,0),f.push(An([.28,1,-.2],[.36,2.05,-.25],.025,.015,10201004,4));const x=new ue(rt(f),sn);x.castShadow=!0,d.add(x);const m=new bn({color:1907737,emissive:16757575,emissiveIntensity:.45,roughness:.3}),p=new ue(new ve(.56,.32,.035),m);p.position.set(0,1.32,0),p.rotation.x=.8,d.add(p);const _=new ue(new ve(.68,.42,.06),new bn({color:1844522,roughness:.5,metalness:.2}));_.position.set(0,1.31,-.04),_.rotation.x=.8,d.add(_),n.add(d);const b=new bn({color:5913132,emissive:16734780,emissiveIntensity:.55,roughness:.3}),v=new ue(new Bt(.26,1),b);v.position.set(0,10.72,0),n.add(v);const T=new bt({color:8847344,transparent:!0,opacity:.24,blending:yn,depthWrite:!1,side:Tt,fog:!1}),E=new ue(new Ae(.08,.22,26,8,1,!0),T);E.position.set(0,23.7,0),E.visible=!1,E.renderOrder=3,n.add(E);const P=new bt({color:9175024,transparent:!0,opacity:.55,blending:yn,depthWrite:!1,side:Tt,fog:!1}),C=new ue(new dn(1.7,2.08,40),P);C.rotation.x=-Math.PI/2,C.position.y=.19,C.visible=!1,n.add(C);const M=new tl(6747624,0,14,2);M.position.set(0,6.8,0),M.visible=!1,n.add(M),this.root.add(n),this.addCircleCollider(e.x,e.z,1.38),this.circleExclusions.push({x:e.x,z:e.z,r:5.7});const w={id:e.id,get name(){return e.name},get region(){return e.region},x:e.x,z:e.z,y:t,group:n,beam:E,beamMat:T,ring:C,ringMat:P,beacon:v,beaconMat:b,screenMat:m,light:M,active:!1,radius:3.45};this.towers.push(w),this.setTowerActive(e.id,!1)}};ft.prototype.buildWorkbench=function(){const t=le(4.6,46.9),n=[],i=(c,l,h,u,d,f,g,x=0,m=0,p=0)=>n.push(ye(new ve(c,l,h),u,Se(d,f,g,x,m,p)));i(1.95,.13,.86,10711624,0,.98,0);for(const c of[-1,1])for(const l of[-1,1])i(.11,.94,.11,8017465,c*.84,.47,l*.32);i(1.72,.08,.68,9265984,0,.33,0),i(.5,.35,.42,11565637,-.55,.55,.02),i(.4,.2,.34,5206144,.08,.47,.05),i(1.95,.95,.08,7164216,0,1.52,-.4),i(2.03,.09,.12,8806975,0,2.02,-.4),i(.065,.62,.06,13014874,-.58,1.52,-.34,0,0,.1),i(.34,.14,.08,11450813,-.62,1.83,-.34,0,0,.1),i(.07,.58,.06,11450813,-.1,1.5,-.34),i(.22,.1,.07,11450813,-.1,1.8,-.34),i(.08,.2,.07,11450813,-.2,1.72,-.34),i(.08,.2,.07,11450813,0,1.72,-.34),i(.56,.25,.04,13160657,.48,1.56,-.35,0,0,-.1),i(.24,.2,.08,11631173,.78,1.52,-.35,0,0,-.1),i(.44,.24,.05,4864558,.5,1.2,-.34),i(.32,.24,.3,5859182,.62,1.16,.12),i(.4,.13,.16,8030608,.62,1.3,.18),n.push(An([.62,1.18,.25],[.62,1.18,.5],.035,.035,10267054,5)),n.push(An([.5,1.18,.46],[.74,1.18,.46],.03,.03,10267054,5)),i(.07,.07,.72,7294003,-.5,1.08,.08,0,.25,0),i(.28,.18,.22,6053729,-.6,1.1,.22,0,.25,0);const a=new ue(rt(n),sn);a.castShadow=!0,a.receiveShadow=!0;const r=new it;r.position.set(4.6,t,46.9),r.rotation.y=-.32,r.add(a);const o=new ue(new ve(.22,.3,.22),new bt({color:16766346}));o.position.set(-.82,1.55,-.1),r.add(o),this.root.add(r),this.workbench={x:4.6,z:46.9,y:t,group:r,radius:2.4},this.addCircleCollider(4.6,46.9,.95),this.circleExclusions.push({x:4.6,z:46.9,r:2.4})};ft.prototype.buildBarnabaNPC=function(){const t=le(5.7,43.6),n=jg();n.position.set(5.7,t,43.6),n.rotation.y=-1.05,n.scale.setScalar(1.15),this.root.add(n),this.barnaba={x:5.7,z:43.6,y:t,group:n,radius:2.5,baseRot:-1.05},this.addCircleCollider(5.7,43.6,.56),this.circleExclusions.push({x:5.7,z:43.6,r:2})};ft.prototype.buildNotes=function(){const s=[ye(new Ae(.055,.085,1.08,6),7099196,Se(0,.54,0)),ye(new Ae(.2,.26,.12,7),7828587,Se(0,.06,0)),ye(new ve(.54,.05,.42),9060147,Se(0,1.1,0,.12,0,0)),ye(new ve(.23,.05,.36),15984590,Se(-.125,1.145,0,.12,0,.16)),ye(new ve(.23,.05,.36),15984590,Se(.125,1.145,0,.12,0,-.16)),ye(new ve(.04,.055,.4),14725709,Se(0,1.15,0,.12,0,0))],e=rt(s);for(const t of en){const n=le(t.x,t.z),i=new it;i.position.set(t.x,n,t.z);const a=new ue(e,sn);a.castShadow=!0,i.add(a);const r=new ue(new Fi(.16,0),this.basic(16765276));r.position.y=2.15,r.scale.y=1.35,i.add(r);const o=new ue(new dn(.24,.3,18),new bt({color:16765276,transparent:!0,opacity:.55,side:Tt,depthWrite:!1,fog:!1}));o.rotation.x=-Math.PI/2,o.position.y=2.15,i.add(o),this.root.add(i),this.notes.push({id:t.id,x:t.x,z:t.z,get title(){return t.title},get place(){return t.place},get text(){return t.text},y:n,group:i,diamond:r,halo:o,collected:!1,radius:2.15,baseY:2.15}),this.circleExclusions.push({x:t.x,z:t.z,r:1.6})}};ft.prototype.buildFishingSpots=function(){const s=[{id:"lake",spot:this.shore.lake},{id:"beach",spot:this.shore.beach}];for(const e of s){const{x:t,z:n}=e.spot,i=new it;i.position.set(t,0,n);const a=[];for(let o=0;o<3;o++){const c=new bt({color:14286840,transparent:!0,opacity:.55,side:Tt,depthWrite:!1,fog:!1}),l=new ue(new dn(.44,.56,28),c);l.rotation.x=-Math.PI/2,l.position.y=.07+o*.005,i.add(l),a.push(l)}this.root.add(i);const r={id:e.id,get name(){return D(`content.fishing.${e.id}`)},x:t,z:n,y:.2,group:i,rings:a,cooldown:0,radius:2.9};this.fishing.push(r),this.mapData.fishing.push({id:e.id,get name(){return D(`content.fishing.${e.id}`)},x:t,z:n}),this.circleExclusions.push({x:t,z:n,r:2.2})}};ft.prototype.buildBarrier=function(){const{x:s,z:e,r:t,h:n}=Wt,i=this.templeGate,a={uTime:{value:0},uOpacity:{value:1},uDome:{value:new me(16756810)},uPortal:{value:new me(16744250)}},r=new Mn({uniforms:{uTime:a.uTime,uOpacity:a.uOpacity,uColor:a.uDome},transparent:!0,depthWrite:!1,side:Tt,blending:yn,vertexShader:"varying vec2 vUv; varying vec3 vPos; void main(){ vUv = uv; vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      uniform float uTime; uniform float uOpacity; uniform vec3 uColor; varying vec2 vUv; varying vec3 vPos;
      void main(){
        float a1 = fract(vUv.x*34.0 + vUv.y*5.0 - uTime*0.04);
        float a2 = fract(vUv.x*34.0 - vUv.y*5.0 + uTime*0.04);
        float line = smoothstep(0.9, 0.985, a1) + smoothstep(0.9, 0.985, a2);
        float scan = smoothstep(0.55, 0.6, abs(fract(vUv.y*2.0 - uTime*0.12) - 0.5));
        float edge = smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
        float pulse = 0.75 + 0.25*sin(uTime*1.8 + vUv.x*20.0);
        float alpha = (0.035 + line*0.24 + scan*0.06) * edge * pulse * uOpacity;
        vec3 col = mix(uColor, vec3(1.0, 0.88, 0.55), line*0.5);
        gl_FragColor = vec4(col, alpha);
      }`}),o=new ue(new Ae(t-.12,t-.12,7.4,72,1,!0),r);o.position.set(s,n+3.55,e),o.renderOrder=4;const c=Math.max(.3,le(i.x,i.z));this.gateY=c;const l=new Mn({uniforms:{uTime:a.uTime,uOpacity:a.uOpacity,uColor:a.uPortal},transparent:!0,depthWrite:!1,side:Tt,blending:yn,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      uniform float uTime; uniform float uOpacity; uniform vec3 uColor; varying vec2 vUv;
      void main(){
        vec2 p = vUv - 0.5;
        float d = length(p*vec2(1.0, 1.25));
        float rings = smoothstep(0.55, 0.92, sin((d*16.0 - uTime*1.6)*3.14159)*0.5+0.5);
        float swirl = sin((p.x*10.0 + p.y*6.0 + uTime*0.7)*2.0 + d*9.0)*0.5+0.5;
        float border = smoothstep(0.5, 0.44, abs(p.x)) * smoothstep(0.5, 0.42, abs(p.y));
        float alpha = (0.18 + rings*0.34 + swirl*0.12) * border * uOpacity;
        vec3 col = mix(uColor, vec3(1.0, 0.95, 0.78), rings*0.55);
        gl_FragColor = vec4(col, alpha);
      }`}),h=new ue(new Fn(4.8,3.8),l);h.position.set(i.x-i.dirX*.12,c+2,i.z-i.dirZ*.12),h.rotation.y=this.gateAngle,h.renderOrder=5;const u={x:-i.dirZ,z:i.dirX};for(const f of[-1,1]){const g=i.x+u.x*2.55*f,x=i.z+u.z*2.55*f,m=le(g,x);this.addMesh(new ve(.9,3.6,.9),this.mat(9800826),g,m+1.8,x,{rot:[0,this.gateAngle,0]}),this.addMesh(new ve(1.2,.3,1.2),this.mat(8287846),g,m+3.7,x,{rot:[0,this.gateAngle,0]}),this.addMesh(new Fi(.25,0),this.basic(16765562),g,m+4.15,x),this.addCircleCollider(g,x,.62)}const d=new it;d.add(o,h),this.root.add(d),this.barrierGroup=d,this.barrierUniforms=a,this.barrierDomeMat=r,this.barrierPortalMat=l};function Kn(s,e,t,n,i,a,r,o=0,c=0,l=0){return ye(new nn(s,e,t,1),n,Se(i,a,r,o,c,l))}function Un(s,e,t,n,i,a,r,o,c=0,l=0,h=0){return ye(new Ae(s,e,t,n,1),i,Se(a,r,o,c,l,h))}function Rn(s,e,t,n,i,a,r=1,o=r,c=r){return ye(new Bt(s,e),t,Se(n,i,a,0,0,0,r,o,c))}const Ft={};Ft.pine=rt([Un(.18,.3,2,6,7031348,0,1,0),Kn(1.38,2.15,7,3893831,0,2.35,0,0,.3,0),Kn(1.06,1.9,7,4749648,0,3.28,0,0,.9,0),Kn(.74,1.55,7,5671766,0,4.12,0,0,.2,0),Kn(.4,.95,7,6526555,0,4.72,0)]);Ft.leafy=rt([Un(.21,.34,2.15,6,7031861,0,1.07,0),Rn(1.28,1,6131784,0,3.15,0,1,.92,1),Rn(.95,1,5078853,.74,2.68,.26,1,.9,1),Rn(.9,1,7906390,-.7,2.88,-.16,1,.9,1),Rn(.82,1,7117905,.08,3.98,.04,1,.85,1)]);{const s=[Un(.15,.26,4.15,6,8741959,.15,2.02,0,0,0,-.11),Rn(.3,0,7295802,.38,4.02,0,1,.9,1)];for(let e=0;e<7;e++){const t=e/7*Math.PI*2+.2,n=new et().makeTranslation(.38,4.04,0).multiply(new et().makeRotationY(t)).multiply(new et().makeRotationX(.38+e%2*.2)).multiply(new et().makeTranslation(0,0,1.22));s.push(ye(new ve(.56,.075,2.5),e%2?6069331:7647579,n))}s.push(Rn(.12,0,5980976,.5,3.82,.17)),s.push(Rn(.11,0,6966581,.2,3.78,.25)),Ft.palm=rt(s)}Ft.dead=rt([Un(.16,.3,2.75,5,6116680,0,1.37,0),An([0,2,0],[-1.05,3.35,.22],.075,.035,6774095,5),An([0,2.35,0],[.95,3.65,-.16],.065,.03,7168595,5),An([-.55,2.65,.1],[-.85,3.1,-.3],.045,.02,6774095,4),An([.5,2.9,-.08],[.75,3.25,.32],.04,.02,7168595,4)]);Ft.rock=rt([ye(new cs(1,0),10723478,Se(0,.34,0,.2,.4,0,1.15,.7,.95)),ye(new cs(.55,0),9342341,Se(.78,.2,.42,.5,.1,.3,1,.8,1)),ye(new cs(.4,0),11840926,Se(-.72,.16,-.3,.1,.8,.5,1,.75,1))]);Ft.grass=rt([Kn(.08,.64,3,7775308,0,.31,0,0,0,.06),Kn(.07,.5,3,9090650,.13,.24,.05,.1,0,-.28),Kn(.07,.54,3,6854216,-.11,.26,-.04,-.12,0,.3),Kn(.06,.4,3,10273382,.02,.2,-.13,.32,0,.05)]);Ft.flower=rt([Un(.018,.026,.42,4,6197577,0,.21,0),Un(.018,.026,.32,4,7315538,.09,.16,.04,.25,0,-.3),Rn(.115,0,16777215,0,.46,0,1,.65,1),Rn(.118,0,16777215,0,.16+.3,.09,1,.6,1),Rn(.05,0,16769921,0,.5,0),Rn(.05,0,16769921,.2,.35,.09)]);Ft.reed=rt([Un(.028,.036,1.35,4,7248469,0,.68,0,.04,0,.05),Un(.065,.065,.25,5,6965554,.04,1.3,0,0,0,.05),Un(.022,.03,1,4,8300638,.16,.5,.05,.1,0,-.18),Kn(.055,1.05,3,6525006,-.15,.52,-.04,.08,0,.28),Un(.024,.032,1.15,4,7774809,-.02,.58,.16,-.12,0,-.04)]);{const s=ye(new gs(.4,9,.35,Math.PI*2-.7),6266467,Se(0,.02,0,-Math.PI/2,0,0)),e=ye(new gs(.25,8,1,Math.PI*2-.8),7581037,Se(.38,.03,.2,-Math.PI/2,0,0)),t=ye(new Bt(.095,0),16167108,Se(.08,.1,-.02,0,0,0,1,.6,1)),n=ye(new Bt(.045,0),16768378,Se(.08,.14,-.02));Ft.lily=rt([s,e,t,n])}ft.prototype.isExcluded=function(s,e,t=0){for(const n of this.circleExclusions){const i=n.r+t,a=s-n.x,r=e-n.z;if(a*a+r*r<i*i)return!0}for(const n of this.rectExclusions)if(s>n.x0-t&&s<n.x1+t&&e>n.z0-t&&e<n.z1+t)return!0;return!1};ft.prototype.addInstances=function(s,e,{cast:t=!0,receive:n=!0,colorize:i=!0}={}){if(!e.length)return null;const a=new Zu(s,sn,e.length),r=new zt,o=new me;return e.forEach((c,l)=>{r.position.set(c.x,c.y,c.z),r.rotation.set(0,c.ry||0,0),r.scale.set(c.s||1,c.sy||c.s||1,c.s||1),r.updateMatrix(),a.setMatrixAt(l,r.matrix),i&&(o.setRGB(c.tint?c.tint[0]:1,c.tint?c.tint[1]:1,c.tint?c.tint[2]:1),a.setColorAt(l,o))}),a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.castShadow=t,a.receiveShadow=n,this.root.add(a),a};ft.prototype.buildScatter=function(){const s=hs(20261230),e=Math.PI*2;this.circleExclusions.push({x:tn.x,z:tn.z,r:tn.r+.1});const t={};{const n=[];let i=0;for(;n.length<124&&i++<7e3;){const a=(s()*2-1)*86,r=(s()*2-1)*86,o=le(a,r);if(o<.9||hn(a,r).id!=="forest"||jn(a,r)<1.75||this.isExcluded(a,r,.9))continue;const c=.82+s()*.56,l=.82+s()*.3;n.push({x:a,y:o,z:r,ry:s()*e,s:c,tint:[l,l+(s()-.5)*.08,l*.94]}),this.addCircleCollider(a,r,.34*c)}t.pines=n.length,this.addInstances(Ft.pine,n)}{const n=[];let i=0;for(;n.length<54&&i++<8e3;){const a=(s()*2-1)*80,r=(s()*2-1)*80;if(a>23||r<-24||r>57)continue;const o=le(a,r);if(o<.85||hn(a,r).id!=="meadow"||jn(a,r)<2.1||this.isExcluded(a,r,.85)||Math.abs(a)<4.5&&r>28)continue;const c=.78+s()*.5,l=.84+s()*.28;n.push({x:a,y:o,z:r,ry:s()*e,s:c,tint:[l,l+.02,l*.92]}),this.addCircleCollider(a,r,.38*c)}t.leafy=n.length,this.addInstances(Ft.leafy,n)}{const n=[];let i=0;for(;n.length<36&&i++<7e3;){const a=-55+s()*112,r=57+s()*28,o=le(a,r);if(o<.36||o>2.5||jn(a,r)<1.75||this.isExcluded(a,r,.9))continue;const c=.82+s()*.45,l=.88+s()*.22;n.push({x:a,y:o,z:r,ry:s()*e,s:c,tint:[l,l,l*.92]}),this.addCircleCollider(a,r,.3*c)}t.palms=n.length,this.addInstances(Ft.palm,n)}{const n=[];let i=0;for(;n.length<38&&i++<7e3;){const a=(s()*2-1)*82,r=(s()*2-1)*82;if(r>-20)continue;const o=le(a,r);if(o<.85||hn(a,r).id!=="marsh"||jn(a,r)<1.8||this.isExcluded(a,r,.8))continue;const c=.8+s()*.55,l=.85+s()*.25;n.push({x:a,y:o,z:r,ry:s()*e,s:c,tint:[l,l*.97,l*.9]}),this.addCircleCollider(a,r,.3*c)}t.dead=n.length,this.addInstances(Ft.dead,n)}{const n=[];let i=0;for(;n.length<82&&i++<7e3;){const a=(s()*2-1)*82,r=(s()*2-1)*82,o=le(a,r);if(o<.65)continue;const c=hn(a,r).id;if(c==="city"||c==="temple"||jn(a,r)<1.5||this.isExcluded(a,r,.45))continue;const l=.45+s()*.85,h=.82+s()*.3;n.push({x:a,y:o,z:r,ry:s()*e,s:l,tint:[h,h,h*.97]}),l>.92&&this.addCircleCollider(a,r,.62*l)}t.rocks=n.length,this.addInstances(Ft.rock,n)}{const n=[];let i=0;for(;n.length<1150&&i++<16e3;){const a=(s()*2-1)*84,r=(s()*2-1)*84,o=le(a,r);if(o<.56)continue;const c=hn(a,r).id;if(c==="beach"||c==="city"||c==="temple"||c==="marsh"&&s()>.42||jn(a,r)<1.05||this.isExcluded(a,r,-.15))continue;const l=.66+s()*.72,h=.8+s()*.38;n.push({x:a,y:o,z:r,ry:s()*e,s:l,tint:[h,h+.03,h*.9]})}t.grass=n.length,this.addInstances(Ft.grass,n,{cast:!1,receive:!0})}{const n=[16767083,16751272,14267391,16774880,16747883,16762714],i=[];let a=0;for(;i.length<270&&a++<9e3;){const r=(s()*2-1)*80,o=(s()*2-1)*80;if(r>24||o<-27||o>58)continue;const c=le(r,o);if(c<.7)continue;const l=hn(r,o).id;if(l!=="meadow"&&l!=="forest"||jn(r,o)<1.3||this.isExcluded(r,o,-.2))continue;const h=new me(n[Math.floor(s()*n.length)]),u=.78+s()*.55;i.push({x:r,y:c,z:o,ry:s()*e,s:u,tint:[h.r*1.3,h.g*1.3,h.b*1.3]})}t.flowers=i.length,this.addInstances(Ft.flower,i,{cast:!1,receive:!1})}{const n=[];let i=0;const a=this.shore.lake;for(;n.length<46&&i++<600;){const r=s()*e,o=8.15+s()*1.15,c=tn.x+Math.sin(r)*o,l=tn.z+Math.cos(r)*o,h=le(c,l);if(h>1.15||h<-.45||jn(c,l)<1.2||Math.hypot(c-a.x,l-a.z)<1.7||c>a.x-3.6&&c<a.x+.5&&l>a.z-2.8&&l<a.z-1)continue;const u=.78+s()*.55;n.push({x:c,y:Math.max(h,-.2),z:l,ry:s()*e,s:u,tint:[.88+s()*.2,.95+s()*.15,.85]})}t.reeds=n.length,this.addInstances(Ft.reed,n,{cast:!1,receive:!1})}{const n=[];let i=0;for(;n.length<30&&i++<500;){const a=s()*e,r=1.4+s()*6.1,o=tn.x+Math.sin(a)*r,c=tn.z+Math.cos(a)*r;if(le(o,c)>-.35)continue;const l=.65+s()*.7;n.push({x:o,y:.055+s()*.015,z:c,ry:s()*e,s:l,tint:[.86+s()*.25,.95+s()*.1,.85]})}t.lilies=n.length,this.addInstances(Ft.lily,n,{cast:!1,receive:!0})}this.decorCounts=t};const qe=(s,e="")=>`<svg class="ico ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,Ac={scrap:qe('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>'),wood:qe('<path d="M5 8.2 15.1 4l4 3.2v8.6L8.9 20 5 16.8V8.2Z"/><ellipse cx="9.2" cy="12.2" rx="2.3" ry="3.5" transform="rotate(-8 9.2 12.2)"/><path d="M19.1 7.2 9.2 11.4"/>'),cloth:qe('<path d="M4 8.5c2.7 1.7 5.3 1.7 8 0s5.3-1.7 8 0v9c-2.7-1.7-5.3-1.7-8 0s-5.3 1.7-8 0v-9Z"/><path d="M8 11.8c1.3.5 2.6.5 4 .1M12.5 15c1.3.4 2.6.4 4 0"/>'),electronics:qe('<path d="M13.5 2.5 5 13.5h6l-1 8 8.5-11.5h-6l1-7.5Z"/>'),herbs:qe('<path d="M12 21V9"/><path d="M12 13c-4.2 0-7-2.4-7.5-6.5 4.5-.2 7.2 2 7.5 6.5ZM12 9.5c.3-4 2.8-6.3 7-6.5-.1 4.1-2.7 6.5-7 6.5Z"/><path d="M9 21h6"/>'),mushroom:qe('<path d="M4 13c.4-4.4 3.5-7 8-7s7.6 2.6 8 7c-2.5 1.3-5.2 1.9-8 1.9S6.5 14.3 4 13Z"/><path d="M9.2 15v4.2c0 1.3 1 2 2.8 2s2.8-.7 2.8-2V15"/><path d="M9 10.5h.01M13.5 8.5h.01M15.5 11.5h.01"/>'),canned:qe('<path d="M6.5 7.5h11v11.2c0 1.3-2.5 2.3-5.5 2.3s-5.5-1-5.5-2.3V7.5Z"/><ellipse cx="12" cy="7.5" rx="5.5" ry="2.2"/><path d="M6.5 11.5c1.4.8 3.3 1.2 5.5 1.2s4.1-.4 5.5-1.2"/>'),fish:qe('<path d="M3.5 12c2.8-4.5 8.8-5.2 12.7-1.4L20.5 7v10l-4.3-3.6C12.3 17.2 6.3 16.5 3.5 12Z"/><circle cx="8.2" cy="11.2" r=".7" fill="currentColor" stroke="none"/><path d="M12.5 9.6c.8 1.4.8 3.4 0 4.8"/>'),crystal:qe('<path d="m12 2.5 6 5.2-2.2 11.3L12 21.5l-3.8-2.5L6 7.7l6-5.2Z"/><path d="M6 7.7 12 10l6-2.3M12 10v11.3M12 10 8.2 19M12 10l3.8 9"/>'),amber:qe('<path d="m12 2.8 7 5.5-2.7 10L12 21.2l-4.3-2.9-2.7-10 7-5.5Z"/><path d="m12 6 3.2 3-1.4 5.6L12 16.6l-1.8-2L8.8 9 12 6Z"/>'),relic:qe('<path d="M7 3.5h10l2 5-3 3v6l-4 3-4-3v-6l-3-3 2-5Z"/><path d="M8.5 8.5h.01M15.5 8.5h.01M9.5 13.5c1.6 1.2 3.4 1.2 5 0M12 4v3"/>'),apteczka:qe('<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8.5 7V5.5c0-.8.7-1.5 1.5-1.5h4c.8 0 1.5.7 1.5 1.5V7M12 11v5M9.5 13.5h5"/>'),grilled_fish:qe('<path d="M2.5 14.5 17 6.5"/><path d="M14.5 8.6c2.3-1.5 4.7-1.4 7 .4-2.3 1.8-4.7 1.9-7 .4M15.2 7.2l-1.6 4.6"/><path d="M4.5 17c1.5 1.8 4 1.8 5.5 0M9.5 18.5c1 1.2 2.7 1.2 3.8 0"/>'),firecracker:qe('<path d="m8 21-2-7 8-11 5 4-8 11-3 3Z"/><path d="m11 6 5 4M6.5 15.5l4.5 2"/><path d="M17.5 5.5c.2-1.4 1.2-2.3 2.7-2.5M19.8 3.5l1.2 1.4"/>'),kij:qe('<path d="m4 20 12.5-13.5"/><path d="m14.5 4.5 5 4.5-2 2.2-5-4.5 2-2.2Z"/><path d="m5 15 4 4"/>'),topor:qe('<path d="m4 20 11-11"/><path d="M12.5 10.5c.8-3.2 3-4.8 6.5-4.5l1 3.4c-.4 3.5-2.5 5.3-6.2 5.3l-1.3-4.2Z"/><path d="M16 15.5 18.5 18"/>'),lom:qe('<path d="M4 20 15.5 8.5"/><path d="M13 5.5c2-2 4.6-2 6.5-.5l-2 3.3c2 .3 3.2 1.7 3.5 4l-3 .5c-.5-2-1.8-3-4.2-3.1"/>'),bejsbol:qe('<path d="m4 20 11.5-12"/><path d="m13 5.5 5.5 5-2.1 2.2-5.5-5L13 5.5Z"/><path d="m12.5 7.5-2 0M14.5 9.5l0-2M16 11l-2 0M11 9.5l0-2"/>'),taser:qe('<path d="M5 19 16 8"/><path d="M14 4.5 20 6l-2.5 5.5-5-1.5 1.5-5.5Z"/><path d="m18.5 10.5 2-2M19.5 12.5l2.5.2M17 12l.8 2.3"/>'),attack:qe('<path d="M4 17c4.5 2.5 10.5 2 15-1.5"/><path d="M8 13c2-4 5.5-7.5 10-9.5"/><path d="m14.5 4 4 1.2-1.2 4"/><path d="m15 16 3.5 4M18.5 16 15 20"/>'),dodge:qe('<path d="M5 9h9a4 4 0 0 1 0 8H8"/><path d="m8 6-3 3 3 3M11 14l-3 3 3 3"/>'),interact:qe('<path d="M8.5 11.5V6.8c0-1 .8-1.8 1.8-1.8s1.7.8 1.7 1.8v4.1"/><path d="M12 10.2V5.4c0-1 .7-1.7 1.7-1.7s1.8.7 1.8 1.7v5.1"/><path d="M15.5 10.5V7c0-1 .8-1.7 1.8-1.7s1.7.7 1.7 1.7v6.2c0 4.4-2.7 7.5-7 7.5-3.2 0-5-1.5-6.7-4.3l-2.6-4.5c-.6-1 .1-2.2 1.3-2.2.6 0 1.2.3 1.5.9l.9 1.5"/>'),heal:qe('<path d="M12 20.5S4 15.7 4 9.8C4 6.9 6.2 5 8.7 5c1.4 0 2.6.6 3.3 1.8C12.7 5.6 14 5 15.3 5 17.8 5 20 6.9 20 9.8c0 5.9-8 10.7-8 10.7Z"/><path d="M12 9.5v5M9.5 12h5"/>'),bomb:qe('<circle cx="11" cy="14" r="6.5"/><path d="M15.8 9.2 18 7M17 4.5v-.01M20.5 8.5v-.01M16 6.5c.8-1.8 2.2-2.5 4-2"/><circle cx="9" cy="12" r="1.4" opacity=".55"/>'),bag:qe('<path d="M5 8.5h14l1.5 11c-2.6 1.3-5.4 1.9-8.5 1.9s-5.9-.6-8.5-1.9l1.5-11Z"/><path d="M8.5 9V7a3.5 3.5 0 0 1 7 0v2"/><path d="M9 13.5h6"/>'),map:qe('<path d="m3 6.5 6-2.5 6 2.5 6-2.5v13.5L15 20l-6-2.5L3 20V6.5Z"/><path d="M9 4v13.5M15 6.5V20"/><path d="M6 11.5c1.5-1.8 3.2-1.8 4.5 0"/>'),menu:qe('<path d="M4 7h16M4 12h16M4 17h16"/>'),close:qe('<path d="m6 6 12 12M18 6 6 18"/>'),soundOn:qe('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5Z"/><path d="M15.5 9c1.3 1.7 1.3 4.3 0 6M18.3 6.5c2.6 3.1 2.6 7.9 0 11"/>'),soundOff:qe('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5Z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>'),quest:qe('<path d="M6 3.5h9l3.5 3.5v13.5H6V3.5Z"/><path d="M15 3.5V7h3.5M9 11h6M9 14.5h6M9 8h2.5"/>'),arrow:qe('<path d="M5 12h14M13 6l6 6-6 6"/>'),star:qe('<path d="m12 3 2.7 5.7 6.2.8-4.6 4.3 1.2 6.2L12 17l-5.5 3 1.2-6.2L3.1 9.5l6.2-.8L12 3Z"/>'),heart:qe('<path d="M12 20.5S4 15.7 4 9.8C4 6.9 6.2 5 8.7 5c1.4 0 2.6.6 3.3 1.8C12.7 5.6 14 5 15.3 5 17.8 5 20 6.9 20 9.8c0 5.9-8 10.7-8 10.7Z"/>'),check:qe('<path d="m4.5 12.5 5 5 10-11"/>'),lock:qe('<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2.5"/>'),note:qe('<path d="M6 3.5h9l3.5 3.5v13.5H6V3.5Z"/><path d="M15 3.5V7h3.5M9 11h6M9 14.5h4"/>'),camp:qe('<path d="M12 4c2.2 2.8 4.4 5 4.4 8.2A4.4 4.4 0 0 1 12 16.6a4.4 4.4 0 0 1-4.4-4.4C7.6 9 9.8 6.8 12 4Z"/><path d="M12 16.5V21M7 21h10M12 12.5c-.8-1.2-.4-2.6.6-3.5"/>'),shield:qe('<path d="M12 3 4.5 6v6c0 4.5 3.2 7.5 7.5 9 4.3-1.5 7.5-4.5 7.5-9V6L12 3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'),fullscreen:qe('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),fullscreenExit:qe('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),rotate:qe('<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M3 9a9 9 0 0 1 15-5M21 15a9 9 0 0 1-15 5"/><path d="M18 4v4h-4M6 20v-4h4"/>')};function Ue(s,e=""){return Ac[s]||Ac.scrap}const Fo=s=>s.id==="grillowana_ryba"?"grilled_fish":s.id,ae=s=>document.getElementById(s),ix=s=>{const e=Math.max(0,Math.floor(s)),t=Math.floor(e/60);return`${String(t).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`},Si=[{id:"eq",icon:"bag"},{id:"craft",icon:"scrap"},{id:"skills",icon:"star"},{id:"quests",icon:"quest"},{id:"journal",icon:"note"},{id:"map",icon:"map"},{id:"more",icon:"menu"}],gt={towerOn:"#58f0e2",towerOff:"#ffb24a",campOn:"#ff9a4a",campOff:"#8b9694",note:"#ffd15c",fishing:"#9fe6ff",amber:"#ff9d3c",player:"#fff3dc",boss:"#ff5a4a"};class sx{constructor(e){this.game=e,this.isTouch=!1,this.floaters=[],this.promptLabel=null,this.lastPickup=null,this.promptAvailable=!1,this.menuTab="eq",this.menuSig="",this.questSig="",this.bannerTimer=null,this.dialog=null,this.helpFromTitle=!1,this.hudShown=!1,this.overlayOpen=!1,this.minimapAcc=0,this.confirmRestartAt=0,this.baseMap=null,this.pathSamples=sl.map(t=>({...t,samples:Ch(t,6)})),this._v=new L,this.padUIActive=!1,this.padConnected=!1,this.padFocusEl=null,this.padFocusKey=null,this._padModal=void 0,this.helpReturn=null,this.el={body:document.body,loading:ae("loading"),loadingText:ae("loading-text"),title:ae("title-screen"),btnStart:ae("btn-start"),btnContinue:ae("btn-continue"),btnHowto:ae("btn-howto"),btnFullscreenTitle:ae("btn-fullscreen-title"),btnLandscapeTitle:ae("btn-landscape-title"),hud:ae("hud"),touchUI:ae("touch-ui"),joystick:ae("joystick"),joyKnob:ae("joystick-knob"),level:ae("hud-level"),barHp:ae("bar-hp"),barSta:ae("bar-sta"),barHunger:ae("bar-hunger"),txtHp:ae("txt-hp"),qTitle:ae("q-title"),qSteps:ae("q-steps"),qSide:ae("q-side"),btnBag:ae("btn-bag"),btnMap:ae("btn-map"),btnSound:ae("btn-sound"),btnFullscreenHud:ae("btn-fullscreen-hud"),btnPause:ae("btn-pause"),minimap:ae("minimap"),bossBar:ae("boss-bar"),bossName:ae("boss-name"),bossFill:ae("boss-fill"),bossHp:ae("boss-hp"),hotbar:ae("hotbar"),quickHeal:ae("quick-heal"),quickHealIco:ae("quick-heal-ico"),quickHealName:ae("quick-heal-name"),quickHealCount:ae("quick-heal-count"),quickBomb:ae("quick-bomb"),quickBombCount:ae("quick-bomb-count"),prompt:ae("interact-prompt"),promptText:ae("prompt-text"),tAttack:ae("t-attack"),tDodge:ae("t-dodge"),tInteract:ae("t-interact"),tHeal:ae("t-heal"),tBomb:ae("t-bomb"),toasts:ae("toasts"),banner:ae("region-banner"),rbName:ae("rb-name"),rbSub:ae("rb-sub"),floaters:ae("floaters"),vignette:ae("vignette"),menuOverlay:ae("menu-overlay"),menuTitle:ae("menu-title"),menuSub:ae("menu-sub"),menuClose:ae("menu-close"),menuTabs:ae("menu-tabs"),menuBody:ae("menu-body"),campOverlay:ae("campfire-overlay"),campTitle:ae("campfire-title"),campSub:ae("campfire-sub"),campClose:ae("campfire-close"),campBody:ae("campfire-body"),noteOverlay:ae("note-overlay"),notePlace:ae("note-place"),noteTitle:ae("note-title"),noteText:ae("note-text"),noteClose:ae("note-close"),helpOverlay:ae("help-overlay"),helpClose:ae("help-close"),helpBody:ae("help-body"),dialogue:ae("dialogue-overlay"),dlgAvatar:ae("dlg-avatar"),dlgName:ae("dlg-name"),dlgText:ae("dlg-text"),dlgDots:ae("dlg-dots"),dlgNext:ae("dlg-next"),death:ae("death-overlay"),deathStats:ae("death-stats"),btnRespawn:ae("btn-respawn"),ending:ae("ending-overlay"),endingStats:ae("ending-stats"),btnEndingContinue:ae("btn-ending-continue")},this.el.miniCtx=this.el.minimap.getContext("2d"),this.fillIcons(),this.setupPadBadges(),this.bind(),this.detectTouch(),this.el.helpBody.innerHTML=this.helpHTML(),this.applyLanguage(),this.updateSystemState()}setupPadBadges(){const e=[["#t-attack","x","X"],["#t-dodge","b","B"],["#t-interact","a","A"],["#t-heal","y","Y"],["#t-bomb","lb","LB"],["#quick-heal","y","Y"],["#quick-bomb","lb","LB"],["#btn-bag","l3","L3"],["#btn-map","back","Back"],["#btn-fullscreen-hud","r3","R3"],["#btn-pause","start","Start"],["#interact-prompt","a","A"]];for(const[t,n,i]of e){const a=document.querySelector(t);if(!a||a.querySelector(`.pad-badge.pad-${n}`))continue;const r=document.createElement("span");r.className=`pad-badge pad-${n}`,r.setAttribute("aria-hidden","true"),r.textContent=i,t==="#interact-prompt"?a.prepend(r):a.appendChild(r)}}setIconKeepBadge(e,t){if(!e)return;const n=e.querySelector(".pad-badge");e.innerHTML=Ue(t),n&&e.appendChild(n)}updateSystemState(e=!1){const t=this.game,n=!!t.fullscreenActive(),i=!!t.landscapePreferred;document.body.classList.toggle("is-fullscreen",n),document.body.classList.toggle("landscape-pref",i),this.el.btnFullscreenHud&&(this.setIconKeepBadge(this.el.btnFullscreenHud,n?"fullscreenExit":"fullscreen"),this.el.btnFullscreenHud.classList.toggle("active",n),this.el.btnFullscreenHud.setAttribute("aria-label",D(n?"ui.more.fullscreenOn":"ui.more.fullscreenOff"))),this.el.btnFullscreenTitle&&(this.el.btnFullscreenTitle.innerHTML=`${Ue(n?"fullscreenExit":"fullscreen")}<span>${this.esc(D(n?"ui.more.fullscreenOn":"ui.more.fullscreenOff"))}</span>`,this.el.btnFullscreenTitle.classList.toggle("active",n)),this.el.btnLandscapeTitle&&(this.el.btnLandscapeTitle.innerHTML=`${Ue("rotate")}<span>${this.esc(D(i?"ui.more.landscapeOn":"ui.more.landscapeOff"))}</span>`,this.el.btnLandscapeTitle.classList.toggle("active",i)),e&&t.modal==="menu"&&this.renderMenu(!0)}setGamepadConnected(e){this.padConnected!==e&&(this.padConnected=e,document.body.classList.toggle("pad-connected",e),e&&this.toast(D("ui.msg.padConnected"),"shield","teal",2600))}applyI18n(){document.querySelectorAll("[data-i18n]").forEach(e=>{e.textContent=D(e.getAttribute("data-i18n"))}),document.querySelectorAll("[data-i18n-aria]").forEach(e=>{e.setAttribute("aria-label",D(e.getAttribute("data-i18n-aria")))})}langButtonsHtml(){const e=Pg();return Cg.map(t=>`<button class="lang-btn${t===e?" active":""}" data-set-lang="${t}" title="${bc[t]}" aria-label="${bc[t]}" aria-pressed="${t===e}">${Rg[t]}</button>`).join("")}applyLanguage(){Lg(),document.title=D("meta.title");const e=document.querySelector('meta[name="description"]');e&&e.setAttribute("content",D("meta.description")),this.applyI18n();const t=`${this.esc(D("meta.logo1"))}<br><em>${this.esc(D("meta.logo2"))}</em>`;document.querySelectorAll(".title-logo, .loading-logo").forEach(i=>{i.innerHTML=t});const n=document.getElementById("title-lang");n&&(n.innerHTML=this.langButtonsHtml(),n.setAttribute("aria-label",D("ui.language.label"))),this.el.helpBody.innerHTML=this.helpHTML(),this.questSig="",this.promptLabel=null,this.lastPickup=null,this.updateSystemState(),this.game.state&&(this.updateHUD(),this.updateQuestCard()),this.game.modal==="menu"&&this.renderMenu(!0),this.padUIActive&&this.restorePadFocus()}fillIcons(){document.querySelectorAll("[data-icon]").forEach(e=>{e.innerHTML=Ue(e.getAttribute("data-icon"))}),this.el.quickHealIco.innerHTML=Ue("apteczka")}detectTouch(){const e=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);this.isTouch=e||"ontouchstart"in window||window.innerWidth<=900,document.body.classList.toggle("touch",this.isTouch),this.syncChrome()}syncChrome(){this.el.touchUI.classList.toggle("hidden",!(this.hudShown&&this.isTouch));const e=this.game.modal;e!==this._padModal&&(this._padModal=e,this.clearPadFocus()),document.body.classList.toggle("modal-open",!!e&&e!=="title")}bind(){const e=this.game;this.el.btnStart.addEventListener("click",()=>e.startNewGame()),this.el.btnContinue.addEventListener("click",()=>e.continueGame()),this.el.btnHowto.addEventListener("click",()=>this.openHelp()),this.el.title.addEventListener("click",t=>{const n=t.target.closest("[data-set-lang]");n&&e.setLanguage(n.getAttribute("data-set-lang"))}),this.el.btnBag.addEventListener("click",()=>e.openMenu("eq")),this.el.btnMap.addEventListener("click",()=>e.openMenu("map")),this.el.btnPause.addEventListener("click",()=>e.openMenu("more")),this.el.btnSound.addEventListener("click",()=>e.toggleSound()),this.el.btnFullscreenHud&&this.el.btnFullscreenHud.addEventListener("click",()=>e.toggleFullscreen()),this.el.btnFullscreenTitle&&this.el.btnFullscreenTitle.addEventListener("click",()=>e.toggleFullscreen()),this.el.btnLandscapeTitle&&this.el.btnLandscapeTitle.addEventListener("click",()=>e.toggleLandscape()),this.el.quickHeal.addEventListener("click",()=>e.tryHeal()),this.el.quickBomb.addEventListener("click",()=>e.tryBomb()),this.el.menuClose.addEventListener("click",()=>this.closeMenu()),this.el.menuOverlay.addEventListener("click",t=>{t.target===this.el.menuOverlay&&this.closeMenu()}),this.el.menuTabs.addEventListener("click",t=>{const n=t.target.closest("[data-tab]");n&&(this.menuTab=n.getAttribute("data-tab"),e.audio.play("ui"),this.renderMenu())}),this.el.menuBody.addEventListener("click",t=>this.onMenuClick(t)),this.el.campClose.addEventListener("click",()=>this.closeCampfire()),this.el.campOverlay.addEventListener("click",t=>{t.target===this.el.campOverlay&&this.closeCampfire()}),this.el.campBody.addEventListener("click",t=>{const n=t.target.closest("[data-camp]");if(!n)return;const i=n.getAttribute("data-camp");i==="rest"?e.restAt(n.getAttribute("data-id")):i==="travel"?e.travelTo(n.getAttribute("data-id")):i==="close"&&this.closeCampfire()}),this.el.noteClose.addEventListener("click",()=>this.closeNote()),this.el.noteOverlay.addEventListener("click",t=>{t.target===this.el.noteOverlay&&this.closeNote()}),this.el.helpClose.addEventListener("click",()=>this.closeHelp()),this.el.helpOverlay.addEventListener("click",t=>{t.target===this.el.helpOverlay&&this.closeHelp()}),this.el.dlgNext.addEventListener("click",t=>{t.stopPropagation(),this.advanceDialogue()}),this.el.dialogue.addEventListener("click",t=>{t.target.closest("#dlg-next")||(t.target===this.el.dialogue||t.target.closest(".dialogue-card"))&&this.advanceDialogue()}),this.el.btnRespawn.addEventListener("click",()=>e.respawn()),this.el.btnEndingContinue.addEventListener("click",()=>e.closeEnding()),this.bindTouch(),window.addEventListener("resize",()=>this.detectTouch()),window.addEventListener("pointerdown",()=>{this.padUIActive=!1,this.clearPadFocus()},!0)}bindTouch(){const e=this.game,t=this.el.joystick,n=this.el.joyKnob;let i=null;const a=l=>{const h=t.getBoundingClientRect(),u=h.left+h.width/2,d=h.top+h.height/2;let f=l.clientX-u,g=l.clientY-d;const x=h.width*.34,m=Math.hypot(f,g);m>x&&(f=f/m*x,g=g/m*x),n.style.transform=`translate(${f.toFixed(1)}px, ${g.toFixed(1)}px)`,e.input.joyX=f/x,e.input.joyY=-g/x,e.input.joyActive=!0},r=l=>{i===l.pointerId&&(i=null,t.classList.remove("active"),n.style.transform="translate(0px, 0px)",e.input.joyX=0,e.input.joyY=0,e.input.joyActive=!1)};t.addEventListener("pointerdown",l=>{if(l.preventDefault(),i===null){i=l.pointerId;try{t.setPointerCapture(i)}catch{}t.classList.add("active"),a(l)}}),t.addEventListener("pointermove",l=>{l.pointerId===i&&(l.preventDefault(),a(l))}),t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("lostpointercapture",r);const o=(l,h)=>{l.addEventListener("pointerdown",d=>{d.preventDefault(),l.classList.add("pressed");try{l.setPointerCapture(d.pointerId)}catch{}h(d)});const u=()=>l.classList.remove("pressed");l.addEventListener("pointerup",u),l.addEventListener("pointercancel",u),l.addEventListener("lostpointercapture",u)};this.el.tAttack.addEventListener("pointerdown",l=>{l.preventDefault(),this.el.tAttack.classList.add("pressed");try{this.el.tAttack.setPointerCapture(l.pointerId)}catch{}e.input.touchAttack=!0,e.tryAttack()});const c=()=>{this.el.tAttack.classList.remove("pressed"),e.input.touchAttack=!1};this.el.tAttack.addEventListener("pointerup",c),this.el.tAttack.addEventListener("pointercancel",c),this.el.tAttack.addEventListener("lostpointercapture",c),o(this.el.tDodge,()=>e.tryDodge()),o(this.el.tInteract,()=>e.doInteract()),o(this.el.tHeal,()=>e.tryHeal()),o(this.el.tBomb,()=>e.tryBomb())}setSoundIcon(e){this.setIconKeepBadge(this.el.btnSound,e?"soundOff":"soundOn")}hideLoading(){this.el.loading.classList.add("hidden")}setLoadingText(e){this.el.loadingText&&(this.el.loadingText.textContent=e)}showTitle(){this.el.title.classList.remove("hidden"),this.el.btnContinue.classList.toggle("hidden",!this.game.hasSave()),this.hudShown=!1,this.el.hud.classList.add("hidden"),this.syncChrome(),this.padUIActive&&this.padEnsureFocus()}hideTitle(){this.el.title.classList.add("hidden")}showHUD(){this.hudShown=!0,this.el.hud.classList.remove("hidden"),this.syncChrome()}hideHUD(){this.hudShown=!1,this.el.hud.classList.add("hidden"),this.syncChrome()}setPrompt(e){const t=e?e.label:null;if(this.promptAvailable=!!e,this.el.tInteract.classList.toggle("available",!!e),this.el.tInteract.classList.toggle("empty",!e),t!==this.promptLabel){if(this.promptLabel=t,!t){this.el.prompt.classList.add("hidden");return}this.el.promptText.textContent=t,this.el.prompt.classList.remove("hidden")}}toast(e,t="check",n="",i=2800){const a=document.createElement("div");for(a.className=`toast ${n}`,a.innerHTML=`${Ue(t)}<span class="toast-txt"></span>`,a.querySelector(".toast-txt").textContent=e,this.el.toasts.appendChild(a);this.el.toasts.children.length>5;)this.el.toasts.firstElementChild.remove();const r=setTimeout(()=>this.dismissToast(a),i);return a._timer=r,a}dismissToast(e){!e||!e.isConnected||e.classList.contains("out")||(clearTimeout(e._timer),e.classList.add("out"),setTimeout(()=>e.remove(),240))}notifyPickup(e,t){const n=ri[e];if(!n)return;const i=performance.now(),a=this.lastPickup;if(a&&a.id===e&&i-a.t<1200&&a.el.isConnected){a.n+=t,a.t=i,a.el.querySelector(".toast-txt").textContent=`+${a.n} ${n.name}`,clearTimeout(a.el._timer),a.el._timer=setTimeout(()=>this.dismissToast(a.el),2300);return}const r=this.toast(`+${t} ${n.name}`,e,"",2300);a&&clearTimeout(a.el._timer),this.lastPickup={id:e,n:t,t:i,el:r}}addFloater(e,t,n="dmg"){if(!e)return;this.floaters.length>26&&this.floaters.shift().el.remove();const i=document.createElement("span");i.className=`floater ${n}`,i.textContent=t,i.style.opacity="1",this.el.floaters.appendChild(i),this.floaters.push({el:i,pos:new L(e.x,e.y,e.z),life:.9,max:.9,dx:(Math.random()-.5)*42})}clearFloaters(){for(const e of this.floaters)e.el.remove();this.floaters.length=0}updateFloaters(e,t){if(!this.floaters.length)return;const n=window.innerWidth,i=window.innerHeight,a=this._v;for(let r=this.floaters.length-1;r>=0;r--){const o=this.floaters[r];if(o.life-=e,o.life<=0){o.el.remove(),this.floaters.splice(r,1);continue}const c=1-o.life/o.max;if(a.copy(o.pos),a.y+=c*1.15,a.project(t),a.z>1){o.el.style.opacity="0";continue}const l=(a.x*.5+.5)*n+o.dx*c,h=(-a.y*.5+.5)*i,u=.72+Math.min(1,c*7)*.28+(o.life<.2?.12:0);o.el.style.transform=`translate(-50%, -50%) translate(${l.toFixed(1)}px, ${h.toFixed(1)}px) scale(${u.toFixed(3)})`,o.el.style.opacity=o.life<.25?String(Math.max(0,o.life/.25)):"1"}}hurtFlash(){const e=this.el.vignette;e.classList.remove("hurt"),e.offsetWidth,e.classList.add("hurt")}setLowHp(e){this.el.vignette.classList.toggle("low-hp",!!e)}updateHUD(){const e=this.game,t=e.state;if(!t)return;const n=e.maxHp(),i=e.maxStamina();this.el.level.textContent=String(t.level),this.el.barHp.style.width=`${Math.max(0,Math.min(100,t.hp/n*100))}%`,this.el.barSta.style.width=`${Math.max(0,Math.min(100,e.stamina/i*100))}%`,this.el.barHunger.style.width=`${Math.max(0,Math.min(100,t.hunger))}%`,this.el.txtHp.textContent=`${Math.ceil(Math.max(0,t.hp))} / ${Math.round(n)}`;const a=Ha.find(c=>(t.inv[c]||0)>0),r=Ha.reduce((c,l)=>c+(t.inv[l]||0),0),o=a?ri[a]:null;o?(this.el.quickHealIco.dataset.cur!==a&&(this.el.quickHealIco.dataset.cur=a,this.el.quickHealIco.innerHTML=Ue(a)),this.el.quickHealName.textContent=o.name,this.el.quickHealCount.textContent=String(r)):(this.el.quickHealName.textContent=D("ui.hud.noFood"),this.el.quickHealCount.textContent="0"),this.el.quickHeal.classList.toggle("empty",r<=0),this.el.tHeal.classList.toggle("empty",r<=0),this.el.quickBombCount.textContent=String(t.inv.firecracker||0),this.el.quickBomb.classList.toggle("empty",(t.inv.firecracker||0)<=0),this.el.tBomb.classList.toggle("empty",(t.inv.firecracker||0)<=0),this.el.tHeal.classList.toggle("empty",r<=0),this.setLowHp(t.hp/n<.28)}updateQuestCard(){const e=this.game.state;if(!e)return;const t=ki[e.quests.stage]||ki.q_talk,n=t.steps(e).map(c=>typeof c=="string"?{text:c,done:!1}:c),i=n.map(c=>`${c.done?1:0}:${c.text}`).join("|"),a=e.quests.amberOffered&&!e.quests.amberDone,r=a?`amber:${e.quests.amberFound}:${e.inv.amber}`:"off",o=`${e.quests.stage}|${i}|${r}`;o!==this.questSig&&(this.questSig=o,this.el.qTitle.textContent=t.title,this.el.qSteps.innerHTML=n.map(c=>`<div class="q-step${c.done?" done":""}">${this.esc(c.text)}</div>`).join(""),a?(this.el.qSide.classList.remove("hidden"),this.el.qSide.innerHTML=`${Ue("amber")}<span>${this.esc(wt("ui.hud.sideQuest",{n:Math.min(3,e.inv.amber)}))}</span>`):this.el.qSide.classList.add("hidden"))}updateBossBar(e){if(!e||e.dead||!e.aggro){this.el.bossBar.classList.add("hidden");return}this.el.bossBar.classList.remove("hidden"),this.el.bossName.textContent=e.def.name;const t=Math.max(0,Math.min(1,e.hp/e.maxHp));this.el.bossFill.style.width=`${(t*100).toFixed(1)}%`,this.el.bossHp.textContent=`${Math.ceil(Math.max(0,e.hp))} / ${e.maxHp}`}showBanner(e){e&&(this.el.rbName.textContent=e.name,this.el.rbSub.textContent=e.sub||"",this.el.banner.classList.add("show"),clearTimeout(this.bannerTimer),this.bannerTimer=setTimeout(()=>this.el.banner.classList.remove("show"),2900))}esc(e){return String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}renderMenu(e=!1){const t=this.game.state;if(!t)return;const n=Si.find(r=>r.id===this.menuTab)||Si[0];this.el.menuTitle.textContent=D(`ui.tabs.${n.id}.title`),this.el.menuSub.textContent=D(`ui.tabs.${n.id}.sub`),this.el.menuTabs.innerHTML=Si.map(r=>`<button class="tab-btn${r.id===n.id?" active":""}" data-tab="${r.id}">${Ue(r.icon)}<span>${this.esc(D(`ui.tabs.${r.id}.label`))}</span></button>`).join("");const i=e?this.el.menuBody.scrollTop:0;let a="";switch(n.id){case"eq":a=this.menuEquip(t);break;case"craft":a=this.menuCraft(t);break;case"skills":a=this.menuSkills(t);break;case"quests":a=this.menuQuests(t);break;case"journal":a=this.menuJournal(t);break;case"map":a=this.menuMap(t);break;default:a=this.menuMore(t);break}this.el.menuBody.innerHTML=a,this.el.menuBody.scrollTop=i,n.id==="map"&&this.drawBigMap(),this.padUIActive&&this.restorePadFocus()}menuEquip(e){const t=this.game,n=li[e.weapon]||li.kij,i=Math.round(n.dmg*(1+.12*(e.skills.sila||0))),a=Math.min(100,e.xp/No(e.level)*100);let r=`<div class="inv-summary">
      <div class="stat-pill">${Ue("star")}<span>${this.esc(D("ui.hud.level"))}</span><b>${e.level}</b></div>
      <div class="stat-pill">${Ue("attack")}<span>${this.esc(D("ui.hud.damage"))}</span><b>${i}</b></div>
      <div class="stat-pill">${Ue("heart")}<span>${this.esc(D("ui.hud.life"))}</span><b>${Math.ceil(Math.max(0,e.hp))}/${Math.round(t.maxHp())}</b></div>
      <div class="stat-pill">${Ue("camp")}<span>${this.esc(D("ui.hud.time"))}</span><b>${ix(e.playTime)}</b></div>
      <div class="xp-track" title="${this.esc(D("ui.hud.xp"))}"><i style="width:${a.toFixed(1)}%"></i></div>
    </div>`;const o=Lr.filter(d=>e.weapons[d]);r+=`<div class="sec-title">${Ue("attack")} ${this.esc(D("ui.hud.weapons"))} <span class="count">${o.length}/${Lr.length}</span></div><div class="item-list">`;for(const d of Lr){const f=li[d],g=!!e.weapons[d],x=e.weapon===d;r+=`<div class="item-card${x?" equipped":""}"${g?"":' style="opacity:.5"'}>
        <div class="item-ico">${Ue(g?d:"lock")}</div>
        <div class="item-main">
          <div class="item-name">${this.esc(f.name)} <span class="badge">${this.esc(wt("ui.hud.dmgBadge",{n:f.dmg}))}</span>${x?`<span class="badge amber">${this.esc(D("ui.hud.equipped"))}</span>`:""}</div>
          <div class="item-desc">${g?this.esc(f.desc):this.esc(D("ui.hud.craftWeaponHint"))}</div>
        </div>
        ${g&&!x?`<button class="btn-sm" data-equip="${d}">${this.esc(D("ui.hud.equip"))}</button>`:""}
      </div>`}r+="</div>";const c=Ha.filter(d=>(e.inv[d]||0)>0);if(r+=`<div class="sec-title">${Ue("heal")} ${this.esc(D("ui.hud.healFood"))} <span class="count">${c.length}</span></div>`,c.length){r+='<div class="item-list">';for(const d of c){const f=ri[d];r+=`<div class="item-card">
          <div class="item-ico">${Ue(d)}</div>
          <div class="item-main">
            <div class="item-name">${this.esc(f.name)} <span class="badge amber">×${e.inv[d]}</span></div>
            <div class="item-desc">${this.esc(f.desc)}</div>
          </div>
          <button class="btn-sm teal" data-use="${d}">${this.esc(D("ui.hud.use"))}</button>
        </div>`}r+="</div>"}else r+=`<div class="help-note">${this.esc(D("ui.hud.noFoodHint"))}</div>`;const l=zg.filter(d=>d!=="crystal"&&d!=="amber"&&d!=="relic"),h=l.filter(d=>(e.inv[d]||0)>0);if(r+=`<div class="sec-title">${Ue("scrap")} ${this.esc(D("ui.hud.materials"))} <span class="count">${h.length}/${l.length}</span></div>`,h.length){r+='<div class="mat-grid">';for(const d of h){const f=ri[d];r+=`<div class="mat-tile">
          <div class="mat-top"><span class="item-ico">${Ue(d)}</span><span class="mat-count">${e.inv[d]}</span></div>
          <div class="mat-name">${this.esc(f.name)}</div><div class="mat-desc">${this.esc(f.desc)}</div>
        </div>`}r+="</div>"}else r+=`<div class="help-note">${this.esc(D("ui.hud.emptyMats"))}</div>`;const u=["amber","relic","crystal"].filter(d=>(e.inv[d]||0)>0);if(u.length){r+=`<div class="sec-title">${Ue("star")} ${this.esc(D("ui.hud.special"))}</div><div class="mat-grid">`;for(const d of u){const f=ri[d];r+=`<div class="mat-tile">
          <div class="mat-top"><span class="item-ico">${Ue(d)}</span><span class="mat-count">${e.inv[d]}</span></div>
          <div class="mat-name">${this.esc(f.name)}</div><div class="mat-desc">${this.esc(f.desc)}</div>
        </div>`}r+="</div>"}return r}menuCraft(e){const t=this.game;let n=`<div class="help-note">${D("ui.craft.hint")}</div>`;for(const i of wh){const a=Fo(i),r=i.type==="weapon",o=r&&!!e.weapons[a],c=!o&&t.canCraft(i),l=Object.entries(i.need).map(([h,u])=>{const d=e.inv[h]||0;return`<span class="need ${d>=u?"ok":"miss"}">${Ue(h)} ${this.esc(ri[h].name)} ${d}/${u}</span>`}).join("");n+=`<div class="item-list one" style="margin-bottom:8px"><div class="item-card recipe">
        <div class="item-ico">${Ue(a)}</div>
        <div class="item-main">
          <div class="item-name">${this.esc(i.name)} <span class="badge ${r?"amber":"teal"}">${this.esc(D(r?"ui.craft.weapon":"ui.craft.item"))}</span></div>
          <div class="item-desc">${this.esc(i.desc)}</div>
          <div class="needs">${l}</div>
        </div>
        <div class="recipe-foot">
          <div class="recipe-status">${this.esc(D(o?"ui.craft.owned":c?"ui.craft.can":"ui.craft.missing"))}</div>
          <button class="btn-sm${r?"":" teal"}" data-craft="${i.id}" ${c?"":"disabled"}>${this.esc(D(o?"ui.craft.crafted":"ui.craft.craft"))}</button>
        </div>
      </div></div>`}return n}menuSkills(e){const t=e.skillPoints||0;let n=`<div class="skill-pts">${Ue("star")} ${this.esc(D("ui.skills.available"))} <b>${t}</b></div>`;for(const i of Sh){const a=e.skills[i.id]||0,r=a>=i.max,o=Array.from({length:i.max},(c,l)=>`<span class="pip${l<a?" on":""}"></span>`).join("");n+=`<div class="skill-card">
        <div class="item-ico">${Ue(i.icon)}</div>
        <div class="item-main">
          <div class="skill-name">${this.esc(i.name)} <span class="badge">${a}/${i.max}</span></div>
          <div class="skill-desc">${this.esc(i.desc)}</div>
          <div class="pips">${o}</div>
        </div>
        <button class="btn-sm teal" data-skill="${i.id}" ${t<=0||r?"disabled":""}>${this.esc(D(r?"ui.skills.max":"ui.skills.upgrade"))}</button>
      </div>`}return n+=`<div class="help-note" style="margin-top:4px">${D("ui.skills.pointsHint")}</div>`,n}questBlock(e,t,n,i,a){const r=i.map(o=>{const c=typeof o=="string"?{text:o,done:!1}:o;return`<div class="step-row${c.done?" done":""}"><span class="step-box">${Ue("check")}</span><span>${this.esc(c.text)}</span></div>`}).join("");return`<div class="quest-block ${t}">
      <div class="qb-kicker">${Ue(t==="side"?"amber":"quest")} ${this.esc(n)}</div>
      <div class="qb-title">${this.esc(e.title)}</div>
      <div class="qb-desc">${this.esc(e.desc)}</div>
      ${r}
    </div>`}menuQuests(e){const t=e.quests.stage,n=ki[t]||ki.q_talk;let i=this.questBlock(n,t==="q_done"?"done":"",D("ui.quests.main"),n.steps(e),n.desc);if(e.quests.amberOffered){const o=Ug.s_amber;i+=this.questBlock(o,e.quests.amberDone?"done":"side",D(e.quests.amberDone?"ui.quests.sideDone":"ui.quests.side"),o.steps(e),o.desc)}else i+=`<div class="help-note">${D("ui.quests.sideHint")}</div>`;const a=en.filter(o=>e.notes[o.id]).length,r=ci.filter(o=>e.campfires[o.id]).length;return i+=`<div class="sec-title">${Ue("map")} ${this.esc(D("ui.quests.progress"))}</div><div class="inv-summary">
      <div class="stat-pill">${Ue("note")}<span>${this.esc(D("ui.quests.notes"))}</span><b>${a}/${en.length}</b></div>
      <div class="stat-pill">${Ue("scrap")}<span>${this.esc(D("ui.quests.broken"))}</span><b>${e.stats.broken||0}</b></div>
      <div class="stat-pill">${Ue("attack")}<span>${this.esc(D("ui.quests.kills"))}</span><b>${e.stats.kills||0}</b></div>
      <div class="stat-pill">${Ue("camp")}<span>${this.esc(D("ui.quests.campfires"))}</span><b>${r}/${ci.length}</b></div>
    </div>`,i}menuJournal(e){const t=en.filter(i=>e.notes[i.id]).length;let n=`<div class="sec-title">${Ue("note")} ${this.esc(D("ui.journal.title"))} <span class="count">${t}/${en.length}</span></div>`;for(const i of en)e.notes[i.id]?n+=`<details class="jnote">
          <summary data-journal="${i.id}"><span class="item-ico">${Ue("note")}</span><span><span class="jtitle">${this.esc(i.title)}</span><br><span class="jplace">${this.esc(i.place)}</span></span></summary>
          <div class="jtext">${this.esc(i.text)}</div>
        </details>`:n+=`<div class="jnote locked"><div style="display:flex;align-items:center;gap:9px">
          <span class="item-ico">${Ue("lock")}</span>
          <span><span class="jtitle">${this.esc(D("ui.journal.locked"))}</span><br><span class="jplace">${this.esc(i.place)}</span></span>
        </div></div>`;return t||(n+=`<div class="help-note" style="margin-top:10px">${this.esc(D("ui.journal.hint"))}</div>`),n}menuMap(){const e=(t,n)=>`<span class="lg"><i style="background:${n}"></i>${this.esc(D(`ui.map.${t}`))}</span>`;return`<div class="map-wrap">
      <canvas id="big-map" width="600" height="600" aria-label="${this.esc(D("ui.map.aria"))}"></canvas>
      <div class="map-legend">
        ${e("player",gt.player)}
        ${e("towerOn",gt.towerOn)}
        ${e("towerOff",gt.towerOff)}
        ${e("camp",gt.campOn)}
        ${e("note",gt.note)}
        ${e("amber",gt.amber)}
        ${e("fishing",gt.fishing)}
        ${e("boss",gt.boss)}
      </div>
    </div>`}menuMore(e){const t=this.game,n=t.audio.muted,i=t.fullscreenActive(),a=!!t.landscapePreferred,r=Dg(),o=r.length?r[Math.floor((e.playTime||0)/50)%r.length]:"",c=performance.now()-t.restartArmedAt<4e3,l=e.savedAt?new Date(e.savedAt).toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"—",h=u=>this.esc(u);return`<div class="more-grid">
      <button class="more-btn" data-action="resume">${Ue("arrow")}<span>${h(D("ui.more.resume"))}<small>${h(D("ui.more.resumeSub"))}</small></span></button>
      <button class="more-btn" data-action="save">${Ue("check")}<span>${h(D("ui.more.save"))}<small>${h(D("ui.more.saveSub"))}</small></span></button>
      <button class="more-btn" data-action="help">${Ue("interact")}<span>${h(D("ui.more.help"))}<small>${h(D("ui.more.helpSub"))}</small></span></button>
      <button class="more-btn" data-action="sound">${Ue(n?"soundOff":"soundOn")}<span>${h(D(n?"ui.more.soundOff":"ui.more.soundOn"))}<small>${h(D("ui.more.soundSub"))}</small></span></button>
      <button class="more-btn${i?" active":""}" data-action="fullscreen">${Ue(i?"fullscreenExit":"fullscreen")}<span>${h(D(i?"ui.more.fullscreenOn":"ui.more.fullscreenOff"))}<small>${h(D("ui.more.fullscreenSub"))}</small></span></button>
      <button class="more-btn${a?" active":""}" data-action="landscape">${Ue("rotate")}<span>${h(D(a?"ui.more.landscapeOn":"ui.more.landscapeOff"))}<small>${h(D("ui.more.landscapeSub"))}</small></span></button>
      <button class="more-btn danger" data-action="restart">${Ue(c?"shield":"close")}<span>${h(D(c?"ui.more.restartConfirm":"ui.more.restart"))}<small>${h(D(c?"ui.more.restartConfirmSub":"ui.more.restartSub"))}</small></span></button>
    </div>
    <div class="more-lang">
      <div class="sec-title">${Ue("star")} ${h(D("ui.language.label"))}</div>
      <div class="lang-switch">${this.langButtonsHtml()}</div>
    </div>
    <div class="help-note" style="margin-top:12px">${h(D("ui.more.autoSaveInfo",{time:l}))}</div>
    <div class="help-note">${D("ui.more.tip",{tip:h(o)})}</div>
    <div class="credits">${D("ui.more.credits")}</div>`}onMenuClick(e){const t=this.game,n=e.target.closest("[data-set-lang]");if(n){t.setLanguage(n.getAttribute("data-set-lang"));return}const i=e.target.closest("[data-action]");if(i){const l=i.getAttribute("data-action");l==="resume"?this.closeMenu():l==="save"?(t.saveGame(!0),this.renderMenu(!0)):l==="help"?this.openHelp():l==="sound"?(t.toggleSound(),this.renderMenu(!0)):l==="fullscreen"?t.toggleFullscreen():l==="landscape"?t.toggleLandscape():l==="restart"&&(t.requestRestart(),this.renderMenu(!0));return}const a=e.target.closest("[data-equip]");if(a){t.equipWeapon(a.getAttribute("data-equip")),this.renderMenu(!0);return}const r=e.target.closest("[data-use]");if(r){t.useItem(r.getAttribute("data-use")),this.renderMenu(!0);return}const o=e.target.closest("[data-craft]");if(o){t.craft(o.getAttribute("data-craft")),this.renderMenu(!0);return}const c=e.target.closest("[data-skill]");if(c){t.upgradeSkill(c.getAttribute("data-skill")),this.renderMenu(!0);return}}closeMenu(){const e=this.game;this.el.menuOverlay.classList.add("hidden"),e.modal==="menu"&&(e.modal=null),e.audio.play("uiClose"),this.syncChrome()}openHelp(){const e=this.game,t=e.modal==="menu";this.helpReturn=e.modal,this.helpFromTitle=e.modal==="title"||!this.hudShown&&!t,t&&this.el.menuOverlay.classList.add("hidden"),e.modal="help",e.audio.play("uiOpen"),this.el.helpBody.innerHTML=this.helpHTML(),this.el.helpOverlay.classList.remove("hidden"),this.syncChrome(),this.padUIActive&&this.padEnsureFocus()}closeHelp(){const e=this.game,t=this.helpReturn;this.helpReturn=null,this.el.helpOverlay.classList.add("hidden"),e.audio.play("uiClose"),t==="title"?(e.modal="title",this.el.title.classList.remove("hidden")):t==="menu"?(e.modal="menu",this.el.menuOverlay.classList.remove("hidden")):e.modal=null,this.syncChrome(),this.padUIActive&&e.modal&&this.padEnsureFocus()}helpHTML(){const e=n=>this.esc(n),t=(n,i)=>`<div class="help-row"><span>${e(D(`ui.help.${n}`))}</span><span>${D(`ui.help.${i}`)}</span></div>`;return`<div class="help-cols three">
      <div class="help-col">
        <h4>${Ue("interact")} ${e(D("ui.help.touchTitle"))}</h4>
        ${t("move","touchMoveVal")}
        ${t("attack","touchAttackVal")}
        ${t("dodge","touchDodgeVal")}
        ${t("interact","touchInteractVal")}
        ${t("heal","touchHealVal")}
        ${t("bomb","touchBombVal")}
        ${t("camera","touchCameraVal")}
      </div>
      <div class="help-col">
        <h4>${Ue("attack")} ${e(D("ui.help.keyboardTitle"))}</h4>
        ${t("move","keyMoveVal")}
        ${t("attack","keyAttackVal")}
        ${t("dodge","keyDodgeVal")}
        ${t("interact","keyInteractVal")}
        ${t("heal","keyHealVal")}
        ${t("bomb","keyBombVal")}
        ${t("camera","keyCameraVal")}
        ${t("menuRow","keyMenuVal")}
      </div>
      <div class="help-col">
        <h4>${Ue("shield")} ${e(D("ui.help.padTitle"))}</h4>
        ${t("move","padMoveVal")}
        ${t("attack","padAttackVal")}
        ${t("dodge","padDodgeVal")}
        ${t("interact","padInteractVal")}
        ${t("heal","padHealVal")}
        ${t("bomb","padBombVal")}
        ${t("camera","padCameraVal")}
        ${t("menuRow","padMenuVal")}
      </div>
    </div>
    <div class="help-tip">${D("ui.help.tip")}</div>`}openCampfire(e){const t=this.game,n=t.state;if(!n)return;const i=o=>this.esc(o);this.campfireId=e.id,this.el.campTitle.textContent=e.name,this.el.campSub.textContent=D("ui.camp.sub");const a=ci.filter(o=>o.id!==e.id&&n.campfires[o.id]),r=a.length?a.map(o=>`<button class="camp-opt" data-camp="travel" data-id="${o.id}">
          <span class="item-ico">${Ue("camp")}</span>
          <span><b>${i(o.name)}</b><small>${i(hn(o.x,o.z)?.name||D("ui.camp.unknownRegion"))}</small></span>
          <span class="go">${Ue("arrow")}</span>
        </button>`).join(""):`<div class="help-note" style="margin:0">${i(D("ui.camp.noOthers"))}</div>`;this.el.campBody.innerHTML=`<div class="help-note">${D("ui.camp.restInfo")}</div>
      <div class="camp-list">
        <button class="camp-opt primary-opt" data-camp="rest" data-id="${e.id}">
          <span class="item-ico">${Ue("camp")}</span>
          <span><b>${i(D("ui.camp.rest"))}</b><small>${i(D("ui.camp.restSub"))}</small></span>
          <span class="go">${Ue("arrow")}</span>
        </button>
      </div>
      <div class="sec-title">${Ue("map")} ${i(D("ui.camp.travel"))}</div>
      <div class="camp-list">${r}</div>
      <div style="display:flex;justify-content:flex-end;margin-top:12px">
        <button class="btn ghost small" data-camp="close">${i(D("ui.camp.back"))}</button>
      </div>`,t.modal="campfire",t.audio.play("uiOpen"),this.el.campOverlay.classList.remove("hidden"),this.syncChrome(),this.padUIActive&&this.padEnsureFocus()}closeCampfire(){const e=this.game;this.el.campOverlay.classList.add("hidden"),e.modal==="campfire"&&(e.modal=null),e.audio.play("uiClose"),this.syncChrome()}openNote(e){const t=this.game;this.el.notePlace.textContent=e.place,this.el.noteTitle.textContent=e.title,this.el.noteText.textContent=e.text,t.modal="note",t.audio.play("uiOpen"),this.el.noteOverlay.classList.remove("hidden"),this.syncChrome(),this.padUIActive&&this.padEnsureFocus()}closeNote(){const e=this.game;this.el.noteOverlay.classList.add("hidden"),e.modal==="note"&&(e.modal=null),e.audio.play("uiClose"),this.syncChrome()}openDialogue(e,t,n=null){const i=this.game;this.dialog={name:e,lines:Array.isArray(t)?t.slice():[t],idx:0,onDone:n},this.el.dlgName.textContent=e,this.el.dlgAvatar.textContent=e.trim().charAt(0).toUpperCase(),i.modal="dialogue",i.audio.play("uiOpen"),this.el.dialogue.classList.remove("hidden"),this.renderDialogue(),this.syncChrome(),this.padUIActive&&this.padEnsureFocus()}renderDialogue(){const e=this.dialog;e&&(this.el.dlgText.textContent=e.lines[e.idx],this.el.dlgDots.innerHTML=e.lines.map((t,n)=>`<span class="dlg-dot${n===e.idx?" on":""}"></span>`).join(""),this.el.dlgNext.textContent=D(e.idx>=e.lines.length-1?"ui.dialogue.end":"ui.dialogue.next"))}advanceDialogue(){const e=this.dialog;if(!e)return;const t=this.game;if(t.audio.play("ui"),e.idx<e.lines.length-1){e.idx++,this.renderDialogue();return}this.el.dialogue.classList.add("hidden"),this.dialog=null,t.modal==="dialogue"&&(t.modal=null),this.syncChrome(),e.onDone&&e.onDone()}showDeath(e){const t=this.game;e&&(this.el.deathStats.textContent=e),t.modal="death",this.el.death.classList.remove("hidden"),this.syncChrome(),this.padUIActive&&this.padEnsureFocus()}hideDeath(){this.el.death.classList.add("hidden")}showEnding(e){const t=this.game;this.el.endingStats.innerHTML=e.map(n=>`<div class="ending-stat"><b>${this.esc(n.v)}</b><span>${this.esc(n.k)}</span></div>`).join(""),t.modal="ending",this.el.ending.classList.remove("hidden"),this.syncChrome(),this.padUIActive&&this.padEnsureFocus()}hideEnding(){this.el.ending.classList.add("hidden")}closeAllOverlays(){for(const e of[this.el.menuOverlay,this.el.campOverlay,this.el.noteOverlay,this.el.helpOverlay,this.el.death,this.el.ending])e.classList.add("hidden");this.el.dialogue.classList.add("hidden"),this.dialog=null,this.promptLabel=null,this.el.prompt.classList.add("hidden")}padKeyFor(e){if(!e)return null;if(e.id)return`#${e.id}`;const t=n=>window.CSS&&CSS.escape?CSS.escape(n):String(n).replace(/["\\]/g,"\\$&");for(const n of["data-tab","data-action","data-set-lang","data-equip","data-use","data-craft","data-skill","data-camp","data-journal"])if(e.hasAttribute(n)){let i=`${e.tagName.toLowerCase()}[${n}="${t(e.getAttribute(n))}"]`;return e.hasAttribute("data-id")&&(i+=`[data-id="${t(e.getAttribute("data-id"))}"]`),i}return null}padFindByKey(e){if(!e)return null;try{return document.querySelector(e)}catch{return null}}padRootAndSelector(){switch(this.game.modal){case"title":return{root:this.el.title,selector:"#btn-start, #btn-continue, #btn-howto, #btn-fullscreen-title, #btn-landscape-title, #title-lang .lang-btn",forceVisible:!0};case"menu":return{root:this.el.menuOverlay,selector:"#menu-close, #menu-tabs .tab-btn, #menu-body button:not([disabled]), #menu-body summary[data-journal]"};case"campfire":return{root:this.el.campOverlay,selector:"#campfire-close, #campfire-body [data-camp]"};case"note":return{root:this.el.noteOverlay,selector:"#note-close"};case"help":return{root:this.el.helpOverlay,selector:"#help-close"};case"dialogue":return{root:this.el.dialogue,selector:"#dlg-next"};case"death":return{root:this.el.death,selector:"#btn-respawn"};case"ending":return{root:this.el.ending,selector:"#btn-ending-continue"};default:return null}}padCandidates(){const e=this.padRootAndSelector();if(!e||!e.root)return[];if(!e.forceVisible&&e.root.classList.contains("hidden"))return[];const t=new Set,n=[];for(const i of e.root.querySelectorAll(e.selector)){if(t.has(i)||i.disabled||i.classList.contains("hidden")||i.closest(".hidden"))continue;const a=i.getBoundingClientRect();a.width<1||a.height<1||getComputedStyle(i).visibility==="hidden"||getComputedStyle(i).display==="none"||(t.add(i),n.push(i))}return n}padDefaultCandidate(e){const t=this.game.modal;if(t==="menu"){const n=this.el.menuTabs.querySelector(".tab-btn.active");if(n&&e.includes(n))return n}else if(t==="campfire"){const n=this.el.campBody.querySelector('[data-camp="rest"]');if(n&&e.includes(n))return n}else if(t==="title"){if(e.includes(this.el.btnStart))return this.el.btnStart;const n=document.getElementById("btn-continue");if(n&&e.includes(n))return n}return e[0]||null}clearPadFocus(){this.padFocusEl&&this.padFocusEl.classList.remove("pad-focus"),this.padFocusEl=null,this.padFocusKey=null}setPadFocus(e){if(this.padFocusEl&&this.padFocusEl!==e&&this.padFocusEl.classList.remove("pad-focus"),this.padFocusEl=e||null,this.padFocusKey=e?this.padKeyFor(e):null,!!e){e.classList.add("pad-focus");try{e.scrollIntoView({block:"nearest",inline:"nearest"})}catch{}}}restorePadFocus(){if(!this.padUIActive)return;const e=this.padCandidates();if(!e.length){this.clearPadFocus();return}let t=this.padFocusEl&&e.includes(this.padFocusEl)?this.padFocusEl:null;if(!t&&this.padFocusKey){const n=this.padFindByKey(this.padFocusKey);n&&e.includes(n)&&(t=n)}t||(t=this.padDefaultCandidate(e)),t?this.setPadFocus(t):this.clearPadFocus()}padEnsureFocus(){this.padUIActive=!0,this.restorePadFocus()}padFindNext(e,t,n){const i=t.getBoundingClientRect();if(i.width<1&&i.height<1)return null;const a=(i.left+i.right)/2,r=(i.top+i.bottom)/2;let o=null,c=1/0,l=null,h=1/0;for(const u of e){if(u===t)continue;const d=u.getBoundingClientRect();if(d.width<1||d.height<1)continue;const f=(d.left+d.right)/2,g=(d.top+d.bottom)/2,x=f-a,m=g-r;let p=0,_=0,b=0;if(n==="left"){if(x>=-4)continue;p=-x,_=Math.abs(m),b=Math.min(i.bottom,d.bottom)-Math.max(i.top,d.top)}else if(n==="right"){if(x<=4)continue;p=x,_=Math.abs(m),b=Math.min(i.bottom,d.bottom)-Math.max(i.top,d.top)}else if(n==="up"){if(m>=-4)continue;p=-m,_=Math.abs(x),b=Math.min(i.right,d.right)-Math.max(i.left,d.left)}else if(n==="down"){if(m<=4)continue;p=m,_=Math.abs(x),b=Math.min(i.right,d.right)-Math.max(i.left,d.left)}else continue;if(b>0){const v=p+_*.45;v<c&&(c=v,o=u)}else if(_<=p*1.2){const v=p+_*1.6;v<h&&(h=v,l=u)}}return o||l}padMenuNav(e,t,n){const i=t.filter(l=>l.closest("#menu-tabs")),a=t.filter(l=>l.closest("#menu-body")),r=this.el.menuClose&&t.includes(this.el.menuClose)?this.el.menuClose:null,o=i.find(l=>l.getAttribute("data-tab")===this.menuTab)||i[0]||null;if(!n){const l=this.padDefaultCandidate(t);return l&&this.setPadFocus(l),!0}if(i.includes(n)){if(e==="up")r&&this.setPadFocus(r);else if(e==="down")a.length&&this.setPadFocus(a[0]);else{const l=this.padFindNext(i,n,e);l&&this.setPadFocus(l)}return!0}if(a.includes(n)){const l=this.padFindNext(a,n,e);return l?(this.setPadFocus(l),!0):(e==="up"&&o&&this.setPadFocus(o),!0)}if(n===r)return e==="down"?o&&this.setPadFocus(o):(e==="left"||e==="right")&&i.length&&this.setPadFocus(o||i[0]),!0;const c=this.padFindNext(t,n,e);return c&&this.setPadFocus(c),!0}padNav(e){this.padUIActive=!0;const t=this.padCandidates();if(!t.length){this.clearPadFocus();return}let n=this.padFocusEl&&t.includes(this.padFocusEl)?this.padFocusEl:null;if(!n&&this.padFocusKey){const a=this.padFindByKey(this.padFocusKey);a&&t.includes(a)&&(n=a)}if(!n){const a=this.padDefaultCandidate(t);a&&this.setPadFocus(a);return}if(this.padFocusEl!==n&&this.setPadFocus(n),this.game.modal==="menu"){this.padMenuNav(e,t,n);return}const i=this.padFindNext(t,n,e);i&&this.setPadFocus(i)}padActivate(){this.padUIActive=!0;const e=this.game.modal;if(!e)return;const t=this.padCandidates();if(!t.length)return;let n=this.padFocusEl&&t.includes(this.padFocusEl)?this.padFocusEl:null;if(!n&&this.padFocusKey){const i=this.padFindByKey(this.padFocusKey);i&&t.includes(i)&&(n=i)}n||(n=this.padDefaultCandidate(t)),n&&(this.padFocusEl!==n&&this.setPadFocus(n),n.click(),this.game.modal===e&&(this.padCandidates().includes(this.padFocusEl)||this.restorePadFocus()))}padCycleTab(e){if(this.game.modal!=="menu")return;this.padUIActive=!0;const t=Si.findIndex(i=>i.id===this.menuTab),n=Si[(t+e+Si.length)%Si.length];n&&(this.menuTab=n.id,this.clearPadFocus(),this.padFocusKey=this.padKeyFor(this.el.menuTabs.querySelector(`[data-tab="${n.id}"]`)||null)||`button[data-tab="${n.id}"]`,this.game.audio.play("ui"),this.renderMenu())}padScrollTarget(){switch(this.game.modal){case"menu":return this.el.menuBody;case"campfire":return this.el.campBody;case"help":return this.el.helpBody;case"note":return this.el.noteOverlay.querySelector(".note-paper");case"title":return this.el.title;default:return null}}padScroll(e,t,n){const i=this.padScrollTarget();if(!i)return;const a=Math.max(0,i.scrollHeight-i.clientHeight);a>0&&Math.abs(t)>.02&&(i.scrollTop=Math.max(0,Math.min(a,i.scrollTop+t*760*n)));const r=Math.max(0,i.scrollWidth-i.clientWidth);r>0&&Math.abs(e)>.02&&(i.scrollLeft=Math.max(0,Math.min(r,i.scrollLeft+e*680*n)))}ensureBaseMap(){if(this.baseMap)return this.baseMap;const e=192,t=document.createElement("canvas");t.width=e,t.height=e;const n=t.getContext("2d"),i=n.createImageData(e,e),a=i.data,r=new me,o=ss;for(let l=0;l<e;l++){const h=((l+.5)/e*2-1)*o;for(let u=0;u<e;u++){const d=((u+.5)/e*2-1)*o,f=le(d,h);let g,x,m;if(f<.34){const _=Math.min(1,Math.max(0,(.34-f)/3.2)),b=.5+.5*Math.sin(d*.11+h*.07);g=24+(1-_)*52+b*5,x=88+(1-_)*66+b*7,m=102+(1-_)*52+b*7}else{Ah(d,h,f,r);const _=.9+Math.min(.24,(f-.3)*.032);g=Math.min(255,r.r*255*1.08*_),x=Math.min(255,r.g*255*1.08*_),m=Math.min(255,r.b*255*1.08*_)}const p=(l*e+u)*4;a[p]=g,a[p+1]=x,a[p+2]=m,a[p+3]=255}}n.putImageData(i,0,0);const c=l=>(l+o)/(2*o)*e;n.lineCap="round",n.lineJoin="round";for(const l of this.pathSamples)n.beginPath(),l.samples.forEach((h,u)=>{const d=c(h.x),f=c(h.z);u===0?n.moveTo(d,f):n.lineTo(d,f)}),n.strokeStyle=l.kind==="asphalt"?"rgba(92,98,94,0.92)":l.kind==="sand"?"rgba(240,211,156,0.9)":"rgba(201,163,108,0.92)",n.lineWidth=Math.max(1.5,l.width/(2*o)*e*1.05),n.stroke();return this.baseMap=t,t}mapPos(e,t,n){const i=ss;return[(e+i)/(2*i)*n,(t+i)/(2*i)*n]}drawDot(e,t,n,i,a,r=!1){e.beginPath(),e.arc(t,n,i,0,Math.PI*2),e.fillStyle=a,e.fill(),r&&(e.lineWidth=1.6,e.strokeStyle="rgba(8,21,25,0.85)",e.stroke())}drawArrow(e,t,n,i,a,r){const o=Math.sin(i),c=Math.cos(i),l=-c,h=o;e.beginPath(),e.moveTo(t+o*a,n+c*a),e.lineTo(t-o*a*.62+l*a*.58,n-c*a*.62+h*a*.58),e.lineTo(t-o*a*.28,n-c*a*.28),e.lineTo(t-o*a*.62-l*a*.58,n-c*a*.62-h*a*.58),e.closePath(),e.fillStyle=r,e.fill(),e.lineWidth=Math.max(1.2,a*.16),e.strokeStyle="rgba(8,21,25,0.9)",e.stroke()}mapLabel(e,t,n,i,a=13,r="#fff3dc",o=800){e.font=`${o} ${a}px Manrope, system-ui, sans-serif`,e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=3.5,e.strokeStyle="rgba(6,18,22,0.82)",e.strokeText(t,n,i),e.fillStyle=r,e.fillText(t,n,i)}drawBigMap(){const e=document.getElementById("big-map"),t=this.game,n=t.state;if(!e||!n)return;const i=e.getContext("2d"),a=e.width;i.clearRect(0,0,a,a),i.imageSmoothingEnabled=!0,i.drawImage(this.ensureBaseMap(),0,0,a,a),i.textBaseline="middle";const r=t.world?.mapData?.buildings||[];for(const h of r){const[u,d]=this.mapPos(h.x,h.z,a),f=h.w/(2*ss)*a,g=h.d/(2*ss)*a;i.fillStyle="rgba(46,52,54,0.68)",i.fillRect(u-f/2,d-g/2,f,g),i.lineWidth=1.5,i.strokeStyle="rgba(255,236,200,0.45)",i.strokeRect(u-f/2,d-g/2,f,g)}if(t.world){const[h,u]=this.mapPos(Wt.x,Wt.z,a),d=Wt.r/(2*ss)*a;i.beginPath(),i.arc(h,u,d,0,Math.PI*2),t.world.barrierActive?(i.fillStyle="rgba(255,150,70,0.2)",i.fill(),i.setLineDash([7,5]),i.lineWidth=2.2,i.strokeStyle="rgba(255,178,74,0.9)",i.stroke(),i.setLineDash([])):(i.lineWidth=2,i.strokeStyle="rgba(88,240,226,0.55)",i.stroke())}for(const h of ci){const u=!!n.campfires[h.id],[d,f]=this.mapPos(h.x,h.z,a);this.drawDot(i,d,f,u?7:5,u?gt.campOn:gt.campOff,!0),u&&(i.beginPath(),i.arc(d,f,11.5,0,Math.PI*2),i.lineWidth=1.5,i.strokeStyle="rgba(255,154,74,0.45)",i.stroke())}if(t.world)for(const h of t.world.fishing){const[u,d]=this.mapPos(h.x,h.z,a);i.beginPath(),i.arc(u,d,6,0,Math.PI*2),i.lineWidth=2,i.strokeStyle=gt.fishing,i.stroke()}if(n.quests.amberOffered&&!n.quests.amberDone&&t.world)for(const h of Uo){const u=t.world.props.find(g=>g.kind==="amber"&&Math.abs(g.x-h.x)<.1&&Math.abs(g.z-h.z)<.1);if(u&&n.brokenProps[u.id])continue;const[d,f]=this.mapPos(h.x,h.z,a);i.save(),i.translate(d,f),i.rotate(Math.PI/4),i.fillStyle=gt.amber,i.fillRect(-4.2,-4.2,8.4,8.4),i.lineWidth=1.4,i.strokeStyle="rgba(8,21,25,0.85)",i.strokeRect(-4.2,-4.2,8.4,8.4),i.restore()}for(const h of Ln){const u=!!n.towers[h.id],[d,f]=this.mapPos(h.x,h.z,a),g=u?gt.towerOn:gt.towerOff;i.beginPath(),i.arc(d,f,u?11:8.5,0,Math.PI*2),i.fillStyle=u?"rgba(88,240,226,0.22)":"rgba(255,178,74,0.14)",i.fill(),this.drawDot(i,d,f,6,g,!0),i.beginPath(),i.moveTo(d,f-14),i.lineTo(d,f-5),i.lineWidth=2.2,i.strokeStyle=g,i.stroke(),this.mapLabel(i,h.name,d,f+19,12.5,u?"#a8fff4":"#ffe1b5")}for(const h of en){if(n.notes[h.id])continue;const[u,d]=this.mapPos(h.x,h.z,a);i.save(),i.translate(u,d),i.rotate(Math.PI/4),i.fillStyle=gt.note,i.fillRect(-4.6,-4.6,9.2,9.2),i.lineWidth=1.5,i.strokeStyle="rgba(8,21,25,0.85)",i.strokeRect(-4.6,-4.6,9.2,9.2),i.restore()}this.mapLabel(i,D("ui.map.labelTemple"),...this.mapPos(Wt.x,Wt.z+16,a),12.5,"#ffe9c4",800),this.mapLabel(i,D("ui.map.labelCamp"),...this.mapPos(0,45.2,a).map((h,u)=>h+(u===1?-34:0)),12,"#ffe9c4",800),this.mapLabel(i,D("ui.map.labelCity"),...this.mapPos(43,35,a),12,"#ffe9c4",800),this.mapLabel(i,D("ui.map.labelForest"),...this.mapPos(-48,54,a),12,"#ffe9c4",800),this.mapLabel(i,D("ui.map.labelMarsh"),...this.mapPos(-4,-62,a),12,"#ffe9c4",800),this.mapLabel(i,D("ui.map.labelBeach"),...this.mapPos(4,78,a),12,"#ffe9c4",800);const o=t.enemies?.find(h=>h.isBoss&&!h.dead);if(o){const[h,u]=this.mapPos(o.x,o.z,a);this.drawDot(i,h,u,8,gt.boss,!0),i.beginPath(),i.arc(h,u,13,0,Math.PI*2),i.lineWidth=1.8,i.strokeStyle="rgba(255,90,74,0.6)",i.stroke(),this.mapLabel(i,D("ui.map.bossLabel"),h,u-21,12,"#ffb3a9")}const[c,l]=this.mapPos(t.player.x,t.player.z,a);i.beginPath(),i.arc(c,l,13,0,Math.PI*2),i.fillStyle="rgba(255,243,220,0.16)",i.fill(),this.drawArrow(i,c,l,t.player.facing,11,gt.player),i.beginPath(),i.arc(a-34,34,18,0,Math.PI*2),i.fillStyle="rgba(8,21,25,0.65)",i.fill(),this.mapLabel(i,D("ui.map.north"),a-34,35,16,"#ffd28a",800),i.lineWidth=3,i.strokeStyle="rgba(255,220,160,0.25)",i.strokeRect(1.5,1.5,a-3,a-3)}drawMinimap(e){if(this.minimapAcc+=e,this.minimapAcc<.1)return;this.minimapAcc=0;const t=this.game,n=t.state;if(!n||!t.player)return;const i=this.el.minimap,a=this.el.miniCtx,r=i.width,o=r/2,c=this.ensureBaseMap(),l=ss,h=c.width,u=84,d=t.player.x,f=t.player.z,g=d-u/2,x=f-u/2,m=r/u;a.save(),a.clearRect(0,0,r,r),a.beginPath(),a.arc(o,o,o-2,0,Math.PI*2),a.clip(),a.fillStyle="#12313a",a.fillRect(0,0,r,r);const p=Math.max(0,(g+l)/(2*l)*h),_=Math.max(0,(x+l)/(2*l)*h),b=Math.min(h,(g+u+l)/(2*l)*h),v=Math.min(h,(x+u+l)/(2*l)*h);if(b>p&&v>_){const C=p/h*2*l-l,M=_/h*2*l-l,w=b/h*2*l-l,R=v/h*2*l-l;a.imageSmoothingEnabled=!0,a.drawImage(c,p,_,b-p,v-_,(C-g)*m,(M-x)*m,(w-C)*m,(R-M)*m)}const T=(C,M)=>[o+(C-d)*m,o+(M-f)*m],E=(C,M,w,R,I=!1)=>{C<-w||M<-w||C>r+w||M>r+w||(a.beginPath(),a.arc(C,M,w,0,Math.PI*2),a.fillStyle=R,a.fill(),I&&(a.lineWidth=1.6,a.strokeStyle="rgba(8,21,25,0.85)",a.stroke()))},P=(C,M,w,R)=>{const I=C-o,O=M-o,G=Math.hypot(I,O),W=o-11;if(G<=W){E(C,M,w,R,!0);return}const q=W/G;a.beginPath(),a.arc(o+I*q,o+O*q,w*.8,0,Math.PI*2),a.globalAlpha=.75,a.fillStyle=R,a.fill(),a.globalAlpha=1,a.lineWidth=1.4,a.strokeStyle="rgba(8,21,25,0.8)",a.stroke()};if(t.world)for(const C of t.world.fishing){const[M,w]=T(C.x,C.z);Math.hypot(M-o,w-o)<o-8&&(a.beginPath(),a.arc(M,w,6.5,0,Math.PI*2),a.lineWidth=2.2,a.strokeStyle=gt.fishing,a.stroke())}if(n.quests.amberOffered&&!n.quests.amberDone&&t.world)for(const C of Uo){const M=t.world.props.find(I=>I.kind==="amber"&&Math.abs(I.x-C.x)<.1&&Math.abs(I.z-C.z)<.1);if(M&&n.brokenProps[M.id])continue;const[w,R]=T(C.x,C.z);Math.hypot(w-o,R-o)<o-10&&E(w,R,4.5,gt.amber,!0)}for(const C of en){if(n.notes[C.id])continue;const[M,w]=T(C.x,C.z);Math.hypot(M-o,w-o)<o-10&&(a.save(),a.translate(M,w),a.rotate(Math.PI/4),a.fillStyle=gt.note,a.fillRect(-4,-4,8,8),a.lineWidth=1.5,a.strokeStyle="rgba(8,21,25,0.85)",a.strokeRect(-4,-4,8,8),a.restore())}for(const C of ci){const M=!!n.campfires[C.id],[w,R]=T(C.x,C.z);M?P(w,R,6.2,gt.campOn):Math.hypot(w-o,R-o)<o-10&&E(w,R,4.2,gt.campOff,!0)}for(const C of Ln){const[M,w]=T(C.x,C.z);P(M,w,6.6,n.towers[C.id]?gt.towerOn:gt.towerOff)}for(const C of t.enemies||[]){if(C.dead)continue;const[M,w]=T(C.x,C.z);Math.hypot(M-o,w-o)>o-8||(C.isBoss?(E(M,w,7.5,gt.boss,!0),a.beginPath(),a.arc(M,w,12,0,Math.PI*2),a.lineWidth=2,a.strokeStyle="rgba(255,90,74,0.6)",a.stroke()):(C.aggro||Math.hypot(C.x-d,C.z-f)<22)&&E(M,w,C.def.scale>1.2?5:3.6,C.aggro?"#ff6b5e":"rgba(255,140,120,0.65)"))}a.beginPath(),a.arc(o,o,14,0,Math.PI*2),a.fillStyle="rgba(255,243,220,0.14)",a.fill(),this.drawArrow(a,o,o,t.player.facing,11,gt.player),a.restore(),a.beginPath(),a.arc(o,o,o-3,0,Math.PI*2),a.lineWidth=3,a.strokeStyle="rgba(255,220,160,0.3)",a.stroke(),a.font="800 15px Manrope, system-ui, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillStyle="rgba(255,243,220,0.85)",a.fillText(D("ui.map.north"),o,17)}}class ax{constructor(){this.ctx=null,this.muted=!1,this.started=!1,this.nextNote=0,this.noteIndex=0,this.timer=null,this.intensity=0,this.musicTimer=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(e){try{this.ctx=new e}catch{return}this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.85,this.master.connect(this.ctx.destination),this.sfxBus=this.ctx.createGain(),this.sfxBus.gain.value=.62,this.sfxBus.connect(this.master),this.musicBus=this.ctx.createGain(),this.musicBus.gain.value=.3,this.musicBus.connect(this.master),this.ambBus=this.ctx.createGain(),this.ambBus.gain.value=.2,this.ambBus.connect(this.master),this.startAmbience(),this.startMusic(),this.ctx.resume().catch(()=>{})}}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:.85,this.ctx.currentTime,.08)}noiseBuffer(e=1.2){const t=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);let a=0;for(let r=0;r<t;r++){const o=Math.random()*2-1;a=(a+.04*o)/1.04,i[r]=a*3.2+o*.18}return n}startAmbience(){const e=this.ctx,t=e.createBufferSource();t.buffer=this.noiseBuffer(4),t.loop=!0;const n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=480;const i=e.createGain();i.gain.value=.16;const a=e.createOscillator();a.frequency.value=.09;const r=e.createGain();r.gain.value=.09,a.connect(r).connect(i.gain),t.connect(n).connect(i).connect(this.ambBus),t.start(),a.start(),[110,164.81,220,277.18].forEach((c,l)=>{const h=e.createOscillator();h.type=l%2?"triangle":"sawtooth",h.frequency.value=c,h.detune.value=(l-1.5)*5;const u=e.createBiquadFilter();u.type="lowpass",u.frequency.value=340+l*60,u.Q.value=.7;const d=e.createGain();d.gain.value=.055/(1+l*.28);const f=e.createOscillator();f.frequency.value=.05+l*.017;const g=e.createGain();g.gain.value=.022,f.connect(g).connect(d.gain),f.start(),h.connect(u).connect(d).connect(this.musicBus),h.start()})}startMusic(){const e=[0,3,5,7,10,12,15,12,10,7,5,3],t=[220,196,261.63,174.61];this.noteIndex=0,this.nextNote=this.ctx.currentTime+1.2;const n=()=>{if(this.ctx)for(;this.nextNote<this.ctx.currentTime+.8;){const i=Math.floor(this.noteIndex/6)%t.length,a=this.noteIndex%6,r=t[i],o=e[(this.noteIndex*5+i*2)%e.length];(a!==3||i%2===0)&&this.pluck(r*Math.pow(2,o/12),this.nextNote,.085+this.intensity*.025),this.noteIndex%12===0&&this.pluck(r*.5,this.nextNote,.11,2.4),this.nextNote+=.68-this.intensity*.08,this.noteIndex++}};this.timer=setInterval(n,180)}pluck(e,t,n=.1,i=1.4){const a=this.ctx,r=a.createOscillator(),o=a.createOscillator(),c=a.createGain(),l=a.createBiquadFilter();r.type="triangle",o.type="sine",r.frequency.value=e,o.frequency.value=e*2.002,l.type="lowpass",l.frequency.setValueAtTime(1800,t),l.frequency.exponentialRampToValueAtTime(420,t+i),c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(n,t+.015),c.gain.exponentialRampToValueAtTime(1e-4,t+i),r.connect(l),o.connect(l),l.connect(c).connect(this.musicBus),r.start(t),o.start(t),r.stop(t+i+.05),o.stop(t+i+.05)}tone(e,t,{type:n="sine",vol:i=.3,when:a=0,slide:r=null,attack:o=.005,bus:c=null}={}){if(!this.ctx)return;const l=this.ctx,h=l.currentTime+a,u=l.createOscillator(),d=l.createGain();u.type=n,u.frequency.setValueAtTime(e,h),r&&u.frequency.exponentialRampToValueAtTime(Math.max(20,r),h+t),d.gain.setValueAtTime(1e-4,h),d.gain.exponentialRampToValueAtTime(i,h+o),d.gain.exponentialRampToValueAtTime(1e-4,h+t),u.connect(d).connect(c||this.sfxBus),u.start(h),u.stop(h+t+.03)}noise(e,{freq:t=900,q:n=.8,vol:i=.35,type:a="bandpass",when:r=0,slide:o=null}={}){if(!this.ctx)return;const c=this.ctx,l=c.currentTime+r,h=c.createBufferSource();h.buffer=this.noiseBuffer(Math.max(.2,e+.1));const u=c.createBiquadFilter();u.type=a,u.frequency.setValueAtTime(t,l),o&&u.frequency.exponentialRampToValueAtTime(o,l+e),u.Q.value=n;const d=c.createGain();d.gain.setValueAtTime(i,l),d.gain.exponentialRampToValueAtTime(1e-4,l+e),h.connect(u).connect(d).connect(this.sfxBus),h.start(l),h.stop(l+e+.05)}play(e,t={}){if(!this.ctx||this.muted)return;const n=this.ctx;switch(n.state==="suspended"&&n.resume().catch(()=>{}),e){case"ui":this.tone(620,.06,{type:"triangle",vol:.12});break;case"uiOpen":this.tone(392,.1,{type:"triangle",vol:.13}),this.tone(587,.12,{type:"triangle",vol:.1,when:.05});break;case"uiClose":this.tone(440,.09,{type:"triangle",vol:.11,slide:300});break;case"swing":this.noise(.16,{freq:1500,slide:500,q:1.1,vol:.22+(t.power||0)*.1});break;case"hit":this.tone(150,.11,{type:"square",vol:.24,slide:62}),this.noise(.1,{freq:700,q:.6,vol:.3});break;case"break":this.noise(.3,{freq:950,slide:240,q:.5,vol:.42,type:"lowpass"}),this.tone(110,.22,{type:"sawtooth",vol:.16,slide:45});break;case"breakBig":this.noise(.55,{freq:500,slide:110,q:.4,vol:.55,type:"lowpass"}),this.tone(82,.45,{type:"sawtooth",vol:.25,slide:30});break;case"pickup":this.tone(880+(t.pitch||0)*70,.08,{type:"triangle",vol:.13,slide:1320+(t.pitch||0)*70});break;case"hurt":this.tone(220,.22,{type:"sawtooth",vol:.25,slide:88}),this.noise(.16,{freq:350,q:.7,vol:.2,type:"lowpass"});break;case"dodge":this.noise(.22,{freq:600,slide:1900,q:.9,vol:.22});break;case"heal":this.tone(523,.2,{type:"sine",vol:.18}),this.tone(659,.24,{type:"sine",vol:.15,when:.08}),this.tone(784,.3,{type:"sine",vol:.13,when:.16});break;case"levelup":[392,523.25,659.25,783.99,1046.5].forEach((i,a)=>this.tone(i,.42,{type:"triangle",vol:.2,when:a*.09})),this.noise(.7,{freq:3200,q:.5,vol:.06,when:.1});break;case"quest":[523.25,659.25,783.99].forEach((i,a)=>this.tone(i,.55,{type:"sine",vol:.16,when:a*.12}));break;case"explosion":this.noise(.65,{freq:380,slide:60,q:.4,vol:.65,type:"lowpass"}),this.tone(70,.5,{type:"sine",vol:.5,slide:28});break;case"zombie":this.tone(105+Math.random()*22,.55,{type:"sawtooth",vol:.1,slide:74,attack:.12}),this.noise(.5,{freq:240,q:1.7,vol:.09,type:"bandpass"});break;case"roar":this.tone(72,1.1,{type:"sawtooth",vol:.36,slide:42,attack:.1}),this.tone(108,1,{type:"square",vol:.16,slide:56,attack:.14}),this.noise(1,{freq:260,q:.7,vol:.3,type:"lowpass"});break;case"tower":[261.63,329.63,392,523.25,659.25].forEach((i,a)=>this.tone(i,1.2,{type:"triangle",vol:.18,when:a*.13})),this.noise(.9,{freq:1800,q:.4,vol:.08,when:.2});break;case"campfire":this.noise(.6,{freq:700,slide:1600,q:.5,vol:.24});break;case"hurtPlayer":this.tone(180,.25,{type:"square",vol:.22,slide:70}),this.noise(.18,{freq:420,q:.6,vol:.24,type:"lowpass"});break;case"barrier":this.tone(90,.5,{type:"sawtooth",vol:.22,slide:150}),this.tone(300,.4,{type:"sine",vol:.12,slide:180,when:.1});break;case"splash":this.noise(.35,{freq:1200,slide:600,q:.5,vol:.18});break;default:this.tone(500,.08,{type:"triangle",vol:.12})}}}const Cc="wyspa_swit_muted_v1",Rc="wyspa_swit_landscape_v1",Fr=2,rx=10,ox=new L(0,1,0),Pc=s=>{const e=Math.max(0,Math.floor(s||0)),t=Math.floor(e/60);return`${String(t).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`},as=(s,e)=>{let t=(s-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t},Or=()=>new Promise(s=>requestAnimationFrame(()=>s())),os=Math.PI/4,Li=Math.atan(Math.SQRT1_2),Br=Math.sin(os)*Math.cos(Li),Hr=Math.sin(Li),Vr=Math.cos(os)*Math.cos(Li),Xn=120,Ia=.62,Da=1.65,lx=[{x:2,z:27,r:13,count:5,types:["shambler","shambler","runner","shambler","runner"]},{x:46,z:16,r:13,count:7,types:["shambler","runner","spitter","brute","shambler","runner","spitter"]},{x:-44,z:37,r:11,count:6,types:["shambler","runner","brute","runner","shambler","spitter"]},{x:-15,z:-37,r:15,count:7,types:["shambler","spitter","brute","runner","shambler","spitter","brute"]},{x:9,z:65,r:11,count:4,types:["shambler","runner","spitter","shambler"]},{x:-12,z:8,r:11,count:3,types:["shambler","runner","shambler"]}],kc={chest_forest:{cloth:2,canned:1,wood:2},chest_beach:{cloth:2,apteczka:1,relic:1},chest_city:{electronics:2,scrap:3,crystal:1},chest_bog:{crystal:1,relic:1,cloth:1}},cx={crate:11565637,barrel:11039811,fence:11039811,table:11039811,chair:11039811,mailbox:10134955,trash:7899019,sign:11565637,vending:6272708,tv:5333866,computer:5333866,car:7310744,grave:11182734,bush:8365391,mushroom:15181165,amber:16757310,crystal:8056031,totem:9071184,chest:14065994};class hx{constructor(){this.audio=new ax;try{this.audio.muted=localStorage.getItem(Cc)==="1"}catch{}this.input={joyX:0,joyY:0,joyActive:!1,touchAttack:!1},this.modal="loading",this.state=null,this.world=null,this.ui=null,this.scene=null,this.camera=null,this.renderer=null,this.playerModel=null,this.weaponMesh=null,this.enemies=[],this.projectiles=[],this.effects=[],this.telegraphs=[],this.particles=[],this.particleMats=new Map,this.orbMats=new Map,this.player={x:0,z:49.2,y:0,facing:Math.PI,radius:.42,walk:0,moving:!1,invuln:0,dodgeT:0,dodgeDur:.28,dodgeX:0,dodgeZ:0},this.stamina=100,this.staminaDelay=0,this.cam={yaw:os,pitch:Li,zoom:1,shake:0,tx:0,ty:0,tz:0,ready:!1},this._viewH=0,this._viewA=0,this._viewCur=null,this.keys=new Set,this.pad=null,this.padPrev=[],this.padNavDir=null,this.padNavNext=0,this.padPrevModal=!1,this.padConnected=!1,this._nativeFullscreen=!0,this.landscapePreferred=!1;try{this.landscapePreferred=localStorage.getItem(Rc)==="1"}catch{}this.dragId=null,this.dragMoved=0,this.dragX=0,this.dragY=0,this.dragButton=0,this.mouseAttackHeld=!1,this.lastPointerType="mouse",this.time=0,this.lastAttack=-10,this.attackAnim=0,this.attackDur=.3,this.swingDir=1,this.bombCd=0,this.healMsgCd=0,this.dodgeMsgCd=0,this.hungerWarned=!1,this.restartArmedAt=-99999,this.endTimer=-1,this.prompt=null,this.currentRegion=null,this.regionTarget=null,this.regionTimer=0,this.hudAcc=0,this.saveAcc=0,this.lastT=0,this.lowPower=!1,this._v=new L,this.onKeyDown=this.onKeyDown.bind(this),this.onKeyUp=this.onKeyUp.bind(this),this.onResize=this.onResize.bind(this),this.onBlur=this.onBlur.bind(this)}async boot(){this.canvas=document.getElementById("scene"),this.ui=new sx(this),this.ui.setSoundIcon(this.audio.muted),this.ui.setLoadingText(D("ui.loading.wake"));const e=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);this.lowPower=e||window.innerWidth<=820||(navigator.hardwareConcurrency||8)<=4,await Or();let t;try{t=new Sg({canvas:this.canvas,antialias:!this.lowPower,powerPreference:"high-performance"})}catch(i){throw this.ui.setLoadingText(D("ui.loading.noWebgl")),i}this.renderer=t,t.setPixelRatio(Math.min(window.devicePixelRatio||1,this.lowPower?1.35:2)),t.setSize(window.innerWidth,window.innerHeight,!1),t.shadowMap.enabled=!0,t.shadowMap.type=this.lowPower?Bo:Lc,t.outputColorSpace=cn,t.toneMapping=Ic,t.toneMappingExposure=1.06,this.scene=new ju,this.camera=new nl(-10,10,10,-10,.1,800),this.applyCameraView(15),this.camera.position.set(Br*Xn,Hr*Xn,Vr*Xn),this.camera.lookAt(0,0,0),this.ui.setLoadingText(D("ui.loading.raise")),await Or(),this.world=new ft(this.scene,{lowPower:this.lowPower}),this.ui.setLoadingText(D("ui.loading.tune")),await Or(),this.setupSharedAssets(),this.setupPlayer(),this.setupTitleAmbient(),this.bindInput(),this.onResize(),window.addEventListener("resize",this.onResize),window.addEventListener("beforeunload",()=>{this.state&&this.state.hp>0&&this.saveGame(!1)}),window.addEventListener("pagehide",()=>{this.state&&this.state.hp>0&&this.saveGame(!1)}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state&&this.state.hp>0&&this.saveGame(!1)}),document.addEventListener("fullscreenchange",()=>this.ui.updateSystemState(!0)),document.addEventListener("webkitfullscreenchange",()=>this.ui.updateSystemState(!0)),window.addEventListener("gamepadconnected",()=>this.syncPadConnection()),window.addEventListener("gamepaddisconnected",()=>this.syncPadConnection()),this.updateCamera(.016),this.renderer.compile(this.scene,this.camera),this.renderer.render(this.scene,this.camera),this.ui.hideLoading(),this.modal="title",this.ui.showTitle(),this.ui.syncChrome(),this.initSystemPreferences(),this.syncPadConnection(),this.ui.updateSystemState(),this.lastT=performance.now();const n=i=>{this.frame(i),requestAnimationFrame(n)};requestAnimationFrame(n),window.__wyspa=this}setupSharedAssets(){this._particleGeo=new ve(.17,.17,.17),this._ringGeo=new dn(.8,1,44),this._orbGeo=new Bt(1,0),this._bombGeo=new Bt(.17,0),this._bombMat=new bn({color:2764851,roughness:.55,metalness:.35,flatShading:!0}),this._bombGlowGeo=new Ms(.065,6,4),this._bombGlowMat=new bt({color:16757322}),this._hpQ=new Jn,this._tmpQ=new Jn,this._startPos={x:0,z:49.2,facing:Math.PI}}setupPlayer(){this.playerModel=Bg(),this.scene.add(this.playerModel),this.playerModel.userData.weaponMount.rotation.set(-1.12,0,-.12),this.setWeaponMesh("kij"),this.player.x=this._startPos.x,this.player.z=this._startPos.z,this.player.facing=this._startPos.facing,this.playerModel.position.set(this.player.x,le(this.player.x,this.player.z),this.player.z),this.playerModel.rotation.y=this.player.facing}setupTitleAmbient(){this.titleEnemies=[];for(const[e,t,n]of[["shambler",16,34],["runner",-8,30],["shambler",-3,25]]){const i=zr[e],a=wc(e,i);a.position.set(t,le(t,n),n),a.rotation.y=Math.random()*Math.PI*2,this.scene.add(a),this.titleEnemies.push({model:a,x:t,z:n,y:le(t,n),def:i,type:e,t:Math.random()*5,dir:Math.random()<.5?1:-1})}}setWeaponMesh(e){const t=this.playerModel.userData.weaponMount;for(let n=t.children.length-1;n>=0;n--)t.remove(t.children[n]);this.weaponMesh=Og(e),t.add(this.weaponMesh)}defaultState(){return{v:Fr,level:1,xp:0,skillPoints:0,hp:100,hunger:100,weapon:"kij",weapons:{kij:!0},skills:{sila:0,kondycja:0,zwinnosc:0,zlomiarz:0},inv:{scrap:0,wood:0,cloth:0,electronics:0,herbs:0,mushroom:0,canned:0,fish:0,crystal:0,amber:0,relic:0,apteczka:0,grilled_fish:0,firecracker:0},quests:{stage:"q_talk",craftedAxe:!1,amberOffered:!1,amberFound:0,amberDone:!1,bossDefeated:!1},bonusHp:0,towers:{city:!1,forest:!1,bog:!1},campfires:{camp:!0,forest:!1,bog:!1,city:!1},notes:{},brokenProps:{},playTime:0,stats:{kills:0,broken:0,crafted:0,deaths:0},x:this._startPos.x,z:this._startPos.z,facing:this._startPos.facing,savedAt:0}}normalizeState(e){const t=this.defaultState(),n={...t,...e};n.v=Fr,n.inv={...t.inv,...e.inv||{}},n.weapons={...t.weapons,...e.weapons||{}},n.skills={...t.skills,...e.skills||{}},n.quests={...t.quests,...e.quests||{}},n.towers={...t.towers,...e.towers||{}},n.campfires={...t.campfires,...e.campfires||{}},n.stats={...t.stats,...e.stats||{}},n.notes={...e.notes||{}},n.brokenProps={...e.brokenProps||{}},n.level=Math.max(1,Math.floor(Number(n.level)||1)),n.xp=Math.max(0,Number(n.xp)||0),n.skillPoints=Math.max(0,Math.floor(Number(n.skillPoints)||0)),n.bonusHp=Math.max(0,Number(n.bonusHp)||0),n.playTime=Math.max(0,Number(n.playTime)||0),(!li[n.weapon]||!n.weapons[n.weapon])&&(n.weapon="kij"),n.weapons.kij=!0;for(const i of Object.keys(n.inv))n.inv[i]=Math.max(0,Math.floor(Number(n.inv[i])||0));for(const i of Object.keys(n.skills))n.skills[i]=xt(Math.floor(Number(n.skills[i])||0),0,4);return ki[n.quests.stage]||(n.quests.stage="q_talk"),n.hp=xt(Number(n.hp)||1,1,100+22*n.skills.kondycja+n.bonusHp),n.hunger=xt(Number(n.hunger)||100,0,100),(!Number.isFinite(n.x)||!Number.isFinite(n.z))&&(n.x=t.x,n.z=t.z),n.x=xt(n.x,-92,92),n.z=xt(n.z,-92,92),n.facing=Number.isFinite(Number(n.facing))?Number(n.facing):t.facing,n}hasSave(){try{const e=localStorage.getItem(Ra);if(!e)return!1;const t=JSON.parse(e);return!!(t&&typeof t=="object"&&Number(t.v)>=1)}catch{return!1}}saveGame(e=!1){const t=this.state;if(t){if(t.hp<=0){e&&this.ui.toast(D("ui.msg.saveFight"),"lock","red",2e3);return}t.v=Fr,t.x=this.player.x,t.z=this.player.z,t.facing=this.player.facing,t.savedAt=Date.now();try{localStorage.setItem(Ra,JSON.stringify(t))}catch{e&&this.ui.toast(D("ui.msg.saveFailed"),"lock","red",2600);return}this.saveAcc=0,e&&(this.audio.play("pickup",{pitch:3}),this.ui.toast(D("ui.msg.saved"),"check","green",2e3))}}initSystemPreferences(){const e=window.AndroidGame;if(e&&typeof e.isFullscreen=="function")try{this._nativeFullscreen=!!e.isFullscreen()}catch{}if(this.landscapePreferred)if(e&&typeof e.setLandscape=="function")try{e.setLandscape(!0)}catch{}else this.applyOrientation(!0)}fullscreenActive(){const e=window.AndroidGame;if(e&&typeof e.isFullscreen=="function")try{return!!e.isFullscreen()}catch{return this._nativeFullscreen}return!!(document.fullscreenElement||document.webkitFullscreenElement)}async enterFullscreen(){const e=window.AndroidGame;if(e&&typeof e.setFullscreen=="function")return e.setFullscreen(!0),this._nativeFullscreen=!0,this.ui.updateSystemState(!0),!0;if(document.fullscreenElement||document.webkitFullscreenElement)return!0;const t=document.documentElement,n=t.requestFullscreen||t.webkitRequestFullscreen;if(!n)return!1;try{return t.requestFullscreen?await t.requestFullscreen({navigationUI:"hide"}):await n.call(t),this.ui.updateSystemState(!0),!0}catch{return!1}}async exitFullscreen(){const e=window.AndroidGame;if(e&&typeof e.setFullscreen=="function"){e.setFullscreen(!1),this._nativeFullscreen=!1,this.ui.updateSystemState(!0);return}const t=document.exitFullscreen||document.webkitExitFullscreen;if(!(!t||!(document.fullscreenElement||document.webkitFullscreenElement))){try{await t.call(document)}catch{}this.ui.updateSystemState(!0)}}async toggleFullscreen(){this.audio.init(),this.audio.muted||this.audio.play("ui"),this.fullscreenActive()?await this.exitFullscreen():await this.enterFullscreen()||this.ui.toast(D("ui.msg.fullscreenFail"),"fullscreen","red",3200),this.ui.updateSystemState(!0)}toggleLandscape(){this.audio.init(),this.audio.muted||this.audio.play("ui"),this.landscapePreferred=!this.landscapePreferred;try{localStorage.setItem(Rc,this.landscapePreferred?"1":"0")}catch{}this.applyOrientation(),this.ui.updateSystemState(!0),this.ui.toast(D(this.landscapePreferred?"ui.msg.landscapeOn":"ui.msg.landscapeOff"),"rotate",this.landscapePreferred?"green":"",2200)}async applyOrientation(e=!1){const t=window.AndroidGame;if(t&&typeof t.setLandscape=="function"){try{t.setLandscape(this.landscapePreferred)}catch{}return}const n=window.screen&&window.screen.orientation;if(!this.landscapePreferred){if(n&&n.unlock)try{n.unlock()}catch{}return}if(!n||typeof n.lock!="function"){e||this.ui.toast(D("ui.msg.landscapeUnsupported"),"rotate","red",3400);return}try{await n.lock("landscape");return}catch{}if((this.ui.isTouch||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||""))&&!this.fullscreenActive())try{if(await this.enterFullscreen()){await n.lock("landscape");return}}catch{}e||this.ui.toast(D("ui.msg.landscapeUnsupported"),"rotate","red",3400)}syncPadConnection(){let e=!1;try{const t=navigator.getGamepads?navigator.getGamepads():[];for(const n of t)if(n&&n.connected){e=!0;break}}catch{}this.setPadConnected(e)}setPadConnected(e){this.padConnected!==e&&(this.padConnected=e,this.ui&&this.ui.setGamepadConnected(e))}applyWorldState(){const e=this.state,t=this.world;if(!e||!t)return;for(const i of t.props)e.brokenProps[i.id]?t.destroyProp(i):t.restoreProp(i);for(const i of t.campfires)t.setCampfireActive(i.id,!!e.campfires[i.id]);for(const i of t.towers){const a=!!e.towers[i.id];e.towers[i.id]=a,t.setTowerActive(i.id,a)}for(const i of t.notes)i.collected=!!e.notes[i.id],i.diamond.visible=!i.collected,i.halo.visible=!i.collected;for(const i of t.fishing)i.cooldown=0;Ln.every(i=>e.towers[i.id])?t.openBarrier(!0):(t.barrierActive=!0,t.barrierFade=0,t.barrierGroup&&(t.barrierGroup.visible=!0,t.barrierGroup.scale.set(1,1,1)),t.barrierUniforms&&(t.barrierUniforms.uOpacity.value=1))}resetTransient(){if(this.stamina=this.maxStamina(),this.staminaDelay=0,this.lastAttack=-10,this.attackAnim=0,this.bombCd=0,this.endTimer=-1,this.player.invuln=0,this.player.dodgeT=0,this.player.moving=!1,this.player.walk=0,this.prompt=null,this.ui.setPrompt(null),this.clearProjectiles(),this.clearEffects(),this.ui.clearFloaters(),this.hungerWarned=!1,this.saveAcc=0,this.hudAcc=0,this.cam.shake=0,this.cam.ready=!1,this.clearEnemies(),this.dodgeMsgCd=0,this.titleEnemies){for(const e of this.titleEnemies)this.scene.remove(e.model);this.titleEnemies=null}}startNewGame(){if(!this.world)return;this.audio.init(),this.audio.ctx&&this.audio.setMuted(this.audio.muted),this.ui.closeAllOverlays(),this.ui.hideDeath(),this.ui.hideEnding(),this.modal=null,this.state=this.defaultState(),this.resetTransient(),this.applyWorldState(),this.player.x=this.state.x,this.player.z=this.state.z,this.player.facing=this.state.facing,this.cam.yaw=os,this.cam.pitch=Li,this.cam.zoom=1,this.cam.tx=this.player.x,this.cam.tz=this.player.z,this.cam.ty=le(this.player.x,this.player.z)+1.4,this.audio.intensity=.08,this.ui.hideTitle(),this.ui.showHUD(),this.ui.syncChrome(),this.spawnEnemies(),this.setWeaponMesh(this.state.weapon),this.hudAcc=1,this.saveGame(!1);const e=hn(this.player.x,this.player.z);this.currentRegion=e?e.id:null,this.ui.showBanner(e),this.ui.toast(D("ui.msg.newGameQuest"),"quest","quest",3400),this.ui.toast(D(this.ui.isTouch?"ui.msg.controlsTouch":"ui.msg.controlsKeys"),"interact","",5200)}continueGame(){if(!this.world)return;let e;try{const o=localStorage.getItem(Ra);if(!o){this.startNewGame();return}e=JSON.parse(o)}catch{this.startNewGame();return}this.audio.init(),this.audio.ctx&&this.audio.setMuted(this.audio.muted),this.ui.closeAllOverlays(),this.ui.hideDeath(),this.ui.hideEnding(),this.modal=null,this.state=this.normalizeState(e);const t=this.state,n=t.quests,i=Ln.every(o=>t.towers[o.id]);t.weapons.topor&&(n.craftedAxe=!0),n.bossDefeated?n.stage="q_done":i&&(n.stage==="q_gather"||n.stage==="q_towers")?n.stage="q_boss":n.craftedAxe&&n.stage==="q_gather"&&(n.stage="q_towers");const a=this.world.props.filter(o=>o.kind==="amber"&&t.brokenProps[o.id]).length;n.amberFound=Math.max(n.amberFound||0,a),this.resetTransient(),this.applyWorldState(),this.player.x=t.x,this.player.z=t.z,this.player.facing=t.facing,this.world.blocked(this.player.x,this.player.z,this.player.radius)&&(this.player.x=this._startPos.x,this.player.z=this._startPos.z,this.player.facing=this._startPos.facing),this.cam.yaw=os,this.cam.pitch=Li,this.cam.zoom=1,this.cam.tx=this.player.x,this.cam.tz=this.player.z,this.cam.ty=le(this.player.x,this.player.z)+1.4,this.audio.intensity=.08,this.ui.hideTitle(),this.ui.showHUD(),this.ui.syncChrome(),this.spawnEnemies(),this.setWeaponMesh(t.weapon),this.hudAcc=1,this.saveAcc=0;const r=hn(this.player.x,this.player.z);this.currentRegion=r?r.id:null,this.ui.showBanner(r),this.ui.toast(D("ui.msg.loaded"),"check","green",2200)}bindInput(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur);const e=this.canvas;e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("pointerdown",n=>{if(!(n.pointerType==="mouse"&&n.button!==0)&&this.dragId===null){this.dragId=n.pointerId,this.dragMoved=0,this.dragX=n.clientX,this.dragY=n.clientY,this.dragButton=n.button,this.lastPointerType=n.pointerType;try{e.setPointerCapture(n.pointerId)}catch{}n.pointerType==="mouse"&&n.button===0&&(this.mouseAttackHeld=!0)}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==this.dragId)return;const i=n.clientX-this.dragX,a=n.clientY-this.dragY;this.dragX=n.clientX,this.dragY=n.clientY,this.dragMoved+=Math.abs(i)+Math.abs(a)});const t=n=>{if(n.pointerId===this.dragId){this.dragId=null,this.mouseAttackHeld=!1;try{e.releasePointerCapture(n.pointerId)}catch{}}};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("lostpointercapture",n=>{n.pointerId===this.dragId&&(this.dragId=null,this.mouseAttackHeld=!1)}),e.addEventListener("wheel",n=>{n.preventDefault(),this.cam.zoom=xt(this.cam.zoom+n.deltaY*.0011,Ia,Da)},{passive:!1})}onBlur(){this.keys.clear(),this.input.touchAttack=!1,this.mouseAttackHeld=!1,this.dragId=null}applyCameraView(e){const t=this.camera;if(!t)return;const n=window.innerWidth/Math.max(1,window.innerHeight);if(Math.abs(this._viewH-e)<5e-4&&Math.abs(this._viewA-n)<5e-4)return;this._viewH=e,this._viewA=n;const i=e*.5;t.top=i,t.bottom=-i,t.left=-i*n,t.right=i*n,t.updateProjectionMatrix()}onResize(){if(!this.renderer||!this.camera)return;const e=window.innerWidth,t=Math.max(1,window.innerHeight);this.renderer.setSize(e,t,!1),this._viewA=0}onKeyDown(e){const t=e.code,n=e.target&&e.target.tagName||"";if(n==="INPUT"||n==="TEXTAREA"||(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t)&&e.preventDefault(),e.repeat&&["Tab","KeyM","Escape","KeyE","KeyQ","KeyR","Space","Enter"].includes(t)))return;this.keys.add(t);const i=this.ui;if(t==="KeyF"&&!e.repeat){this.toggleFullscreen();return}if(t==="Escape"){switch(this.modal){case"menu":i.closeMenu();break;case"campfire":i.closeCampfire();break;case"note":i.closeNote();break;case"help":i.closeHelp();break;case"dialogue":i.advanceDialogue();break;case null:case void 0:this.state&&this.openMenu("more");break}return}if(this.modal==="dialogue"){(t==="KeyE"||t==="Space"||t==="Enter")&&i.advanceDialogue();return}if(this.modal==="title"){t==="Enter"&&(this.hasSave()?this.continueGame():this.startNewGame());return}if(t==="Tab"){this.modal==="menu"?i.closeMenu():!this.modal&&this.state&&this.openMenu("eq");return}if(t==="KeyM"){this.modal==="menu"?i.closeMenu():!this.modal&&this.state&&this.openMenu("map");return}if(!this.modal&&this.state)switch(t){case"KeyE":this.doInteract();break;case"KeyQ":this.tryHeal();break;case"KeyR":this.tryBomb();break;case"KeyJ":this.tryAttack();break;case"Space":this.tryDodge();break}}onKeyUp(e){this.keys.delete(e.code)}pollGamepad(e){const t=navigator.getGamepads?navigator.getGamepads():[];let n=null;for(const x of t)if(x&&x.connected){n=x;break}if(!n){this.setPadConnected(!1),this.pad=null,this.padPrev=[],this.padNavDir=null;return}this.setPadConnected(!0);const i=x=>Math.abs(x)<.22?0:(x-Math.sign(x)*.22)/.78,a=n.axes,r=i(a[0]||0),o=i(a[1]||0),c=i(a[2]||0),l=i(a[3]||0),h=x=>!!(n.buttons[x]&&n.buttons[x].pressed),u=x=>h(x)&&!this.padPrev[x];let d=Math.abs(r)>.45||Math.abs(o)>.45;for(let x=0;x<n.buttons.length&&!d;x++)h(x)&&(d=!0);if(d&&(this.ui.padUIActive=!0),this.state&&!this.modal&&this.state.hp>0)u(0)&&this.doInteract(),(u(1)||u(5))&&this.tryDodge(),(u(2)||u(7)||h(7))&&this.tryAttack(),u(3)&&this.tryHeal(),u(4)&&this.tryBomb(),u(8)&&this.openMenu("map"),u(9)&&this.openMenu("more"),u(10)&&this.openMenu("eq"),u(11)&&this.toggleFullscreen(),l&&(this.cam.zoom=xt(this.cam.zoom+l*.95*e,Ia,Da));else if(this.modal){let x=null;const m=u(12)||u(13)||u(14)||u(15);if(u(12)?x="up":u(13)?x="down":u(14)?x="left":u(15)&&(x="right"),!x&&(Math.abs(r)>.5||Math.abs(o)>.5)&&(Math.abs(r)>=Math.abs(o)?x=r<0?"left":"right":x=o<0?"up":"down"),x){const p=performance.now();x!==this.padNavDir?(this.padNavDir=x,this.padNavNext=p+380,this.ui.padNav(x)):m?(this.ui.padNav(x),this.padNavNext=p+380):p>=this.padNavNext&&(this.ui.padNav(x),this.padNavNext=p+130)}else this.padNavDir=null;(Math.abs(c)>.02||Math.abs(l)>.02)&&this.ui.padScroll(c,l,e),u(0)&&this.ui.padActivate(),(u(1)||u(9))&&(this.modal==="menu"?this.ui.closeMenu():this.modal==="campfire"?this.ui.closeCampfire():this.modal==="note"?this.ui.closeNote():this.modal==="help"?this.ui.closeHelp():this.modal==="dialogue"&&this.ui.advanceDialogue()),this.modal==="menu"&&(u(4)&&this.ui.padCycleTab(-1),u(5)&&this.ui.padCycleTab(1)),u(11)&&this.toggleFullscreen()}for(let x=0;x<n.buttons.length;x++)this.padPrev[x]=h(x);const f=(h(15)?1:0)-(h(14)?1:0),g=(h(12)?1:0)-(h(13)?1:0);this.pad={lx:r,ly:o,rx:c,ry:l,dx:f,dy:g}}getMoveAxes(){let e=0,t=0;const n=this.keys;(n.has("KeyW")||n.has("ArrowUp"))&&(t+=1),(n.has("KeyS")||n.has("ArrowDown"))&&(t-=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(e-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(e+=1),this.input.joyActive&&(e+=this.input.joyX,t+=this.input.joyY),this.pad&&(e+=this.pad.lx+this.pad.dx,t+=-this.pad.ly+this.pad.dy);const i=Math.hypot(e,t);return i>1&&(e/=i,t/=i),{mx:e,my:t,len:Math.min(1,i)}}frame(e){const t=Math.min(.05,Math.max(.001,(e-this.lastT)/1e3));this.lastT=e,this.time+=t;try{this.update(t),this.renderer.render(this.scene,this.camera)}catch(n){this._errLogged||(this._errLogged=!0,console.error("WYSPA ŚWIT — błąd klatki:",n))}}update(e){this.pollGamepad(e);const t=this.state,n=!!t&&!this.modal&&t.hp>0;if(n&&((this.keys.has("KeyJ")||this.input.touchAttack||this.mouseAttackHeld&&this.dragMoved<8)&&this.tryAttack(),this.keys.has("KeyZ")&&(this.cam.zoom=xt(this.cam.zoom-.9*e,Ia,Da)),this.keys.has("KeyX")&&(this.cam.zoom=xt(this.cam.zoom+.9*e,Ia,Da))),t){if(n){t.playTime+=e,this.updatePlayer(e),this.updateEnemies(e),this.updateProjectiles(e),this.updateTimers(e),this.updateRegion(e),this.updateEffects(e);for(const r of this.world.fishing)r.cooldown>0&&(r.cooldown-=e);this.modal?this.ui.setPrompt(null):this.updateInteractions();const a=this.enemies.some(r=>!r.dead&&r.aggro)?this.enemies.some(r=>r.isBoss&&!r.dead&&r.aggro)?1:.55:.08;this.audio.intensity+=(a-this.audio.intensity)*Math.min(1,e*2.5)}else this.updateEffects(e*.35),this.ui.setPrompt(null);this.world.update(e,this.player.x,this.player.z)}else this.updateEffects(e),this.world.update(e,this.player.x,this.player.z),this.updateTitleEnemies(e);if(this.updateCamera(e),this.updatePlayerVisual(e),this.ui.updateFloaters(e,this.camera),t&&this.ui.hudShown&&(this.hudAcc+=e,this.hudAcc>=.06)){this.hudAcc=0,this.ui.updateHUD(),this.ui.updateQuestCard();const i=this.enemies.find(a=>a.isBoss&&!a.dead);this.ui.updateBossBar(i),this.ui.drawMinimap(e)}}updateTitleEnemies(e){if(this.titleEnemies)for(const t of this.titleEnemies){t.t+=e;const n=t.x+Math.cos(t.t*.22)*2.4*t.dir,i=t.z+Math.sin(t.t*.17)*2,a=le(n,i);a>.5&&(t.model.position.set(n,a,i),t.model.rotation.y=Math.atan2(Math.cos(t.t*.22)*t.dir,Math.cos(t.t*.17)*.8));const r=t.model.userData;r.bodyGroup.position.y=Math.abs(Math.sin(t.t*3.2))*.06,r.hp.visible=!1}}applyViewSmooth(e,t){this._viewCur==null&&(this._viewCur=e);const n=t>0?1-Math.exp(-t*7):1;this._viewCur+=(e-this._viewCur)*n,Math.abs(this._viewCur-e)<.01&&(this._viewCur=e),this.applyCameraView(this._viewCur)}updateCamera(e){const t=this.camera;if(!t)return;const n=window.innerWidth/Math.max(1,window.innerHeight);if(!this.state||this.modal==="title"){const u=(n<.75?60:n<1.05?55:48)*(1+Math.sin(this.time*.09)*.025);this.applyViewSmooth(u,e);const d=this.time*.05,f=4+Math.sin(d)*9,g=2.2,x=37+Math.cos(d*.72)*7;t.position.set(f+Br*Xn,g+Hr*Xn,x+Vr*Xn),t.lookAt(f,g,x);return}const i=this.player,a=le(i.x,i.z)+1.45;this.cam.ready||(this.cam.tx=i.x,this.cam.ty=a,this.cam.tz=i.z,this.cam.ready=!0);const r=1-Math.exp(-e*9);this.cam.tx+=(i.x-this.cam.tx)*r,this.cam.ty+=(a-this.cam.ty)*r,this.cam.tz+=(i.z-this.cam.tz)*r;const o=n<.75?17.5:n<1.05?16.5:15;this.applyViewSmooth(o*this.cam.zoom,e);let c=0,l=0,h=0;if(this.cam.shake>0){this.cam.shake=Math.max(0,this.cam.shake-e*2.2);const u=this.cam.shake*this.cam.shake*.55;c=(Math.random()-.5)*u,l=(Math.random()-.5)*u,h=(Math.random()-.5)*u}t.position.set(this.cam.tx+Br*Xn+c,this.cam.ty+Hr*Xn+l,this.cam.tz+Vr*Xn+h),t.lookAt(this.cam.tx,this.cam.ty+.1,this.cam.tz)}readMoveDir(){const{mx:e,my:t,len:n}=this.getMoveAxes();if(n<.04)return null;const i=this.cam.yaw,a=-Math.sin(i),r=-Math.cos(i),o=Math.cos(i),c=-Math.sin(i);let l=a*t+o*e,h=r*t+c*e;const u=Math.hypot(l,h)||1;return l/=u,h/=u,{dx:l,dz:h,mag:Math.min(1,n)}}updatePlayer(e){const t=this.state,n=this.player;n.invuln>0&&(n.invuln=Math.max(0,n.invuln-e));const i=this.readMoveDir();if(n.moving=!1,n.dodgeT>0){n.dodgeT=Math.max(0,n.dodgeT-e);const a=14.5*(n.dodgeT>0?1:0),r=this.world.tryMove(n.x,n.z,n.dodgeX*a*e,n.dodgeZ*a*e,n.radius);n.x=r.x,n.z=r.z,n.facing=Math.atan2(n.dodgeX,n.dodgeZ),n.moving=!0,Math.random()<e*22&&this.spawnBurst(n.x-n.dodgeX*.3,le(n.x,n.z)+.25,n.z-n.dodgeZ*.3,15260864,1,1.3);return}if(i){let a=5.3;this.attackAnim>0&&(a*=.52),t.hunger<=0&&(a*=.86);const r=this.world.tryMove(n.x,n.z,i.dx*a*i.mag*e,i.dz*a*i.mag*e,n.radius);n.x=r.x,n.z=r.z,n.moving=!0;const o=Math.atan2(i.dx,i.dz),c=as(o,n.facing);n.facing+=c*Math.min(1,e*14)}n.y=le(n.x,n.z)}updatePlayerVisual(e){if(!this.playerModel)return;const t=this.player,n=this.playerModel.userData,i=le(t.x,t.z);t.y=i,this.playerModel.position.set(t.x,i,t.z),this.playerModel.rotation.y=t.facing;const a=t.moving&&this.state&&!this.modal;a&&(t.walk+=e*(t.dodgeT>0?17:9.5));const r=Math.sin(t.walk),o=Math.cos(t.walk),c=a?.62:0;if(n.legL.rotation.x+=(r*c-n.legL.rotation.x)*Math.min(1,e*16),n.legR.rotation.x+=(-r*c-n.legR.rotation.x)*Math.min(1,e*16),n.visual.position.y=a?Math.abs(o)*.055:Math.sin(this.time*1.8)*.015,n.armL.rotation.x+=(.15-r*c*.75-n.armL.rotation.x)*Math.min(1,e*14),n.visual.rotation.z+=((t.dodgeT>0?.22:0)-n.visual.rotation.z)*Math.min(1,e*14),this.attackAnim>0){this.attackAnim=Math.max(0,this.attackAnim-e/Math.max(.1,this.attackDur));const h=1-this.attackAnim;let u;h<.28?u=-.35-h/.28*2.05:u=-2.4+(h-.28)/.72*2.25,n.armR.rotation.x=u,n.armR.rotation.z=.14+this.swingDir*Math.sin(h*Math.PI)*.32,n.visual.rotation.y=this.swingDir*Math.sin(h*Math.PI)*.3}else n.armR.rotation.x+=(-.35-n.armR.rotation.x)*Math.min(1,e*10),n.armR.rotation.z+=(.14-n.armR.rotation.z)*Math.min(1,e*10),n.visual.rotation.y+=(0-n.visual.rotation.y)*Math.min(1,e*10);const l=t.invuln>0&&t.dodgeT<=0&&this.state&&!this.modal;n.visual.visible=!l||Math.sin(this.time*46)>-.4}updateTimers(e){const t=this.state;if(this.player,this.bombCd=Math.max(0,this.bombCd-e),this.healMsgCd=Math.max(0,this.healMsgCd-e),this.dodgeMsgCd=Math.max(0,this.dodgeMsgCd-e),this.staminaDelay>0?this.staminaDelay-=e:this.stamina=Math.min(this.maxStamina(),this.stamina+17*e),t.hunger=Math.max(0,t.hunger-e*.12),t.hunger<20&&!this.hungerWarned?(this.hungerWarned=!0,this.ui.toast(D("ui.msg.hungry"),"canned","red",3200)):t.hunger>32&&(this.hungerWarned=!1),t.hunger<=0&&(t.hp-=e*1.3,t.hp<=0)){t.hp=0,this.die();return}t.hp>this.maxHp()&&(t.hp=this.maxHp()),this.saveAcc+=e,this.saveAcc>=rx&&this.saveGame(!1),this.endTimer>=0&&(this.endTimer-=e,this.endTimer<=0&&(this.endTimer=-1,this.triggerEnding()))}updateRegion(e){const t=hn(this.player.x,this.player.z);t&&(this.currentRegion?t.id!==this.currentRegion&&(this.currentRegion=t.id,this.regionTarget=t,this.regionTimer=.5):(this.currentRegion=t.id,this.regionTarget=t,this.regionTimer=.8),this.regionTimer>0&&(this.regionTimer-=e,this.regionTimer<=0&&this.regionTarget&&(this.ui.showBanner(this.regionTarget),this.regionTarget=null)))}maxHp(){const e=this.state;return e?100+22*(e.skills.kondycja||0)+(e.bonusHp||0):100}maxStamina(){const e=this.state;return e?100+16*(e.skills.zwinnosc||0):100}addXp(e,t=null){const n=this.state;if(!(!n||!e))for(n.xp+=e,t&&this.ui.addFloater(t,`+${e} XP`,"xp");n.xp>=No(n.level);)n.xp-=No(n.level),n.level+=1,n.skillPoints=(n.skillPoints||0)+1,n.hp=Math.min(this.maxHp(),n.hp+35),this.audio.play("levelup"),this.ui.toast(wt("ui.msg.levelUp",{level:n.level}),"star","quest",3600),this.ui.addFloater({x:this.player.x,y:le(this.player.x,this.player.z)+2.5,z:this.player.z},D("ui.msg.newLevel"),"big"),this.spawnRing(this.player.x,this.player.z,16765276,.4,2.4,.6)}advanceQuest(e){const t=this.state;!t||!ki[e]||t.quests.stage===e||(t.quests.stage=e,this.audio.play("quest"),this.ui.toast(wt("ui.msg.newQuest",{name:ki[e].title}),"quest","quest",3600),this.saveGame(!1))}syncQuestProgress(){const e=this.state;if(!e)return;const t=e.quests;t.stage==="q_gather"&&t.craftedAxe&&this.advanceQuest("q_towers"),t.stage==="q_towers"&&Ln.every(n=>e.towers[n.id])&&this.advanceQuest("q_boss")}canCraft(e){const t=this.state;if(!t||!e)return!1;const n=Fo(e);return e.type==="weapon"&&t.weapons[n]?!1:Object.entries(e.need).every(([i,a])=>(t.inv[i]||0)>=a)}craft(e){const t=this.state;if(!t||this.modal==="title")return;const n=wh.find(a=>a.id===e);if(!n)return;const i=Fo(n);if(!(n.type==="weapon"&&t.weapons[i])){if(!this.canCraft(n)){this.audio.play("uiClose"),this.ui.toast(D("ui.msg.missingMats"),"lock","red",2e3);return}for(const[a,r]of Object.entries(n.need))t.inv[a]-=r;t.stats.crafted=(t.stats.crafted||0)+1,n.type==="weapon"?(t.weapons[i]=!0,t.weapon=i,this.setWeaponMesh(i),i==="topor"&&(t.quests.craftedAxe=!0),this.audio.play("quest"),this.ui.toast(wt("ui.msg.craftedEquip",{name:n.name}),i,"quest",2800),this.addXp(15)):(t.inv[i]=(t.inv[i]||0)+1,this.audio.play("pickup",{pitch:2}),this.ui.toast(wt("ui.msg.crafted",{name:n.name}),i,"teal",2400),this.addXp(8)),this.syncQuestProgress(),this.saveGame(!1)}}equipWeapon(e){const t=this.state;!t||!t.weapons[e]||!li[e]||t.weapon===e||(t.weapon=e,this.setWeaponMesh(e),this.audio.play("ui"),this.ui.toast(wt("ui.msg.equipped",{name:li[e].name}),e,"teal",1800),this.saveGame(!1))}upgradeSkill(e){const t=this.state;if(!t)return;const n=Sh.find(a=>a.id===e);if(!n)return;const i=t.skills[e]||0;(t.skillPoints||0)<=0||i>=n.max||(t.skills[e]=i+1,t.skillPoints-=1,e==="kondycja"&&(t.hp=Math.min(this.maxHp(),t.hp+22)),e==="zwinnosc"&&(this.stamina=Math.min(this.maxStamina(),this.stamina+16)),this.audio.play("quest"),this.ui.toast(wt("ui.msg.skillLevel",{name:n.name,level:i+1}),"star","teal",2200),this.saveGame(!1))}useItem(e){const t=this.state,n=ri[e];if(!t||!n||(t.inv[e]||0)<=0)return!1;const i=n.heal||0,a=n.hunger||0;if((!i||t.hp>=this.maxHp()-.5)&&(!a||t.hunger>=99.5))return this.healMsgCd<=0&&(this.healMsgCd=1.2,this.ui.toast(D("ui.msg.dontNeed"),"check","",1600)),!1;t.inv[e]-=1;const r=t.hp;i&&(t.hp=Math.min(this.maxHp(),t.hp+i)),a&&(t.hunger=Math.min(100,t.hunger+a));const o=Math.round(t.hp-r);return o>0&&this.ui.addFloater({x:this.player.x,y:le(this.player.x,this.player.z)+2.1,z:this.player.z},`+${o}`,"heal"),this.audio.play("heal"),this.ui.toast(wt("ui.msg.used",{name:n.name}),e,"green",1800),this.saveAcc=Math.max(this.saveAcc,10),!0}tryHeal(){const e=this.state;if(!e||this.modal)return;const t=Ha.find(n=>(e.inv[n]||0)>0);if(!t){this.healMsgCd<=0&&(this.healMsgCd=1.4,this.audio.play("uiClose"),this.ui.toast(D("ui.msg.noHeal"),"apteczka","red",2400));return}!this.useItem(t)&&this.healMsgCd>0&&this.audio.play("uiClose")}tryAttack(){const e=this.state,t=this.player;if(!e||this.modal||e.hp<=0||t.dodgeT>.06)return;const n=li[e.weapon]||li.kij;if(this.time-this.lastAttack<n.cd||this.attackAnim>.05)return;this.lastAttack=this.time,this.attackDur=xt(n.cd*.86,.24,.42),this.attackAnim=1,this.swingDir=this.swingDir===1?-1:1,this.audio.play("swing",{power:.25+n.tier*.18});let i=null,a=1/0;for(const l of this.enemies){if(l.dead)continue;const h=l.x-t.x,u=l.z-t.z,d=Math.hypot(h,u);if(d>n.range+2.4||d>=a)continue;Math.abs(as(Math.atan2(h,u),t.facing))<=1.25&&(i=l,a=d)}i&&(t.facing=Math.atan2(i.x-t.x,i.z-t.z));const r=n.arc*.5+.1,o=1+.12*(e.skills.sila||0);let c=0;for(const l of this.enemies){if(l.dead)continue;const h=l.x-t.x,u=l.z-t.z,d=Math.hypot(h,u);if(d-l.radius>n.range)continue;const f=Math.abs(as(Math.atan2(h,u),t.facing));if(d>.95&&f>r+l.radius/Math.max(.6,d))continue;const g=Math.random()<.08;let x=n.dmg*o*(.92+Math.random()*.16);g&&(x*=1.5),x=Math.max(1,Math.round(x)),this.damageEnemy(l,x,{crit:g,stun:n.stun||0}),c++}for(const l of this.world.props){if(!l.alive)continue;const h=l.x-t.x,u=l.z-t.z,d=Math.hypot(h,u);if(d-l.radius>n.range)continue;const f=Math.abs(as(Math.atan2(h,u),t.facing));if(d>1&&f>r+l.radius/Math.max(.6,d))continue;let g=Math.max(1,Math.round(n.dmg*(.92+Math.random()*.16)));this.damageProp(l,g,{}),c++}c||(this.attackAnim=Math.min(1,this.attackAnim))}damageEnemy(e,t,n={}){if(!e||e.dead)return;e.hp-=t,e.aggro=!0,e.hitFlash=1;const i=e.y+1.55*e.def.scale+.25;if(this.ui.addFloater({x:e.x,y:i,z:e.z},String(t),n.crit?"big":"dmg"),this.audio.play("hit"),this.spawnBurst(e.x,e.y+1*e.def.scale,e.z,16757370,n.crit?5:2,2.6),n.stun){const a=e.isBoss?n.stun*.25:n.stun;a>(e.stunT||0)&&(e.stunT=a,e.windupKind==="slam"&&(e.telegraph&&(this.cancelTelegraph(e.telegraph),e.telegraph=null),e.windup=0,e.windupKind=null)),n.stun>0&&this.spawnBurst(e.x,e.y+1.1*e.def.scale,e.z,8060914,3,3.2)}if(!e.isBoss&&!e.dead){const a=e.x-this.player.x,r=e.z-this.player.z,o=Math.hypot(a,r)||1,c=this.world.tryMove(e.x,e.z,a/o*.22,r/o*.22,e.radius*.8);e.x=c.x,e.z=c.z}e.hp<=0&&this.killEnemy(e)}killEnemy(e){if(e.dead)return;e.dead=!0,e.hp=0,e.aggro=!1,e.deathT=0,e.windup=0,e.windupKind=null,e.telegraph&&(this.cancelTelegraph(e.telegraph),e.telegraph=null);const t=this.state;t.stats.kills=(t.stats.kills||0)+1,this.spawnBurst(e.x,e.y+.9*e.def.scale,e.z,e.def.color||8297575,e.isBoss?18:7,e.isBoss?7:4),this.audio.play(e.isBoss?"roar":"break"),this.rollLoot(e.def.loot,{x:e.x,y:e.y+1.2,z:e.z}),this.addXp(e.def.xp,{x:e.x,y:e.y+1.9*e.def.scale+.5,z:e.z}),this.cam.shake=Math.max(this.cam.shake,e.isBoss?.9:.14),e.isBoss&&this.onBossDefeated(e),this.saveAcc=Math.max(this.saveAcc,8)}onBossDefeated(){const e=this.state;if(!e||e.quests.bossDefeated)return;e.quests.bossDefeated=!0,e.quests.stage="q_done",this.audio.play("quest"),this.ui.toast(D("ui.msg.bossDefeated"),"shield","quest",4200),this.ui.addFloater({x:this.player.x,y:le(this.player.x,this.player.z)+2.6,z:this.player.z},D("ui.msg.victory"),"big");const t=this.world.echoCrystal;t&&t.material&&(t.material.color.set(16770720),t.material.emissive.set(16761446),t.material.emissiveIntensity=1.6),this.saveGame(!1),this.endTimer=1.9}triggerEnding(){const e=this.state;if(!e)return;const t=en.filter(a=>e.notes[a.id]).length,n=e.quests.amberDone?3:Math.min(3,e.quests.amberFound||0),i=[{k:D("ui.ending.statsTime"),v:Pc(e.playTime)},{k:D("ui.ending.statsLevel"),v:String(e.level)},{k:D("ui.ending.statsKills"),v:String(e.stats.kills||0)},{k:D("ui.ending.statsBroken"),v:String(e.stats.broken||0)},{k:D("ui.ending.statsNotes"),v:`${t}/${en.length}`},{k:D("ui.ending.statsAmber"),v:`${n}/3`}];this.audio.play("quest"),this.ui.showEnding(i)}closeEnding(){this.ui.hideEnding(),this.modal==="ending"&&(this.modal=null),this.ui.syncChrome(),this.saveGame(!1),this.ui.toast(D("ui.msg.islandYours"),"check","green",3200)}damageProp(e,t,n={}){!e||!e.alive||(e.hp-=t,e.shake=1,n.silent||this.ui.addFloater({x:e.x,y:e.y+1.15,z:e.z},String(Math.round(t)),"dmg"),e.hp<=0?this.breakProp(e,n):n.silent||this.audio.play("hit"))}breakProp(e){const t=this.state;if(!t||!e.alive)return;this.world.destroyProp(e),t.brokenProps[e.id]=!0,t.stats.broken=(t.stats.broken||0)+1;const n=["car","chest","vending","totem","crystal","amber","grave","computer","tv"].includes(e.kind);this.audio.play(n?"breakBig":"break"),this.cam.shake=Math.max(this.cam.shake,n?.28:.1);const i=cx[e.kind]||13607787;this.spawnBurst(e.x,e.y+.6,e.z,i,n?12:6,n?5.2:3.6),n&&this.spawnRing(e.x,e.z,16767392,.4,2.4,.35);const a={x:e.x,y:e.y+1.4,z:e.z};if(this.rollLoot(e.def.loot,a),e.special&&kc[e.special]&&this.rollLoot(kc[e.special],a),e.kind==="amber"){const r=this.world.props.filter(o=>o.kind==="amber"&&t.brokenProps[o.id]).length;t.quests.amberFound=Math.max(t.quests.amberFound||0,r),this.ui.addFloater(a,D("ui.msg.amberFound"),"loot"),this.audio.play("quest")}e.kind==="crystal"&&this.ui.addFloater(a,D("ui.msg.crystalFound"),"loot"),this.addXp(e.def.xp||0,{x:e.x,y:e.y+2,z:e.z}),this.saveGame(!1)}rollLoot(e,t){const n=this.state;if(!n||!e)return{};const i={},a=.18*(n.skills.zlomiarz||0),r=Object.entries(e);for(const[c,l]of r){const h=l[0]||0,u=l[1]??h;let d=h+Math.floor(Math.random()*(u-h+1));d>0&&(i[c]=(i[c]||0)+d)}a>0&&Math.random()<a&&(i.scrap=(i.scrap||0)+1);let o=0;for(const[c,l]of Object.entries(i))l<=0||(n.inv[c]=(n.inv[c]||0)+l,this.ui.notifyPickup(c,l),this.audio.play("pickup",{pitch:Math.min(5,o++)}));return i}addItem(e,t){const n=this.state;!n||!ri[e]||t<=0||(n.inv[e]=(n.inv[e]||0)+t,this.ui.notifyPickup(e,t),this.audio.play("pickup"))}updateInteractions(){const e=this.state;if(!e||this.modal||e.hp<=0){this.prompt=null,this.ui.setPrompt(null);return}const t=this.player.x,n=this.player.z,i=this.world;let a=null,r=1/0;const o=(c,l,h,u,d,f)=>{d>f||d>=r||(r=d,a={type:c,ref:l,id:h,label:u})};i.barnaba&&o("barnaba",i.barnaba,null,D("ui.msg.promptTalk"),Math.hypot(t-i.barnaba.x,n-i.barnaba.z),3.15),i.workbench&&o("workbench",i.workbench,null,D("ui.msg.promptWorkbench"),Math.hypot(t-i.workbench.x,n-i.workbench.z),2.95);for(const c of i.campfires){const l=Math.hypot(t-c.x,n-c.z);l>2.75||(e.campfires[c.id]?o("campfire",c,c.id,wt("ui.msg.promptRest",{name:c.name}),l,2.75):o("campfire",c,c.id,wt("ui.msg.promptLight",{name:c.name}),l,2.75))}for(const c of i.towers){if(e.towers[c.id])continue;const l=Math.hypot(t-c.x,n-c.z);o("tower",c,c.id,wt("ui.msg.promptActivate",{name:c.name,scrap:Dr.scrap,electronics:Dr.electronics}),l,4.1)}for(const c of i.notes){if(c.collected)continue;const l=Math.hypot(t-c.x,n-c.z);o("note",c,c.id,wt("ui.msg.promptRead",{title:c.title}),l,2.45)}for(const c of i.fishing){if(c.cooldown>0)continue;const l=Math.hypot(t-c.x,n-c.z);o("fishing",c,c.id,wt("ui.msg.promptFish",{name:c.name}),l,3.15)}this.prompt=a,this.ui.setPrompt(a?{label:a.label}:null)}doInteract(){const e=this.state;if(!e||this.modal||e.hp<=0)return;this.updateInteractions();const t=this.prompt;if(t)switch(t.type){case"barnaba":this.talkBarnaba();break;case"workbench":this.openMenu("craft");break;case"campfire":this.useCampfire(t.ref,t.id);break;case"tower":this.tryActivateTower(t.ref);break;case"note":this.readNote(t.ref);break;case"fishing":this.tryFish(t.ref);break}}talkBarnaba(){const e=this.state,t=e.quests;if(this.audio.play("ui"),t.stage==="q_talk"){this.ui.openDialogue(D("content.names.barnaba"),Ds.barnaba_intro,()=>{this.advanceQuest("q_gather"),t.amberOffered?(this.syncQuestProgress(),this.saveGame(!1)):(t.amberOffered=!0,this.ui.openDialogue(D("content.names.barnaba"),Ds.barnaba_amber_offer,()=>{this.audio.play("quest"),this.ui.toast(D("ui.msg.sideQuestNew"),"amber","quest",3600),this.saveGame(!1)}))});return}if(t.amberOffered&&!t.amberDone){(e.inv.amber||0)>=3?this.ui.openDialogue(D("content.names.barnaba"),Ds.barnaba_amber_done,()=>{e.inv.amber-=3,t.amberDone=!0,e.bonusHp=(e.bonusHp||0)+30,e.skillPoints=(e.skillPoints||0)+1,e.hp=Math.min(this.maxHp(),e.hp+30),this.audio.play("quest"),this.audio.play("levelup"),this.ui.toast(D("ui.msg.amulet"),"amber","quest",4400),this.addXp(60),this.saveGame(!1)}):this.ui.openDialogue(D("content.names.barnaba"),Ds.barnaba_amber_wait);return}this.ui.openDialogue(D("content.names.barnaba"),[Ds.barnaba_after[0]])}useCampfire(e,t){const n=this.state;if(n.campfires[t]){this.audio.play("ui"),this.ui.openCampfire({id:t,name:e.name});return}(n.inv.wood||0)>=2?(n.inv.wood-=2,n.campfires[t]=!0,this.world.setCampfireActive(t,!0),this.audio.play("campfire"),this.spawnBurst(e.x,e.y+.5,e.z,16753485,10,3.2),this.ui.toast(wt("ui.msg.campfireLit",{name:e.name}),"camp","green",2800),this.addXp(14),this.saveGame(!1)):(this.audio.play("uiClose"),this.ui.toast(D("ui.msg.needWood"),"wood","red",2400))}tryActivateTower(e){const t=this.state;if(!e||t.towers[e.id])return;const n=Dr;if((t.inv.scrap||0)<n.scrap||(t.inv.electronics||0)<n.electronics){this.audio.play("uiClose");const i=[];(t.inv.scrap||0)<n.scrap&&i.push(wt("ui.msg.scrapShort",{have:t.inv.scrap||0,need:n.scrap})),(t.inv.electronics||0)<n.electronics&&i.push(wt("ui.msg.electronicsShort",{have:t.inv.electronics||0,need:n.electronics})),this.ui.toast(wt("ui.msg.missingList",{list:i.join(", ")}),"lock","red",2800);return}t.inv.scrap-=n.scrap,t.inv.electronics-=n.electronics,t.towers[e.id]=!0,this.world.setTowerActive(e.id,!0),this.audio.play("tower"),this.cam.shake=Math.max(this.cam.shake,.3),this.spawnRing(e.x,e.z,5828834,1.2,6.5,.9),this.spawnBurst(e.x,le(e.x,e.z)+2.2,e.z,9175024,14,5),this.ui.toast(wt("ui.msg.towerActive",{name:e.name}),"shield","teal",3200),this.addXp(35),Ln.every(i=>t.towers[i.id])&&(this.world.openBarrier(),this.audio.play("barrier"),this.cam.shake=Math.max(this.cam.shake,.55),this.ui.showBanner({name:e("ui.msg.barrierName"),sub:e("ui.msg.barrierSub")}),this.ui.toast(e("ui.msg.allTowers"),"shield","quest",4600),this.addXp(80)),this.syncQuestProgress(),this.saveGame(!1)}readNote(e){const t=this.state;if(!e||e.collected)return;t.notes[e.id]=!0,e.collected=!0,e.diamond.visible=!1,e.halo.visible=!1,this.audio.play("pickup",{pitch:1}),this.ui.openNote(e),this.addXp(14),this.saveGame(!1),en.filter(i=>t.notes[i.id]).length===en.length&&(this.audio.play("quest"),this.ui.toast(D("ui.msg.allNotes"),"note","quest",3600),this.addXp(100))}tryFish(e){if(!e||e.cooldown>0)return;e.cooldown=9+Math.random()*4;const t=Math.random()<.25?2:1;this.addItem("fish",t),this.audio.play("splash"),this.world.spawn?.(0,0,0),this.spawnRing(e.x,e.z,10479359,.4,2.6,.7),this.spawnBurst(e.x,.5,e.z,14286840,8,3),this.ui.addFloater({x:e.x,y:1.8,z:e.z},wt("ui.msg.fishFloater",{n:t}),"loot"),this.addXp(6)}clearEnemies(){for(const e of this.enemies)e.model&&this.scene.remove(e.model),e.telegraph&&(this.cancelTelegraph(e.telegraph),e.telegraph=null);this.enemies=[]}spawnEnemies(){this.clearEnemies(),this.clearProjectiles();const e=this.state;if(!e)return;const t=hs(Date.now()&16777215^2654435769),n=this.world,i=this.lowPower?.8:1,a=(r,o,c)=>{if(le(r,o)<.75||n.blocked(r,o,c+.5)||Math.hypot(r-this.player.x,o-this.player.z)<12)return!0;for(const l of ci)if(Math.hypot(r-l.x,o-l.z)<11)return!0;for(const l of Ln)if(Math.hypot(r-l.x,o-l.z)<7)return!0;if(Math.hypot(r-5.7,o-43.6)<10||Math.hypot(r-4.6,o-46.9)<7)return!0;for(const l of n.fishing)if(Math.hypot(r-l.x,o-l.z)<4.5)return!0;for(const l of en)if(Math.hypot(r-l.x,o-l.z)<4)return!0;return!1};for(const r of lx){const o=Math.max(1,Math.round(r.count*i));for(let c=0;c<o;c++){const l=r.types[c%r.types.length],h=zr[l];for(let u=0;u<50;u++){const d=t()*Math.PI*2,f=Math.sqrt(t())*r.r,g=r.x+Math.sin(d)*f,x=r.z+Math.cos(d)*f;if(!a(g,x,h.radius)){this.createEnemy(l,g,x,t()*Math.PI*2);break}}}}e.quests.bossDefeated||(this.createEnemy("boss",38,-45.2,0),this.createEnemy("spitter",33.4,-45.4,1.2),this.createEnemy("spitter",42.6,-45.4,-1.2))}createEnemy(e,t,n,i=0){const a=zr[e];if(!a)return null;const r=le(t,n),o=wc(e,a);o.position.set(t,r,n),o.rotation.y=i,this.scene.add(o);const c={type:e,def:a,model:o,x:t,z:n,y:r,facing:i,hp:a.hp,maxHp:a.hp,dead:!1,isBoss:!!a.boss,aggro:!1,stunT:0,attackCd:.4+Math.random()*.7,windup:0,windupMax:0,windupKind:null,slamCd:2.2,volleyCd:2.4,slamX:0,slamZ:0,hitFlash:0,animT:Math.random()*5,deathT:0,radius:a.radius,telegraph:null,moving:!1,baseTilt:e==="runner"?.16:e==="brute"?.06:0};return this.enemies.push(c),c}updateEnemies(e){const t=this.player,n=t.x,i=t.z;for(let a=this.enemies.length-1;a>=0;a--){const r=this.enemies[a],o=r.model.userData;if(r.dead){r.deathT+=e;const x=Math.min(1,r.deathT/.45);r.model.rotation.x=-x*1.4,r.model.position.y=r.y-Math.max(0,r.deathT-.7)*1.1,o.hp.visible=!1,(r.deathT>1.45||r.model.position.y<r.y-3.2)&&(this.scene.remove(r.model),this.enemies.splice(a,1));continue}const c=n-r.x,l=i-r.z,h=Math.hypot(c,l)||1e-4;if(r.hitFlash=Math.max(0,r.hitFlash-e*5),r.attackCd=Math.max(0,r.attackCd-e),r.slamCd=Math.max(0,r.slamCd-e),r.volleyCd=Math.max(0,r.volleyCd-e),r.moving=!1,r.aggro?!r.isBoss&&h>r.def.aggro*1.9&&(r.aggro=!1,r.windup=0,r.windupKind=null):r.isBoss?h<18&&this.state.quests.stage==="q_boss"&&(r.aggro=!0,this.audio.play("roar"),this.cam.shake=Math.max(this.cam.shake,.5),this.ui.showBanner({name:D("ui.hud.bossName"),sub:D("ui.msg.bossSub")}),this.ui.toast(D("ui.msg.bossWakes"),"shield","red",3600)):h<r.def.aggro&&(r.aggro=!0,Math.random()<.3&&this.audio.play("zombie")),r.stunT>0){r.stunT=Math.max(0,r.stunT-e),this.animateEnemy(r,e,!1);continue}let u=0,d=0;const f=r.isBoss&&r.hp<r.maxHp*.4,g=r.def.speed*(f?1.22:1);if(r.windup>0)r.windup-=e,r.windup<=0&&this.resolveEnemyAttack(r);else if(r.aggro){const x=Math.atan2(c,l);r.facing+=as(x,r.facing)*Math.min(1,e*8),r.isBoss?r.slamCd<=0&&h<9?(r.slamX=n,r.slamZ=i,r.windup=1.22,r.windupMax=1.22,r.windupKind="slam",r.slamCd=f?3.8:5,r.telegraph=this.spawnTelegraph(n,i,4.6,1.22),this.audio.play("roar")):r.volleyCd<=0&&h>5.5&&h<21?(r.windup=.62,r.windupMax=.62,r.windupKind="volley",r.volleyCd=f?2.8:3.7,this.audio.play("zombie")):h>r.def.range-.4?(u=c/h*g,d=l/h*g):r.attackCd<=0&&(r.windup=.5,r.windupMax=.5,r.windupKind="melee",r.attackCd=r.def.atkCd*(f?.8:1)):r.def.ranged?(h<4.2?(u=-(c/h)*g*.72,d=-(l/h)*g*.72):h>r.def.range&&(u=c/h*g,d=l/h*g),h<=r.def.range&&r.attackCd<=0&&(r.windup=.52,r.windupMax=.52,r.windupKind="spit",r.attackCd=r.def.atkCd)):(h>r.def.range-.35&&(u=c/h*g,d=l/h*g),h<=r.def.range&&r.attackCd<=0&&(r.windup=r.type==="brute"?.62:.38,r.windupMax=r.windup,r.windupKind="melee",r.attackCd=r.def.atkCd))}if(u||d){const x=this.world.tryMove(r.x,r.z,u*e,d*e,r.radius*.82);let m=x.x,p=x.z;const _=m-n,b=p-i,v=Math.hypot(_,b),T=r.radius+t.radius+.05;v<T&&(v>1e-4?(m=n+_/v*T,p=i+b/v*T):(m=r.x,p=r.z),this.world.blocked(m,p,r.radius*.8)&&(m=r.x,p=r.z));for(const E of this.enemies){if(E===r||E.dead)continue;const P=m-E.x,C=p-E.z,M=Math.hypot(P,C),w=r.radius+E.radius;if(M>1e-4&&M<w){const R=(w-M)*.5;m+=P/M*R,p+=C/M*R}}this.world.blocked(m,p,r.radius*.82)||(r.x=m,r.z=p,r.moving=!0)}r.y=le(r.x,r.z),r.model.position.set(r.x,r.y,r.z),r.model.rotation.y=r.facing,this.animateEnemy(r,e,!0)}}animateEnemy(e,t,n){const i=e.model.userData;e.animT+=t*(e.moving?8.5*Math.min(1.6,e.def.speed/2.2):1.7);const a=e.moving?Math.abs(Math.sin(e.animT))*.075:Math.sin(this.time*1.7+e.animT*.2)*.02;i.bodyGroup.position.y=a;let r=e.baseTilt;if(e.windup>0&&e.windupMax>0){const h=1-Math.max(0,e.windup)/e.windupMax;r+=h*(e.windupKind==="slam"?-.35:e.windupKind==="spit"||e.windupKind==="volley"?-.2:.28)}i.bodyGroup.rotation.x+=(r-i.bodyGroup.rotation.x)*Math.min(1,t*14);const o=e.stunT>0?Math.sin(this.time*42)*.07:0;i.bodyGroup.rotation.z=o;const c=e.def.scale*(1+e.hitFlash*.09);i.bodyGroup.scale.setScalar(c),i.eyes.visible=e.stunT<=0||Math.sin(this.time*30)>0;const l=e.aggro||e.hp<e.maxHp;if(i.hp.visible=l&&n!==!1,i.hp.visible&&($g(e.model,e.hp/e.maxHp),this._hpQ.setFromAxisAngle(ox,-e.model.rotation.y),i.hp.quaternion.copy(this._hpQ).multiply(this.camera.quaternion)),i.aura){i.aura.rotation.z+=t*.9;const h=.22+.12*Math.sin(this.time*3.2);i.aura.material.opacity=e.hp<e.maxHp*.4?.55:h,i.aura.scale.setScalar(e.hp<e.maxHp*.4?1.1:1)}}resolveEnemyAttack(e){const t=e.windupKind;e.windupKind=null,e.windup=0;const n=this.player,i=n.x-e.x,a=n.z-e.z,r=Math.hypot(i,a)||1e-4;if(t==="spit")r<=e.def.range+1.8&&this.fireEnemyProjectile(e.x,e.z,n.x,n.z,{speed:8.6,dmg:e.def.dmg,color:13103213,radius:.22,life:2.3}),this.audio.play("zombie");else if(t==="volley"){const o=Math.atan2(i,a);for(const c of[-.32,0,.32]){const l=o+c;this.fireEnemyProjectile(e.x,e.z,e.x+Math.sin(l)*6,e.z+Math.cos(l)*6,{speed:9.5,dmg:13,color:16738898,radius:.3,life:2.6,offsetY:1.7})}this.audio.play("swing",{power:1})}else if(t==="slam"){const o=e.slamX,c=e.slamZ,l=4.6;e.telegraph&&(this.cancelTelegraph(e.telegraph),e.telegraph=null),this.spawnRing(o,c,16742986,l*1.08,l*.22,.45),this.spawnRing(o,c,16770736,l*.55,l*.08,.3),this.spawnBurst(o,le(o,c)+.5,c,16753485,16,6.5),this.audio.play("explosion"),this.cam.shake=Math.max(this.cam.shake,.62),Math.hypot(n.x-o,n.z-c)<l&&this.damagePlayer(26,{x:o,z:c})}else{const o=Math.abs(as(e.facing,Math.atan2(i,a)));r<=e.def.range+.55&&o<1.15?(this.damagePlayer(e.def.dmg,e),this.spawnBurst(n.x,le(n.x,n.z)+1.1,n.z,16747120,3,2.4)):this.audio.play("swing",{power:.35})}}damagePlayer(e,t=null){const n=this.state,i=this.player;if(!n||this.modal||n.hp<=0||i.invuln>0)return;const a=Math.max(1,Math.round(e));if(n.hp-=a,i.invuln=.45,this.ui.hurtFlash(),this.audio.play("hurtPlayer"),this.cam.shake=Math.max(this.cam.shake,.32+Math.min(.3,a*.012)),this.ui.addFloater({x:i.x,y:le(i.x,i.z)+2.05,z:i.z},`-${a}`,"hurt"),t){const r=i.x-t.x,o=i.z-t.z,c=Math.hypot(r,o);if(c>.001){const l=this.world.tryMove(i.x,i.z,r/c*.5,o/c*.5,i.radius);i.x=l.x,i.z=l.z}}n.hp<=0&&(n.hp=0,this.die())}die(){const e=this.state;!e||this.modal==="death"||(e.hp=0,e.stats.deaths=(e.stats.deaths||0)+1,this.modal="death",this.prompt=null,this.ui.setPrompt(null),this.clearProjectiles(),this.audio.play("hurt"),this.ui.showDeath(wt("ui.msg.deathStats",{time:Pc(e.playTime),level:e.level,kills:e.stats.kills||0})))}respawn(){const e=this.state;if(!e)return;e.hp=this.maxHp(),e.hunger=Math.max(e.hunger,80),this.stamina=this.maxStamina(),this.player.x=.8,this.player.z=49,this.player.facing=Math.PI,this.player.invuln=1.2,this.player.dodgeT=0,this.cam.yaw=os,this.cam.pitch=Li,this.cam.ready=!1,this.ui.hideDeath(),this.modal=null,this.ui.syncChrome(),this.clearEffects(),this.spawnEnemies(),this.ui.setPrompt(null);const t=hn(this.player.x,this.player.z);this.currentRegion=t?t.id:null,this.ui.showBanner(t),this.ui.toast(D("ui.msg.respawned"),"camp","green",2600),this.saveGame(!1)}openMenu(e="eq"){const t=this.state;!t||t.hp<=0||this.modal||(this.modal="menu",this.ui.menuTab=e,this.ui.renderMenu(),this.ui.el.menuOverlay.classList.remove("hidden"),this.audio.play("uiOpen"),this.ui.syncChrome(),this.ui.padUIActive&&this.ui.padEnsureFocus())}setLanguage(e){kg(e),this.ui.applyLanguage(),this.state&&this.updateInteractions()}toggleSound(){this.audio.init(),this.audio.setMuted(!this.audio.muted);try{localStorage.setItem(Cc,this.audio.muted?"1":"0")}catch{}this.ui.setSoundIcon(this.audio.muted),this.audio.muted||this.audio.play("ui"),this.ui.toast(D(this.audio.muted?"ui.msg.soundOff":"ui.msg.soundOn"),this.audio.muted?"soundOff":"soundOn","",1500)}restAt(e){const t=this.state;if(!t||this.modal!=="campfire")return;const n=this.world.campfires.find(i=>i.id===e);!n||!t.campfires[e]||(this.ui.closeCampfire(),t.hp=this.maxHp(),t.hunger=100,this.stamina=this.maxStamina(),this.staminaDelay=0,this.player.invuln=1.2,this.clearProjectiles(),this.clearEffects(),this.spawnEnemies(),this.cam.ready=!1,this.audio.play("campfire"),this.spawnRing(n.x,n.z,16758891,.6,5.2,.9),this.spawnBurst(n.x,n.y+.8,n.z,16761466,12,3.5),this.ui.addFloater({x:this.player.x,y:le(this.player.x,this.player.z)+2.1,z:this.player.z},D("ui.msg.restFloater"),"heal"),this.saveGame(!1),this.ui.toast(D("ui.msg.rested"),"camp","green",3400))}travelTo(e){const t=this.state;if(!t||this.modal!=="campfire"||!t.campfires[e])return;const n=this.world.campfires.find(o=>o.id===e);if(!n)return;let i=n.x,a=n.z+1.9;for(let o=0;o<3;o++){const c=1.9+o*.35;let l=!1;for(let h=0;h<10;h++){const u=h/10*Math.PI*2+o*.35,d=n.x+Math.sin(u)*c,f=n.z+Math.cos(u)*c;if(!this.world.blocked(d,f,this.player.radius)&&le(d,f)>.5){i=d,a=f,l=!0;break}}if(l)break}this.ui.closeCampfire(),this.player.x=i,this.player.z=a,this.player.facing=Math.atan2(n.x-i,n.z-a),this.player.invuln=1.2,this.player.dodgeT=0,this.cam.ready=!1,this.clearProjectiles(),this.clearEffects();const r=hn(i,a);this.currentRegion=r?r.id:null,this.regionTarget=null,this.regionTimer=0,this.ui.showBanner(r),this.audio.play("campfire"),this.spawnRing(n.x,n.z,16758891,.5,4,.8),this.saveGame(!1),this.ui.toast(wt("ui.msg.travel",{name:n.name}),"camp","green",2600)}requestRestart(){const e=performance.now();if(e-this.restartArmedAt>4e3){this.restartArmedAt=e,this.audio.play("ui");return}this.restartArmedAt=-99999;try{localStorage.removeItem(Ra)}catch{}this.startNewGame(),this.ui.toast(D("ui.msg.newGameStarted"),"check","green",2e3)}tryDodge(){const e=this.state,t=this.player;if(!e||this.modal||e.hp<=0||t.dodgeT>0)return;const n=Math.max(12,22-3*(e.skills.zwinnosc||0));if(this.stamina<n){this.dodgeMsgCd<=0&&(this.dodgeMsgCd=1.2,this.audio.play("uiClose"),this.ui.toast(D("ui.msg.noStamina"),"dodge","red",1500));return}const i=this.readMoveDir();let a,r;i?(a=i.dx,r=i.dz):(a=Math.sin(t.facing),r=Math.cos(t.facing)),t.dodgeX=a,t.dodgeZ=r,t.dodgeT=t.dodgeDur,t.invuln=Math.max(t.invuln,t.dodgeDur+.12),t.facing=Math.atan2(a,r),this.stamina=Math.max(0,this.stamina-n),this.staminaDelay=.65,this.audio.play("dodge"),this.spawnBurst(t.x,le(t.x,t.z)+.25,t.z,15260864,5,2.2)}tryBomb(){const e=this.state,t=this.player;if(!e||this.modal||e.hp<=0||this.bombCd>0)return;if((e.inv.firecracker||0)<=0){this.healMsgCd<=0&&(this.healMsgCd=1.2,this.audio.play("uiClose"),this.ui.toast(D("ui.msg.noBombs"),"bomb","red",2600));return}e.inv.firecracker-=1,this.bombCd=.75,this.audio.play("swing",{power:.9});let n=5.2,i=t.x,a=t.z;for(let r=0;r<5&&(i=t.x+Math.sin(t.facing)*n,a=t.z+Math.cos(t.facing)*n,!(le(i,a)>.35&&!this.world.blocked(i,a,.25)));r++)n*=.72;this.throwBomb(t.x,t.z,i,a)}throwBomb(e,t,n,i){const a=le(e,t)+1.15,r=le(n,i)+.2,o=new ue(this._bombGeo,this._bombMat),c=new ue(this._bombGlowGeo,this._bombGlowMat);c.position.set(0,.4,0),o.add(c),o.position.set(e,a,t),o.castShadow=!0,this.scene.add(o);const l=Math.hypot(n-e,i-t);this.projectiles.push({kind:"bomb",mesh:o,sx:e,sz:t,sy:a,x:e,z:t,y:a,tx:n,tz:i,ty:r,t:0,dur:Math.max(.42,l/10),spin:9})}explodeBomb(e,t){const i=le(e,t);this.audio.play("explosion"),this.cam.shake=Math.max(this.cam.shake,.55),this.spawnRing(e,t,16747850,4.1*1.05,4.1*.2,.42),this.spawnRing(e,t,16770736,4.1*.62,4.1*.08,.3),this.spawnBurst(e,i+.5,t,16753485,18,7),this.spawnBurst(e,i+.4,t,5988707,8,4.5);for(const r of this.enemies.slice()){if(r.dead)continue;const o=Math.hypot(r.x-e,r.z-t);if(o-r.radius>4.1)continue;const c=Math.max(.45,1-o/(4.1+1.5)*.55);this.damageEnemy(r,Math.round(72*c),{stun:.45})}for(const r of this.world.props.slice()){if(!r.alive)continue;const o=Math.hypot(r.x-e,r.z-t);if(o-r.radius>4.1)continue;const c=Math.max(.5,1-o/(4.1+1.5)*.5);this.damageProp(r,Math.round(90*c),{silent:!0})}Math.hypot(this.player.x-e,this.player.z-t)<4.1*.62&&this.spawnBurst(this.player.x,i+1,this.player.z,16757370,4,2.4)}particleMat(e){return this.particleMats.has(e)||this.particleMats.set(e,new bt({color:e,fog:!1})),this.particleMats.get(e)}orbMat(e){return this.orbMats.has(e)||this.orbMats.set(e,new bt({color:e,fog:!1})),this.orbMats.get(e)}spawnBurst(e,t,n,i=16777215,a=6,r=3.2){if(!this.scene)return;const o=this.particleMat(i),c=Math.max(1,Math.min(26,Math.round(a)));for(let l=0;l<c;l++){if(this.particles.length>170){const x=this.particles.shift();this.scene.remove(x.mesh)}const h=new ue(this._particleGeo,o);h.position.set(e+(Math.random()-.5)*.25,t+(Math.random()-.5)*.25,n+(Math.random()-.5)*.25);const u=.55+Math.random()*.85;h.scale.setScalar(u),h.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.scene.add(h);const d=Math.random()*Math.PI*2,f=r*(.35+Math.random()*.75),g=.38+Math.random()*.38;this.particles.push({mesh:h,base:u,life:g,max:g,vx:Math.cos(d)*f,vy:r*(.45+Math.random()*.7),vz:Math.sin(d)*f,rx:(Math.random()-.5)*13,rz:(Math.random()-.5)*13})}}spawnRing(e,t,n=16777215,i=.4,a=2.4,r=.5,o=.85){if(!this.scene)return;const c=new bt({color:n,transparent:!0,opacity:o,side:Tt,depthWrite:!1,fog:!1,blending:yn}),l=new ue(this._ringGeo,c);l.rotation.x=-Math.PI/2,l.position.set(e,Math.max(.12,le(e,t)+.1),t),l.scale.setScalar(Math.max(.05,i)),l.renderOrder=3,this.scene.add(l),this.effects.push({kind:"ring",mesh:l,mat:c,life:r,max:r,r0:i,r1:a,opacity:o})}spawnTelegraph(e,t,n,i=1.2){if(!this.scene)return null;const a=new it;a.position.set(e,Math.max(.12,le(e,t)+.11),t);const r=new bt({color:16730678,transparent:!0,opacity:.14,side:Tt,depthWrite:!1,fog:!1}),o=new bt({color:16742994,transparent:!0,opacity:.75,side:Tt,depthWrite:!1,fog:!1}),c=new ue(new gs(1,44),r);c.rotation.x=-Math.PI/2,c.position.y=.005;const l=new ue(new dn(.92,1,56),o);l.rotation.x=-Math.PI/2,a.add(c,l),a.scale.setScalar(n),a.renderOrder=2,this.scene.add(a);const h={group:a,fillMat:r,ringMat:o,fill:c,rim:l,x:e,z:t,r:n,life:i,max:i,radius:n};return this.telegraphs.push(h),h}cancelTelegraph(e){if(!e)return;e.group&&e.group.parent&&e.group.parent.remove(e.group),e.fill&&e.fill.geometry&&e.fill.geometry.dispose(),e.rim&&e.rim.geometry&&e.rim.geometry.dispose(),e.fillMat&&e.fillMat.dispose(),e.ringMat&&e.ringMat.dispose();const t=this.telegraphs.indexOf(e);t>=0&&this.telegraphs.splice(t,1)}fireEnemyProjectile(e,t,n,i,a={}){const r=n-e,o=i-t,c=Math.hypot(r,o)||1,l=a.speed||8.5,h=a.radius||.24,u=a.color||13103213,d=le(e,t)+1.1+(a.offsetY||0),f=new ue(this._orbGeo,this.orbMat(u));f.scale.setScalar(h),f.position.set(e,d,t),this.scene.add(f),this.projectiles.push({kind:"projectile",mesh:f,x:e,z:t,y:d,vx:r/c*l,vz:o/c*l,dmg:a.dmg||8,radius:h,life:a.life||2.3,color:u,spin:5+Math.random()*6})}updateProjectiles(e){const t=this.player;for(let n=this.projectiles.length-1;n>=0;n--){const i=this.projectiles[n];if(i.kind==="bomb"){i.t+=e/i.dur;const l=Math.min(1,i.t);i.x=Yn(i.sx,i.tx,l),i.z=Yn(i.sz,i.tz,l),i.y=Yn(i.sy,i.ty,l)+Math.sin(l*Math.PI)*2.2,i.mesh.position.set(i.x,i.y,i.z),i.mesh.rotation.x+=e*i.spin,i.mesh.rotation.z+=e*i.spin*.6,i.t>=1&&(this.scene.remove(i.mesh),this.projectiles.splice(n,1),this.explodeBomb(i.tx,i.tz));continue}i.life-=e;const a=i.x+i.vx*e,r=i.z+i.vz*e,o=le(a,r);if(i.life<=0||o<.12||this.world.blocked(a,r,.02)){this.scene.remove(i.mesh),this.projectiles.splice(n,1),this.spawnBurst(a,Math.max(.3,o+.5),r,i.color,3,2);continue}i.x=a,i.z=r,i.y=o+1.08,i.mesh.position.set(i.x,i.y,i.z),i.mesh.rotation.x+=e*i.spin,i.mesh.rotation.y+=e*i.spin*.7,Math.hypot(t.x-i.x,t.z-i.z)<i.radius+t.radius+.12&&t.invuln<=0&&(this.scene.remove(i.mesh),this.projectiles.splice(n,1),this.damagePlayer(i.dmg,i),this.spawnBurst(i.x,i.y,i.z,i.color,5,2.8))}}clearProjectiles(){for(const e of this.projectiles)e.mesh&&this.scene.remove(e.mesh);this.projectiles.length=0}updateEffects(e){for(let t=this.particles.length-1;t>=0;t--){const n=this.particles[t];if(n.life-=e,n.life<=0){this.scene.remove(n.mesh),this.particles.splice(t,1);continue}n.vy-=11*e,n.mesh.position.x+=n.vx*e,n.mesh.position.y+=n.vy*e,n.mesh.position.z+=n.vz*e,n.mesh.rotation.x+=n.rx*e,n.mesh.rotation.z+=n.rz*e;const i=le(n.mesh.position.x,n.mesh.position.z)+.05;n.mesh.position.y<i&&(n.mesh.position.y=i,n.vy=Math.abs(n.vy)*.25,n.vx*=.6,n.vz*=.6),n.mesh.scale.setScalar(n.base*Math.max(.05,n.life/n.max))}for(let t=this.effects.length-1;t>=0;t--){const n=this.effects[t];if(n.life-=e,n.life<=0){this.scene.remove(n.mesh),n.mat.dispose(),this.effects.splice(t,1);continue}const i=1-n.life/n.max,a=1-Math.pow(1-i,2);n.mesh.scale.setScalar(Math.max(.05,Yn(n.r0,n.r1,a))),n.mat.opacity=n.opacity*Math.pow(1-i,1.6)}for(let t=this.telegraphs.length-1;t>=0;t--){const n=this.telegraphs[t];if(n.life-=e,n.life<=0){this.cancelTelegraph(n);continue}const i=1-n.life/n.max,a=1+Math.sin(this.time*22)*.018;n.group.scale.setScalar(n.r*a),n.fillMat.opacity=.1+i*.24,n.ringMat.opacity=.55+.4*i}}clearEffects(){for(const e of this.telegraphs.slice())this.cancelTelegraph(e);for(const e of this.effects)e.mesh&&this.scene.remove(e.mesh),e.mat&&e.mat.dispose();this.effects.length=0;for(const e of this.particles)e.mesh&&this.scene.remove(e.mesh);this.particles.length=0}}const ux=new hx;ux.boot().catch(s=>{console.error("WYSPA ŚWIT — błąd uruchamiania:",s);const e=document.getElementById("loading-text");e&&(e.textContent=D("ui.loading.bootFail"))});
