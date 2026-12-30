(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const go="180",oh=0,Bo=1,ch=2,rl=1,al=2,Gn=3,Ln=0,Ve=1,Se=2,ri=0,Si=1,pn=2,Ho=3,Go=4,lh=5,_i=100,hh=101,uh=102,dh=103,fh=104,ph=200,mh=201,gh=202,xh=203,ya=204,Ma=205,vh=206,_h=207,yh=208,Mh=209,bh=210,wh=211,Sh=212,Eh=213,Th=214,ba=0,wa=1,Sa=2,Qi=3,Ea=4,Ta=5,Aa=6,Ca=7,ol=0,Ah=1,Ch=2,ai=0,Rh=1,Ph=2,zh=3,cl=4,Lh=5,Dh=6,Ih=7,ll=300,ts=301,es=302,Ra=303,Pa=304,Er=306,za=1e3,Mi=1001,La=1002,on=1003,Uh=1004,Bs=1005,Cn=1006,Pr=1007,bi=1008,Dn=1009,hl=1010,ul=1011,As=1012,xo=1013,Ei=1014,Rn=1015,Ns=1016,vo=1017,_o=1018,Cs=1020,dl=35902,fl=35899,pl=1021,ml=1022,Mn=1023,Rs=1026,Ps=1027,yo=1028,Mo=1029,gl=1030,bo=1031,wo=1033,gr=33776,xr=33777,vr=33778,_r=33779,Da=35840,Ia=35841,Ua=35842,Na=35843,ka=36196,Fa=37492,Oa=37496,Ba=37808,Ha=37809,Ga=37810,Va=37811,Wa=37812,Xa=37813,qa=37814,$a=37815,ja=37816,Ya=37817,Za=37818,Ka=37819,Ja=37820,Qa=37821,to=36492,eo=36494,no=36495,io=36283,so=36284,ro=36285,ao=36286,Nh=3200,kh=3201,xl=0,Fh=1,ni="",nn="srgb",ns="srgb-linear",br="linear",ce="srgb",zi=7680,Vo=519,Oh=512,Bh=513,Hh=514,vl=515,Gh=516,Vh=517,Wh=518,Xh=519,Wo=35044,Xo="300 es",Pn=2e3,wr=2001;class as{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zr=Math.PI/180,oo=180/Math.PI;function os(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[s&255]+Oe[s>>8&255]+Oe[s>>16&255]+Oe[s>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Zt(s,t,e){return Math.max(t,Math.min(e,s))}function qh(s,t){return(s%t+t)%t}function Lr(s,t,e){return(1-e)*s+e*t}function fs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function $e(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $n{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*v,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const T=Math.sqrt(_),E=Math.atan2(T,p*M);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}const x=o*M;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dr.copy(this).projectOnVector(t),this.sub(Dr)}reflect(t){return this.sub(Dr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dr=new L,qo=new $n;class Xt{constructor(t,e,n,i,r,a,o,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],M=i[1],_=i[4],x=i[7],T=i[2],E=i[5],P=i[8];return r[0]=a*v+o*M+l*T,r[3]=a*m+o*_+l*E,r[6]=a*p+o*x+l*P,r[1]=c*v+h*M+u*T,r[4]=c*m+h*_+u*E,r[7]=c*p+h*x+u*P,r[2]=d*v+f*M+g*T,r[5]=d*m+f*_+g*E,r[8]=d*p+f*x+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ir.makeScale(t,e)),this}rotate(t){return this.premultiply(Ir.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ir.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ir=new Xt;function _l(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $h(){const s=Sr("canvas");return s.style.display="block",s}const $o={};function zs(s){s in $o||($o[s]=!0,console.warn(s))}function jh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const jo=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yo=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yh(){const s={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ni?br:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return zs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return zs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ns]:{primaries:t,whitePoint:n,transfer:br,toXYZ:jo,fromXYZ:Yo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:jo,fromXYZ:Yo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),s}const ee=Yh();function qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Zi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Li;class Zh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Li===void 0&&(Li=Sr("canvas")),Li.width=t.width,Li.height=t.height;const i=Li.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Li}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Sr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kh=0;class So{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ur(i[a].image)):r.push(Ur(i[a]))}else r=Ur(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ur(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Zh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jh=0;const Nr=new L;class We extends as{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=Mi,i=Mi,r=Cn,a=bi,o=Mn,l=Dn,c=We.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=os(),this.name="",this.source=new So(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nr).x}get height(){return this.source.getSize(Nr).y}get depth(){return this.source.getSize(Nr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case za:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case La:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case za:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case La:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=ll;We.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,i=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(f+1)/2,T=(p+1)/2,E=(h+d)/4,P=(u+v)/4,C=(g+m)/4;return _>x&&_>T?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=E/n,r=P/n):x>T?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=E/i,r=C/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=P/r,i=C/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qh extends as{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new We(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new So(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ti extends Qh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class yl extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class tu extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ri{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(t.matrixWorld),this.union(Hs)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ps),Gs.subVectors(this.max,ps),Di.subVectors(t.a,ps),Ii.subVectors(t.b,ps),Ui.subVectors(t.c,ps),jn.subVectors(Ii,Di),Yn.subVectors(Ui,Ii),hi.subVectors(Di,Ui);let e=[0,-jn.z,jn.y,0,-Yn.z,Yn.y,0,-hi.z,hi.y,jn.z,0,-jn.x,Yn.z,0,-Yn.x,hi.z,0,-hi.x,-jn.y,jn.x,0,-Yn.y,Yn.x,0,-hi.y,hi.x,0];return!kr(e,Di,Ii,Ui,Gs)||(e=[1,0,0,0,1,0,0,0,1],!kr(e,Di,Ii,Ui,Gs))?!1:(Vs.crossVectors(jn,Yn),e=[Vs.x,Vs.y,Vs.z],kr(e,Di,Ii,Ui,Gs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const kn=[new L,new L,new L,new L,new L,new L,new L,new L],gn=new L,Hs=new Ri,Di=new L,Ii=new L,Ui=new L,jn=new L,Yn=new L,hi=new L,ps=new L,Gs=new L,Vs=new L,ui=new L;function kr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ui.fromArray(s,r);const o=i.x*Math.abs(ui.x)+i.y*Math.abs(ui.y)+i.z*Math.abs(ui.z),l=t.dot(ui),c=e.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const eu=new Ri,ms=new L,Fr=new L;class cs{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):eu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ms.subVectors(t,this.center);const e=ms.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ms,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ms.copy(t.center).add(Fr)),this.expandByPoint(ms.copy(t.center).sub(Fr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Fn=new L,Or=new L,Ws=new L,Zn=new L,Br=new L,Xs=new L,Hr=new L;class Ml{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Or.copy(t).add(e).multiplyScalar(.5),Ws.copy(e).sub(t).normalize(),Zn.copy(this.origin).sub(Or);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ws),o=Zn.dot(this.direction),l=-Zn.dot(Ws),c=Zn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Or).addScaledVector(Ws,d),f}intersectSphere(t,e){Fn.subVectors(t.center,this.origin);const n=Fn.dot(this.direction),i=Fn.dot(Fn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,i,r){Br.subVectors(e,t),Xs.subVectors(n,t),Hr.crossVectors(Br,Xs);let a=this.direction.dot(Hr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zn.subVectors(this.origin,t);const l=o*this.direction.dot(Xs.crossVectors(Zn,Xs));if(l<0)return null;const c=o*this.direction.dot(Br.cross(Zn));if(c<0||l+c>a)return null;const h=-o*Zn.dot(Hr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qt{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,g,v,m){Qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,g,v,m)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ni.setFromMatrixColumn(t,0).length(),r=1/Ni.setFromMatrixColumn(t,1).length(),a=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nu,t,iu)}lookAt(t,e,n){const i=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Kn.crossVectors(n,tn),Kn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Kn.crossVectors(n,tn)),Kn.normalize(),qs.crossVectors(tn,Kn),i[0]=Kn.x,i[4]=qs.x,i[8]=tn.x,i[1]=Kn.y,i[5]=qs.y,i[9]=tn.y,i[2]=Kn.z,i[6]=qs.z,i[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],_=n[7],x=n[11],T=n[15],E=i[0],P=i[4],C=i[8],w=i[12],b=i[1],R=i[5],I=i[9],F=i[13],G=i[2],V=i[6],W=i[10],Y=i[14],H=i[3],st=i[7],ut=i[11],Pt=i[15];return r[0]=a*E+o*b+l*G+c*H,r[4]=a*P+o*R+l*V+c*st,r[8]=a*C+o*I+l*W+c*ut,r[12]=a*w+o*F+l*Y+c*Pt,r[1]=h*E+u*b+d*G+f*H,r[5]=h*P+u*R+d*V+f*st,r[9]=h*C+u*I+d*W+f*ut,r[13]=h*w+u*F+d*Y+f*Pt,r[2]=g*E+v*b+m*G+p*H,r[6]=g*P+v*R+m*V+p*st,r[10]=g*C+v*I+m*W+p*ut,r[14]=g*w+v*F+m*Y+p*Pt,r[3]=M*E+_*b+x*G+T*H,r[7]=M*P+_*R+x*V+T*st,r[11]=M*C+_*I+x*W+T*ut,r[15]=M*w+_*F+x*Y+T*Pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+v*(+e*l*f-e*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,_=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,x=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,T=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,E=e*M+n*_+i*x+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/E;return t[0]=M*P,t[1]=(v*d*r-u*m*r-v*i*f+n*m*f+u*i*p-n*d*p)*P,t[2]=(o*m*r-v*l*r+v*i*c-n*m*c-o*i*p+n*l*p)*P,t[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*P,t[4]=_*P,t[5]=(h*m*r-g*d*r+g*i*f-e*m*f-h*i*p+e*d*p)*P,t[6]=(g*l*r-a*m*r-g*i*c+e*m*c+a*i*p-e*l*p)*P,t[7]=(a*d*r-h*l*r+h*i*c-e*d*c-a*i*f+e*l*f)*P,t[8]=x*P,t[9]=(g*u*r-h*v*r-g*n*f+e*v*f+h*n*p-e*u*p)*P,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*P,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*P,t[12]=T*P,t[13]=(h*v*i-g*u*i+g*n*d-e*v*d-h*n*m+e*u*m)*P,t[14]=(g*o*i-a*v*i-g*n*l+e*v*l+a*n*m-e*o*m)*P,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*P,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,M=l*c,_=l*h,x=l*u,T=n.x,E=n.y,P=n.z;return i[0]=(1-(v+p))*T,i[1]=(f+x)*T,i[2]=(g-_)*T,i[3]=0,i[4]=(f-x)*E,i[5]=(1-(d+p))*E,i[6]=(m+M)*E,i[7]=0,i[8]=(g+_)*P,i[9]=(m-M)*P,i[10]=(1-(d+v))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ni.set(i[0],i[1],i[2]).length();const a=Ni.set(i[4],i[5],i[6]).length(),o=Ni.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],xn.copy(this);const c=1/r,h=1/a,u=1/o;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Pn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Pn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===wr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Pn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Pn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===wr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ni=new L,xn=new Qt,nu=new L(0,0,0),iu=new L(1,1,1),Kn=new L,qs=new L,tn=new L,Zo=new Qt,Ko=new $n;class Sn{constructor(t=0,e=0,n=0,i=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ko.setFromEuler(this),this.setFromQuaternion(Ko,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class bl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let su=0;const Jo=new L,ki=new $n,On=new Qt,$s=new L,gs=new L,ru=new L,au=new $n,Qo=new L(1,0,0),tc=new L(0,1,0),ec=new L(0,0,1),nc={type:"added"},ou={type:"removed"},Fi={type:"childadded",child:null},Gr={type:"childremoved",child:null};class Pe extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new L,e=new Sn,n=new $n,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Xt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(Qo,t)}rotateY(t){return this.rotateOnAxis(tc,t)}rotateZ(t){return this.rotateOnAxis(ec,t)}translateOnAxis(t,e){return Jo.copy(t).applyQuaternion(this.quaternion),this.position.add(Jo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qo,t)}translateY(t){return this.translateOnAxis(tc,t)}translateZ(t){return this.translateOnAxis(ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$s.copy(t):$s.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(gs,$s,this.up):On.lookAt($s,gs,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),ki.setFromRotationMatrix(On),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nc),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ou),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nc),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,t,ru),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,au,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Pe.DEFAULT_UP=new L(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new L,Bn=new L,Vr=new L,Hn=new L,Oi=new L,Bi=new L,ic=new L,Wr=new L,Xr=new L,qr=new L,$r=new he,jr=new he,Yr=new he;class _n{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),vn.subVectors(t,e),i.cross(vn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){vn.subVectors(i,e),Bn.subVectors(n,e),Vr.subVectors(t,e);const a=vn.dot(vn),o=vn.dot(Bn),l=vn.dot(Vr),c=Bn.dot(Bn),h=Bn.dot(Vr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return $r.setScalar(0),jr.setScalar(0),Yr.setScalar(0),$r.fromBufferAttribute(t,e),jr.fromBufferAttribute(t,n),Yr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector($r,r.x),a.addScaledVector(jr,r.y),a.addScaledVector(Yr,r.z),a}static isFrontFacing(t,e,n,i){return vn.subVectors(n,e),Bn.subVectors(t,e),vn.cross(Bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),vn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return _n.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return _n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Oi.subVectors(i,n),Bi.subVectors(r,n),Wr.subVectors(t,n);const l=Oi.dot(Wr),c=Bi.dot(Wr);if(l<=0&&c<=0)return e.copy(n);Xr.subVectors(t,i);const h=Oi.dot(Xr),u=Bi.dot(Xr);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Oi,a);qr.subVectors(t,r);const f=Oi.dot(qr),g=Bi.dot(qr);if(g>=0&&f<=g)return e.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Bi,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return ic.subVectors(r,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(ic,o);const p=1/(m+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(Oi,a).addScaledVector(Bi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},js={h:0,s:0,l:0};function Zr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=qh(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Zr(a,r,t+1/3),this.g=Zr(a,r,t),this.b=Zr(a,r,t-1/3)}return ee.colorSpaceToWorking(this,i),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=wl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return ee.workingToColorSpace(Be.copy(this),t),Math.round(Zt(Be.r*255,0,255))*65536+Math.round(Zt(Be.g*255,0,255))*256+Math.round(Zt(Be.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Be.copy(this),e);const n=Be.r,i=Be.g,r=Be.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=nn){ee.workingToColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,i=Be.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(js);const n=Lr(Jn.h,js.h,e),i=Lr(Jn.s,js.s,e),r=Lr(Jn.l,js.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new pt;pt.NAMES=wl;let cu=0;class ls extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=os(),this.name="",this.type="Material",this.blending=Si,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=Ma,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Si&&(n.blending=this.blending),this.side!==Ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Ma&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ve extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new L,Ys=new gt;let lu=0;class Xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wo,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ys.fromBufferAttribute(this,e),Ys.applyMatrix3(t),this.setXY(e,Ys.x,Ys.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wo&&(t.usage=this.usage),t}}class Sl extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class El extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let hu=0;const un=new Qt,Kr=new Pe,Hi=new L,en=new Ri,xs=new Ri,Ie=new L;class Ne extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_l(t)?El:Sl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return Kr.lookAt(t),Kr.updateMatrix(),this.applyMatrix4(Kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(en.min,xs.min),en.expandByPoint(Ie),Ie.addVectors(en.max,xs.max),en.expandByPoint(Ie)):(en.expandByPoint(xs.min),en.expandByPoint(xs.max))}en.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ie.fromBufferAttribute(o,c),l&&(Hi.fromBufferAttribute(t,c),Ie.add(Hi)),i=Math.max(i,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;const c=new L,h=new L,u=new L,d=new gt,f=new gt,g=new gt,v=new L,m=new L;function p(C,w,b){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[C].add(v),o[w].add(v),o[b].add(v),l[C].add(m),l[w].add(m),l[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,w=M.length;C<w;++C){const b=M[C],R=b.start,I=b.count;for(let F=R,G=R+I;F<G;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const _=new L,x=new L,T=new L,E=new L;function P(C){T.fromBufferAttribute(i,C),E.copy(T);const w=o[C];_.copy(w),_.sub(T.multiplyScalar(T.dot(w))).normalize(),x.crossVectors(E,w);const R=x.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,R)}for(let C=0,w=M.length;C<w;++C){const b=M[C],R=b.start,I=b.count;for(let F=R,G=R+I;F<G;F+=3)P(t.getX(F+0)),P(t.getX(F+1)),P(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Xe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sc=new Qt,di=new Ml,Zs=new cs,rc=new L,Ks=new L,Js=new L,Qs=new L,Jr=new L,tr=new L,ac=new L,er=new L;class ht extends Pe{constructor(t=new Ne,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Jr.fromBufferAttribute(u,t),a?tr.addScaledVector(Jr,h):tr.addScaledVector(Jr.sub(e),h))}e.add(tr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(Zs.containsPoint(di.origin)===!1&&(di.intersectSphere(Zs,rc)===null||di.origin.distanceToSquared(rc)>(t.far-t.near)**2))&&(sc.copy(r).invert(),di.copy(t.ray).applyMatrix4(sc),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,T=_;x<T;x+=3){const E=o.getX(x),P=o.getX(x+1),C=o.getX(x+2);i=nr(this,p,t,n,c,h,u,E,P,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);i=nr(this,a,t,n,c,h,u,M,_,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,T=_;x<T;x+=3){const E=x,P=x+1,C=x+2;i=nr(this,p,t,n,c,h,u,E,P,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,_=m+1,x=m+2;i=nr(this,a,t,n,c,h,u,M,_,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function uu(s,t,e,n,i,r,a,o){let l;if(t.side===Ve?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ln,o),l===null)return null;er.copy(o),er.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(er);return c<e.near||c>e.far?null:{distance:c,point:er.clone(),object:s}}function nr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Ks),s.getVertexPosition(l,Js),s.getVertexPosition(c,Qs);const h=uu(s,t,e,n,Ks,Js,Qs,ac);if(h){const u=new L;_n.getBarycoord(ac,Ks,Js,Qs,u),i&&(h.uv=_n.getInterpolatedAttribute(i,o,l,c,u,new gt)),r&&(h.uv1=_n.getInterpolatedAttribute(r,o,l,c,u,new gt)),a&&(h.normal=_n.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};_n.getNormal(Ks,Js,Qs,d.normal),h.face=d,h.barycoord=u}return h}class xt extends Ne{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function g(v,m,p,M,_,x,T,E,P,C,w){const b=x/P,R=T/C,I=x/2,F=T/2,G=E/2,V=P+1,W=C+1;let Y=0,H=0;const st=new L;for(let ut=0;ut<W;ut++){const Pt=ut*R-F;for(let Yt=0;Yt<V;Yt++){const fe=Yt*b-I;st[v]=fe*M,st[m]=Pt*_,st[p]=G,c.push(st.x,st.y,st.z),st[v]=0,st[m]=0,st[p]=E>0?1:-1,h.push(st.x,st.y,st.z),u.push(Yt/P),u.push(1-ut/C),Y+=1}}for(let ut=0;ut<C;ut++)for(let Pt=0;Pt<P;Pt++){const Yt=d+Pt+V*ut,fe=d+Pt+V*(ut+1),_e=d+(Pt+1)+V*(ut+1),ie=d+(Pt+1)+V*ut;l.push(Yt,fe,ie),l.push(fe,_e,ie),H+=6}o.addGroup(f,H,w),f+=H,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function is(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ge(s){const t={};for(let e=0;e<s.length;e++){const n=is(s[e]);for(const i in n)t[i]=n[i]}return t}function du(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Tl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const fu={clone:is,merge:Ge};var pu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mn extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pu,this.fragmentShader=mu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=du(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Al extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new L,oc=new gt,cc=new gt;class sn extends Al{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=oo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oo*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,oc,cc),e.subVectors(cc,oc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Gi=-90,Vi=1;class gu extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new sn(Gi,Vi,t,e);i.layers=this.layers,this.add(i);const r=new sn(Gi,Vi,t,e);r.layers=this.layers,this.add(r);const a=new sn(Gi,Vi,t,e);a.layers=this.layers,this.add(a);const o=new sn(Gi,Vi,t,e);o.layers=this.layers,this.add(o);const l=new sn(Gi,Vi,t,e);l.layers=this.layers,this.add(l);const c=new sn(Gi,Vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Cl extends We{constructor(t=[],e=ts,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xu extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Cl(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xt(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:ri});r.uniforms.tEquirect.value=e;const a=new ht(i,r),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=Cn),new gu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class ne extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vu={type:"move"};class Qr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vu)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Eo{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new pt(t),this.near=e,this.far=n}clone(){return new Eo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _u extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class yu extends We{constructor(t=null,e=1,n=1,i,r,a,o,l,c=on,h=on,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lc extends Xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wi=new Qt,hc=new Qt,ir=[],uc=new Ri,Mu=new Qt,vs=new ht,_s=new cs;class bu extends ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Mu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),uc.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(uc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),_s.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(_s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),t.ray.intersectsSphere(_s)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Wi),hc.multiplyMatrices(n,Wi),vs.matrixWorld=hc,vs.raycast(t,ir);for(let a=0,o=ir.length;a<o;a++){const l=ir[a];l.instanceId=r,l.object=this,e.push(l)}ir.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new lc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new yu(new Float32Array(i*this.count),i,this.count,yo,Rn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ta=new L,wu=new L,Su=new Xt;class xi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ta.subVectors(n,e).cross(wu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ta),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Su.getNormalMatrix(t),i=this.coplanarPoint(ta).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new cs,Eu=new gt(.5,.5),sr=new L;class To{constructor(t=new xi,e=new xi,n=new xi,i=new xi,r=new xi,a=new xi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],M=r[12],_=r[13],x=r[14],T=r[15];if(i[0].setComponents(c-a,f-h,p-g,T-M).normalize(),i[1].setComponents(c+a,f+h,p+g,T+M).normalize(),i[2].setComponents(c+o,f+u,p+v,T+_).normalize(),i[3].setComponents(c-o,f-u,p-v,T-_).normalize(),n)i[4].setComponents(l,d,m,x).normalize(),i[5].setComponents(c-l,f-d,p-m,T-x).normalize();else if(i[4].setComponents(c-l,f-d,p-m,T-x).normalize(),e===Pn)i[5].setComponents(c+l,f+d,p+m,T+x).normalize();else if(e===wr)i[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){fi.center.set(0,0,0);const e=Eu.distanceTo(t.center);return fi.radius=.7071067811865476+e,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(sr.x=i.normal.x>0?t.max.x:t.min.x,sr.y=i.normal.y>0?t.max.y:t.min.y,sr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(sr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Rl extends ls{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const dc=new Qt,co=new Ml,rr=new cs,ar=new L;class Tu extends Pe{constructor(t=new Ne,e=new Rl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(i),rr.radius+=r,t.ray.intersectsSphere(rr)===!1)return;dc.copy(i).invert(),co.copy(t.ray).applyMatrix4(dc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);ar.fromBufferAttribute(u,m),fc(ar,m,l,i,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)ar.fromBufferAttribute(u,g),fc(ar,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function fc(s,t,e,n,i,r,a){const o=co.distanceSqToPoint(s);if(o<e){const l=new L;co.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Pl extends We{constructor(t,e,n=Ei,i,r,a,o=on,l=on,c,h=Rs,u=1){if(h!==Rs&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new So(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class zl extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ss extends Ne{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new L,h=new gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ss(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Et extends Ne{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function M(){const x=new L,T=new L;let E=0;const P=(e-t)/n;for(let C=0;C<=r;C++){const w=[],b=C/r,R=b*(e-t)+t;for(let I=0;I<=i;I++){const F=I/i,G=F*l+o,V=Math.sin(G),W=Math.cos(G);T.x=R*V,T.y=-b*n+m,T.z=R*W,u.push(T.x,T.y,T.z),x.set(V,P,W).normalize(),d.push(x.x,x.y,x.z),f.push(F,1-b),w.push(g++)}v.push(w)}for(let C=0;C<i;C++)for(let w=0;w<r;w++){const b=v[w][C],R=v[w+1][C],I=v[w+1][C+1],F=v[w][C+1];(t>0||w!==0)&&(h.push(b,R,F),E+=3),(e>0||w!==r-1)&&(h.push(R,I,F),E+=3)}c.addGroup(p,E,0),p+=E}function _(x){const T=g,E=new gt,P=new L;let C=0;const w=x===!0?t:e,b=x===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;const R=g;for(let I=0;I<=i;I++){const G=I/i*l+o,V=Math.cos(G),W=Math.sin(G);P.x=w*W,P.y=m*b,P.z=w*V,u.push(P.x,P.y,P.z),d.push(0,b,0),E.x=V*.5+.5,E.y=W*.5*b+.5,f.push(E.x,E.y),g++}for(let I=0;I<i;I++){const F=T+I,G=R+I;x===!0?h.push(G,G+1,F):h.push(G+1,G,F),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Et(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ke extends Et{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ke(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ks extends Ne{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const _=new L,x=new L,T=new L;for(let E=0;E<e.length;E+=3)f(e[E+0],_),f(e[E+1],x),f(e[E+2],T),l(_,x,T,M)}function l(M,_,x,T){const E=T+1,P=[];for(let C=0;C<=E;C++){P[C]=[];const w=M.clone().lerp(x,C/E),b=_.clone().lerp(x,C/E),R=E-C;for(let I=0;I<=R;I++)I===0&&C===E?P[C][I]=w:P[C][I]=w.clone().lerp(b,I/R)}for(let C=0;C<E;C++)for(let w=0;w<2*(E-C)-1;w++){const b=Math.floor(w/2);w%2===0?(d(P[C][b+1]),d(P[C+1][b]),d(P[C][b])):(d(P[C][b+1]),d(P[C+1][b+1]),d(P[C+1][b]))}}function c(M){const _=new L;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(M),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){const M=new L;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];const x=m(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;a.push(x,1-T)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const _=a[M+0],x=a[M+2],T=a[M+4],E=Math.max(_,x,T),P=Math.min(_,x,T);E>.9&&P<.1&&(_<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,_){const x=M*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function g(){const M=new L,_=new L,x=new L,T=new L,E=new gt,P=new gt,C=new gt;for(let w=0,b=0;w<r.length;w+=9,b+=6){M.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),E.set(a[b+0],a[b+1]),P.set(a[b+2],a[b+3]),C.set(a[b+4],a[b+5]),T.copy(M).add(_).add(x).divideScalar(3);const R=m(T);v(E,b+0,M,R),v(P,b+2,_,R),v(C,b+4,x,R)}}function v(M,_,x,T){T<0&&M.x===1&&(a[_]=M.x-1),x.x===0&&x.z===0&&(a[_]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.vertices,t.indices,t.radius,t.details)}}class Ki extends ks{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ki(t.radius,t.detail)}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new gt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,i=[],r=[],a=[],o=new L,l=new Qt;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Zt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Zt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ao extends Un{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Au extends Ao{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Co(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const or=new L,ea=new Co,na=new Co,ia=new Co;class Ll extends Un{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(or.subVectors(i[0],i[1]).add(i[0]),c=or);const u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(or.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=or),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ea.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),na.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),ia.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ea.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),na.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ia.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ea.calc(l),na.calc(l),ia.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function pc(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Cu(s,t){const e=1-s;return e*e*t}function Ru(s,t){return 2*(1-s)*s*t}function Pu(s,t){return s*s*t}function Ss(s,t,e,n){return Cu(s,t)+Ru(s,e)+Pu(s,n)}function zu(s,t){const e=1-s;return e*e*e*t}function Lu(s,t){const e=1-s;return 3*e*e*s*t}function Du(s,t){return 3*(1-s)*s*s*t}function Iu(s,t){return s*s*s*t}function Es(s,t,e,n,i){return zu(s,t)+Lu(s,e)+Du(s,n)+Iu(s,i)}class Dl extends Un{constructor(t=new gt,e=new gt,n=new gt,i=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new gt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,i.x,r.x,a.x,o.x),Es(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Uu extends Un{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,i.x,r.x,a.x,o.x),Es(t,i.y,r.y,a.y,o.y),Es(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Il extends Un{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nu extends Un{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ul extends Un{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ss(t,i.x,r.x,a.x),Ss(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ku extends Un{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ss(t,i.x,r.x,a.x),Ss(t,i.y,r.y,a.y),Ss(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nl extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(pc(o,l.x,c.x,h.x,u.x),pc(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new gt().fromArray(i))}return this}}var mc=Object.freeze({__proto__:null,ArcCurve:Au,CatmullRomCurve3:Ll,CubicBezierCurve:Dl,CubicBezierCurve3:Uu,EllipseCurve:Ao,LineCurve:Il,LineCurve3:Nu,QuadraticBezierCurve:Ul,QuadraticBezierCurve3:ku,SplineCurve:Nl});class Fu extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new mc[i.type]().fromJSON(i))}return this}}class gc extends Fu{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Il(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Ul(this.currentPoint.clone(),new gt(t,e),new gt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new Dl(this.currentPoint.clone(),new gt(t,e),new gt(n,i),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Nl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new Ao(t,e,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class kl extends gc{constructor(t){super(t),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new gc().fromJSON(i))}return this}}function Ou(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Fl(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Wu(s,t,r,e)),s.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){const f=s[d],g=s[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ls(r,a,e,o,l,c,0),a}function Fl(s,t,e,n,i){let r;if(i===ed(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=xc(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=xc(a/n|0,s[a],s[a+1],r);return r&&rs(r,r.next)&&(Is(r),r=r.next),r}function Ai(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(rs(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Is(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ls(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Yu(s,n,i,r);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?Hu(s,n,i,r):Bu(s)){t.push(l.i,s.i,c.i),Is(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Gu(Ai(s),t),Ls(s,t,e,n,i,r,2)):a===2&&Vu(s,t,e,n,i,r):Ls(Ai(s),t,e,n,i,r,1);break}}}function Bu(s){const t=s.prev,e=s,n=s.next;if(Ee(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&bs(i,o,r,l,a,c,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hu(s,t,e,n){const i=s.prev,r=s,a=s.next;if(Ee(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),v=Math.max(o,l,c),m=Math.max(h,u,d),p=lo(f,g,t,e,n),M=lo(v,m,t,e,n);let _=s.prevZ,x=s.nextZ;for(;_&&_.z>=p&&x&&x.z<=M;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==a&&bs(o,h,l,u,c,d,_.x,_.y)&&Ee(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&bs(o,h,l,u,c,d,x.x,x.y)&&Ee(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==a&&bs(o,h,l,u,c,d,_.x,_.y)&&Ee(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&bs(o,h,l,u,c,d,x.x,x.y)&&Ee(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Gu(s,t){let e=s;do{const n=e.prev,i=e.next.next;!rs(n,i)&&Bl(n,e,e.next,i)&&Ds(n,i)&&Ds(i,n)&&(t.push(n.i,e.i,i.i),Is(e),Is(e.next),e=s=i),e=e.next}while(e!==s);return Ai(e)}function Vu(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ju(a,o)){let l=Hl(a,o);a=Ai(a,a.next),l=Ai(l,l.next),Ls(a,t,e,n,i,r,0),Ls(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Wu(s,t,e,n){const i=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Fl(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Ku(c))}i.sort(Xu);for(let r=0;r<i.length;r++)e=qu(i[r],e);return e}function Xu(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function qu(s,t){const e=$u(s,t);if(!e)return t;const n=Hl(e,s);return Ai(n,n.next),Ai(e,e.next)}function $u(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,a;if(rs(s,e))return e;do{if(rs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ol(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Ds(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&ju(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function ju(s,t){return Ee(s.prev,s,t.prev)<0&&Ee(t.next,s,s.next)<0}function Yu(s,t,e,n){let i=s;do i.z===0&&(i.z=lo(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Zu(i)}function Zu(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function lo(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Ku(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ol(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function bs(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Ol(s,t,e,n,i,r,a,o)}function Ju(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Qu(s,t)&&(Ds(s,t)&&Ds(t,s)&&td(s,t)&&(Ee(s.prev,s,t.prev)||Ee(s,t.prev,t))||rs(s,t)&&Ee(s.prev,s,s.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function rs(s,t){return s.x===t.x&&s.y===t.y}function Bl(s,t,e,n){const i=lr(Ee(s,t,e)),r=lr(Ee(s,t,n)),a=lr(Ee(e,n,s)),o=lr(Ee(e,n,t));return!!(i!==r&&a!==o||i===0&&cr(s,e,t)||r===0&&cr(s,n,t)||a===0&&cr(e,s,n)||o===0&&cr(e,t,n))}function cr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function lr(s){return s>0?1:s<0?-1:0}function Qu(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Bl(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ds(s,t){return Ee(s.prev,s,s.next)<0?Ee(s,t,s.next)>=0&&Ee(s,s.prev,t)>=0:Ee(s,t,s.prev)<0||Ee(s,s.next,t)<0}function td(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Hl(s,t){const e=ho(s.i,s.x,s.y),n=ho(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xc(s,t,e,n){const i=ho(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Is(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ho(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ed(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class nd{static triangulate(t,e,n=2){return Ou(t,e,n)}}class Ts{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ts.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];vc(t),_c(n,t);let a=t.length;e.forEach(vc);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,_c(n,e[l]);const o=nd.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function vc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function _c(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class ke extends ks{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ke(t.radius,t.detail)}}class Ci extends ks{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ci(t.radius,t.detail)}}class In extends Ne{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*d-a;for(let _=0;_<c;_++){const x=_*u-r;g.push(x,-M,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const _=M+c*p,x=M+c*(p+1),T=M+1+c*(p+1),E=M+1+c*p;f.push(_,x,E),f.push(x,T,E)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.width,t.height,t.widthSegments,t.heightSegments)}}class cn extends Ne{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new L,g=new gt;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const M=p+m,_=M,x=M+n+1,T=M+n+2,E=M+1;o.push(_,x,E),o.push(x,T,E)}}this.setIndex(o),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ro extends Ne{constructor(t=new kl([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new re(i,3)),this.setAttribute("normal",new re(r,3)),this.setAttribute("uv",new re(a,2));function c(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;Ts.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];Ts.isClockWise(M)===!0&&(g[m]=M.reverse())}const v=Ts.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){const M=f[m];i.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,p=v.length;m<p;m++){const M=v[m],_=M[0]+u,x=M[1]+u,T=M[2]+u;n.push(_,x,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return id(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const a=e[t.shapes[i]];n.push(a)}return new Ro(n,t.curveSegments)}}function id(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class hs extends Ne{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new L,d=new L,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],_=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const E=T/e;u.x=-t*Math.cos(i+E*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(i+E*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+x,1-_),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const _=h[p][M+1],x=h[p][M],T=h[p+1][M],E=h[p+1][M+1];(p!==0||a>0)&&f.push(_,x,E),(p!==n-1||l<Math.PI)&&f.push(x,T,E)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Po extends Ne{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,M=(i+1)*f+g;a.push(v,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Po(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class wn extends ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sd extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rd extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Tr extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ad extends Tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const sa=new Qt,yc=new L,Mc=new L;class Gl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new To,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;yc.setFromMatrixPosition(t.matrixWorld),e.position.copy(yc),Mc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mc),e.updateMatrixWorld(),sa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const bc=new Qt,ys=new L,ra=new L;class od extends Gl{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ys.setFromMatrixPosition(t.matrixWorld),n.position.copy(ys),ra.copy(n.position),ra.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ra),n.updateMatrixWorld(),i.makeTranslation(-ys.x,-ys.y,-ys.z),bc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bc,n.coordinateSystem,n.reversedDepth)}}class zo extends Tr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new od}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Vl extends Al{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class cd extends Gl{constructor(){super(new Vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ld extends Tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new cd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class hd extends Tr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class ud extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function wc(s,t,e,n){const i=dd(n);switch(e){case pl:return s*t;case yo:return s*t/i.components*i.byteLength;case Mo:return s*t/i.components*i.byteLength;case gl:return s*t*2/i.components*i.byteLength;case bo:return s*t*2/i.components*i.byteLength;case ml:return s*t*3/i.components*i.byteLength;case Mn:return s*t*4/i.components*i.byteLength;case wo:return s*t*4/i.components*i.byteLength;case gr:case xr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case vr:case _r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ia:case Na:return Math.max(s,16)*Math.max(t,8)/4;case Da:case Ua:return Math.max(s,8)*Math.max(t,8)/2;case ka:case Fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Oa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Va:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case qa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case $a:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ja:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Za:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case to:case eo:case no:return Math.ceil(s/4)*Math.ceil(t/4)*16;case io:case so:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ro:case ao:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dd(s){switch(s){case Dn:case hl:return{byteLength:1,components:1};case As:case ul:case Ns:return{byteLength:2,components:1};case vo:case _o:return{byteLength:2,components:4};case Ei:case xo:case Rn:return{byteLength:4,components:1};case dl:case fl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:go}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=go);function Wl(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function fd(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var pd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,md=`#ifdef USE_ALPHAHASH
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
#endif`,gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yd=`#ifdef USE_AOMAP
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
#endif`,Md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bd=`#ifdef USE_BATCHING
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
#endif`,wd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Td=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ad=`#ifdef USE_IRIDESCENCE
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
#endif`,Cd=`#ifdef USE_BUMPMAP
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kd=`#define PI 3.141592653589793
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
} // validated`,Fd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Od=`vec3 transformedNormal = objectNormal;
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
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qd=`#ifdef USE_ENVMAP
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
#endif`,$d=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ef=`#ifdef USE_GRADIENTMAP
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
}`,nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,af=`uniform bool receiveShadow;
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
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,df=`PhysicalMaterial material;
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
#endif`,ff=`struct PhysicalMaterial {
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
}`,pf=`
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
#endif`,mf=`#if defined( RE_IndirectDiffuse )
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
#endif`,gf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sf=`#if defined( USE_POINTS_UV )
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
#endif`,Ef=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Af=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pf=`#ifdef USE_MORPHTARGETS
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
#endif`,Lf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Df=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kf=`#ifdef USE_NORMALMAP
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
#endif`,Ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Of=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$f=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qf=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,n0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const p0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m0=`uniform sampler2D t2D;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
}`,b0=`#define DISTANCE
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
}`,w0=`#define DISTANCE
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,R0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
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
}`,L0=`#define MATCAP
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
}`,D0=`#define MATCAP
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
}`,I0=`#define NORMAL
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
}`,U0=`#define NORMAL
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
}`,N0=`#define PHONG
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
}`,k0=`#define PHONG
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
}`,F0=`#define STANDARD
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
}`,O0=`#define STANDARD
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
}`,B0=`#define TOON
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
}`,H0=`#define TOON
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
}`,G0=`uniform float size;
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
}`,V0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 color;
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
}`,q0=`uniform float rotation;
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
}`,$0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:pd,alphahash_pars_fragment:md,alphamap_fragment:gd,alphamap_pars_fragment:xd,alphatest_fragment:vd,alphatest_pars_fragment:_d,aomap_fragment:yd,aomap_pars_fragment:Md,batching_pars_vertex:bd,batching_vertex:wd,begin_vertex:Sd,beginnormal_vertex:Ed,bsdfs:Td,iridescence_fragment:Ad,bumpmap_pars_fragment:Cd,clipping_planes_fragment:Rd,clipping_planes_pars_fragment:Pd,clipping_planes_pars_vertex:zd,clipping_planes_vertex:Ld,color_fragment:Dd,color_pars_fragment:Id,color_pars_vertex:Ud,color_vertex:Nd,common:kd,cube_uv_reflection_fragment:Fd,defaultnormal_vertex:Od,displacementmap_pars_vertex:Bd,displacementmap_vertex:Hd,emissivemap_fragment:Gd,emissivemap_pars_fragment:Vd,colorspace_fragment:Wd,colorspace_pars_fragment:Xd,envmap_fragment:qd,envmap_common_pars_fragment:$d,envmap_pars_fragment:jd,envmap_pars_vertex:Yd,envmap_physical_pars_fragment:of,envmap_vertex:Zd,fog_vertex:Kd,fog_pars_vertex:Jd,fog_fragment:Qd,fog_pars_fragment:tf,gradientmap_pars_fragment:ef,lightmap_pars_fragment:nf,lights_lambert_fragment:sf,lights_lambert_pars_fragment:rf,lights_pars_begin:af,lights_toon_fragment:cf,lights_toon_pars_fragment:lf,lights_phong_fragment:hf,lights_phong_pars_fragment:uf,lights_physical_fragment:df,lights_physical_pars_fragment:ff,lights_fragment_begin:pf,lights_fragment_maps:mf,lights_fragment_end:gf,logdepthbuf_fragment:xf,logdepthbuf_pars_fragment:vf,logdepthbuf_pars_vertex:_f,logdepthbuf_vertex:yf,map_fragment:Mf,map_pars_fragment:bf,map_particle_fragment:wf,map_particle_pars_fragment:Sf,metalnessmap_fragment:Ef,metalnessmap_pars_fragment:Tf,morphinstance_vertex:Af,morphcolor_vertex:Cf,morphnormal_vertex:Rf,morphtarget_pars_vertex:Pf,morphtarget_vertex:zf,normal_fragment_begin:Lf,normal_fragment_maps:Df,normal_pars_fragment:If,normal_pars_vertex:Uf,normal_vertex:Nf,normalmap_pars_fragment:kf,clearcoat_normal_fragment_begin:Ff,clearcoat_normal_fragment_maps:Of,clearcoat_pars_fragment:Bf,iridescence_pars_fragment:Hf,opaque_fragment:Gf,packing:Vf,premultiplied_alpha_fragment:Wf,project_vertex:Xf,dithering_fragment:qf,dithering_pars_fragment:$f,roughnessmap_fragment:jf,roughnessmap_pars_fragment:Yf,shadowmap_pars_fragment:Zf,shadowmap_pars_vertex:Kf,shadowmap_vertex:Jf,shadowmask_pars_fragment:Qf,skinbase_vertex:t0,skinning_pars_vertex:e0,skinning_vertex:n0,skinnormal_vertex:i0,specularmap_fragment:s0,specularmap_pars_fragment:r0,tonemapping_fragment:a0,tonemapping_pars_fragment:o0,transmission_fragment:c0,transmission_pars_fragment:l0,uv_pars_fragment:h0,uv_pars_vertex:u0,uv_vertex:d0,worldpos_vertex:f0,background_vert:p0,background_frag:m0,backgroundCube_vert:g0,backgroundCube_frag:x0,cube_vert:v0,cube_frag:_0,depth_vert:y0,depth_frag:M0,distanceRGBA_vert:b0,distanceRGBA_frag:w0,equirect_vert:S0,equirect_frag:E0,linedashed_vert:T0,linedashed_frag:A0,meshbasic_vert:C0,meshbasic_frag:R0,meshlambert_vert:P0,meshlambert_frag:z0,meshmatcap_vert:L0,meshmatcap_frag:D0,meshnormal_vert:I0,meshnormal_frag:U0,meshphong_vert:N0,meshphong_frag:k0,meshphysical_vert:F0,meshphysical_frag:O0,meshtoon_vert:B0,meshtoon_frag:H0,points_vert:G0,points_frag:V0,shadow_vert:W0,shadow_frag:X0,sprite_vert:q0,sprite_frag:$0},ct={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Tn={basic:{uniforms:Ge([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ge([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new pt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ge([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ge([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ge([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new pt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ge([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ge([ct.points,ct.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ge([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ge([ct.common,ct.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ge([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ge([ct.sprite,ct.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ge([ct.common,ct.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ge([ct.lights,ct.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Tn.physical={uniforms:Ge([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const hr={r:0,b:0,g:0},pi=new Sn,j0=new Qt;function Y0(s,t,e,n,i,r,a){const o=new pt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const T=g(_);T===null?p(o,l):T&&T.isColor&&(p(T,1),x=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===Er)?(h===void 0&&(h=new ht(new xt(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:is(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),pi.copy(x.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(pi)),h.material.toneMapped=ee.getTransfer(T.colorSpace)!==ce,(u!==T||d!==T.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ht(new In(2,2),new mn({name:"BackgroundMaterial",uniforms:is(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ee.getTransfer(T.colorSpace)!==ce,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,x){_.getRGB(hr,Tl(s)),n.buffers.color.setClear(hr.r,hr.g,hr.b,x,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:v,addToRenderList:m,dispose:M}}function Z0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(b,R,I,F,G){let V=!1;const W=u(F,I,R);r!==W&&(r=W,c(r.object)),V=f(b,F,I,G),V&&g(b,F,I,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(b,R,I,F),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,R,I){const F=I.wireframe===!0;let G=n[b.id];G===void 0&&(G={},n[b.id]=G);let V=G[R.id];V===void 0&&(V={},G[R.id]=V);let W=V[F];return W===void 0&&(W=d(l()),V[F]=W),W}function d(b){const R=[],I=[],F=[];for(let G=0;G<e;G++)R[G]=0,I[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:F,object:b,attributes:{},index:null}}function f(b,R,I,F){const G=r.attributes,V=R.attributes;let W=0;const Y=I.getAttributes();for(const H in Y)if(Y[H].location>=0){const ut=G[H];let Pt=V[H];if(Pt===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(Pt=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(Pt=b.instanceColor)),ut===void 0||ut.attribute!==Pt||Pt&&ut.data!==Pt.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function g(b,R,I,F){const G={},V=R.attributes;let W=0;const Y=I.getAttributes();for(const H in Y)if(Y[H].location>=0){let ut=V[H];ut===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor));const Pt={};Pt.attribute=ut,ut&&ut.data&&(Pt.data=ut.data),G[H]=Pt,W++}r.attributes=G,r.attributesNum=W,r.index=F}function v(){const b=r.newAttributes;for(let R=0,I=b.length;R<I;R++)b[R]=0}function m(b){p(b,0)}function p(b,R){const I=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;I[b]=1,F[b]===0&&(s.enableVertexAttribArray(b),F[b]=1),G[b]!==R&&(s.vertexAttribDivisor(b,R),G[b]=R)}function M(){const b=r.newAttributes,R=r.enabledAttributes;for(let I=0,F=R.length;I<F;I++)R[I]!==b[I]&&(s.disableVertexAttribArray(I),R[I]=0)}function _(b,R,I,F,G,V,W){W===!0?s.vertexAttribIPointer(b,R,I,G,V):s.vertexAttribPointer(b,R,I,F,G,V)}function x(b,R,I,F){v();const G=F.attributes,V=I.getAttributes(),W=R.defaultAttributeValues;for(const Y in V){const H=V[Y];if(H.location>=0){let st=G[Y];if(st===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(st=b.instanceColor)),st!==void 0){const ut=st.normalized,Pt=st.itemSize,Yt=t.get(st);if(Yt===void 0)continue;const fe=Yt.buffer,_e=Yt.type,ie=Yt.bytesPerElement,$=_e===s.INT||_e===s.UNSIGNED_INT||st.gpuType===xo;if(st.isInterleavedBufferAttribute){const J=st.data,_t=J.stride,Ht=st.offset;if(J.isInstancedInterleavedBuffer){for(let Lt=0;Lt<H.locationSize;Lt++)p(H.location+Lt,J.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Lt=0;Lt<H.locationSize;Lt++)m(H.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let Lt=0;Lt<H.locationSize;Lt++)_(H.location+Lt,Pt/H.locationSize,_e,ut,_t*ie,(Ht+Pt/H.locationSize*Lt)*ie,$)}else{if(st.isInstancedBufferAttribute){for(let J=0;J<H.locationSize;J++)p(H.location+J,st.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let J=0;J<H.locationSize;J++)m(H.location+J);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let J=0;J<H.locationSize;J++)_(H.location+J,Pt/H.locationSize,_e,ut,Pt*ie,Pt/H.locationSize*J*ie,$)}}else if(W!==void 0){const ut=W[Y];if(ut!==void 0)switch(ut.length){case 2:s.vertexAttrib2fv(H.location,ut);break;case 3:s.vertexAttrib3fv(H.location,ut);break;case 4:s.vertexAttrib4fv(H.location,ut);break;default:s.vertexAttrib1fv(H.location,ut)}}}}M()}function T(){C();for(const b in n){const R=n[b];for(const I in R){const F=R[I];for(const G in F)h(F[G].object),delete F[G];delete R[I]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;const R=n[b.id];for(const I in R){const F=R[I];for(const G in F)h(F[G].object),delete F[G];delete R[I]}delete n[b.id]}function P(b){for(const R in n){const I=n[R];if(I[b.id]===void 0)continue;const F=I[b.id];for(const G in F)h(F[G].object),delete F[G];delete I[b.id]}}function C(){w(),a=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function K0(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function J0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(P){return!(P!==Mn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const C=P===Ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Dn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Rn&&!C)}function l(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:T,maxSamples:E}}function Q0(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new xi,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,_=M*4;let x=p.clippingState||null;l.value=x,x=h(g,d,_,f);for(let T=0;T!==_;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=f;_!==v;++_,x+=4)a.copy(u[_]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function tp(s){let t=new WeakMap;function e(a,o){return o===Ra?a.mapping=ts:o===Pa&&(a.mapping=es),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ra||o===Pa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new xu(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Yi=4,Sc=[.125,.215,.35,.446,.526,.582],yi=20,aa=new Vl,Ec=new pt;let oa=null,ca=0,la=0,ha=!1;const vi=(1+Math.sqrt(5))/2,Xi=1/vi,Tc=[new L(-vi,Xi,0),new L(vi,Xi,0),new L(-Xi,0,vi),new L(Xi,0,vi),new L(0,vi,-Xi),new L(0,vi,Xi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],ep=new L;class Ac{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=ep}=r;oa=this._renderer.getRenderTarget(),ca=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oa,ca,la),this._renderer.xr.enabled=ha,t.scissorTest=!1,ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ts||t.mapping===es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oa=this._renderer.getRenderTarget(),ca=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Ns,format:Mn,colorSpace:ns,depthBuffer:!1},i=Cc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=np(r)),this._blurMaterial=ip(r,t,e)}return i}_compileMaterial(t){const e=new ht(this._lodPlanes[0],t);this._renderer.compile(e,aa)}_sceneToCubeUV(t,e,n,i,r){const l=new sn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ec),u.toneMapping=ai,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const v=new ve({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),m=new ht(new xt,v);let p=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,p=!0):(v.color.copy(Ec),p=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));const T=this._cubeSize;ur(i,x*T,_>2?T:0,T,T),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ts||t.mapping===es;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ur(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,aa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Tc[(i-r-1)%Tc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ht(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*yi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):yi;m>yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yi}`);const p=[];let M=0;for(let P=0;P<yi;++P){const C=P/v,w=Math.exp(-C*C/2);p.push(w),P===0?M+=w:P<m&&(M+=2*w)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;const x=this._sizeLods[i],T=3*x*(i>_-Yi?i-_+Yi:0),E=4*(this._cubeSize-x);ur(e,T,E,3*x,2*x),l.setRenderTarget(e),l.render(u,aa)}}function np(s){const t=[],e=[],n=[];let i=s;const r=s-Yi+1+Sc.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Yi?l=Sc[a-s+Yi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),_=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let E=0;E<f;E++){const P=E%3*2/3-1,C=E>2?0:-1,w=[P,C,0,P+2/3,C,0,P+2/3,C+1,0,P,C,0,P+2/3,C+1,0,P,C+1,0];M.set(w,v*g*E),_.set(d,m*g*E);const b=[E,E,E,E,E,E];x.set(b,p*g*E)}const T=new Ne;T.setAttribute("position",new Xe(M,v)),T.setAttribute("uv",new Xe(_,m)),T.setAttribute("faceIndex",new Xe(x,p)),t.push(T),i>Yi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cc(s,t,e){const n=new Ti(s,t,e);return n.texture.mapping=Er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ur(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ip(s,t,e){const n=new Float32Array(yi),i=new L(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Lo(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Rc(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lo(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Pc(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Lo(){return`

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
	`}function sp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ra||l===Pa,h=l===ts||l===es;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Ac(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Ac(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function rp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&zs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ap(s,t,e,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let _=0,x=M.length;_<x;_+=3){const T=M[_+0],E=M[_+1],P=M[_+2];d.push(T,E,E,P,P,T)}}else if(g!==void 0){const M=g.array;v=g.version;for(let _=0,x=M.length/3-1;_<x;_+=3){const T=_+0,E=_+1,P=_+2;d.push(T,E,E,P,P,T)}}else return;const m=new(_l(d)?El:Sl)(d,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function op(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function lp(s,t,e){const n=new WeakMap,i=new he;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let b=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let T=o.attributes.position.count*x,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const P=new Float32Array(T*E*4*u),C=new yl(P,T,E,u);C.type=Rn,C.needsUpdate=!0;const w=x*4;for(let R=0;R<u;R++){const I=p[R],F=M[R],G=_[R],V=T*E*4*R;for(let W=0;W<I.count;W++){const Y=W*w;g===!0&&(i.fromBufferAttribute(I,W),P[V+Y+0]=i.x,P[V+Y+1]=i.y,P[V+Y+2]=i.z,P[V+Y+3]=0),v===!0&&(i.fromBufferAttribute(F,W),P[V+Y+4]=i.x,P[V+Y+5]=i.y,P[V+Y+6]=i.z,P[V+Y+7]=0),m===!0&&(i.fromBufferAttribute(G,W),P[V+Y+8]=i.x,P[V+Y+9]=i.y,P[V+Y+10]=i.z,P[V+Y+11]=G.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new gt(T,E)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function hp(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Xl=new We,zc=new Pl(1,1),ql=new yl,$l=new tu,jl=new Cl,Lc=[],Dc=[],Ic=new Float32Array(16),Uc=new Float32Array(9),Nc=new Float32Array(4);function us(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Lc[i];if(r===void 0&&(r=new Float32Array(i),Lc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ar(s,t){let e=Dc[t];e===void 0&&(e=new Int32Array(t),Dc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function up(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function dp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function fp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function pp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function mp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(ze(e,n))return;Nc.set(n),s.uniformMatrix2fv(this.addr,!1,Nc),Le(e,n)}}function gp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(ze(e,n))return;Uc.set(n),s.uniformMatrix3fv(this.addr,!1,Uc),Le(e,n)}}function xp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(ze(e,n))return;Ic.set(n),s.uniformMatrix4fv(this.addr,!1,Ic),Le(e,n)}}function vp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function _p(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function yp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function Mp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function bp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function Sp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function Ep(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function Tp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(zc.compareFunction=vl,r=zc):r=Xl,e.setTexture2D(t||r,i)}function Ap(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||$l,i)}function Cp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||jl,i)}function Rp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ql,i)}function Pp(s){switch(s){case 5126:return up;case 35664:return dp;case 35665:return fp;case 35666:return pp;case 35674:return mp;case 35675:return gp;case 35676:return xp;case 5124:case 35670:return vp;case 35667:case 35671:return _p;case 35668:case 35672:return yp;case 35669:case 35673:return Mp;case 5125:return bp;case 36294:return wp;case 36295:return Sp;case 36296:return Ep;case 35678:case 36198:case 36298:case 36306:case 35682:return Tp;case 35679:case 36299:case 36307:return Ap;case 35680:case 36300:case 36308:case 36293:return Cp;case 36289:case 36303:case 36311:case 36292:return Rp}}function zp(s,t){s.uniform1fv(this.addr,t)}function Lp(s,t){const e=us(t,this.size,2);s.uniform2fv(this.addr,e)}function Dp(s,t){const e=us(t,this.size,3);s.uniform3fv(this.addr,e)}function Ip(s,t){const e=us(t,this.size,4);s.uniform4fv(this.addr,e)}function Up(s,t){const e=us(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Np(s,t){const e=us(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function kp(s,t){const e=us(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Fp(s,t){s.uniform1iv(this.addr,t)}function Op(s,t){s.uniform2iv(this.addr,t)}function Bp(s,t){s.uniform3iv(this.addr,t)}function Hp(s,t){s.uniform4iv(this.addr,t)}function Gp(s,t){s.uniform1uiv(this.addr,t)}function Vp(s,t){s.uniform2uiv(this.addr,t)}function Wp(s,t){s.uniform3uiv(this.addr,t)}function Xp(s,t){s.uniform4uiv(this.addr,t)}function qp(s,t,e){const n=this.cache,i=t.length,r=Ar(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Xl,r[a])}function $p(s,t,e){const n=this.cache,i=t.length,r=Ar(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||$l,r[a])}function jp(s,t,e){const n=this.cache,i=t.length,r=Ar(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||jl,r[a])}function Yp(s,t,e){const n=this.cache,i=t.length,r=Ar(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ql,r[a])}function Zp(s){switch(s){case 5126:return zp;case 35664:return Lp;case 35665:return Dp;case 35666:return Ip;case 35674:return Up;case 35675:return Np;case 35676:return kp;case 5124:case 35670:return Fp;case 35667:case 35671:return Op;case 35668:case 35672:return Bp;case 35669:case 35673:return Hp;case 5125:return Gp;case 36294:return Vp;case 36295:return Wp;case 36296:return Xp;case 35678:case 36198:case 36298:case 36306:case 35682:return qp;case 35679:case 36299:case 36307:return $p;case 35680:case 36300:case 36308:case 36293:return jp;case 36289:case 36303:case 36311:case 36292:return Yp}}class Kp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pp(e.type)}}class Jp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zp(e.type)}}class Qp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const ua=/(\w+)(\])?(\[|\.)?/g;function kc(s,t){s.seq.push(t),s.map[t.id]=t}function tm(s,t,e){const n=s.name,i=n.length;for(ua.lastIndex=0;;){const r=ua.exec(n),a=ua.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){kc(e,c===void 0?new Kp(o,s,t):new Jp(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Qp(o),kc(e,u)),e=u}}}class yr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);tm(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Fc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const em=37297;let nm=0;function im(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Oc=new Xt;function sm(s){ee._getMatrix(Oc,ee.workingColorSpace,s);const t=`mat3( ${Oc.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case br:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Bc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+im(s.getShaderSource(t),o)}else return r}function rm(s,t){const e=sm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function am(s,t){let e;switch(t){case Rh:e="Linear";break;case Ph:e="Reinhard";break;case zh:e="Cineon";break;case cl:e="ACESFilmic";break;case Dh:e="AgX";break;case Ih:e="Neutral";break;case Lh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const dr=new L;function om(){ee.getLuminanceCoefficients(dr);const s=dr.x.toFixed(4),t=dr.y.toFixed(4),e=dr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function lm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ws(s){return s!==""}function Hc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const um=/^[ \t]*#include +<([\w\d./]+)>/gm;function uo(s){return s.replace(um,fm)}const dm=new Map;function fm(s,t){let e=$t[t];if(e===void 0){const n=dm.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uo(e)}const pm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vc(s){return s.replace(pm,mm)}function mm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Wc(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function gm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===rl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===al?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function xm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ts:case es:t="ENVMAP_TYPE_CUBE";break;case Er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vm(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===es&&(t="ENVMAP_MODE_REFRACTION"),t}function _m(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ol:t="ENVMAP_BLENDING_MULTIPLY";break;case Ah:t="ENVMAP_BLENDING_MIX";break;case Ch:t="ENVMAP_BLENDING_ADD";break}return t}function ym(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Mm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=gm(e),c=xm(e),h=vm(e),u=_m(e),d=ym(e),f=cm(e),g=lm(r),v=i.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ws).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ws).join(`
`),p.length>0&&(p+=`
`)):(m=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),p=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?$t.tonemapping_pars_fragment:"",e.toneMapping!==ai?am("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,rm("linearToOutputTexel",e.outputColorSpace),om(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ws).join(`
`)),a=uo(a),a=Hc(a,e),a=Gc(a,e),o=uo(o),o=Hc(o,e),o=Gc(o,e),a=Vc(a),o=Vc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Xo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=M+m+a,x=M+p+o,T=Fc(i,i.VERTEX_SHADER,_),E=Fc(i,i.FRAGMENT_SHADER,x);i.attachShader(v,T),i.attachShader(v,E),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function P(R){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(v)||"",F=i.getShaderInfoLog(T)||"",G=i.getShaderInfoLog(E)||"",V=I.trim(),W=F.trim(),Y=G.trim();let H=!0,st=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,T,E);else{const ut=Bc(i,T,"vertex"),Pt=Bc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+ut+`
`+Pt)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(W===""||Y==="")&&(st=!1);st&&(R.diagnostics={runnable:H,programLog:V,vertexShader:{log:W,prefix:m},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(T),i.deleteShader(E),C=new yr(i,v),w=hm(i,v)}let C;this.getUniforms=function(){return C===void 0&&P(this),C};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(v,em)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=E,this}let bm=0;class wm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Sm(t),e.set(t,n)),n}}class Sm{constructor(t){this.id=bm++,this.code=t,this.usedTimes=0}}function Em(s,t,e,n,i,r,a){const o=new bl,l=new wm,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,R,I,F){const G=I.fog,V=F.geometry,W=w.isMeshStandardMaterial?I.environment:null,Y=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),H=Y&&Y.mapping===Er?Y.image.height:null,st=g[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const ut=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Pt=ut!==void 0?ut.length:0;let Yt=0;V.morphAttributes.position!==void 0&&(Yt=1),V.morphAttributes.normal!==void 0&&(Yt=2),V.morphAttributes.color!==void 0&&(Yt=3);let fe,_e,ie,$;if(st){const se=Tn[st];fe=se.vertexShader,_e=se.fragmentShader}else fe=w.vertexShader,_e=w.fragmentShader,l.update(w),ie=l.getVertexShaderID(w),$=l.getFragmentShaderID(w);const J=s.getRenderTarget(),_t=s.state.buffers.depth.getReversed(),Ht=F.isInstancedMesh===!0,Lt=F.isBatchedMesh===!0,Jt=!!w.map,Fe=!!w.matcap,z=!!Y,ye=!!w.aoMap,Vt=!!w.lightMap,Ft=!!w.bumpMap,wt=!!w.normalMap,Me=!!w.displacementMap,St=!!w.emissiveMap,qt=!!w.metalnessMap,De=!!w.roughnessMap,Ce=w.anisotropy>0,A=w.clearcoat>0,y=w.dispersion>0,k=w.iridescence>0,q=w.sheen>0,K=w.transmission>0,X=Ce&&!!w.anisotropyMap,zt=A&&!!w.clearcoatMap,it=A&&!!w.clearcoatNormalMap,Tt=A&&!!w.clearcoatRoughnessMap,Ct=k&&!!w.iridescenceMap,et=k&&!!w.iridescenceThicknessMap,ft=q&&!!w.sheenColorMap,kt=q&&!!w.sheenRoughnessMap,Rt=!!w.specularMap,lt=!!w.specularColorMap,Wt=!!w.specularIntensityMap,D=K&&!!w.transmissionMap,nt=K&&!!w.thicknessMap,at=!!w.gradientMap,vt=!!w.alphaMap,Q=w.alphaTest>0,j=!!w.alphaHash,Mt=!!w.extensions;let Gt=ai;w.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Gt=s.toneMapping);const pe={shaderID:st,shaderType:w.type,shaderName:w.name,vertexShader:fe,fragmentShader:_e,defines:w.defines,customVertexShaderID:ie,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Lt,batchingColor:Lt&&F._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&F.instanceColor!==null,instancingMorph:Ht&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ns,alphaToCoverage:!!w.alphaToCoverage,map:Jt,matcap:Fe,envMap:z,envMapMode:z&&Y.mapping,envMapCubeUVHeight:H,aoMap:ye,lightMap:Vt,bumpMap:Ft,normalMap:wt,displacementMap:d&&Me,emissiveMap:St,normalMapObjectSpace:wt&&w.normalMapType===Fh,normalMapTangentSpace:wt&&w.normalMapType===xl,metalnessMap:qt,roughnessMap:De,anisotropy:Ce,anisotropyMap:X,clearcoat:A,clearcoatMap:zt,clearcoatNormalMap:it,clearcoatRoughnessMap:Tt,dispersion:y,iridescence:k,iridescenceMap:Ct,iridescenceThicknessMap:et,sheen:q,sheenColorMap:ft,sheenRoughnessMap:kt,specularMap:Rt,specularColorMap:lt,specularIntensityMap:Wt,transmission:K,transmissionMap:D,thicknessMap:nt,gradientMap:at,opaque:w.transparent===!1&&w.blending===Si&&w.alphaToCoverage===!1,alphaMap:vt,alphaTest:Q,alphaHash:j,combine:w.combine,mapUv:Jt&&v(w.map.channel),aoMapUv:ye&&v(w.aoMap.channel),lightMapUv:Vt&&v(w.lightMap.channel),bumpMapUv:Ft&&v(w.bumpMap.channel),normalMapUv:wt&&v(w.normalMap.channel),displacementMapUv:Me&&v(w.displacementMap.channel),emissiveMapUv:St&&v(w.emissiveMap.channel),metalnessMapUv:qt&&v(w.metalnessMap.channel),roughnessMapUv:De&&v(w.roughnessMap.channel),anisotropyMapUv:X&&v(w.anisotropyMap.channel),clearcoatMapUv:zt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:it&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:et&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:kt&&v(w.sheenRoughnessMap.channel),specularMapUv:Rt&&v(w.specularMap.channel),specularColorMapUv:lt&&v(w.specularColorMap.channel),specularIntensityMapUv:Wt&&v(w.specularIntensityMap.channel),transmissionMapUv:D&&v(w.transmissionMap.channel),thicknessMapUv:nt&&v(w.thicknessMap.channel),alphaMapUv:vt&&v(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(wt||Ce),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(Jt||vt),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:Yt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Gt,decodeVideoTexture:Jt&&w.map.isVideoTexture===!0&&ee.getTransfer(w.map.colorSpace)===ce,decodeVideoTextureEmissive:St&&w.emissiveMap.isVideoTexture===!0&&ee.getTransfer(w.emissiveMap.colorSpace)===ce,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Se,flipSided:w.side===Ve,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Mt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&w.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function p(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const R in w.defines)b.push(R),b.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(M(b,w),_(b,w),b.push(s.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function M(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function _(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){const b=g[w.type];let R;if(b){const I=Tn[b];R=fu.clone(I.uniforms)}else R=w.uniforms;return R}function T(w,b){let R;for(let I=0,F=h.length;I<F;I++){const G=h[I];if(G.cacheKey===b){R=G,++R.usedTimes;break}}return R===void 0&&(R=new Mm(s,b,w,r),h.push(R)),R}function E(w){if(--w.usedTimes===0){const b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function P(w){l.remove(w)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:C}}function Tm(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Am(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Xc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function qc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,g,v,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Am),n.length>1&&n.sort(d||Xc),i.length>1&&i.sort(d||Xc)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Cm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new qc,s.set(n,[a])):i>=r.length?(a=new qc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Rm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new pt};break;case"SpotLight":e={position:new L,direction:new L,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function Pm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let zm=0;function Lm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Dm(s){const t=new Rm,e=Pm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const i=new L,r=new Qt,a=new Qt;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,_=0,x=0,T=0,E=0,P=0;c.sort(Lm);for(let w=0,b=c.length;w<b;w++){const R=c[w],I=R.color,F=R.intensity,G=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=I.r*F,u+=I.g*F,d+=I.b*F;else if(R.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(R.sh.coefficients[W],F);P++}else if(R.isDirectionalLight){const W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Y=R.shadow,H=e.get(R);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=R.shadow.matrix,M++}n.directional[f]=W,f++}else if(R.isSpotLight){const W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(I).multiplyScalar(F),W.distance=G,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[v]=W;const Y=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,Y.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[v]=Y.matrix,R.castShadow){const H=e.get(R);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=V,x++}v++}else if(R.isRectAreaLight){const W=t.get(R);W.color.copy(I).multiplyScalar(F),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=W,m++}else if(R.isPointLight){const W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){const Y=R.shadow,H=e.get(R);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,H.shadowCameraNear=Y.camera.near,H.shadowCameraFar=Y.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=W,g++}else if(R.isHemisphereLight){const W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(F),W.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[p]=W,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==T||C.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,C.directionalLength=f,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=T,C.numLightProbes=P,n.version=zm++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const _=c[p];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(_.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function $c(s){const t=new Dm(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Im(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new $c(s),t.set(i,[o])):r>=a.length?(o=new $c(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Um=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nm=`uniform sampler2D shadow_pass;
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
}`;function km(s,t,e){let n=new To;const i=new gt,r=new gt,a=new he,o=new sd({depthPacking:kh}),l=new rd,c={},h=e.maxTextureSize,u={[Ln]:Ve,[Ve]:Ln,[Se]:Se},d=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Um,fragmentShader:Nm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ne;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ht(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rl;let p=this.type;this.render=function(E,P,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const w=s.getRenderTarget(),b=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),I=s.state;I.setBlending(ri),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=p!==Gn&&this.type===Gn,G=p===Gn&&this.type!==Gn;for(let V=0,W=E.length;V<W;V++){const Y=E[V],H=Y.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const st=H.getFrameExtents();if(i.multiply(st),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/st.x),i.x=r.x*st.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/st.y),i.y=r.y*st.y,H.mapSize.y=r.y)),H.map===null||F===!0||G===!0){const Pt=this.type!==Gn?{minFilter:on,magFilter:on}:{};H.map!==null&&H.map.dispose(),H.map=new Ti(i.x,i.y,Pt),H.map.texture.name=Y.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const ut=H.getViewportCount();for(let Pt=0;Pt<ut;Pt++){const Yt=H.getViewport(Pt);a.set(r.x*Yt.x,r.y*Yt.y,r.x*Yt.z,r.y*Yt.w),I.viewport(a),H.updateMatrices(Y,Pt),n=H.getFrustum(),x(P,C,H.camera,Y,this.type)}H.isPointLightShadow!==!0&&this.type===Gn&&M(H,C),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,b,R)};function M(E,P){const C=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ti(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(P,null,C,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(P,null,C,f,v,null)}function _(E,P,C,w){let b=null;const R=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=C.isPointLight===!0?l:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const I=b.uuid,F=P.uuid;let G=c[I];G===void 0&&(G={},c[I]=G);let V=G[F];V===void 0&&(V=b.clone(),G[F]=V,P.addEventListener("dispose",T)),b=V}if(b.visible=P.visible,b.wireframe=P.wireframe,w===Gn?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:u[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=s.properties.get(b);I.light=C}return b}function x(E,P,C,w,b){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Gn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const F=t.update(E),G=E.material;if(Array.isArray(G)){const V=F.groups;for(let W=0,Y=V.length;W<Y;W++){const H=V[W],st=G[H.materialIndex];if(st&&st.visible){const ut=_(E,st,w,b);E.onBeforeShadow(s,E,P,C,F,ut,H),s.renderBufferDirect(C,null,F,ut,E,H),E.onAfterShadow(s,E,P,C,F,ut,H)}}}else if(G.visible){const V=_(E,G,w,b);E.onBeforeShadow(s,E,P,C,F,V,null),s.renderBufferDirect(C,null,F,V,E,null),E.onAfterShadow(s,E,P,C,F,V,null)}}const I=E.children;for(let F=0,G=I.length;F<G;F++)x(I[F],P,C,w,b)}function T(E){E.target.removeEventListener("dispose",T);for(const C in c){const w=c[C],b=E.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const Fm={[ba]:wa,[Sa]:Aa,[Ea]:Ca,[Qi]:Ta,[wa]:ba,[Aa]:Sa,[Ca]:Ea,[Ta]:Qi};function Om(s,t){function e(){let D=!1;const nt=new he;let at=null;const vt=new he(0,0,0,0);return{setMask:function(Q){at!==Q&&!D&&(s.colorMask(Q,Q,Q,Q),at=Q)},setLocked:function(Q){D=Q},setClear:function(Q,j,Mt,Gt,pe){pe===!0&&(Q*=Gt,j*=Gt,Mt*=Gt),nt.set(Q,j,Mt,Gt),vt.equals(nt)===!1&&(s.clearColor(Q,j,Mt,Gt),vt.copy(nt))},reset:function(){D=!1,at=null,vt.set(-1,0,0,0)}}}function n(){let D=!1,nt=!1,at=null,vt=null,Q=null;return{setReversed:function(j){if(nt!==j){const Mt=t.get("EXT_clip_control");j?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),nt=j;const Gt=Q;Q=null,this.setClear(Gt)}},getReversed:function(){return nt},setTest:function(j){j?J(s.DEPTH_TEST):_t(s.DEPTH_TEST)},setMask:function(j){at!==j&&!D&&(s.depthMask(j),at=j)},setFunc:function(j){if(nt&&(j=Fm[j]),vt!==j){switch(j){case ba:s.depthFunc(s.NEVER);break;case wa:s.depthFunc(s.ALWAYS);break;case Sa:s.depthFunc(s.LESS);break;case Qi:s.depthFunc(s.LEQUAL);break;case Ea:s.depthFunc(s.EQUAL);break;case Ta:s.depthFunc(s.GEQUAL);break;case Aa:s.depthFunc(s.GREATER);break;case Ca:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}vt=j}},setLocked:function(j){D=j},setClear:function(j){Q!==j&&(nt&&(j=1-j),s.clearDepth(j),Q=j)},reset:function(){D=!1,at=null,vt=null,Q=null,nt=!1}}}function i(){let D=!1,nt=null,at=null,vt=null,Q=null,j=null,Mt=null,Gt=null,pe=null;return{setTest:function(se){D||(se?J(s.STENCIL_TEST):_t(s.STENCIL_TEST))},setMask:function(se){nt!==se&&!D&&(s.stencilMask(se),nt=se)},setFunc:function(se,Nn,En){(at!==se||vt!==Nn||Q!==En)&&(s.stencilFunc(se,Nn,En),at=se,vt=Nn,Q=En)},setOp:function(se,Nn,En){(j!==se||Mt!==Nn||Gt!==En)&&(s.stencilOp(se,Nn,En),j=se,Mt=Nn,Gt=En)},setLocked:function(se){D=se},setClear:function(se){pe!==se&&(s.clearStencil(se),pe=se)},reset:function(){D=!1,nt=null,at=null,vt=null,Q=null,j=null,Mt=null,Gt=null,pe=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,_=null,x=null,T=null,E=null,P=new pt(0,0,0),C=0,w=!1,b=null,R=null,I=null,F=null,G=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Y=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=Y>=2);let st=null,ut={};const Pt=s.getParameter(s.SCISSOR_BOX),Yt=s.getParameter(s.VIEWPORT),fe=new he().fromArray(Pt),_e=new he().fromArray(Yt);function ie(D,nt,at,vt){const Q=new Uint8Array(4),j=s.createTexture();s.bindTexture(D,j),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Mt=0;Mt<at;Mt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,vt,0,s.RGBA,s.UNSIGNED_BYTE,Q):s.texImage2D(nt+Mt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Q);return j}const $={};$[s.TEXTURE_2D]=ie(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(s.DEPTH_TEST),a.setFunc(Qi),Ft(!1),wt(Bo),J(s.CULL_FACE),ye(ri);function J(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function _t(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Ht(D,nt){return u[D]!==nt?(s.bindFramebuffer(D,nt),u[D]=nt,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=nt),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=nt),!0):!1}function Lt(D,nt){let at=f,vt=!1;if(D){at=d.get(nt),at===void 0&&(at=[],d.set(nt,at));const Q=D.textures;if(at.length!==Q.length||at[0]!==s.COLOR_ATTACHMENT0){for(let j=0,Mt=Q.length;j<Mt;j++)at[j]=s.COLOR_ATTACHMENT0+j;at.length=Q.length,vt=!0}}else at[0]!==s.BACK&&(at[0]=s.BACK,vt=!0);vt&&s.drawBuffers(at)}function Jt(D){return g!==D?(s.useProgram(D),g=D,!0):!1}const Fe={[_i]:s.FUNC_ADD,[hh]:s.FUNC_SUBTRACT,[uh]:s.FUNC_REVERSE_SUBTRACT};Fe[dh]=s.MIN,Fe[fh]=s.MAX;const z={[ph]:s.ZERO,[mh]:s.ONE,[gh]:s.SRC_COLOR,[ya]:s.SRC_ALPHA,[bh]:s.SRC_ALPHA_SATURATE,[yh]:s.DST_COLOR,[vh]:s.DST_ALPHA,[xh]:s.ONE_MINUS_SRC_COLOR,[Ma]:s.ONE_MINUS_SRC_ALPHA,[Mh]:s.ONE_MINUS_DST_COLOR,[_h]:s.ONE_MINUS_DST_ALPHA,[wh]:s.CONSTANT_COLOR,[Sh]:s.ONE_MINUS_CONSTANT_COLOR,[Eh]:s.CONSTANT_ALPHA,[Th]:s.ONE_MINUS_CONSTANT_ALPHA};function ye(D,nt,at,vt,Q,j,Mt,Gt,pe,se){if(D===ri){v===!0&&(_t(s.BLEND),v=!1);return}if(v===!1&&(J(s.BLEND),v=!0),D!==lh){if(D!==m||se!==w){if((p!==_i||x!==_i)&&(s.blendEquation(s.FUNC_ADD),p=_i,x=_i),se)switch(D){case Si:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pn:s.blendFunc(s.ONE,s.ONE);break;case Ho:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Go:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Si:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ho:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Go:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,_=null,T=null,E=null,P.set(0,0,0),C=0,m=D,w=se}return}Q=Q||nt,j=j||at,Mt=Mt||vt,(nt!==p||Q!==x)&&(s.blendEquationSeparate(Fe[nt],Fe[Q]),p=nt,x=Q),(at!==M||vt!==_||j!==T||Mt!==E)&&(s.blendFuncSeparate(z[at],z[vt],z[j],z[Mt]),M=at,_=vt,T=j,E=Mt),(Gt.equals(P)===!1||pe!==C)&&(s.blendColor(Gt.r,Gt.g,Gt.b,pe),P.copy(Gt),C=pe),m=D,w=!1}function Vt(D,nt){D.side===Se?_t(s.CULL_FACE):J(s.CULL_FACE);let at=D.side===Ve;nt&&(at=!at),Ft(at),D.blending===Si&&D.transparent===!1?ye(ri):ye(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const vt=D.stencilWrite;o.setTest(vt),vt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),St(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):_t(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(D){b!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),b=D)}function wt(D){D!==oh?(J(s.CULL_FACE),D!==R&&(D===Bo?s.cullFace(s.BACK):D===ch?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):_t(s.CULL_FACE),R=D}function Me(D){D!==I&&(W&&s.lineWidth(D),I=D)}function St(D,nt,at){D?(J(s.POLYGON_OFFSET_FILL),(F!==nt||G!==at)&&(s.polygonOffset(nt,at),F=nt,G=at)):_t(s.POLYGON_OFFSET_FILL)}function qt(D){D?J(s.SCISSOR_TEST):_t(s.SCISSOR_TEST)}function De(D){D===void 0&&(D=s.TEXTURE0+V-1),st!==D&&(s.activeTexture(D),st=D)}function Ce(D,nt,at){at===void 0&&(st===null?at=s.TEXTURE0+V-1:at=st);let vt=ut[at];vt===void 0&&(vt={type:void 0,texture:void 0},ut[at]=vt),(vt.type!==D||vt.texture!==nt)&&(st!==at&&(s.activeTexture(at),st=at),s.bindTexture(D,nt||$[D]),vt.type=D,vt.texture=nt)}function A(){const D=ut[st];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{s.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{s.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{s.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{s.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function zt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{s.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{s.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(){try{s.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{s.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ft(D){fe.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),fe.copy(D))}function kt(D){_e.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),_e.copy(D))}function Rt(D,nt){let at=c.get(nt);at===void 0&&(at=new WeakMap,c.set(nt,at));let vt=at.get(D);vt===void 0&&(vt=s.getUniformBlockIndex(nt,D.name),at.set(D,vt))}function lt(D,nt){const vt=c.get(nt).get(D);l.get(nt)!==vt&&(s.uniformBlockBinding(nt,vt,D.__bindingPointIndex),l.set(nt,vt))}function Wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},st=null,ut={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,_=null,x=null,T=null,E=null,P=new pt(0,0,0),C=0,w=!1,b=null,R=null,I=null,F=null,G=null,fe.set(0,0,s.canvas.width,s.canvas.height),_e.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:_t,bindFramebuffer:Ht,drawBuffers:Lt,useProgram:Jt,setBlending:ye,setMaterial:Vt,setFlipSided:Ft,setCullFace:wt,setLineWidth:Me,setPolygonOffset:St,setScissorTest:qt,activeTexture:De,bindTexture:Ce,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:k,texImage2D:Ct,texImage3D:et,updateUBOMapping:Rt,uniformBlockBinding:lt,texStorage2D:it,texStorage3D:Tt,texSubImage2D:q,texSubImage3D:K,compressedTexSubImage2D:X,compressedTexSubImage3D:zt,scissor:ft,viewport:kt,reset:Wt}}function Bm(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return f?new OffscreenCanvas(A,y):Sr("canvas")}function v(A,y,k){let q=1;const K=Ce(A);if((K.width>k||K.height>k)&&(q=k/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const X=Math.floor(q*K.width),zt=Math.floor(q*K.height);u===void 0&&(u=g(X,zt));const it=y?g(X,zt):u;return it.width=X,it.height=zt,it.getContext("2d").drawImage(A,0,0,X,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+zt+")."),it}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(A,y,k,q,K=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let X=y;if(y===s.RED&&(k===s.FLOAT&&(X=s.R32F),k===s.HALF_FLOAT&&(X=s.R16F),k===s.UNSIGNED_BYTE&&(X=s.R8)),y===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(X=s.R8UI),k===s.UNSIGNED_SHORT&&(X=s.R16UI),k===s.UNSIGNED_INT&&(X=s.R32UI),k===s.BYTE&&(X=s.R8I),k===s.SHORT&&(X=s.R16I),k===s.INT&&(X=s.R32I)),y===s.RG&&(k===s.FLOAT&&(X=s.RG32F),k===s.HALF_FLOAT&&(X=s.RG16F),k===s.UNSIGNED_BYTE&&(X=s.RG8)),y===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(X=s.RG8UI),k===s.UNSIGNED_SHORT&&(X=s.RG16UI),k===s.UNSIGNED_INT&&(X=s.RG32UI),k===s.BYTE&&(X=s.RG8I),k===s.SHORT&&(X=s.RG16I),k===s.INT&&(X=s.RG32I)),y===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(X=s.RGB8UI),k===s.UNSIGNED_SHORT&&(X=s.RGB16UI),k===s.UNSIGNED_INT&&(X=s.RGB32UI),k===s.BYTE&&(X=s.RGB8I),k===s.SHORT&&(X=s.RGB16I),k===s.INT&&(X=s.RGB32I)),y===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),k===s.UNSIGNED_INT&&(X=s.RGBA32UI),k===s.BYTE&&(X=s.RGBA8I),k===s.SHORT&&(X=s.RGBA16I),k===s.INT&&(X=s.RGBA32I)),y===s.RGB&&(k===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),y===s.RGBA){const zt=K?br:ee.getTransfer(q);k===s.FLOAT&&(X=s.RGBA32F),k===s.HALF_FLOAT&&(X=s.RGBA16F),k===s.UNSIGNED_BYTE&&(X=zt===ce?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(A,y){let k;return A?y===null||y===Ei||y===Cs?k=s.DEPTH24_STENCIL8:y===Rn?k=s.DEPTH32F_STENCIL8:y===As&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ei||y===Cs?k=s.DEPTH_COMPONENT24:y===Rn?k=s.DEPTH_COMPONENT32F:y===As&&(k=s.DEPTH_COMPONENT16),k}function T(A,y){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==on&&A.minFilter!==Cn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function E(A){const y=A.target;y.removeEventListener("dispose",E),C(y),y.isVideoTexture&&h.delete(y)}function P(A){const y=A.target;y.removeEventListener("dispose",P),b(y)}function C(A){const y=n.get(A);if(y.__webglInit===void 0)return;const k=A.source,q=d.get(k);if(q){const K=q[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&w(A),Object.keys(q).length===0&&d.delete(k)}n.remove(A)}function w(A){const y=n.get(A);s.deleteTexture(y.__webglTexture);const k=A.source,q=d.get(k);delete q[y.__cacheKey],a.memory.textures--}function b(A){const y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let K=0;K<y.__webglFramebuffer[q].length;K++)s.deleteFramebuffer(y.__webglFramebuffer[q][K]);else s.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)s.deleteFramebuffer(y.__webglFramebuffer[q]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const k=A.textures;for(let q=0,K=k.length;q<K;q++){const X=n.get(k[q]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(k[q])}n.remove(A)}let R=0;function I(){R=0}function F(){const A=R;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),R+=1,A}function G(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function V(A,y){const k=n.get(A);if(A.isVideoTexture&&qt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const q=A.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,A,y);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+y)}function W(A,y){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){$(k,A,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+y)}function Y(A,y){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){$(k,A,y);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+y)}function H(A,y){const k=n.get(A);if(A.version>0&&k.__version!==A.version){J(k,A,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+y)}const st={[za]:s.REPEAT,[Mi]:s.CLAMP_TO_EDGE,[La]:s.MIRRORED_REPEAT},ut={[on]:s.NEAREST,[Uh]:s.NEAREST_MIPMAP_NEAREST,[Bs]:s.NEAREST_MIPMAP_LINEAR,[Cn]:s.LINEAR,[Pr]:s.LINEAR_MIPMAP_NEAREST,[bi]:s.LINEAR_MIPMAP_LINEAR},Pt={[Oh]:s.NEVER,[Xh]:s.ALWAYS,[Bh]:s.LESS,[vl]:s.LEQUAL,[Hh]:s.EQUAL,[Wh]:s.GEQUAL,[Gh]:s.GREATER,[Vh]:s.NOTEQUAL};function Yt(A,y){if(y.type===Rn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Cn||y.magFilter===Pr||y.magFilter===Bs||y.magFilter===bi||y.minFilter===Cn||y.minFilter===Pr||y.minFilter===Bs||y.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,st[y.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,st[y.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,st[y.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ut[y.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ut[y.minFilter]),y.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Pt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===on||y.minFilter!==Bs&&y.minFilter!==bi||y.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function fe(A,y){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",E));const q=y.source;let K=d.get(q);K===void 0&&(K={},d.set(q,K));const X=G(y);if(X!==A.__cacheKey){K[X]===void 0&&(K[X]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),K[X].usedTimes++;const zt=K[A.__cacheKey];zt!==void 0&&(K[A.__cacheKey].usedTimes--,zt.usedTimes===0&&w(y)),A.__cacheKey=X,A.__webglTexture=K[X].texture}return k}function _e(A,y,k){return Math.floor(Math.floor(A/k)/y)}function ie(A,y,k,q){const X=A.updateRanges;if(X.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,k,q,y.data);else{X.sort((et,ft)=>et.start-ft.start);let zt=0;for(let et=1;et<X.length;et++){const ft=X[zt],kt=X[et],Rt=ft.start+ft.count,lt=_e(kt.start,y.width,4),Wt=_e(ft.start,y.width,4);kt.start<=Rt+1&&lt===Wt&&_e(kt.start+kt.count-1,y.width,4)===lt?ft.count=Math.max(ft.count,kt.start+kt.count-ft.start):(++zt,X[zt]=kt)}X.length=zt+1;const it=s.getParameter(s.UNPACK_ROW_LENGTH),Tt=s.getParameter(s.UNPACK_SKIP_PIXELS),Ct=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let et=0,ft=X.length;et<ft;et++){const kt=X[et],Rt=Math.floor(kt.start/4),lt=Math.ceil(kt.count/4),Wt=Rt%y.width,D=Math.floor(Rt/y.width),nt=lt,at=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Wt),s.pixelStorei(s.UNPACK_SKIP_ROWS,D),e.texSubImage2D(s.TEXTURE_2D,0,Wt,D,nt,at,k,q,y.data)}A.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,it),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Tt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ct)}}function $(A,y,k){let q=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=s.TEXTURE_3D);const K=fe(A,y),X=y.source;e.bindTexture(q,A.__webglTexture,s.TEXTURE0+k);const zt=n.get(X);if(X.version!==zt.__version||K===!0){e.activeTexture(s.TEXTURE0+k);const it=ee.getPrimaries(ee.workingColorSpace),Tt=y.colorSpace===ni?null:ee.getPrimaries(y.colorSpace),Ct=y.colorSpace===ni||it===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let et=v(y.image,!1,i.maxTextureSize);et=De(y,et);const ft=r.convert(y.format,y.colorSpace),kt=r.convert(y.type);let Rt=_(y.internalFormat,ft,kt,y.colorSpace,y.isVideoTexture);Yt(q,y);let lt;const Wt=y.mipmaps,D=y.isVideoTexture!==!0,nt=zt.__version===void 0||K===!0,at=X.dataReady,vt=T(y,et);if(y.isDepthTexture)Rt=x(y.format===Ps,y.type),nt&&(D?e.texStorage2D(s.TEXTURE_2D,1,Rt,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,Rt,et.width,et.height,0,ft,kt,null));else if(y.isDataTexture)if(Wt.length>0){D&&nt&&e.texStorage2D(s.TEXTURE_2D,vt,Rt,Wt[0].width,Wt[0].height);for(let Q=0,j=Wt.length;Q<j;Q++)lt=Wt[Q],D?at&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,lt.width,lt.height,ft,kt,lt.data):e.texImage2D(s.TEXTURE_2D,Q,Rt,lt.width,lt.height,0,ft,kt,lt.data);y.generateMipmaps=!1}else D?(nt&&e.texStorage2D(s.TEXTURE_2D,vt,Rt,et.width,et.height),at&&ie(y,et,ft,kt)):e.texImage2D(s.TEXTURE_2D,0,Rt,et.width,et.height,0,ft,kt,et.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&nt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,Rt,Wt[0].width,Wt[0].height,et.depth);for(let Q=0,j=Wt.length;Q<j;Q++)if(lt=Wt[Q],y.format!==Mn)if(ft!==null)if(D){if(at)if(y.layerUpdates.size>0){const Mt=wc(lt.width,lt.height,y.format,y.type);for(const Gt of y.layerUpdates){const pe=lt.data.subarray(Gt*Mt/lt.data.BYTES_PER_ELEMENT,(Gt+1)*Mt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,Gt,lt.width,lt.height,1,ft,pe)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,lt.width,lt.height,et.depth,ft,lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Rt,lt.width,lt.height,et.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?at&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,lt.width,lt.height,et.depth,ft,kt,lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,Rt,lt.width,lt.height,et.depth,0,ft,kt,lt.data)}else{D&&nt&&e.texStorage2D(s.TEXTURE_2D,vt,Rt,Wt[0].width,Wt[0].height);for(let Q=0,j=Wt.length;Q<j;Q++)lt=Wt[Q],y.format!==Mn?ft!==null?D?at&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,lt.width,lt.height,ft,lt.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,Rt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?at&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,lt.width,lt.height,ft,kt,lt.data):e.texImage2D(s.TEXTURE_2D,Q,Rt,lt.width,lt.height,0,ft,kt,lt.data)}else if(y.isDataArrayTexture)if(D){if(nt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,Rt,et.width,et.height,et.depth),at)if(y.layerUpdates.size>0){const Q=wc(et.width,et.height,y.format,y.type);for(const j of y.layerUpdates){const Mt=et.data.subarray(j*Q/et.data.BYTES_PER_ELEMENT,(j+1)*Q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,et.width,et.height,1,ft,kt,Mt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ft,kt,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,et.width,et.height,et.depth,0,ft,kt,et.data);else if(y.isData3DTexture)D?(nt&&e.texStorage3D(s.TEXTURE_3D,vt,Rt,et.width,et.height,et.depth),at&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ft,kt,et.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,et.width,et.height,et.depth,0,ft,kt,et.data);else if(y.isFramebufferTexture){if(nt)if(D)e.texStorage2D(s.TEXTURE_2D,vt,Rt,et.width,et.height);else{let Q=et.width,j=et.height;for(let Mt=0;Mt<vt;Mt++)e.texImage2D(s.TEXTURE_2D,Mt,Rt,Q,j,0,ft,kt,null),Q>>=1,j>>=1}}else if(Wt.length>0){if(D&&nt){const Q=Ce(Wt[0]);e.texStorage2D(s.TEXTURE_2D,vt,Rt,Q.width,Q.height)}for(let Q=0,j=Wt.length;Q<j;Q++)lt=Wt[Q],D?at&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,ft,kt,lt):e.texImage2D(s.TEXTURE_2D,Q,Rt,ft,kt,lt);y.generateMipmaps=!1}else if(D){if(nt){const Q=Ce(et);e.texStorage2D(s.TEXTURE_2D,vt,Rt,Q.width,Q.height)}at&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,kt,et)}else e.texImage2D(s.TEXTURE_2D,0,Rt,ft,kt,et);m(y)&&p(q),zt.__version=X.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function J(A,y,k){if(y.image.length!==6)return;const q=fe(A,y),K=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+k);const X=n.get(K);if(K.version!==X.__version||q===!0){e.activeTexture(s.TEXTURE0+k);const zt=ee.getPrimaries(ee.workingColorSpace),it=y.colorSpace===ni?null:ee.getPrimaries(y.colorSpace),Tt=y.colorSpace===ni||zt===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const Ct=y.isCompressedTexture||y.image[0].isCompressedTexture,et=y.image[0]&&y.image[0].isDataTexture,ft=[];for(let j=0;j<6;j++)!Ct&&!et?ft[j]=v(y.image[j],!0,i.maxCubemapSize):ft[j]=et?y.image[j].image:y.image[j],ft[j]=De(y,ft[j]);const kt=ft[0],Rt=r.convert(y.format,y.colorSpace),lt=r.convert(y.type),Wt=_(y.internalFormat,Rt,lt,y.colorSpace),D=y.isVideoTexture!==!0,nt=X.__version===void 0||q===!0,at=K.dataReady;let vt=T(y,kt);Yt(s.TEXTURE_CUBE_MAP,y);let Q;if(Ct){D&&nt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,Wt,kt.width,kt.height);for(let j=0;j<6;j++){Q=ft[j].mipmaps;for(let Mt=0;Mt<Q.length;Mt++){const Gt=Q[Mt];y.format!==Mn?Rt!==null?D?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,0,0,Gt.width,Gt.height,Rt,Gt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,Wt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,0,0,Gt.width,Gt.height,Rt,lt,Gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,Wt,Gt.width,Gt.height,0,Rt,lt,Gt.data)}}}else{if(Q=y.mipmaps,D&&nt){Q.length>0&&vt++;const j=Ce(ft[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,Wt,j.width,j.height)}for(let j=0;j<6;j++)if(et){D?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ft[j].width,ft[j].height,Rt,lt,ft[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Wt,ft[j].width,ft[j].height,0,Rt,lt,ft[j].data);for(let Mt=0;Mt<Q.length;Mt++){const pe=Q[Mt].image[j].image;D?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,0,0,pe.width,pe.height,Rt,lt,pe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,Wt,pe.width,pe.height,0,Rt,lt,pe.data)}}else{D?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Rt,lt,ft[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Wt,Rt,lt,ft[j]);for(let Mt=0;Mt<Q.length;Mt++){const Gt=Q[Mt];D?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,0,0,Rt,lt,Gt.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,Wt,Rt,lt,Gt.image[j])}}}m(y)&&p(s.TEXTURE_CUBE_MAP),X.__version=K.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function _t(A,y,k,q,K,X){const zt=r.convert(k.format,k.colorSpace),it=r.convert(k.type),Tt=_(k.internalFormat,zt,it,k.colorSpace),Ct=n.get(y),et=n.get(k);if(et.__renderTarget=y,!Ct.__hasExternalTextures){const ft=Math.max(1,y.width>>X),kt=Math.max(1,y.height>>X);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?e.texImage3D(K,X,Tt,ft,kt,y.depth,0,zt,it,null):e.texImage2D(K,X,Tt,ft,kt,0,zt,it,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),St(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,K,et.__webglTexture,0,Me(y)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,K,et.__webglTexture,X),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ht(A,y,k){if(s.bindRenderbuffer(s.RENDERBUFFER,A),y.depthBuffer){const q=y.depthTexture,K=q&&q.isDepthTexture?q.type:null,X=x(y.stencilBuffer,K),zt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=Me(y);St(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,X,y.width,y.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,X,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,X,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,zt,s.RENDERBUFFER,A)}else{const q=y.textures;for(let K=0;K<q.length;K++){const X=q[K],zt=r.convert(X.format,X.colorSpace),it=r.convert(X.type),Tt=_(X.internalFormat,zt,it,X.colorSpace),Ct=Me(y);k&&St(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct,Tt,y.width,y.height):St(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ct,Tt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Lt(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(y.depthTexture);q.__renderTarget=y,(!q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),V(y.depthTexture,0);const K=q.__webglTexture,X=Me(y);if(y.depthTexture.format===Rs)St(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(y.depthTexture.format===Ps)St(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Jt(A){const y=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const q=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){const K=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),y.__depthDisposeCallback=K}y.__boundDepthTexture=q}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const q=A.texture.mipmaps;q&&q.length>0?Lt(y.__webglFramebuffer[0],A):Lt(y.__webglFramebuffer,A)}else if(k){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=s.createRenderbuffer(),Ht(y.__webglDepthbuffer[q],A,!1);else{const K=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,X)}}else{const q=A.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Ht(y.__webglDepthbuffer,A,!1);else{const K=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,X)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Fe(A,y,k){const q=n.get(A);y!==void 0&&_t(q.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Jt(A)}function z(A){const y=A.texture,k=n.get(A),q=n.get(y);A.addEventListener("dispose",P);const K=A.textures,X=A.isWebGLCubeRenderTarget===!0,zt=K.length>1;if(zt||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=y.version,a.memory.textures++),X){k.__webglFramebuffer=[];for(let it=0;it<6;it++)if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer[it]=[];for(let Tt=0;Tt<y.mipmaps.length;Tt++)k.__webglFramebuffer[it][Tt]=s.createFramebuffer()}else k.__webglFramebuffer[it]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer=[];for(let it=0;it<y.mipmaps.length;it++)k.__webglFramebuffer[it]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(zt)for(let it=0,Tt=K.length;it<Tt;it++){const Ct=n.get(K[it]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&St(A)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let it=0;it<K.length;it++){const Tt=K[it];k.__webglColorRenderbuffer[it]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[it]);const Ct=r.convert(Tt.format,Tt.colorSpace),et=r.convert(Tt.type),ft=_(Tt.internalFormat,Ct,et,Tt.colorSpace,A.isXRRenderTarget===!0),kt=Me(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,ft,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,k.__webglColorRenderbuffer[it])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Ht(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Yt(s.TEXTURE_CUBE_MAP,y);for(let it=0;it<6;it++)if(y.mipmaps&&y.mipmaps.length>0)for(let Tt=0;Tt<y.mipmaps.length;Tt++)_t(k.__webglFramebuffer[it][Tt],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt);else _t(k.__webglFramebuffer[it],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);m(y)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let it=0,Tt=K.length;it<Tt;it++){const Ct=K[it],et=n.get(Ct);let ft=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ft=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,et.__webglTexture),Yt(ft,Ct),_t(k.__webglFramebuffer,A,Ct,s.COLOR_ATTACHMENT0+it,ft,0),m(Ct)&&p(ft)}e.unbindTexture()}else{let it=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(it=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,q.__webglTexture),Yt(it,y),y.mipmaps&&y.mipmaps.length>0)for(let Tt=0;Tt<y.mipmaps.length;Tt++)_t(k.__webglFramebuffer[Tt],A,y,s.COLOR_ATTACHMENT0,it,Tt);else _t(k.__webglFramebuffer,A,y,s.COLOR_ATTACHMENT0,it,0);m(y)&&p(it),e.unbindTexture()}A.depthBuffer&&Jt(A)}function ye(A){const y=A.textures;for(let k=0,q=y.length;k<q;k++){const K=y[k];if(m(K)){const X=M(A),zt=n.get(K).__webglTexture;e.bindTexture(X,zt),p(X),e.unbindTexture()}}}const Vt=[],Ft=[];function wt(A){if(A.samples>0){if(St(A)===!1){const y=A.textures,k=A.width,q=A.height;let K=s.COLOR_BUFFER_BIT;const X=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,zt=n.get(A),it=y.length>1;if(it)for(let Ct=0;Ct<y.length;Ct++)e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);const Tt=A.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ct=0;Ct<y.length;Ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),it){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,zt.__webglColorRenderbuffer[Ct]);const et=n.get(y[Ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,et,0)}s.blitFramebuffer(0,0,k,q,0,0,k,q,K,s.NEAREST),l===!0&&(Vt.length=0,Ft.length=0,Vt.push(s.COLOR_ATTACHMENT0+Ct),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Vt.push(X),Ft.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ft)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),it)for(let Ct=0;Ct<y.length;Ct++){e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,zt.__webglColorRenderbuffer[Ct]);const et=n.get(y[Ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,et,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Me(A){return Math.min(i.maxSamples,A.samples)}function St(A){const y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function qt(A){const y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function De(A,y){const k=A.colorSpace,q=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==ns&&k!==ni&&(ee.getTransfer(k)===ce?(q!==Mn||K!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),y}function Ce(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=Y,this.setTextureCube=H,this.rebindTextures=Fe,this.setupRenderTarget=z,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=St}function Hm(s,t){function e(n,i=ni){let r;const a=ee.getTransfer(i);if(n===Dn)return s.UNSIGNED_BYTE;if(n===vo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===_o)return s.UNSIGNED_SHORT_5_5_5_1;if(n===dl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===fl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===hl)return s.BYTE;if(n===ul)return s.SHORT;if(n===As)return s.UNSIGNED_SHORT;if(n===xo)return s.INT;if(n===Ei)return s.UNSIGNED_INT;if(n===Rn)return s.FLOAT;if(n===Ns)return s.HALF_FLOAT;if(n===pl)return s.ALPHA;if(n===ml)return s.RGB;if(n===Mn)return s.RGBA;if(n===Rs)return s.DEPTH_COMPONENT;if(n===Ps)return s.DEPTH_STENCIL;if(n===yo)return s.RED;if(n===Mo)return s.RED_INTEGER;if(n===gl)return s.RG;if(n===bo)return s.RG_INTEGER;if(n===wo)return s.RGBA_INTEGER;if(n===gr||n===xr||n===vr||n===_r)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Ia||n===Ua||n===Na)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Fa||n===Oa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ka||n===Fa)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ba||n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===$a||n===ja||n===Ya||n===Za||n===Ka||n===Ja||n===Qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ba)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Va)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ya)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ka)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ja)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===to||n===eo||n===no)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===to)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===no)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===io||n===so||n===ro||n===ao)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===so)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Gm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vm=`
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

}`;class Wm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new zl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new mn({vertexShader:Gm,fragmentShader:Vm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ht(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xm extends as{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Wm,p={},M=e.getContextAttributes();let _=null,x=null;const T=[],E=[],P=new gt;let C=null;const w=new sn;w.viewport=new he;const b=new sn;b.viewport=new he;const R=[w,b],I=new ud;let F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let J=T[$];return J===void 0&&(J=new Qr,T[$]=J),J.getTargetRaySpace()},this.getControllerGrip=function($){let J=T[$];return J===void 0&&(J=new Qr,T[$]=J),J.getGripSpace()},this.getHand=function($){let J=T[$];return J===void 0&&(J=new Qr,T[$]=J),J.getHandSpace()};function V($){const J=E.indexOf($.inputSource);if(J===-1)return;const _t=T[J];_t!==void 0&&(_t.update($.inputSource,$.frame,c||a),_t.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",Y);for(let $=0;$<T.length;$++){const J=E[$];J!==null&&(E[$]=null,T[$].disconnect(J))}F=null,G=null,m.reset();for(const $ in p)delete p[$];t.setRenderTarget(_),f=null,d=null,u=null,i=null,x=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",W),i.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Ht=null,Lt=null;M.depth&&(Lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=M.stencil?Ps:Rs,Ht=M.stencil?Cs:Ei);const Jt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Jt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Ti(d.textureWidth,d.textureHeight,{format:Mn,type:Dn,depthTexture:new Pl(d.textureWidth,d.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const _t={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,_t),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ti(f.framebufferWidth,f.framebufferHeight,{format:Mn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y($){for(let J=0;J<$.removed.length;J++){const _t=$.removed[J],Ht=E.indexOf(_t);Ht>=0&&(E[Ht]=null,T[Ht].disconnect(_t))}for(let J=0;J<$.added.length;J++){const _t=$.added[J];let Ht=E.indexOf(_t);if(Ht===-1){for(let Jt=0;Jt<T.length;Jt++)if(Jt>=E.length){E.push(_t),Ht=Jt;break}else if(E[Jt]===null){E[Jt]=_t,Ht=Jt;break}if(Ht===-1)break}const Lt=T[Ht];Lt&&Lt.connect(_t)}}const H=new L,st=new L;function ut($,J,_t){H.setFromMatrixPosition(J.matrixWorld),st.setFromMatrixPosition(_t.matrixWorld);const Ht=H.distanceTo(st),Lt=J.projectionMatrix.elements,Jt=_t.projectionMatrix.elements,Fe=Lt[14]/(Lt[10]-1),z=Lt[14]/(Lt[10]+1),ye=(Lt[9]+1)/Lt[5],Vt=(Lt[9]-1)/Lt[5],Ft=(Lt[8]-1)/Lt[0],wt=(Jt[8]+1)/Jt[0],Me=Fe*Ft,St=Fe*wt,qt=Ht/(-Ft+wt),De=qt*-Ft;if(J.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(De),$.translateZ(qt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Lt[10]===-1)$.projectionMatrix.copy(J.projectionMatrix),$.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Ce=Fe+qt,A=z+qt,y=Me-De,k=St+(Ht-De),q=ye*z/A*Ce,K=Vt*z/A*Ce;$.projectionMatrix.makePerspective(y,k,q,K,Ce,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Pt($,J){J===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(J.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let J=$.near,_t=$.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),I.near=b.near=w.near=J,I.far=b.far=w.far=_t,(F!==I.near||G!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,G=I.far),I.layers.mask=$.layers.mask|6,w.layers.mask=I.layers.mask&3,b.layers.mask=I.layers.mask&5;const Ht=$.parent,Lt=I.cameras;Pt(I,Ht);for(let Jt=0;Jt<Lt.length;Jt++)Pt(Lt[Jt],Ht);Lt.length===2?ut(I,w,b):I.projectionMatrix.copy(w.projectionMatrix),Yt($,I,Ht)};function Yt($,J,_t){_t===null?$.matrix.copy(J.matrixWorld):($.matrix.copy(_t.matrixWorld),$.matrix.invert(),$.matrix.multiply(J.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(J.projectionMatrix),$.projectionMatrixInverse.copy(J.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=oo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function($){return p[$]};let fe=null;function _e($,J){if(h=J.getViewerPose(c||a),g=J,h!==null){const _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Ht=!1;_t.length!==I.cameras.length&&(I.cameras.length=0,Ht=!0);for(let z=0;z<_t.length;z++){const ye=_t[z];let Vt=null;if(f!==null)Vt=f.getViewport(ye);else{const wt=u.getViewSubImage(d,ye);Vt=wt.viewport,z===0&&(t.setRenderTargetTextures(x,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(x))}let Ft=R[z];Ft===void 0&&(Ft=new sn,Ft.layers.enable(z),Ft.viewport=new he,R[z]=Ft),Ft.matrix.fromArray(ye.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(ye.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),z===0&&(I.matrix.copy(Ft.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ht===!0&&I.cameras.push(Ft)}const Lt=i.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const z=u.getDepthInformation(_t[0]);z&&z.isValid&&z.texture&&m.init(z,i.renderState)}if(Lt&&Lt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let z=0;z<_t.length;z++){const ye=_t[z].camera;if(ye){let Vt=p[ye];Vt||(Vt=new zl,p[ye]=Vt);const Ft=u.getCameraImage(ye);Vt.sourceTexture=Ft}}}}for(let _t=0;_t<T.length;_t++){const Ht=E[_t],Lt=T[_t];Ht!==null&&Lt!==void 0&&Lt.update(Ht,J,c||a)}fe&&fe($,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const ie=new Wl;ie.setAnimationLoop(_e),this.setAnimationLoop=function($){fe=$},this.dispose=function(){}}}const mi=new Sn,qm=new Qt;function $m(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Tl(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ve&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ve&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),_=M.envMap,x=M.envMapRotation;_&&(m.envMap.value=_,mi.copy(x),mi.x*=-1,mi.y*=-1,mi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(qm.makeRotationFromEuler(mi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ve&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function jm(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){const x=_.program;n.uniformBlockBinding(M,x)}function c(M,_){let x=i[M.id];x===void 0&&(g(M),x=h(M),i[M.id]=x,M.addEventListener("dispose",m));const T=_.program;n.updateUBOMapping(M,T);const E=t.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){const _=u();M.__bindingPointIndex=_;const x=s.createBuffer(),T=M.__size,E=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,T,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,x),x}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const _=i[M.id],x=M.uniforms,T=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let E=0,P=x.length;E<P;E++){const C=Array.isArray(x[E])?x[E]:[x[E]];for(let w=0,b=C.length;w<b;w++){const R=C[w];if(f(R,E,w,T)===!0){const I=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let G=0;for(let V=0;V<F.length;V++){const W=F[V],Y=v(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,I+G,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,G),G+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,_,x,T){const E=M.value,P=_+"_"+x;if(T[P]===void 0)return typeof E=="number"||typeof E=="boolean"?T[P]=E:T[P]=E.clone(),!0;{const C=T[P];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return T[P]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(M){const _=M.uniforms;let x=0;const T=16;for(let P=0,C=_.length;P<C;P++){const w=Array.isArray(_[P])?_[P]:[_[P]];for(let b=0,R=w.length;b<R;b++){const I=w[b],F=Array.isArray(I.value)?I.value:[I.value];for(let G=0,V=F.length;G<V;G++){const W=F[G],Y=v(W),H=x%T,st=H%Y.boundary,ut=H+st;x+=st,ut!==0&&T-ut<Y.storage&&(x+=T-ut),I.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=Y.storage}}}const E=x%T;return E>0&&(x+=T-E),M.__size=x,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){const _=M.target;_.removeEventListener("dispose",m);const x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(const M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}class Ym{constructor(t={}){const{canvas:e=$h(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=nn;let E=0,P=0,C=null,w=-1,b=null;const R=new he,I=new he;let F=null;const G=new pt(0);let V=0,W=e.width,Y=e.height,H=1,st=null,ut=null;const Pt=new he(0,0,W,Y),Yt=new he(0,0,W,Y);let fe=!1;const _e=new To;let ie=!1,$=!1;const J=new Qt,_t=new L,Ht=new he,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function Fe(){return C===null?H:1}let z=n;function ye(S,U){return e.getContext(S,U)}try{const S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${go}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",Q,!1),z===null){const U="webgl2";if(z=ye(U,S),z===null)throw ye(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Vt,Ft,wt,Me,St,qt,De,Ce,A,y,k,q,K,X,zt,it,Tt,Ct,et,ft,kt,Rt,lt,Wt;function D(){Vt=new rp(z),Vt.init(),Rt=new Hm(z,Vt),Ft=new J0(z,Vt,t,Rt),wt=new Om(z,Vt),Ft.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),Me=new cp(z),St=new Tm,qt=new Bm(z,Vt,wt,St,Ft,Rt,Me),De=new tp(x),Ce=new sp(x),A=new fd(z),lt=new Z0(z,A),y=new ap(z,A,Me,lt),k=new hp(z,y,A,Me),et=new lp(z,Ft,qt),it=new Q0(St),q=new Em(x,De,Ce,Vt,Ft,lt,it),K=new $m(x,St),X=new Cm,zt=new Im(Vt),Ct=new Y0(x,De,Ce,wt,k,f,l),Tt=new km(x,k,Ft),Wt=new jm(z,Me,Ft,wt),ft=new K0(z,Vt,Me),kt=new op(z,Vt,Me),Me.programs=q.programs,x.capabilities=Ft,x.extensions=Vt,x.properties=St,x.renderLists=X,x.shadowMap=Tt,x.state=wt,x.info=Me}D();const nt=new Xm(x,z);this.xr=nt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const S=Vt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Vt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(S){S!==void 0&&(H=S,this.setSize(W,Y,!1))},this.getSize=function(S){return S.set(W,Y)},this.setSize=function(S,U,O=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,Y=U,e.width=Math.floor(S*H),e.height=Math.floor(U*H),O===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(W*H,Y*H).floor()},this.setDrawingBufferSize=function(S,U,O){W=S,Y=U,H=O,e.width=Math.floor(S*O),e.height=Math.floor(U*O),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(Pt)},this.setViewport=function(S,U,O,B){S.isVector4?Pt.set(S.x,S.y,S.z,S.w):Pt.set(S,U,O,B),wt.viewport(R.copy(Pt).multiplyScalar(H).round())},this.getScissor=function(S){return S.copy(Yt)},this.setScissor=function(S,U,O,B){S.isVector4?Yt.set(S.x,S.y,S.z,S.w):Yt.set(S,U,O,B),wt.scissor(I.copy(Yt).multiplyScalar(H).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(S){wt.setScissorTest(fe=S)},this.setOpaqueSort=function(S){st=S},this.setTransparentSort=function(S){ut=S},this.getClearColor=function(S){return S.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,O=!0){let B=0;if(S){let N=!1;if(C!==null){const tt=C.texture.format;N=tt===wo||tt===bo||tt===Mo}if(N){const tt=C.texture.type,dt=tt===Dn||tt===Ei||tt===As||tt===Cs||tt===vo||tt===_o,yt=Ct.getClearColor(),mt=Ct.getClearAlpha(),Nt=yt.r,Ot=yt.g,Dt=yt.b;dt?(g[0]=Nt,g[1]=Ot,g[2]=Dt,g[3]=mt,z.clearBufferuiv(z.COLOR,0,g)):(v[0]=Nt,v[1]=Ot,v[2]=Dt,v[3]=mt,z.clearBufferiv(z.COLOR,0,v))}else B|=z.COLOR_BUFFER_BIT}U&&(B|=z.DEPTH_BUFFER_BIT),O&&(B|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),Ct.dispose(),X.dispose(),zt.dispose(),St.dispose(),De.dispose(),Ce.dispose(),k.dispose(),lt.dispose(),Wt.dispose(),q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",En),nt.removeEventListener("sessionend",Io),ci.stop()};function at(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const S=Me.autoReset,U=Tt.enabled,O=Tt.autoUpdate,B=Tt.needsUpdate,N=Tt.type;D(),Me.autoReset=S,Tt.enabled=U,Tt.autoUpdate=O,Tt.needsUpdate=B,Tt.type=N}function Q(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function j(S){const U=S.target;U.removeEventListener("dispose",j),Mt(U)}function Mt(S){Gt(S),St.remove(S)}function Gt(S){const U=St.get(S).programs;U!==void 0&&(U.forEach(function(O){q.releaseProgram(O)}),S.isShaderMaterial&&q.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,O,B,N,tt){U===null&&(U=Lt);const dt=N.isMesh&&N.matrixWorld.determinant()<0,yt=eh(S,U,O,B,N);wt.setMaterial(B,dt);let mt=O.index,Nt=1;if(B.wireframe===!0){if(mt=y.getWireframeAttribute(O),mt===void 0)return;Nt=2}const Ot=O.drawRange,Dt=O.attributes.position;let Kt=Ot.start*Nt,oe=(Ot.start+Ot.count)*Nt;tt!==null&&(Kt=Math.max(Kt,tt.start*Nt),oe=Math.min(oe,(tt.start+tt.count)*Nt)),mt!==null?(Kt=Math.max(Kt,0),oe=Math.min(oe,mt.count)):Dt!=null&&(Kt=Math.max(Kt,0),oe=Math.min(oe,Dt.count));const Te=oe-Kt;if(Te<0||Te===1/0)return;lt.setup(N,B,yt,O,mt);let ge,ue=ft;if(mt!==null&&(ge=A.get(mt),ue=kt,ue.setIndex(ge)),N.isMesh)B.wireframe===!0?(wt.setLineWidth(B.wireframeLinewidth*Fe()),ue.setMode(z.LINES)):ue.setMode(z.TRIANGLES);else if(N.isLine){let It=B.linewidth;It===void 0&&(It=1),wt.setLineWidth(It*Fe()),N.isLineSegments?ue.setMode(z.LINES):N.isLineLoop?ue.setMode(z.LINE_LOOP):ue.setMode(z.LINE_STRIP)}else N.isPoints?ue.setMode(z.POINTS):N.isSprite&&ue.setMode(z.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)zs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))ue.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const It=N._multiDrawStarts,be=N._multiDrawCounts,te=N._multiDrawCount,Je=mt?A.get(mt).bytesPerElement:1,Pi=St.get(B).currentProgram.getUniforms();for(let Qe=0;Qe<te;Qe++)Pi.setValue(z,"_gl_DrawID",Qe),ue.render(It[Qe]/Je,be[Qe])}else if(N.isInstancedMesh)ue.renderInstances(Kt,Te,N.count);else if(O.isInstancedBufferGeometry){const It=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,be=Math.min(O.instanceCount,It);ue.renderInstances(Kt,Te,be)}else ue.render(Kt,Te)};function pe(S,U,O){S.transparent===!0&&S.side===Se&&S.forceSinglePass===!1?(S.side=Ve,S.needsUpdate=!0,Os(S,U,O),S.side=Ln,S.needsUpdate=!0,Os(S,U,O),S.side=Se):Os(S,U,O)}this.compile=function(S,U,O=null){O===null&&(O=S),p=zt.get(O),p.init(U),_.push(p),O.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),S!==O&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const B=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const tt=N.material;if(tt)if(Array.isArray(tt))for(let dt=0;dt<tt.length;dt++){const yt=tt[dt];pe(yt,O,N),B.add(yt)}else pe(tt,O,N),B.add(tt)}),p=_.pop(),B},this.compileAsync=function(S,U,O=null){const B=this.compile(S,U,O);return new Promise(N=>{function tt(){if(B.forEach(function(dt){St.get(dt).currentProgram.isReady()&&B.delete(dt)}),B.size===0){N(S);return}setTimeout(tt,10)}Vt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let se=null;function Nn(S){se&&se(S)}function En(){ci.stop()}function Io(){ci.start()}const ci=new Wl;ci.setAnimationLoop(Nn),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(S){se=S,nt.setAnimationLoop(S),S===null?ci.stop():ci.start()},nt.addEventListener("sessionstart",En),nt.addEventListener("sessionend",Io),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(U),U=nt.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,U,C),p=zt.get(S,_.length),p.init(U),_.push(p),J.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),_e.setFromProjectionMatrix(J,Pn,U.reversedDepth),$=this.localClippingEnabled,ie=it.init(this.clippingPlanes,$),m=X.get(S,M.length),m.init(),M.push(m),nt.enabled===!0&&nt.isPresenting===!0){const tt=x.xr.getDepthSensingMesh();tt!==null&&Cr(tt,U,-1/0,x.sortObjects)}Cr(S,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(st,ut),Jt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Jt&&Ct.addToRenderList(m,S),this.info.render.frame++,ie===!0&&it.beginShadows();const O=p.state.shadowsArray;Tt.render(O,S,U),ie===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const tt=U.cameras;if(N.length>0)for(let dt=0,yt=tt.length;dt<yt;dt++){const mt=tt[dt];No(B,N,S,mt)}Jt&&Ct.render(S);for(let dt=0,yt=tt.length;dt<yt;dt++){const mt=tt[dt];Uo(m,S,mt,mt.viewport)}}else N.length>0&&No(B,N,S,U),Jt&&Ct.render(S),Uo(m,S,U);C!==null&&P===0&&(qt.updateMultisampleRenderTarget(C),qt.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(x,S,U),lt.resetDefaultState(),w=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],ie===!0&&it.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Cr(S,U,O,B){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)O=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||_e.intersectsSprite(S)){B&&Ht.setFromMatrixPosition(S.matrixWorld).applyMatrix4(J);const dt=k.update(S),yt=S.material;yt.visible&&m.push(S,dt,yt,O,Ht.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||_e.intersectsObject(S))){const dt=k.update(S),yt=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ht.copy(S.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ht.copy(dt.boundingSphere.center)),Ht.applyMatrix4(S.matrixWorld).applyMatrix4(J)),Array.isArray(yt)){const mt=dt.groups;for(let Nt=0,Ot=mt.length;Nt<Ot;Nt++){const Dt=mt[Nt],Kt=yt[Dt.materialIndex];Kt&&Kt.visible&&m.push(S,dt,Kt,O,Ht.z,Dt)}}else yt.visible&&m.push(S,dt,yt,O,Ht.z,null)}}const tt=S.children;for(let dt=0,yt=tt.length;dt<yt;dt++)Cr(tt[dt],U,O,B)}function Uo(S,U,O,B){const N=S.opaque,tt=S.transmissive,dt=S.transparent;p.setupLightsView(O),ie===!0&&it.setGlobalState(x.clippingPlanes,O),B&&wt.viewport(R.copy(B)),N.length>0&&Fs(N,U,O),tt.length>0&&Fs(tt,U,O),dt.length>0&&Fs(dt,U,O),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function No(S,U,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[B.id]===void 0&&(p.state.transmissionRenderTarget[B.id]=new Ti(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?Ns:Dn,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const tt=p.state.transmissionRenderTarget[B.id],dt=B.viewport||R;tt.setSize(dt.z*x.transmissionResolutionScale,dt.w*x.transmissionResolutionScale);const yt=x.getRenderTarget(),mt=x.getActiveCubeFace(),Nt=x.getActiveMipmapLevel();x.setRenderTarget(tt),x.getClearColor(G),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),Jt&&Ct.render(O);const Ot=x.toneMapping;x.toneMapping=ai;const Dt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),p.setupLightsView(B),ie===!0&&it.setGlobalState(x.clippingPlanes,B),Fs(S,O,B),qt.updateMultisampleRenderTarget(tt),qt.updateRenderTargetMipmap(tt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let oe=0,Te=U.length;oe<Te;oe++){const ge=U[oe],ue=ge.object,It=ge.geometry,be=ge.material,te=ge.group;if(be.side===Se&&ue.layers.test(B.layers)){const Je=be.side;be.side=Ve,be.needsUpdate=!0,ko(ue,O,B,It,be,te),be.side=Je,be.needsUpdate=!0,Kt=!0}}Kt===!0&&(qt.updateMultisampleRenderTarget(tt),qt.updateRenderTargetMipmap(tt))}x.setRenderTarget(yt,mt,Nt),x.setClearColor(G,V),Dt!==void 0&&(B.viewport=Dt),x.toneMapping=Ot}function Fs(S,U,O){const B=U.isScene===!0?U.overrideMaterial:null;for(let N=0,tt=S.length;N<tt;N++){const dt=S[N],yt=dt.object,mt=dt.geometry,Nt=dt.group;let Ot=dt.material;Ot.allowOverride===!0&&B!==null&&(Ot=B),yt.layers.test(O.layers)&&ko(yt,U,O,mt,Ot,Nt)}}function ko(S,U,O,B,N,tt){S.onBeforeRender(x,U,O,B,N,tt),S.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(x,U,O,B,S,tt),N.transparent===!0&&N.side===Se&&N.forceSinglePass===!1?(N.side=Ve,N.needsUpdate=!0,x.renderBufferDirect(O,U,B,N,S,tt),N.side=Ln,N.needsUpdate=!0,x.renderBufferDirect(O,U,B,N,S,tt),N.side=Se):x.renderBufferDirect(O,U,B,N,S,tt),S.onAfterRender(x,U,O,B,N,tt)}function Os(S,U,O){U.isScene!==!0&&(U=Lt);const B=St.get(S),N=p.state.lights,tt=p.state.shadowsArray,dt=N.state.version,yt=q.getParameters(S,N.state,tt,U,O),mt=q.getProgramCacheKey(yt);let Nt=B.programs;B.environment=S.isMeshStandardMaterial?U.environment:null,B.fog=U.fog,B.envMap=(S.isMeshStandardMaterial?Ce:De).get(S.envMap||B.environment),B.envMapRotation=B.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Nt===void 0&&(S.addEventListener("dispose",j),Nt=new Map,B.programs=Nt);let Ot=Nt.get(mt);if(Ot!==void 0){if(B.currentProgram===Ot&&B.lightsStateVersion===dt)return Oo(S,yt),Ot}else yt.uniforms=q.getUniforms(S),S.onBeforeCompile(yt,x),Ot=q.acquireProgram(yt,mt),Nt.set(mt,Ot),B.uniforms=yt.uniforms;const Dt=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Dt.clippingPlanes=it.uniform),Oo(S,yt),B.needsLights=ih(S),B.lightsStateVersion=dt,B.needsLights&&(Dt.ambientLightColor.value=N.state.ambient,Dt.lightProbe.value=N.state.probe,Dt.directionalLights.value=N.state.directional,Dt.directionalLightShadows.value=N.state.directionalShadow,Dt.spotLights.value=N.state.spot,Dt.spotLightShadows.value=N.state.spotShadow,Dt.rectAreaLights.value=N.state.rectArea,Dt.ltc_1.value=N.state.rectAreaLTC1,Dt.ltc_2.value=N.state.rectAreaLTC2,Dt.pointLights.value=N.state.point,Dt.pointLightShadows.value=N.state.pointShadow,Dt.hemisphereLights.value=N.state.hemi,Dt.directionalShadowMap.value=N.state.directionalShadowMap,Dt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Dt.spotShadowMap.value=N.state.spotShadowMap,Dt.spotLightMatrix.value=N.state.spotLightMatrix,Dt.spotLightMap.value=N.state.spotLightMap,Dt.pointShadowMap.value=N.state.pointShadowMap,Dt.pointShadowMatrix.value=N.state.pointShadowMatrix),B.currentProgram=Ot,B.uniformsList=null,Ot}function Fo(S){if(S.uniformsList===null){const U=S.currentProgram.getUniforms();S.uniformsList=yr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Oo(S,U){const O=St.get(S);O.outputColorSpace=U.outputColorSpace,O.batching=U.batching,O.batchingColor=U.batchingColor,O.instancing=U.instancing,O.instancingColor=U.instancingColor,O.instancingMorph=U.instancingMorph,O.skinning=U.skinning,O.morphTargets=U.morphTargets,O.morphNormals=U.morphNormals,O.morphColors=U.morphColors,O.morphTargetsCount=U.morphTargetsCount,O.numClippingPlanes=U.numClippingPlanes,O.numIntersection=U.numClipIntersection,O.vertexAlphas=U.vertexAlphas,O.vertexTangents=U.vertexTangents,O.toneMapping=U.toneMapping}function eh(S,U,O,B,N){U.isScene!==!0&&(U=Lt),qt.resetTextureUnits();const tt=U.fog,dt=B.isMeshStandardMaterial?U.environment:null,yt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ns,mt=(B.isMeshStandardMaterial?Ce:De).get(B.envMap||dt),Nt=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ot=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Dt=!!O.morphAttributes.position,Kt=!!O.morphAttributes.normal,oe=!!O.morphAttributes.color;let Te=ai;B.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Te=x.toneMapping);const ge=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ue=ge!==void 0?ge.length:0,It=St.get(B),be=p.state.lights;if(ie===!0&&($===!0||S!==b)){const He=S===b&&B.id===w;it.setState(B,S,He)}let te=!1;B.version===It.__version?(It.needsLights&&It.lightsStateVersion!==be.state.version||It.outputColorSpace!==yt||N.isBatchedMesh&&It.batching===!1||!N.isBatchedMesh&&It.batching===!0||N.isBatchedMesh&&It.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&It.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&It.instancing===!1||!N.isInstancedMesh&&It.instancing===!0||N.isSkinnedMesh&&It.skinning===!1||!N.isSkinnedMesh&&It.skinning===!0||N.isInstancedMesh&&It.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&It.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&It.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&It.instancingMorph===!1&&N.morphTexture!==null||It.envMap!==mt||B.fog===!0&&It.fog!==tt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==it.numPlanes||It.numIntersection!==it.numIntersection)||It.vertexAlphas!==Nt||It.vertexTangents!==Ot||It.morphTargets!==Dt||It.morphNormals!==Kt||It.morphColors!==oe||It.toneMapping!==Te||It.morphTargetsCount!==ue)&&(te=!0):(te=!0,It.__version=B.version);let Je=It.currentProgram;te===!0&&(Je=Os(B,U,N));let Pi=!1,Qe=!1,ds=!1;const we=Je.getUniforms(),ln=It.uniforms;if(wt.useProgram(Je.program)&&(Pi=!0,Qe=!0,ds=!0),B.id!==w&&(w=B.id,Qe=!0),Pi||b!==S){wt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),we.setValue(z,"projectionMatrix",S.projectionMatrix),we.setValue(z,"viewMatrix",S.matrixWorldInverse);const qe=we.map.cameraPosition;qe!==void 0&&qe.setValue(z,_t.setFromMatrixPosition(S.matrixWorld)),Ft.logarithmicDepthBuffer&&we.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&we.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,Qe=!0,ds=!0)}if(N.isSkinnedMesh){we.setOptional(z,N,"bindMatrix"),we.setOptional(z,N,"bindMatrixInverse");const He=N.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),we.setValue(z,"boneTexture",He.boneTexture,qt))}N.isBatchedMesh&&(we.setOptional(z,N,"batchingTexture"),we.setValue(z,"batchingTexture",N._matricesTexture,qt),we.setOptional(z,N,"batchingIdTexture"),we.setValue(z,"batchingIdTexture",N._indirectTexture,qt),we.setOptional(z,N,"batchingColorTexture"),N._colorsTexture!==null&&we.setValue(z,"batchingColorTexture",N._colorsTexture,qt));const hn=O.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&et.update(N,O,Je),(Qe||It.receiveShadow!==N.receiveShadow)&&(It.receiveShadow=N.receiveShadow,we.setValue(z,"receiveShadow",N.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(ln.envMap.value=mt,ln.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&U.environment!==null&&(ln.envMapIntensity.value=U.environmentIntensity),Qe&&(we.setValue(z,"toneMappingExposure",x.toneMappingExposure),It.needsLights&&nh(ln,ds),tt&&B.fog===!0&&K.refreshFogUniforms(ln,tt),K.refreshMaterialUniforms(ln,B,H,Y,p.state.transmissionRenderTarget[S.id]),yr.upload(z,Fo(It),ln,qt)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(yr.upload(z,Fo(It),ln,qt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&we.setValue(z,"center",N.center),we.setValue(z,"modelViewMatrix",N.modelViewMatrix),we.setValue(z,"normalMatrix",N.normalMatrix),we.setValue(z,"modelMatrix",N.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const He=B.uniformsGroups;for(let qe=0,Rr=He.length;qe<Rr;qe++){const li=He[qe];Wt.update(li,Je),Wt.bind(li,Je)}}return Je}function nh(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function ih(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,U,O){const B=St.get(S);B.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),St.get(S.texture).__webglTexture=U,St.get(S.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:O,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){const O=St.get(S);O.__webglFramebuffer=U,O.__useDefaultFramebuffer=U===void 0};const sh=z.createFramebuffer();this.setRenderTarget=function(S,U=0,O=0){C=S,E=U,P=O;let B=!0,N=null,tt=!1,dt=!1;if(S){const mt=St.get(S);if(mt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(z.FRAMEBUFFER,null),B=!1;else if(mt.__webglFramebuffer===void 0)qt.setupRenderTarget(S);else if(mt.__hasExternalTextures)qt.rebindTextures(S,St.get(S.texture).__webglTexture,St.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Dt=S.depthTexture;if(mt.__boundDepthTexture!==Dt){if(Dt!==null&&St.has(Dt)&&(S.width!==Dt.image.width||S.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(S)}}const Nt=S.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(dt=!0);const Ot=St.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ot[U])?N=Ot[U][O]:N=Ot[U],tt=!0):S.samples>0&&qt.useMultisampledRTT(S)===!1?N=St.get(S).__webglMultisampledFramebuffer:Array.isArray(Ot)?N=Ot[O]:N=Ot,R.copy(S.viewport),I.copy(S.scissor),F=S.scissorTest}else R.copy(Pt).multiplyScalar(H).floor(),I.copy(Yt).multiplyScalar(H).floor(),F=fe;if(O!==0&&(N=sh),wt.bindFramebuffer(z.FRAMEBUFFER,N)&&B&&wt.drawBuffers(S,N),wt.viewport(R),wt.scissor(I),wt.setScissorTest(F),tt){const mt=St.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,O)}else if(dt){const mt=U;for(let Nt=0;Nt<S.textures.length;Nt++){const Ot=St.get(S.textures[Nt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Nt,Ot.__webglTexture,O,mt)}}else if(S!==null&&O!==0){const mt=St.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,mt.__webglTexture,O)}w=-1},this.readRenderTargetPixels=function(S,U,O,B,N,tt,dt,yt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=St.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&dt!==void 0&&(mt=mt[dt]),mt){wt.bindFramebuffer(z.FRAMEBUFFER,mt);try{const Nt=S.textures[yt],Ot=Nt.format,Dt=Nt.type;if(!Ft.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-B&&O>=0&&O<=S.height-N&&(S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+yt),z.readPixels(U,O,B,N,Rt.convert(Ot),Rt.convert(Dt),tt))}finally{const Nt=C!==null?St.get(C).__webglFramebuffer:null;wt.bindFramebuffer(z.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(S,U,O,B,N,tt,dt,yt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=St.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&dt!==void 0&&(mt=mt[dt]),mt)if(U>=0&&U<=S.width-B&&O>=0&&O<=S.height-N){wt.bindFramebuffer(z.FRAMEBUFFER,mt);const Nt=S.textures[yt],Ot=Nt.format,Dt=Nt.type;if(!Ft.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Kt),z.bufferData(z.PIXEL_PACK_BUFFER,tt.byteLength,z.STREAM_READ),S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+yt),z.readPixels(U,O,B,N,Rt.convert(Ot),Rt.convert(Dt),0);const oe=C!==null?St.get(C).__webglFramebuffer:null;wt.bindFramebuffer(z.FRAMEBUFFER,oe);const Te=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await jh(z,Te,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Kt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,tt),z.deleteBuffer(Kt),z.deleteSync(Te),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,O=0){const B=Math.pow(2,-O),N=Math.floor(S.image.width*B),tt=Math.floor(S.image.height*B),dt=U!==null?U.x:0,yt=U!==null?U.y:0;qt.setTexture2D(S,0),z.copyTexSubImage2D(z.TEXTURE_2D,O,0,0,dt,yt,N,tt),wt.unbindTexture()};const rh=z.createFramebuffer(),ah=z.createFramebuffer();this.copyTextureToTexture=function(S,U,O=null,B=null,N=0,tt=null){tt===null&&(N!==0?(zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=N,N=0):tt=0);let dt,yt,mt,Nt,Ot,Dt,Kt,oe,Te;const ge=S.isCompressedTexture?S.mipmaps[tt]:S.image;if(O!==null)dt=O.max.x-O.min.x,yt=O.max.y-O.min.y,mt=O.isBox3?O.max.z-O.min.z:1,Nt=O.min.x,Ot=O.min.y,Dt=O.isBox3?O.min.z:0;else{const hn=Math.pow(2,-N);dt=Math.floor(ge.width*hn),yt=Math.floor(ge.height*hn),S.isDataArrayTexture?mt=ge.depth:S.isData3DTexture?mt=Math.floor(ge.depth*hn):mt=1,Nt=0,Ot=0,Dt=0}B!==null?(Kt=B.x,oe=B.y,Te=B.z):(Kt=0,oe=0,Te=0);const ue=Rt.convert(U.format),It=Rt.convert(U.type);let be;U.isData3DTexture?(qt.setTexture3D(U,0),be=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(qt.setTexture2DArray(U,0),be=z.TEXTURE_2D_ARRAY):(qt.setTexture2D(U,0),be=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);const te=z.getParameter(z.UNPACK_ROW_LENGTH),Je=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Pi=z.getParameter(z.UNPACK_SKIP_PIXELS),Qe=z.getParameter(z.UNPACK_SKIP_ROWS),ds=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,ge.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ge.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Nt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ot),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Dt);const we=S.isDataArrayTexture||S.isData3DTexture,ln=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){const hn=St.get(S),He=St.get(U),qe=St.get(hn.__renderTarget),Rr=St.get(He.__renderTarget);wt.bindFramebuffer(z.READ_FRAMEBUFFER,qe.__webglFramebuffer),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Rr.__webglFramebuffer);for(let li=0;li<mt;li++)we&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.get(S).__webglTexture,N,Dt+li),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.get(U).__webglTexture,tt,Te+li)),z.blitFramebuffer(Nt,Ot,dt,yt,Kt,oe,dt,yt,z.DEPTH_BUFFER_BIT,z.NEAREST);wt.bindFramebuffer(z.READ_FRAMEBUFFER,null),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(N!==0||S.isRenderTargetTexture||St.has(S)){const hn=St.get(S),He=St.get(U);wt.bindFramebuffer(z.READ_FRAMEBUFFER,rh),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ah);for(let qe=0;qe<mt;qe++)we?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,hn.__webglTexture,N,Dt+qe):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,hn.__webglTexture,N),ln?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.__webglTexture,tt,Te+qe):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,He.__webglTexture,tt),N!==0?z.blitFramebuffer(Nt,Ot,dt,yt,Kt,oe,dt,yt,z.COLOR_BUFFER_BIT,z.NEAREST):ln?z.copyTexSubImage3D(be,tt,Kt,oe,Te+qe,Nt,Ot,dt,yt):z.copyTexSubImage2D(be,tt,Kt,oe,Nt,Ot,dt,yt);wt.bindFramebuffer(z.READ_FRAMEBUFFER,null),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ln?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(be,tt,Kt,oe,Te,dt,yt,mt,ue,It,ge.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(be,tt,Kt,oe,Te,dt,yt,mt,ue,ge.data):z.texSubImage3D(be,tt,Kt,oe,Te,dt,yt,mt,ue,It,ge):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,tt,Kt,oe,dt,yt,ue,It,ge.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,tt,Kt,oe,ge.width,ge.height,ue,ge.data):z.texSubImage2D(z.TEXTURE_2D,tt,Kt,oe,dt,yt,ue,It,ge);z.pixelStorei(z.UNPACK_ROW_LENGTH,te),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Je),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Pi),z.pixelStorei(z.UNPACK_SKIP_ROWS,Qe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ds),tt===0&&U.generateMipmaps&&z.generateMipmap(be),wt.unbindTexture()},this.initRenderTarget=function(S){St.get(S).__webglFramebuffer===void 0&&qt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?qt.setTextureCube(S,0):S.isData3DTexture?qt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?qt.setTexture2DArray(S,0):qt.setTexture2D(S,0),wt.unbindTexture()},this.resetState=function(){E=0,P=0,C=null,wt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const fr="wyspa_swit_save_v2",ei={scrap:{name:"Złom",cat:"material",color:"#a9bcc7",desc:"Kawałki metalu z rozbitych maszyn. Podstawa każdego rzemiosła."},wood:{name:"Drewno",cat:"material",color:"#c58b52",desc:"Deski i gałęzie. Przydaje się w warsztacie i przy ognisku."},cloth:{name:"Tkanina",cat:"material",color:"#e8d8bb",desc:"Strzępy ubrań i płótna. Do opatrunków i wzmocnień broni."},electronics:{name:"Elektronika",cat:"material",color:"#62d8e8",desc:"Układy, cewki i kondensatory. Niezbędne do naprawy wież."},herbs:{name:"Zioła",cat:"material",color:"#8ed36b",desc:"Lecznicze zioła z łąk i krzaków. Pachną gorzko, ale działają."},mushroom:{name:"Grzyby",cat:"material",color:"#e7a56d",desc:"Jadalne grzyby z wilgotnych zakątków wyspy."},canned:{name:"Konserwa",cat:"food",color:"#f2b24b",desc:"Konserwa z dawnych zapasów. Przywraca 25 zdrowia i zaspokaja głód.",heal:25,hunger:35},fish:{name:"Ryba",cat:"material",color:"#83c7de",desc:"Świeża ryba. Można ją upiec nad ogniskiem."},crystal:{name:"Kryształ",cat:"material",color:"#7aecdf",desc:"Świeci chłodnym błękitem. Wzmacnia broń elektryczną."},amber:{name:"Bursztyn",cat:"quest",color:"#ffb23e",desc:"Ciepły, złocisty kamień z głębi wyspy. Barnaba zbiera takie od lat."},relic:{name:"Relikt",cat:"material",color:"#e3c78a",desc:"Tajemniczy przedmiot z czasów przed „Świtem”. Można go sprzedać lub zostawić na pamiątkę."},apteczka:{name:"Apteczka",cat:"food",color:"#ff7a6e",desc:"Bandaże i zioła. Przywraca 60 zdrowia.",heal:60,hunger:0},grilled_fish:{name:"Grillowana ryba",cat:"food",color:"#ffc36b",desc:"Chrupiąca skórka, miękki środek. Przywraca 40 zdrowia i zaspokaja głód.",heal:40,hunger:55},firecracker:{name:"Petarda",cat:"throwable",color:"#ff8d4a",desc:"Wybucha przed tobą. Rani wrogów i kruszy wszystko w promieniu 4 metrów."}},Zm=["scrap","wood","cloth","electronics","herbs","mushroom","crystal","amber","relic","apteczka","canned","grilled_fish","fish","firecracker"],ii={kij:{name:"Kij podróżny",dmg:12,range:2.05,arc:1.35,cd:.5,tier:0,desc:"Zwykły kij. Nie wygląda groźnie, ale lepszy niż gołe ręce."},topor:{name:"Topór podróżny",dmg:19,range:2.2,arc:1.48,cd:.48,tier:1,desc:"Ostro nabijany topór. Radzi sobie z drewnem i z tym, co chodzi."},lom:{name:"Łom",dmg:27,range:2.3,arc:1.28,cd:.46,tier:2,desc:"Ciężki, stalowy łom. Kruszy beton, kości i złą passę."},bejsbol:{name:"Kij z gwoździami",dmg:35,range:2.5,arc:1.52,cd:.44,tier:3,desc:"Drewniany kij obity gwoździami. Szybki i bolesny."},taser:{name:"Tasak elektryczny",dmg:48,range:2.45,arc:1.65,cd:.4,tier:4,desc:"Naładowany kryształem tasak. Poraża wrogów na chwilę i tnie jak złoto.",stun:.55}},da=["kij","topor","lom","bejsbol","taser"],Yl=[{id:"topor",type:"weapon",name:"Topór podróżny",need:{wood:3,scrap:4},desc:"Solidny topór na początek. Otwiera drogę do cięższych narzędzi."},{id:"lom",type:"weapon",name:"Łom",need:{scrap:7,wood:2,cloth:1},desc:"Więcej siły przy każdym ciosie. Świetny do wraku i wandalizmu."},{id:"bejsbol",type:"weapon",name:"Kij z gwoździami",need:{wood:4,scrap:6,cloth:2},desc:"Szybki, złośliwy i skuteczny przeciwko biegaczom."},{id:"taser",type:"weapon",name:"Tasak elektryczny",need:{scrap:8,electronics:4,crystal:1},desc:"Najlepsza broń na wyspie. Poraża cel prądem."},{id:"apteczka",type:"item",name:"Apteczka",need:{cloth:2,herbs:2},desc:"Więcej opatrunków na ciężkie chwile."},{id:"grillowana_ryba",type:"item",name:"Grillowana ryba",need:{fish:1,wood:1},desc:"Posiłek, który leczy i dodaje sił."},{id:"firecracker",type:"item",name:"Petarda",need:{scrap:2,cloth:1,electronics:1},desc:"Wybuchowa rozrywka w podręcznej wersji."}],Mr=["apteczka","grilled_fish","canned"],Zl=[{id:"sila",name:"Siła",icon:"topor",desc:"+12% obrażeń od broni za każdy poziom.",max:4},{id:"kondycja",name:"Kondycja",icon:"heart",desc:"+22 maksymalnego zdrowia za każdy poziom.",max:4},{id:"zwinnosc",name:"Zwinność",icon:"dodge",desc:"+16 maksymalnej kondycji i tańszy unik.",max:4},{id:"zlomiarz",name:"Złomiarz",icon:"scrap",desc:"+18% szansy na dodatkowy przedmiot z każdego wraku.",max:4}],fa={shambler:{name:"Zbłąkany",hp:44,speed:2.25,dmg:8,range:1.6,atkCd:1.45,xp:16,scale:1,color:8297575,eye:16762204,aggro:11,radius:.48,loot:{scrap:[0,1]}},runner:{name:"Biegacz",hp:32,speed:3.9,dmg:9,range:1.5,atkCd:1,xp:20,scale:.92,color:13134925,eye:16769162,aggro:13,radius:.42,loot:{cloth:[1,1],scrap:[0,1]}},brute:{name:"Kolos",hp:150,speed:1.7,dmg:19,range:2.15,atkCd:1.85,xp:55,scale:1.5,color:8085657,eye:16747866,aggro:10.5,radius:.72,loot:{scrap:[1,2],cloth:[0,1],crystal:[0,1]}},spitter:{name:"Plujka",hp:54,speed:2.15,dmg:9,range:8.5,atkCd:2.2,xp:30,scale:.98,color:5220510,eye:14090108,aggro:12,radius:.46,ranged:!0,loot:{herbs:[1,2],cloth:[0,1]}},boss:{name:"Namiestnik Świtu",hp:950,speed:2.55,dmg:22,range:2.8,atkCd:1.55,xp:600,scale:2.25,color:10111573,eye:16769161,aggro:18,radius:1.05,boss:!0,loot:{relic:[2,2],crystal:[2,2]}}},Km=[{id:"temple",name:"Świątynia Świtu",sub:"Serce wyspy bije pod kamieniem",test:(s,t)=>Math.hypot(s-38,t+48)<14.5},{id:"camp",name:"Ocalali",sub:"Ostatnie bezpieczne ognisko",test:(s,t)=>Math.hypot(s,t-46)<13},{id:"city",name:"Ruiny Portu",sub:"Miasto, które zasnęło w betonie",test:(s,t)=>s>27&&t>-2&&t<37},{id:"forest",name:"Sosnowy Las",sub:"Cisza gęstsza niż mgła",test:(s,t)=>s<-25&&t>8},{id:"beach",name:"Plaża Rozbitków",sub:"Tam, gdzie morze oddaje wraki",test:(s,t)=>t>57},{id:"marsh",name:"Mgliste Bagno",sub:"Coś tu wciąż pamięta...",test:(s,t)=>t<-14&&s<27},{id:"meadow",name:"Łąki Pamięci",sub:"Środek wyspy, gdzie wszystko się zaczyna",test:()=>!0}];function rn(s,t){return Km.find(e=>e.test(s,t))}const si=[{id:"camp",name:"Ognisko Ocalałych",x:0,z:45.2,active:!0},{id:"forest",name:"Polana w Sosnowym Lesie",x:-42,z:38,active:!1},{id:"bog",name:"Szałas na Bagnie",x:-18,z:-36,active:!1},{id:"city",name:"Stacja Portowa",x:55,z:9.5,active:!1}],An=[{id:"city",name:"Wieża Portowa",region:"Ruiny Portu",x:58.5,z:18.5},{id:"forest",name:"Wieża Leśna",region:"Sosnowy Las",x:-58,z:31},{id:"bog",name:"Wieża Bagnenna",region:"Mgliste Bagno",x:-8,z:-53}],pa={scrap:4,electronics:2},fo=[{x:-14,z:64,region:"Plaża Rozbitków"},{x:-34,z:52,region:"Sosnowy Las"},{x:-26,z:-24,region:"Mgliste Bagno"}],Ye=[{id:"note_1",title:"Dziennik pokładowy „Aster”",place:"Wrak na plaży",x:17.5,z:67.5,text:`Dzień 17. Mgła gęstsza niż mapa. Kapitan kazał trzymać kurs na światło, które wcale nie gaśnie. O trzeciej nad ranem poczuliśmy ten dźwięk — niski, jakby cała woda dzwoniła.

Statek uderzył w mieliznę. Zostałam sama w szalupie. Gdy otworzyłam oczy, na horyzoncie wciąż był ten sam świt. Jakby noc nigdy nie przyszła.`},{id:"note_2",title:"Notatka ratownika",place:"Wiatrak na Łąkach",x:-6.2,z:8.2,text:`Nie zamienili się w potwory w jedną noc. Najpierw przestali spać. Potem przestali odróżniać twarze. Na końcu przestali słyszeć własne imiona.

Zostało nas siedmioro. Barnaba mówi, że to sygnał z wież. Ja mówię, że to klątwa. Wiatrak nadal się kręci, chociaż nikt go nie nakręca. To chyba nie jest dobry znak.`},{id:"note_3",title:"Protokół wieży",place:"Ruiny Dworca",x:38.2,z:9,text:`PROTOKÓŁ SERWISOWY — WIEŻA PORT-01
Trzy przekaźniki tworzą jedno Echo. Każdy potrzebuje czterech jednostek złomu i dwóch modułów elektroniki, żeby wrócić do sieci.

Uwaga: Namiestnik zablokował Świątynię. Bariera zejdzie tylko wtedy, gdy wszystkie trzy wieże odpowiedzą. Jeśli to czytasz — nie idź tam sam.`},{id:"note_4",title:"List leśnika",place:"Chata w Sosnowym Lesie",x:-51.4,z:41.8,text:`Ptaki odleciały pierwsze. Potem zniknęły sarny, a w lesie zostały tylko te chude, biegające sylwetki. Nie atakują, dopóki nie staniesz w miejscu.

Zostawiłem w chacie zapas płótna i puszek. Jeśli tu wejdziesz, weź wszystko. I nie ufaj ciszy — w tym lesie cisza zawsze coś obserwuje.`},{id:"note_5",title:"Modlitwa bagienna",place:"Szałas na Bagnie",x:-15.4,z:-35.2,text:`Światło jest obietnicą, że jeszcze nie wszystko się skończyło. Namiestnik obiecał nam wieczny świt. Mówił, że noc jest ciemnością, a ciemność jest strachem.

Nie zauważyliśmy, kiedy przestał mówić „my”. Bagno pamięta jego prawdziwe imię. Ja już nie.`},{id:"note_6",title:"Ostatni wpis Namiestnika",place:"Brama Świątyni",x:23.5,z:-37,text:`Chciałem tylko, żeby wreszcie nastał spokój. Bez snów, bez koszmarów, bez poranków, w których trzeba wstawać. Projekt ŚWIT miał odebrać ludziom lęk.

Odebrał im wszystko inne. Gdy stałem w obserwatorium i patrzyłem na martwe twarze, zrozumiałem, że boję się już tylko jednego: że ktoś w końcu zgasi światło.

Jeśli tu dotarłeś — zrób to. Dokończ zmierzch.`}],Ms={barnaba_intro:["Mara... dobrze, że się obudziłaś. Morze wyrzuciło cię na brzeg trzy dni temu. Ledwo zipałaś.","Ta wyspa nazywa się Świt. I od czterystu dni naprawdę nie miała świtu — tylko to wieczne, mętne światło. Ludzie przestali spać, a potem przestali być sobą.","W mieście, w lesie i na bagnie stoją trzy wieże przekaźnikowe. Połącz je, a ich Echo zagłuszy sygnał Namiestnika. Tylko wtedy brama Świątyni się otworzy.","Zanim tam pójdziesz... wybacz, gardło mi wyschło. Zbierz złom i drewno, zrób sobie topór. Rozbijaj wszystko, co się rusza. Albo i nie rusza."],barnaba_amber_offer:["Jest jeszcze coś. Na plaży, w lesie i na bagnie leżą bursztynowe głazy. Za trzy takie kamienie dam ci coś, co doda ci sił."],barnaba_amber_wait:["Bursztyn świeci ciepłem, którego tu brakuje. Szukaj go na plaży, w lesie i na bagnie. Trzy kamienie wystarczą."],barnaba_amber_done:["Trzy bursztyny... Piękne. Weź ten amulet. Nie wiem, kto go zrobił, ale nosi w sobie dawny blask."],barnaba_after:["Trzymaj się, Mara. Jeśli światło w wieżach znów się zapali, może doczekamy prawdziwej nocy."]},jc=["Atakuj wszystko — niemal każdy przedmiot na wyspie można rozbić i przetworzyć na surowce.","Unik kosztuje kondycję, ale daje chwilę nietykalności. Używaj go, gdy wróg się zamachnie.","Odpoczynek przy ognisku leczy, zapisuje grę i odradza wrogów. Możesz też podróżować między ogniskami.","Elektronika jest kluczowa: szukaj jej w automatach, telewizorach, komputerach i wrakach aut.","Petardy możesz wytworzyć w ekwipunku. Świetnie radzą sobie z grupami wrogów i twardymi przeszkodami.","Czerwony okrąg na ziemi oznacza atak obszarowy. Odejdź, zanim się zamknie."],wi={q_talk:{title:"Przebudzenie",desc:"Ktoś musiał wyciągnąć cię z wody. Rozejrzyj się po obozowisku.",steps:s=>["Porozmawiaj z Barnabą przy ognisku"]},q_gather:{title:"Narzędzia przetrwania",desc:"Bez porządnego narzędzia nie przetrwasz na wyspie. Rozbijaj skrzynie, beczki i wszystko, co da się rozebrać.",steps:s=>[{text:"Zbierz surowce na topór (drewno 3, złom 4)",done:s.inv.wood>=3&&s.inv.scrap>=4},{text:"Wytwórz Topór podróżny w zakładce Wytwarzanie",done:s.quests.craftedAxe}]},q_towers:{title:"Trzy wieże",desc:"Echo trzech wież zagłuszy sygnał Namiestnika. Każda wieża potrzebuje 4 złomu i 2 elektroniki.",steps:s=>An.map(t=>({text:`Aktywuj: ${t.name} (${t.region})`,done:s.towers[t.id]}))},q_boss:{title:"Serce Świtu",desc:"Bariera opadła. Wejdź do Świątyni Świtu na północnym wschodzie i zmierz się z Namiestnikiem.",steps:s=>[{text:"Pokonaj Namiestnika Świtu w obserwatorium",done:s.quests.bossDefeated}]},q_done:{title:"Nowy świt",desc:"Sygnał ruszył w świat. Wyspa wreszcie może odetchnąć. Zostały jeszcze sekrety, które warto odkryć.",steps:()=>[{text:"Odkryj wszystkie pamiętniki (znaleziono: patrz Dziennik)",done:!1}]}},Jm={s_amber:{title:"Bursztyny Barnaby",desc:"Trzy bursztynowe głazy ukryto na plaży, w lesie i na bagnie. Rozbij je i przynieś bursztyny staremu rybakowi.",steps:s=>[{text:"Znajdź bursztynowe głazy (szukaj bursztynowego blasku)",done:s.quests.amberFound>=3},{text:`Oddaj bursztyny Barnabie (${s.inv.amber}/3)`,done:s.quests.amberDone}]}};function po(s){return 70+(s-1)*55}function Qm(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ne;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Yc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);const g=Yc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Yc(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Xe(a,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);o.setComponent(d+u,g,v)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function At(s=0,t=0,e=0,n=0,i=0,r=0,a=1,o=a,l=a){return new Qt().compose(new L(s,t,e),new $n().setFromEuler(new Sn(n,i,r)),new L(a,o,l))}function bt(s,t,e=null){const n=s.index?s.toNonIndexed():s.clone();e&&n.applyMatrix4(e);const i=new pt(t),r=n.attributes.position.count,a=new Float32Array(r*3);for(let o=0;o<r;o++)a[o*3]=i.r,a[o*3+1]=i.g,a[o*3+2]=i.b;n.setAttribute("color",new Xe(a,3));for(const o of Object.keys(n.attributes))["position","normal","color"].includes(o)||n.deleteAttribute(o);return n}function ae(s){const t=Qm(s,!1);return s.forEach(e=>e.dispose()),t}function yn(s,t,e,n,i,r=4){const a=new L(...s),o=new L(...t),l=o.clone().sub(a),c=l.length(),h=new Et(n,e,c,r,1),u=new $n().setFromUnitVectors(new L(0,1,0),l.normalize()),d=new Qt().compose(a.clone().add(o).multiplyScalar(.5),u,new L(1,1,1)),f=bt(h,i,d);return h.dispose(),f}const an=new wn({vertexColors:!0,roughness:.84,metalness:.04,flatShading:!0}),tg=new wn({vertexColors:!0,roughness:.48,metalness:.35,flatShading:!0});function qi(s,t,e,n,i,r=6,a=0,o=0){const l=new Et(s,t,e,r,1);return bt(l,n,At(a,o,i,Math.PI/2,0,0))}function Ut(s,t,e,n,i,r,a,o=0,l=0,c=0){return bt(new xt(s,t,e),n,At(i,r,a,o,l,c))}function le(s,t,e,n,i,r=1,a=r,o=r,l=1){return bt(new ke(s,l),t,At(e,n,i,0,0,0,r,a,o))}function eg(){const s={};return s.kij=ae([qi(.05,.075,1.45,11895888,.56),le(.095,10119743,0,0,1.27,1,1,.9,0),qi(.068,.068,.18,14270618,.06)]),s.topor=ae([qi(.045,.06,1.28,11039811,.5),Ut(.48,.085,.34,12371915,.24,0,1.03),Ut(.11,.1,.46,14937070,.48,0,1.03),Ut(.16,.11,.22,8293265,-.1,0,1.03),Ut(.2,.071,.3,7162421,0,0,1)]),s.lom=ae([Ut(.085,.085,1.42,10134955,0,0,.56),Ut(.4,.075,.11,11450814,.18,0,1.27),Ut(.12,.075,.3,11450814,.37,0,1.14,.35),Ut(.1,.08,.2,6253424,-.14,0,1.24,0,0,.3)]),s.bejsbol=ae([qi(.052,.072,.62,11895888,.28),qi(.078,.095,.92,13804138,.98),Ut(.36,.045,.06,3947065,0,0,.04),Ut(.07,.17,.07,13095381,.09,0,1.04,0,0,.5),Ut(.07,.17,.07,13095381,-.09,0,1.18,0,0,.5),Ut(.07,.17,.07,13095381,.08,0,1.32,0,0,.5),Ut(.07,.17,.07,13095381,-.06,0,1.44,0,0,.5)]),s.taser=ae([qi(.05,.06,.42,3885392,.1),Ut(.17,.07,1.15,14016482,0,0,.86),Ut(.19,.1,.52,15726070,.02,0,1.05),Ut(.27,.15,.12,4741216,0,0,.33),le(.085,5103584,.15,.05,.35,1,1,1,0),Ut(.06,.15,.62,8014649,0,0,.05)]),s}const Zc=eg();function ng(s){const t=new ne,e=new ht(Zc[s]||Zc.kij,tg);if(e.castShadow=!0,t.add(e),s==="taser"){const n=new ve({color:8060914});for(const[i,r,a,o]of[[.09,0,.74,.5],[-.05,.05,.36,.16],[0,.055,1.2,.3]]){const l=new ht(new xt(.035,.035,o),n);l.position.set(i,r,a),t.add(l)}}return t}function ig(){const s=new ne,t=new ne;s.add(t);const e=ae([bt(new Et(.31,.38,.68,7),3116168,At(0,.93,0)),bt(new Et(.38,.38,.13,7),8016440,At(0,.63,0)),Ut(.13,.1,.06,15119180,0,.63,.37),Ut(.08,.64,.05,7031347,.13,.96,.32,0,0,-.55),bt(new Et(.35,.36,.16,7),15114810,At(0,1.28,0)),Ut(.18,.06,.5,14257966,-.2,1.22,-.38,.25,.15,.1),Ut(.52,.58,.3,9067068,0,.98,-.37),Ut(.42,.25,.08,7227441,0,.82,-.54),bt(new Et(.13,.13,.58,6),14266746,At(0,1.34,-.4,0,0,Math.PI/2)),bt(new Et(.1,.12,.14,6),13999480,At(0,1.36,0)),le(.255,15382159,0,1.61,0,1,1.05,.95,1),le(.265,6502953,0,1.7,-.06,1,.82,1,1),le(.11,6502953,0,1.6,-.32,.9,1.3,.9,0),Ut(.5,.065,.1,15114810,0,1.69,.2),le(.032,2433054,.085,1.62,.235,1,1.1,.6,0),le(.032,2433054,-.085,1.62,.235,1,1.1,.6,0),le(.04,13932146,0,1.54,.25,1.3,.8,.8,0)]),n=new ht(e,an);n.castShadow=!0,t.add(n);const i=ae([Ut(.19,.5,.23,2832712,0,-.25,0),Ut(.22,.18,.34,4600876,0,-.47,.05)]),r=v=>{const m=new ne;m.position.set(v,.58,0);const p=new ht(i,an);return p.castShadow=!0,m.add(p),t.add(m),m},a=r(-.17),o=r(.17),c=ae([bt(new Et(.1,.115,.36,5),3116168,At(0,-.18,0)),bt(new Et(.085,.075,.26,5),14855046,At(0,-.47,0)),Ut(.18,.13,.18,7031347,0,-.61,0)]),h=new ne;h.position.set(-.43,1.2,0);const u=new ht(c,an);u.castShadow=!0,h.add(u),h.rotation.set(.15,0,-.14),t.add(h);const d=new ne;d.position.set(.43,1.2,0);const f=new ht(c,an);f.castShadow=!0,d.add(f),d.rotation.set(-.35,0,.14),t.add(d);const g=new ne;return g.position.set(0,-.59,.12),d.add(g),s.scale.setScalar(1.12),s.userData={visual:t,legL:a,legR:o,armL:h,armR:d,weaponMount:g,swing:0,swingDur:.26},s}const pr={};function sg(s){if(pr[s])return pr[s];const t={shambler:8297575,runner:13134925,brute:8085657,spitter:5220510,boss:10111573}[s],e={shambler:4147780,runner:5060146,brute:3813448,spitter:3361611,boss:3548719}[s],n={shambler:10390118,runner:9388082,brute:6180722,spitter:11978600,boss:7222081}[s],i={shambler:10204039,runner:13732456,brute:9795507,spitter:7714728,boss:12083048}[s],r=[],a=s==="runner"?.44:s==="brute"?.56:s==="boss"?.62:.5,o=a;for(const M of[-1,1])r.push(Ut(s==="brute"||s==="boss"?.25:.19,a,.24,e,M*.17,a/2,0)),r.push(Ut(s==="brute"||s==="boss"?.28:.22,.16,.36,3813164,M*.17,.08,.06));const l=s==="brute"?.43:s==="boss"?.35:.33,c=s==="runner"?.58:s==="brute"?.8:s==="boss"?.82:.68,h=o+c/2;r.push(bt(new Et(l*.82,l,c,6),t,At(0,h,0))),r.push(Ut(l*1.75,.14,l*1.2,n,0,o+.1,0)),r.push(Ut(l*.7,c*.36,.07,n,0,h+c*.16,l*.76,.08,0,.12));const u=s==="brute"?.5:.4,d=s==="runner"?.76:s==="brute"?.78:.64;for(const M of[-1,1])r.push(bt(new Et(.1,.125,d,5),i,At(M*u,h+.2,.16,-.95,0,M*.14))),r.push(le(.13,i,M*(u+.05),h-.02,.42+(s==="runner"?.08:0),1,.85,1.1,0));const f=s==="brute"?.21:s==="boss"?.27:.25,g=h+c/2+f+.04;if(r.push(bt(new Et(.1,.13,.16,6),i,At(0,g-f-.02,.02))),r.push(le(f,i,0,g,.1,1,1.05,.95,1)),r.push(Ut(f*1.15,.07,.1,3810854,0,g-f*.5,.1+f*.82)),r.push(le(f*.95,n,0,g+f*.5,.02,1,.5,1,0)),s==="shambler")r.push(Ut(.4,.3,.14,9402965,.02,h+.1,-l*.9,.12,0,.15)),r.push(bt(new Ke(.1,.22,5),7232063,At(0,h+.32,.26,.5,0,0)));else if(s==="runner"){for(let M=-1;M<=1;M++)r.push(bt(new Ke(.08,.42,5),15778666,At(M*.13,g+.22,-.04,-.35,0,M*-.25)));r.push(Ut(.3,.14,.5,14918727,.2,h+.25,-.32,.3,.2,.25))}else if(s==="brute"){r.push(Ut(.48,.34,.46,5127265,-.5,h+.32,0,0,0,.15)),r.push(Ut(.48,.34,.46,5127265,.5,h+.32,0,0,0,-.15)),r.push(Ut(.58,.48,.14,4864093,0,h+.08,l*.85));for(let M=-1;M<=1;M++)r.push(bt(new Ke(.09,.32,4),14271904,At(M*.2,h+.38,-.28,-.45,0,0)));r.push(Ut(.2,.12,.36,3090739,0,h+.2,.38,.05,0,.6))}else if(s==="spitter")r.push(le(.42,10799464,0,h-.02,-.28,1.15,1.05,.95,1)),r.push(le(.22,14214026,.12,h+.16,-.42,1,.9,.8,1)),r.push(bt(new Ke(.16,.4,6),3112311,At(0,g+.3,.02,-.2,0,0))),r.push(le(.1,13103213,0,h+.25,.3,1.2,1.2,.8,0));else if(s==="boss"){for(let _=-2;_<=2;_++)r.push(bt(new Ke(.07,.36+(_===0?.18:0),4),15778666,At(_*.11,g+f+.17,.08,0,0,_*-.08)));r.push(bt(new Et(f*.92,f*.98,.14,7),15778666,At(0,g+f*.62,.06))),r.push(Ut(.52,.3,.5,4927034,-.52,h+.38,0,0,0,.18)),r.push(Ut(.52,.3,.5,4927034,.52,h+.38,0,0,0,-.18)),r.push(Ut(.98,1.5,.09,3941683,0,h-.1,-.36,.12,0,0));const M=.72;r.push(bt(new Et(.045,.055,2.95,5),4011065,At(M,1.52,.28,.14,0,-.06))),r.push(Ut(.62,.12,.26,14858078,M+.16,3.02,.46,0,0,.4)),r.push(Ut(.22,.4,.1,14858078,M+.42,2.88,.46,0,0,-.4)),r.push(le(.14,16769161,0,h+.05,l*.92,1,1.15,.6,1)),r.push(Ut(.58,.12,.16,9329199,.72,1.35,.28,0,0,.3))}const v=ae(r),m=[le(.048,16777215,.095,g+.02,.1+f*.86,1.2,.8,.6,0),le(.048,16777215,-.095,g+.02,.1+f*.86,1.2,.8,.6,0)];s==="brute"&&m.push(le(.06,16777215,0,h+.2,.48,1,1,.6,0)),s==="boss"&&m.push(le(.11,16777215,0,h+.68,.08,1,.5,.5,0));const p=ae(m);return pr[s]={geo:v,eyes:p,height:g+f+.35},pr[s]}const ma={},rg=new ve({color:1317660,transparent:!0,opacity:.78,depthTest:!1,fog:!1}),ag=new ve({color:16739159,transparent:!0,opacity:.98,depthTest:!1,fog:!1}),og=new ve({color:16761933,transparent:!0,opacity:.98,depthTest:!1,fog:!1}),cg=new In(1,1),lg=new In(1,1);new In(1,1);function Kc(s,t){const e=sg(s),n=new ne,i=new ne;i.scale.setScalar(t.scale);const r=new ht(e.geo,an);r.castShadow=!0,i.add(r),ma[t.eye]||(ma[t.eye]=new ve({color:t.eye}));const a=new ht(e.eyes,ma[t.eye]);i.add(a),s==="runner"&&(i.rotation.x=.16),s==="brute"&&(i.rotation.x=.06),n.add(i);const o=new ne,l=s==="boss"?2.6:1.2,c=new ht(cg,rg);c.scale.set(l,s==="boss"?.2:.14,1),c.renderOrder=20,o.add(c);const h=new ht(lg,s==="boss"?og:ag);h.scale.set(l-.12,s==="boss"?.11:.08,1),h.renderOrder=21,o.add(h),o.position.y=e.height*t.scale+.18,o.visible=!1,n.add(o);let u=null;if(s==="boss"){const d=new ve({color:16734792,transparent:!0,opacity:.3,side:Se,depthWrite:!1,blending:pn});u=new ht(new cn(1.35,1.75,36),d),u.rotation.x=-Math.PI/2,u.position.y=.06,n.add(u)}return n.userData={bodyGroup:i,body:r,eyes:a,hp:o,fill:h,hpWidth:l-.12,def:t,type:s,aura:u},n}function hg(s,t){const e=s.userData,n=Math.max(0,Math.min(1,t));e.fill.scale.x=e.hpWidth*n,e.fill.position.x=-(e.hpWidth*(1-n))/2}function ug(){const s=[Ut(.2,.52,.24,3426646,-.16,.3,0),Ut(.2,.52,.24,3426646,.16,.3,0),Ut(.24,.17,.36,3813417,-.16,.085,.05),Ut(.24,.17,.36,3813417,.16,.085,.05),bt(new Et(.34,.5,1.05,7),14459452,At(0,.98,0)),bt(new Et(.5,.52,.16,7),12419623,At(0,.52,0)),Ut(.1,1,.08,11040292,0,.98,.39,.03,0,0),le(.035,4602926,.09,1.16,.42,1,1,.5,0),le(.035,4602926,.09,.9,.45,1,1,.5,0),le(.035,4602926,.09,.65,.44,1,1,.5,0),bt(new Et(.1,.12,.6,5),14459452,At(-.44,1.05,.1,-.5,0,-.22)),le(.095,14855816,-.49,.78,.36,1,1,1,0),bt(new Et(.1,.12,.6,5),14459452,At(.44,1.05,.12,-.75,0,.2)),le(.095,14855816,.52,.8,.45,1,1,1,0),le(.25,15118729,0,1.68,.04,1,1.05,.95,1),le(.2,15328214,0,1.5,.23,1.1,1.15,.72,1),Ut(.22,.07,.1,15328214,0,1.7,.29),bt(new Et(.42,.44,.08,8),2967634,At(0,1.92,.04,.12,0,0)),bt(new Et(.26,.3,.2,8),3431014,At(0,2.04,0,.08,0,0)),Ut(.16,.08,.04,15778652,0,2.06,.27),Ut(.05,.04,.04,15778652,.08,1.94,.42),le(.03,2761762,.085,1.72,.26,1,1,.6,0),le(.03,2761762,-.085,1.72,.26,1,1,.6,0),bt(new Et(.018,.03,2.3,5),9136709,At(.62,1.55,.35,.55,0,-.35))],t=new ht(ae(s),an);t.castShadow=!0;const e=new ne;return e.add(t),e.userData={mesh:t},e}const ga=new Map;function ti(s,t,e,n,i,r,a,o=0,l=0,c=0){return bt(new xt(s,t,e),n,At(i,r,a,o,l,c))}function Jc(s,t,e,n,i,r,a,o,l=0,c=0,h=0){return bt(new Et(s,t,e,n),i,At(r,a,o,l,c,h))}function dg(s,t,e,n,i,r=1,a=r,o=r,l=0){return bt(new ke(s,l),t,At(e,n,i,0,0,0,r,a,o))}function gi(s,t,e,n,i,r=1.8,a=0,o=0,l=0){return bt(new Ci(s,0),t,At(e,n,i,a,o,l,1,r,1))}function Qc(s,t,e,n,i,r=1,a=1,o=1){return bt(new hs(s,7,4,0,Math.PI*2,0,Math.PI/2),t,At(e,n,i,0,0,0,r,a,o))}const fg={vending:16765562,tv:10478575,computer:8710380,car:16768911,amber:16753978,crystal:5898224,totem:10485736};function pg(s,t){const e=[],n=[],i=(...h)=>e.push(ti(...h)),r=(...h)=>e.push(Jc(...h)),a=(...h)=>e.push(dg(...h)),o=(...h)=>n.push(...h);switch(s){case"crate":{i(.85,.68,.85,11105348,0,.38,0);for(const h of[-1,1])for(const u of[-1,1])i(.11,.76,.11,8739380,h*.39,.4,u*.39);for(const h of[-1,1])i(.86,.1,.06,9199160,0,.12,h*.44),i(.86,.1,.06,9199160,0,.68,h*.44),i(.74,.07,.05,9462331,0,.4,h*.445,0,0,h*.65);for(const h of[-1,1])i(.06,.1,.86,9199160,h*.44,.12,0),i(.06,.1,.86,9199160,h*.44,.68,0),i(.05,.07,.74,9462331,h*.445,.4,0,0,0,0);i(.87,.055,.17,10118972,0,.755,.25),i(.87,.055,.17,10118972,0,.755,-.25),i(.87,.055,.17,10513728,0,.755,0);break}case"barrel":{r(.35,.35,.9,10,5075072,0,.46,0);for(const h of[.16,.46,.76])r(.385,.385,.065,10,2965320,0,h,0);r(.3,.3,.025,10,3890026,0,.918,0),r(.09,.09,.04,8,2504254,.17,.925,.05);break}case"fence":{for(const h of[-1,1])i(.13,1.06,.13,7754550,h*.68,.53,0),r(.01,.075,.12,4,7754550,h*.68,1.1,0);i(1.56,.16,.065,11962455,0,.4,.05),i(1.56,.16,.065,11962455,0,.77,.05),i(1.25,.09,.055,10186565,0,.58,0,0,0,.27);break}case"table":{i(1.28,.1,.8,11106381,0,.83,0);for(const h of[-1,1])for(const u of[-1,1])i(.095,.8,.095,8280377,h*.53,.4,u*.31);i(1.08,.09,.07,9134912,0,.72,.32),i(.4,.04,.5,13874052,-.2,.9,.02,0,.25,0),r(.06,.07,.22,7,5206140,.35,.98,-.1);break}case"chair":{i(.54,.085,.54,11106381,0,.52,0),i(.54,.58,.085,9922625,0,.82,-.25),i(.36,.34,.04,11106381,0,.82,-.2);for(const h of[-1,1])for(const u of[-1,1])i(.075,.5,.075,8280377,h*.21,.25,u*.21);break}case"mailbox":{i(.13,1.12,.13,8083772,0,.56,0),i(.58,.34,.44,4947852,0,1.22,0),r(.22,.22,.58,8,4947852,0,1.39,0,0,0,Math.PI/2),i(.44,.26,.04,6461861,0,1.2,.23),i(.1,.06,.03,2241338,0,1.3,.26),i(.045,.32,.045,13979963,.31,1.34,.07),i(.2,.1,.04,13979963,.4,1.45,.07);break}case"trash":{r(.3,.25,.8,9,5205849,0,.42,0);for(const h of[.14,.5,.8])r(.325,.325,.055,9,3954246,0,h,0);r(.2,.33,.12,9,6192744,0,.93,0),i(.13,.07,.13,3888453,0,1.02,0),r(.24,.22,.04,8,2961454,.2,.02,.24);break}case"sign":{i(.11,1.5,.11,7623736,0,.75,0),i(1.02,.54,.08,12751961,0,1.33,0),i(.88,.41,.045,15324590,0,1.33,.055),i(.6,.055,.02,6179901,-.07,1.43,.085),i(.42,.055,.02,6179901,-.16,1.31,.085),i(.24,.055,.02,10312258,.2,1.21,.085),r(.08,.09,.16,6,7367522,0,.06,0);break}case"vending":{i(1.15,1.95,.72,11620165,0,.99,0),i(1.19,.17,.77,8206386,0,1.88,0),i(1.19,.14,.77,8206386,0,.13,0),i(.72,1.2,.05,2506569,-.16,1.1,.36);for(const h of[.75,1.08,1.42])i(.64,.035,.06,15775835,-.16,h,.385);for(let h=0;h<4;h++)i(.1,.16,.06,[15909198,6472888,15039070,13162194][h],-.4+h*.16,1.26,.39);i(.26,.42,.05,3423038,.37,.9,.365),i(.06,.06,.05,15976542,.37,1.02,.395),i(.13,.04,.04,1909798,.37,.94,.395),i(.46,.19,.06,2501678,-.12,.4,.375),i(.88,.15,.05,16765306,0,1.76,.37),i(.98,.16,.06,9386805,0,1.97,.3),o(ti(.62,1.08,.025,16765562,-.16,1.1,.375));break}case"tv":{i(.95,.46,.48,8216131,0,.23,0),i(1.03,.66,.2,3949900,0,.83,0),i(.09,.52,.05,6121583,.43,.84,.095),i(.07,.07,.04,14266967,.43,.96,.13),a(.05,14266967,.43,.82,.13),r(.02,.02,.7,4,3094074,-.18,1.32,-.02,0,0,.5),r(.02,.02,.6,4,3094074,.12,1.32,-.02,0,0,-.45),i(.22,.06,.2,7164224,.15,.49,.12),o(ti(.82,.48,.03,10478575,-.04,.84,.11));break}case"computer":{i(1.25,.1,.72,10911060,0,.78,0);for(const h of[-1,1])for(const u of[-1,1])i(.09,.76,.09,8215358,h*.53,.38,u*.27);i(.36,.08,.22,2239537,0,.87,-.12),i(.64,.5,.1,3095363,0,1.15,-.12),i(.7,.58,.05,2239538,0,1.15,-.19),i(.62,.06,.22,14209988,0,.86,.16);for(let h=0;h<5;h++)i(.032,.035,.035,15853520,-.24+h*.04,.9,.21);i(.24,.45,.45,3885136,.43,.98,0),i(.04,.05,.04,8188134,.56,1.1,.05),i(.12,.02,.06,1844263,.4,.83,.26,0,-.2,0),o(ti(.54,.38,.025,8710380,0,1.16,-.065));break}case"car":{const[[h,u],[d,f],[g,v]]=[[8212047,6766401],[5138293,4281954],[9337682,7693378]],m=t===1?d:t===2?g:h,p=t===1?f:t===2?v:u;i(1.78,.54,3.5,m,0,.6,0),i(1.66,.2,1.05,m,0,.9,1.2),i(1.66,.2,.95,m,0,.9,-1.25),i(1.52,.56,1.78,p,0,1.14,-.2),i(1.36,.08,1.38,m,0,1.45,-.24),i(1.34,.38,.06,1913147,0,1.16,.7,-.28,0,0),i(1.3,.34,.06,1913147,0,1.17,-1.1,.24,0,0);for(const M of[-1,1]){i(.05,.34,1.12,1913147,M*.77,1.17,-.2);for(const _ of[-1,1])r(.36,.36,.24,10,1777700,M*.9,.36,_*1.12,0,0,Math.PI/2),r(.16,.16,.255,8,9410716,M*.905,.36,_*1.12,0,0,Math.PI/2)}i(1.82,.15,.2,6054501,0,.38,1.72),i(1.82,.15,.2,6054501,0,.38,-1.72),i(.5,.03,.62,10115897,.28,1.5,.3,0,.2,0),i(.3,.03,.4,10115897,-.4,.92,1.45,0,.4,0),i(.08,.04,1.3,3818054,-.5,1.51,-.24),i(.08,.04,1.3,3818054,.5,1.51,-.24),o(ti(.28,.14,.04,16768911,.55,.75,1.765)),o(ti(.28,.14,.04,16768911,-.55,.75,1.765));break}case"grave":{i(.86,.16,.58,7631207,0,.08,0),i(.64,.92,.24,10263183,0,.6,0),r(.32,.32,.24,10,10263183,0,1.05,0,Math.PI/2,0,0),i(.09,.48,.05,13091765,0,1.02,.135),i(.34,.09,.05,13091765,0,1.1,.135),i(.28,.035,.28,7311188,-.23,.17,.13),i(.2,.035,.16,6455883,.26,1.22,-.02,0,.3,.2),i(.34,.2,.12,8223344,.52,.1,.22,0,.3,.15);break}case"bush":{a(.46,6130762,0,.48,0,1,.88,1,1),a(.36,7774552,.36,.42,.12,1,.9,1,1),a(.33,5078083,-.36,.4,-.1,1,.9,1,1),a(.27,8695134,.08,.74,-.2,1,.9,1,1),a(.07,15975260,.3,.66,.32),a(.065,15765397,-.25,.62,.28),a(.06,15975260,-.05,.86,-.05),a(.055,15765397,.48,.5,-.05);break}case"mushroom":{for(const[h,u,d,f]of[[0,0,1,13918796],[.24,.12,.72,15048796],[-.2,.16,.62,13918796]])r(.045*d,.065*d,.26*d,5,15720643,h,.13*d,u),e.push(Qc(.22*d,f,h,.24*d,u,1,.75,1)),a(.035*d,16247506,h+.08*d,.37*d,u+.08*d),a(.028*d,16247506,h-.09*d,.34*d,u+.03*d);break}case"amber":{a(.5,7039329,0,.32,0,1.1,.75,1,0),a(.32,8223344,.36,.22,.16,1,.7,1,0),a(.25,5591885,-.34,.2,-.12,1,.7,1,0),o(gi(.33,16753978,0,.86,0,1.9,.1,.4,.12)),o(gi(.2,16761178,.29,.64,.1,1.7,.15,.2,-.35)),o(gi(.17,16748334,-.26,.6,.14,1.6,-.1,.5,.45));break}case"crystal":{a(.44,5067865,0,.22,0,1.15,.58,1,0),a(.27,4146762,.32,.16,.16,1,.6,1,0),o(gi(.3,5898224,0,.86,0,2.2,.12,.3,.1)),o(gi(.22,9306101,-.26,.62,.12,2,.15,.2,-.3)),o(gi(.2,4386265,.24,.58,-.1,1.9,-.15,.4,.32)),o(gi(.14,9306101,.02,.52,.3,1.5,.5,.2,-.2));break}case"totem":{r(.36,.45,.32,7,6046518,0,.16,0),i(.52,.72,.44,7622719,0,.68,0),i(.55,.13,.47,12802626,0,.5,0),i(.55,.07,.47,14922844,0,.86,0),i(1.18,.17,.24,6571574,0,1.26,0,0,0,.05),i(.64,.46,.5,8148546,0,1.42,0),i(.26,.22,.36,6112053,0,1.75,0);for(const h of[-1,1])r(.045,.075,.32,5,14207656,h*.27,1.72,0,0,0,h*-.45),i(.13,.07,.04,2762018,h*.17,1.38,.255);i(.22,.06,.04,2762018,0,1.26,.255);for(const h of[-1,1])for(const u of[0,1])i(.13,.18,.05,u?14922844:12802626,h*(.12+u*.17),.85,.23);o(ti(.1,.06,.03,10485736,.17,1.46,.265)),o(ti(.1,.06,.03,10485736,-.17,1.46,.265)),o(Jc(.12,.12,.05,8,10485736,0,.68,.27,Math.PI/2,0,0));break}case"chest":{i(1,.56,.68,8014644,0,.31,0),i(1.02,.28,.7,9066302,0,.7,0),e.push(Qc(.35,9066302,0,.7,0,1,.62,1));for(const h of[-.29,.29])i(.1,.6,.72,14856266,h,.32,0,0,0,0),i(.1,.08,.73,14856266,h,.61,0),i(.1,.3,.5,14856266,h,.82,0,.5,0,0);i(.98,.08,.69,5124388,0,.03,0),i(.17,.2,.08,15778652,0,.54,.37),i(.05,.08,.03,3811874,0,.53,.415);break}default:i(.6,.6,.6,11565637,0,.3,0)}const l=ae(e),c=n.length?ae(n):null;return{geo:l,glowGeo:c,glowColor:fg[s]||16777215}}function mg(s,t=0){const e=`${s}|${t}`;return ga.has(e)||ga.set(e,pg(s,t)),ga.get(e)}function xe(s,t,e){return Math.max(t,Math.min(e,s))}function Wn(s,t,e){return s+(t-s)*e}function Us(s){return s=xe(s,0,1),s*s*(3-2*s)}function Ji(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function mr(s,t){let e=Math.imul(s,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),e^=e>>>16,(e>>>0)/4294967296}function oi(s,t){const e=Math.floor(s),n=Math.floor(t),i=Us(s-e),r=Us(t-n),a=mr(e,n),o=mr(e+1,n),l=mr(e,n+1),c=mr(e+1,n+1);return Wn(Wn(a,o,i),Wn(l,c,i),r)}function Kl(s,t){return oi(s,t)*.58+oi(s*2.13+11.3,t*2.13-4.2)*.28+oi(s*4.31-3.7,t*4.31+8.1)*.14}const $i=98,Ze={x:-18,z:-6,r:10.5},fn={x:38,z:-48,r:12.2,h:5.2},dn={x:48,z:18.2,r:8},je={x:21,z:70.5,rot:-.35},gg=[{x:0,z:46,r:11.5,h:2.5,core:.42},{x:-9,z:11,r:5.8,h:2.9,core:.45},{x:46,z:16,r:23,h:2.2,core:.62},{x:-46,z:37,r:18,h:2.5,core:.42},{x:-8,z:-45,r:23,h:1.9,core:.6},{x:38,z:-48,r:13.5,h:5.2,core:.64},{x:10,z:67,r:16,h:1.05,core:.55},{x:21,z:70.5,r:8,h:1.05,core:.6},{x:-58,z:31,r:4.6,h:2.5,core:.55},{x:58.5,z:18.5,r:5,h:2.2,core:.55},{x:-8,z:-53,r:5,h:1.9,core:.55},{x:Ze.x,z:Ze.z,r:Ze.r,h:-2.6,core:.55}];function rt(s,t){const e=Math.hypot(s,t),n=Math.atan2(s,t),i=86+5*(oi(Math.cos(n)*2.1+31.7,Math.sin(n)*2.1-12.4)-.5)*2+2*(oi(s*.045+5,t*.045-7)-.5),r=Us(xe((i-e)/14,0,1));let a=2.75+1.5*(Kl(s*.032+3.1,t*.032-8.7)-.48)+.55*(oi(s*.085+1.7,t*.085+4.4)-.5);for(const o of gg){const l=Math.hypot(s-o.x,t-o.z);if(l>=o.r)continue;const c=Us(xe((o.r-l)/(o.r*(1-o.core)),0,1));a=Wn(a,o.h,c)}return Wn(-3.1,a,r)}const Do=[{id:"main",width:3.5,kind:"dirt",pts:[[0,45],[.2,36],[.5,20],[-3,8],[-4.5,-8],[-5.5,-24],[-11,-36],[-10,-43],[-8,-50]]},{id:"city",width:3.4,kind:"asphalt",pts:[[.5,20],[14,19],[27,18],[38,17],[48,18],[57.5,18.3]]},{id:"forest",width:3.1,kind:"dirt",pts:[[0,32],[-16,33],[-28,36],[-40,38],[-50,37],[-57,33]]},{id:"temple",width:3.1,kind:"dirt",pts:[[-8,-50],[-9,-45],[4,-43],[15,-41],[23,-38],[30,-39],[38,-47]]},{id:"beach",width:3,kind:"sand",pts:[[0,46],[4,54],[10,60],[15,66]]},{id:"lake",width:2.6,kind:"dirt",pts:[[-3,8],[-8,3],[-9.3,-3]]}],Z=(s,t,e,n=0,i={})=>({kind:s,x:t,z:e,rot:n,...i}),xg=[Z("crate",8.2,47.2,.3),Z("barrel",-3.2,42.8),Z("crate",7.8,50.4,-.2),Z("barrel",-3.8,50.6),Z("crate",-9.4,46.3,.2),Z("mailbox",2.3,41.2,.15),Z("fence",9.8,51.4,.15),Z("bush",10.6,42.8),Z("crate",-11.5,8,.3),Z("barrel",-6,13.4),Z("crate",-12.3,12.7,-.2),Z("bush",8,37),Z("bush",-9,29),Z("bush",11,24),Z("bush",-10,22),Z("bush",14,18),Z("bush",-14,18),Z("bush",7,6),Z("bush",-13,4),Z("bush",9,-4),Z("bush",-12,-16),Z("bush",7,-20),Z("bush",16,-26),Z("bush",-16,-24),Z("mushroom",2,-10),Z("mushroom",-7.6,0),Z("mushroom",-27,-13),Z("mushroom",3.5,-22),Z("sign",2.3,31.6,.15),Z("sign",2.4,17.2,.15),Z("bush",-19,30),Z("bush",-20,40),Z("mushroom",-22,38.8),Z("crate",-44.3,35.7,.3),Z("barrel",-39.4,39.6),Z("crate",-40.2,34.4,-.2),Z("mushroom",-33.2,31.2),Z("mushroom",-38.4,42.2),Z("mushroom",-48.2,33.8),Z("bush",-30,41.5),Z("bush",-36.5,34.2),Z("fence",-16.2,35.6,.18),Z("fence",-13.2,35.2,.2),Z("fence",-19,36.9,.25),Z("chest",-52.9,44.2,.15,{special:"chest_forest"}),Z("crate",-49.6,42.4,.2),Z("table",-55.4,40.8,.25),Z("chair",-55.8,39.7,.5),Z("chest",23,67.2,.5,{special:"chest_beach"}),Z("crate",16,65.5,.2),Z("crate",25.6,70.8,.6),Z("barrel",17.9,71.9),Z("barrel",27.6,67.4),Z("sign",9,63.8,.3),Z("crate",6.2,56.4,-.3),Z("computer",41.4,8.1,.05),Z("tv",36.9,7,.3),Z("crate",42.2,9.8,.2),Z("vending",58.6,24.2,-Math.PI/2),Z("tv",57.8,27.2,Math.PI),Z("crate",54.3,27.1,-.2),Z("barrel",54.1,23),Z("vending",31.4,21.6,.15),Z("tv",45.1,12.9,.2),Z("car",33.2,14.8,.25,{variant:0}),Z("car",42.3,23,-.5,{variant:1}),Z("car",51,29.9,1.1,{variant:2}),Z("crate",50.9,22.6,-.2),Z("barrel",50.2,14.2),Z("crate",53.7,15.2,.3),Z("mailbox",44.3,15,.2),Z("trash",50.4,16.4),Z("trash",37,20.6),Z("sign",29,15.6,.1),Z("table",40.4,26.6,.2),Z("chair",39.4,26.3,.6),Z("chair",41.4,27.1,-.5),Z("chest",44.9,30.3,.35,{special:"chest_city"}),Z("barrel",46.4,24.2),Z("fence",52.2,31.6,.1),Z("fence",53.9,31.4,.1),Z("chest",-21.6,-33,.3,{special:"chest_bog"}),Z("crate",-14.3,-38,.2),Z("barrel",-20.2,-34.6),Z("crate",-12.2,-33.6,-.3),Z("grave",-28,-38,.05),Z("grave",-30,-40.4,.5),Z("grave",-26,-41.2,-.2),Z("grave",-28.4,-43.2,.15),Z("totem",-24,-45,.3,{special:"totem"}),Z("totem",5,-40,-.2,{special:"totem"}),Z("totem",16,-52,.5,{special:"totem"}),Z("crystal",-26,-49,.2,{special:"crystal"}),Z("crystal",24,-34,-.3,{special:"crystal"}),Z("mushroom",-15.5,-40.2),Z("mushroom",-23,-31.5),Z("mushroom",-3.5,-40.5),Z("bush",-30.5,-30.5),Z("bush",9.5,-30),Z("fence",9,-35,.5),Z("fence",7.4,-35.4,.55),Z("car",10,-27.5,.7,{variant:2}),...fo.map((s,t)=>Z("amber",s.x,s.z,t*.7,{special:"amber"}))],vg={crate:{label:"Skrzynia",hp:24,xp:6,radius:.58,solid:!0,loot:{wood:[1,2],scrap:[1,2],canned:[0,1]}},barrel:{label:"Beczka",hp:20,xp:5,radius:.42,solid:!0,loot:{wood:[1,1],scrap:[0,2],cloth:[0,1]}},fence:{label:"Parkan",hp:18,xp:4,radius:.55,solid:!0,loot:{wood:[2,2]}},table:{label:"Stół",hp:22,xp:5,radius:.65,solid:!0,loot:{wood:[2,3],scrap:[0,1]}},chair:{label:"Krzesło",hp:14,xp:3,radius:.38,solid:!0,loot:{wood:[1,1]}},mailbox:{label:"Skrzynka pocztowa",hp:16,xp:5,radius:.38,solid:!0,loot:{scrap:[1,1],electronics:[0,1],cloth:[0,1]}},trash:{label:"Kosz",hp:12,xp:3,radius:.38,solid:!0,loot:{scrap:[0,1],canned:[0,1],cloth:[0,1]}},sign:{label:"Drewniany znak",hp:14,xp:4,radius:.4,solid:!0,loot:{wood:[1,2],scrap:[0,1]}},vending:{label:"Automat",hp:50,xp:15,radius:.75,solid:!0,loot:{scrap:[2,3],electronics:[1,2],canned:[0,1]}},tv:{label:"Telewizor",hp:24,xp:8,radius:.55,solid:!0,loot:{scrap:[1,2],electronics:[1,1]}},computer:{label:"Komputer",hp:34,xp:11,radius:.6,solid:!0,loot:{scrap:[1,2],electronics:[2,2]}},car:{label:"Wrak auta",hp:76,xp:28,radius:1.55,solid:!0,loot:{scrap:[4,6],electronics:[1,1],cloth:[0,1],canned:[0,1]}},grave:{label:"Nagrobek",hp:42,xp:11,radius:.5,solid:!0,loot:{relic:[0,1],scrap:[0,1]}},bush:{label:"Krzak",hp:8,xp:3,radius:.4,solid:!1,loot:{herbs:[1,2],wood:[0,1]}},mushroom:{label:"Grzyby",hp:5,xp:3,radius:.3,solid:!1,loot:{mushroom:[2,2]}},amber:{label:"Bursztynowy głaz",hp:38,xp:22,radius:.6,solid:!0,loot:{amber:[1,1],scrap:[0,1]}},crystal:{label:"Kryształowa żyła",hp:32,xp:20,radius:.55,solid:!0,loot:{crystal:[2,2],scrap:[0,1]}},totem:{label:"Totem bagienny",hp:50,xp:22,radius:.55,solid:!0,loot:{crystal:[1,1],relic:[1,1],wood:[1,2]}},chest:{label:"Skrzynia skarbów",hp:44,xp:24,radius:.65,solid:!0,loot:{crystal:[1,1],relic:[1,2],electronics:[1,1],canned:[1,1],apteczka:[0,1],scrap:[2,3]}}},Ae={deepSand:new pt(3762013),sand:new pt(14861711),sandLight:new pt(15784359),sandDark:new pt(13215864),grass:new pt(8365391),grassLight:new pt(11124322),grassDark:new pt(6656843),gold:new pt(13023073),forest:new pt(5143878),forestLight:new pt(7313746),needle:new pt(9144917),marsh:new pt(7372368),marshLight:new pt(9410656),marshWet:new pt(5071179),urban:new pt(8753530),urbanLight:new pt(10329486),urbanGrass:new pt(8232035),stone:new pt(11182734),stoneLight:new pt(12300956),stoneDark:new pt(9538425)};function Jl(s,t,e,n){const i=Kl(s*.11+9.2,t*.11-3.4),r=oi(s*.37-2.1,t*.37+5.5),a=oi(s*.07+21.3,t*.07+4.9);if(e<.2)return n.copy(Ae.deepSand).lerp(Ae.sandDark,xe((e+2.2)/2.4,0,1)*.35),n;const o=rn(s,t).id,l=Math.hypot(s-fn.x,t-fn.z);if(l<14.6||e>4.6&&s>22&&t<-30)return n.copy(Ae.stoneDark).lerp(Ae.stoneLight,xe(i*1.2-.1,0,1)),r>.62&&l>8&&n.lerp(Ae.grassDark,.25),n;if(o==="beach"||e<1.15)return n.copy(Ae.sandDark).lerp(Ae.sand,xe(i*1.4-.1,0,1)).lerp(Ae.sandLight,xe(r-.55,0,1)*.7),n;if(o==="city"){const c=xe((s-27)/8,0,1);return n.copy(Ae.urbanGrass).lerp(Ae.urban,xe(c*.9+i*.3-.1,0,1)),n.lerp(Ae.urbanLight,xe(r-.55,0,1)*.5),n}return o==="marsh"||t<-18&&s<27?(n.copy(Ae.marshWet).lerp(Ae.marsh,xe(i*1.5-.15,0,1)).lerp(Ae.marshLight,xe(r-.5,0,1)*.55),a>.62&&n.lerp(Ae.marshWet,.45),n):o==="forest"||s<-22&&t>6?(n.copy(Ae.forest).lerp(Ae.forestLight,xe(i*1.3-.12,0,1)),a>.6&&n.lerp(Ae.needle,(a-.6)*1.6),n):(n.copy(Ae.grassDark).lerp(Ae.grass,xe(i*1.6-.2,0,1)).lerp(Ae.grassLight,xe(r-.35,0,1)*.65),a>.6&&n.lerp(Ae.gold,(a-.6)*1.7),n)}function Ql(s,t=10){return new Ll(s.pts.map(([n,i])=>new L(n,0,i)),!1,"catmullrom",.5).getPoints((s.pts.length-1)*t).map(n=>({x:n.x,z:n.z}))}const th=Do.map(s=>({...s,samples:Ql(s)}));function Vn(s,t){let e=1/0;for(const n of th){const i=n.samples;for(let r=0;r<i.length-1;r++){const a=i[r].x,o=i[r].z,l=i[r+1].x,c=i[r+1].z,h=l-a,u=c-o,d=h*h+u*u||1,f=xe(((s-a)*h+(t-o)*u)/d,0,1),g=Math.hypot(s-(a+h*f),t-(o+u*f))-n.width/2;g<e&&(e=g)}}return e}function tl(s,t,e,n,i,r,a=.28,o=.55){const l=Math.hypot(e,n);e/=l,n/=l;for(let c=i;c<=r;c+=.12){const h=s+e*c,u=t+n*c,d=rt(h,u);if(d>=a&&d<=o)return{x:h,z:u,h:d}}return{x:s+e*r,z:t+n*r,h:rt(s+e*r,t+n*r)}}function _g(s,t,e,n=1){const i=[],r=[],a=[],o=new pt(e),l=Ji(n);for(let h=0;h<s.length;h++){const u=s[Math.max(0,h-1)],d=s[Math.min(s.length-1,h+1)];let f=d.x-u.x,g=d.z-u.z;const v=Math.hypot(f,g)||1;f/=v,g/=v;const m=-g,p=f,M=t*(.5+(l()-.5)*.13);for(const _ of[-1,1]){const x=s[h].x+m*M*_*.5,T=s[h].z+p*M*_*.5;i.push(x,rt(x,T)+.075,T);const E=o.clone().multiplyScalar(.9+l()*.2);r.push(E.r,E.g,E.b)}if(h<s.length-1){const _=h*2;a.push(_,_+1,_+2,_+1,_+3,_+2)}}const c=new Ne;return c.setAttribute("position",new re(i,3)),c.setAttribute("color",new re(r,3)),c.setIndex(a),c.computeVertexNormals(),c}class de{constructor(t,e={}){this.scene=t,this.lowPower=!!e.lowPower,this.colliders=[],this.props=[],this.notes=[],this.campfires=[],this.towers=[],this.fishing=[],this.fireflies=[],this.barrierActive=!0,this.barrierFade=0,this.towerOn={city:!1,forest:!1,bog:!1},this.mats=new Map,this.basicMats=new Map,this.rectExclusions=[],this.circleExclusions=[],this.mapData={paths:Do,buildings:[],towers:An,campfires:si,notes:Ye,fishing:[]},this.root=new ne,t.add(this.root),this.clock=0,this.shore={lake:tl(Ze.x,Ze.z,1,.08,5,14,.25,.5),beach:tl(10,67,.12,1,4,30,.22,.48)},this.buildWater(),this.buildTerrain(),this.buildRoads(),this.buildArchitecture(),this.buildInteractables(),this.buildProps(),this.buildBarrier(),this.buildScatter(),this.buildAtmosphere()}mat(t,e={}){const n=`${t}|${e.rough??.94}|${e.metal??0}|${e.emissive??0}|${e.ei??1}|${e.opacity??1}|${e.flat??1}`;return this.mats.has(n)||this.mats.set(n,new wn({color:t,roughness:e.rough??.94,metalness:e.metal??0,emissive:e.emissive??0,emissiveIntensity:e.ei??1,transparent:(e.opacity??1)<1,opacity:e.opacity??1,flatShading:e.flat??!0,side:e.side??Ln})),this.mats.get(n)}basic(t,e={}){const n=`${t}|${e.opacity??1}|${e.additive?1:0}|${e.side??0}|${e.depthWrite??1}`;return this.basicMats.has(n)||this.basicMats.set(n,new ve({color:t,transparent:(e.opacity??1)<1||!!e.additive,opacity:e.opacity??1,blending:e.additive?pn:Si,side:e.side??Ln,depthWrite:e.depthWrite??!0,fog:e.fog??!1})),this.basicMats.get(n)}addMesh(t,e,n,i,r,{cast:a=!0,receive:o=!0,parent:l=this.root,rot:c=null}={}){const h=new ht(t,e);return h.position.set(n,i,r),c&&h.rotation.set(c[0]||0,c[1]||0,c[2]||0),h.castShadow=a,h.receiveShadow=o,l.add(h),h}addBox(t,e,n,i,r,a,{dy:o=0,rotY:l=0,matOpts:c={},collider:h=!1,cast:u=!0,receive:d=!0,parent:f=this.root}={}){const g=rt(t,e)+o+i/2,v=this.addMesh(new xt(n,i,r),this.mat(a,c),t,g,e,{cast:u,receive:d,parent:f,rot:[0,l,0]});return h&&this.addBoxCollider(t,e,n/2,r/2),v}addCircleCollider(t,e,n){const i={type:"circle",x:t,z:e,r:n,active:!0};return this.colliders.push(i),i}addBoxCollider(t,e,n,i){const r={type:"box",x:t,z:e,hx:n,hz:i,active:!0};return this.colliders.push(r),r}buildTerrain(){const e=this.lowPower?108:140,n=new In(198,198,e,e);n.rotateX(-Math.PI/2);const i=n.attributes.position,r=new Float32Array(i.count*3),a=new pt;for(let c=0;c<i.count;c++){const h=i.getX(c),u=i.getZ(c),d=rt(h,u);i.setY(c,d),Jl(h,u,d,a),r[c*3]=a.r,r[c*3+1]=a.g,r[c*3+2]=a.b}n.setAttribute("color",new Xe(r,3)),n.computeVertexNormals();const o=new wn({vertexColors:!0,roughness:.98,metalness:0,flatShading:!0}),l=new ht(n,o);l.receiveShadow=!0,this.root.add(l),this.terrain=l}buildWater(){const t={uTime:{value:0}},e=new mn({uniforms:t,transparent:!0,vertexShader:"varying vec3 vWorld; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`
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
        }`}),n=new ht(new In(800,800,1,1),e);n.rotation.x=-Math.PI/2,n.position.y=0,n.renderOrder=1,this.root.add(n),this.water=n,this.waterMat=e}buildRoads(){const t={dirt:13280878,asphalt:8291192,sand:14466953};th.forEach((e,n)=>{const i=_g(e.samples,e.width,t[e.kind]||t.dirt,11+n*7),r=new wn({vertexColors:!0,roughness:.97,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),a=new ht(i,r);a.receiveShadow=!0,this.root.add(a)})}blocked(t,e,n,i=!1){if(rt(t,e)<.34||t*t+e*e>8836||!i&&this.barrierActive&&Math.hypot(t-fn.x,e-fn.z)<fn.r-.1)return!0;for(const r of this.colliders)if(r.active){if(r.type==="circle"){const a=r.r+n,o=t-r.x,l=e-r.z;if(o*o+l*l<a*a)return!0}else if(Math.abs(t-r.x)<r.hx+n&&Math.abs(e-r.z)<r.hz+n)return!0}return!1}tryMove(t,e,n,i,r){let a=t+n,o=e+i;return this.blocked(a,o,r)?n!==0&&!this.blocked(t+n,e,r)?{x:t+n,z:e,hit:!0}:i!==0&&!this.blocked(t,e+i,r)?{x:t,z:e+i,hit:!0}:{x:t,z:e,hit:!0}:{x:a,z:o,hit:!1}}setCampfireActive(t,e){const n=this.campfires.find(i=>i.id===t);n&&(n.active=e,n.flames.visible=e,n.light.visible=e)}setTowerActive(t,e){const n=this.towers.find(i=>i.id===t);n&&(n.active=e,this.towerOn[t]=e,n.beam.visible=e,n.ring.visible=e,n.beaconMat.color.set(e?9175024:5913132),n.beaconMat.emissive.set(e?4849648:16734780),n.beaconMat.emissiveIntensity=e?1.8:.55,n.screenMat.color.set(e?734263:1907737),n.screenMat.emissive.set(e?5239268:16757575),n.screenMat.emissiveIntensity=e?.95:.45)}openBarrier(t=!1){this.barrierActive=!1,t&&(this.barrierFade=1,this.barrierGroup&&(this.barrierGroup.visible=!1))}}de.prototype.buildAtmosphere=function(){const s=this.scene;s.background=new pt(12574941),s.fog=new Eo(13625055,64,185);const t=new ad(15398898,6122325,1.3);s.add(t),this.hemiLight=t,s.add(new hd(9418677,.24));const e=new ld(16769720,2.35);e.position.set(-28,48,22),e.castShadow=!0;const n=this.lowPower?1024:2048;e.shadow.mapSize.set(n,n),e.shadow.camera.near=1,e.shadow.camera.far=150,e.shadow.camera.left=-36,e.shadow.camera.right=36,e.shadow.camera.top=36,e.shadow.camera.bottom=-36,e.shadow.bias=-6e-4,e.shadow.normalBias=.045,s.add(e),s.add(e.target),this.sun=e;const i=new mn({side:Ve,depthWrite:!1,fog:!1,uniforms:{top:{value:new pt(5215149)},mid:{value:new pt(12574941)},bot:{value:new pt(16177070)},sunDir:{value:new L(-.45,.3,.36).normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform vec3 top; uniform vec3 mid; uniform vec3 bot; uniform vec3 sunDir; varying vec3 vDir;
      void main(){
        float h = clamp(vDir.y, -0.2, 1.0);
        vec3 col = mix(bot, mid, smoothstep(-0.02, 0.22, h));
        col = mix(col, top, smoothstep(0.2, 0.85, h));
        float s = max(0.0, dot(normalize(vDir), sunDir));
        col += vec3(1.0, 0.78, 0.48) * pow(s, 14.0) * 0.35;
        col += vec3(1.0, 0.92, 0.74) * pow(s, 180.0) * 0.9;
        gl_FragColor = vec4(col, 1.0);
      }`}),r=new ht(new hs(360,24,12),i);r.renderOrder=-10,r.frustumCulled=!1,s.add(r),this.sky=r;const a=new ve({color:16774370,transparent:!0,opacity:.62,fog:!1,depthWrite:!1});this.clouds=[];const o=Ji(7719);for(let p=0;p<11;p++){const M=[],_=3+Math.floor(o()*3);for(let P=0;P<_;P++)M.push(bt(new ke(4+o()*4,1),16777215,At((P-_/2)*5.5+o()*2,o()*2,o()*4-2,0,o()*3,0,1.7,.52,1.1)));const x=new ht(ae(M),a),T=o()*Math.PI*2,E=60+o()*190;x.position.set(Math.cos(T)*E,46+o()*26,Math.sin(T)*E),x.rotation.y=o()*Math.PI,x.userData={speed:.5+o()*.8},this.root.add(x),this.clouds.push(x)}const l=this.lowPower?38:64,c=new Float32Array(l*3);this.fireflies=[];const h=Ji(5521);for(let p=0;p<l;p++){let M,_,x=0;do{const E=h();E<.45?(M=-34+h()*40,_=-52+h()*34):E<.78?(M=-64+h()*38,_=14+h()*40):(M=Ze.x-13+h()*26,_=Ze.z-13+h()*26)}while(rt(M,_)<.5&&x++<20);const T=Math.max(.9,rt(M,_))+.7+h()*2.2;this.fireflies.push({bx:M,by:T,bz:_,ph:h()*Math.PI*2,sp:.4+h()*.7}),c[p*3]=M,c[p*3+1]=T,c[p*3+2]=_}const u=new Ne;u.setAttribute("position",new Xe(c,3));const d=new Rl({color:14483354,size:.42,sizeAttenuation:!0,transparent:!0,opacity:.85,depthWrite:!1,blending:pn,fog:!1}),f=new Tu(u,d);f.frustumCulled=!1,this.root.add(f),this.fireflyPoints=f,this.fireflyMat=d,this.birds=[];const g=ae([bt(new xt(.16,.04,.95),16052710,At(.44,0,0,0,.42,.12)),bt(new xt(.16,.04,.95),16052710,At(-.44,0,0,0,-.42,-.12)),bt(new xt(.2,.1,.42),14275781,At(0,0,0))]),v=new ve({vertexColors:!0,fog:!1}),m=Ji(9091);for(let p=0;p<6;p++){const M=new ht(g,v);M.scale.setScalar(1.1+m()*.5);const _={mesh:M,cx:-30+m()*80,cz:-30+m()*90,r:14+m()*26,y:26+m()*14,sp:.1+m()*.08,ph:m()*Math.PI*2};M.position.set(_.cx+_.r,_.y,_.cz),this.root.add(M),this.birds.push(_)}};de.prototype.update=function(s,t=0,e=0){const n=this.clock+=s;if(this.waterMat&&(this.waterMat.uniforms.uTime.value=n),this.sun&&(this.sun.position.set(t-26,48,e+21),this.sun.target.position.set(t,0,e),this.sun.target.updateMatrixWorld()),this.sky&&this.sky.position.set(t,0,e),this.barrierUniforms)if(this.barrierUniforms.uTime.value=n,!this.barrierActive&&this.barrierFade<1){this.barrierFade=Math.min(1,this.barrierFade+s/1.9);const i=1-Us(this.barrierFade);this.barrierUniforms.uOpacity.value=i,this.barrierGroup&&(this.barrierGroup.scale.set(1,.55+.45*i,1),this.barrierFade>=1&&(this.barrierGroup.visible=!1))}else this.barrierActive&&(this.barrierUniforms.uOpacity.value=1);this.windmill&&(this.windmill.blades.rotation.z=.35+n*.52),this.flag&&(this.flag.rotation.y=Math.sin(n*1.7)*.16,this.flag.rotation.z=Math.sin(n*2.3)*.03);for(let i=0;i<this.campfires.length;i++){const r=this.campfires[i];if(!r.active)continue;const a=i*1.9,o=.86+.16*Math.sin(n*9.2+a)+.07*Math.sin(n*15.7+a*2);r.flames.scale.set(.94+.1*Math.sin(n*7+a),o,.94+.1*Math.cos(n*8+a)),r.flames.rotation.y=n*.55+a,r.light.intensity=20+5*Math.sin(n*10+a)}for(let i=0;i<this.towers.length;i++){const r=this.towers[i],a=i*2.1;if(r.beacon.scale.setScalar(.9+.16*Math.sin(n*2.6+a)),r.active){r.beam.rotation.y=n*.55,r.beamMat.opacity=.2+.08*Math.sin(n*3.1+a);const o=1+.07*Math.sin(n*2.8+a);r.ring.scale.setScalar(o),r.ringMat.opacity=.45+.18*Math.sin(n*2.8+a),r.light.intensity=11+4*Math.sin(n*3+a)}else r.light.intensity=0}for(let i=0;i<this.notes.length;i++){const r=this.notes[i];r.collected||(r.diamond.position.y=r.baseY+Math.sin(n*2.1+i*1.3)*.13,r.diamond.rotation.y=n*1.5+i,r.halo.scale.setScalar(1+.14*Math.sin(n*2.6+i)),r.halo.material.opacity=.42+.2*Math.sin(n*2.6+i))}for(let i=0;i<this.fishing.length;i++){const r=this.fishing[i];for(let a=0;a<r.rings.length;a++){const o=r.rings[a],l=(n*.42+a/r.rings.length+i*.2)%1;o.scale.setScalar(.75+l*1.5),o.material.opacity=.5*(1-l)}}if(this.braziers)for(const i of this.braziers)i.flame.scale.set(.9+.1*Math.sin(n*8+i.phase),.9+.2*Math.sin(n*10+i.phase*2),.9+.1*Math.cos(n*7+i.phase)),i.light.intensity=13+4*Math.sin(n*9+i.phase);this.echoCrystal&&(this.echoBaseY===void 0&&(this.echoBaseY=this.echoCrystal.position.y),this.echoCrystal.rotation.y=n*.65,this.echoCrystal.position.y=this.echoBaseY+Math.sin(n*1.35)*.16),this.runeMat&&(this.runeMat.opacity=.4+.16*Math.sin(n*1.6)),this.runeMat2&&(this.runeMat2.opacity=.32+.12*Math.sin(n*2.1+1));for(const i of this.props)if(i.shake>0)if(i.alive){i.shake=Math.max(0,i.shake-s*4.5);const r=i.shake;i.group.position.x=i.x+Math.sin(n*72+i.x)*.055*r,i.group.position.z=i.z+Math.cos(n*64+i.z)*.045*r,i.group.rotation.z=Math.sin(n*58)*.05*r}else i.shake=0;else(i.group.rotation.z!==0||i.group.position.x!==i.x)&&(i.group.position.x=i.x,i.group.position.z=i.z,i.group.rotation.z=0);this.barnaba&&(this.barnaba.group.position.y=this.barnaba.y+Math.abs(Math.sin(n*.9))*.02,this.barnaba.group.rotation.y=this.barnaba.baseRot+Math.sin(n*.45)*.16);for(const i of this.clouds)i.position.x+=i.userData.speed*s,i.position.x>280&&(i.position.x=-280);for(const i of this.birds){const r=n*i.sp+i.ph;i.mesh.position.set(i.cx+Math.cos(r)*i.r,i.y+Math.sin(n*.6+i.ph)*1.5,i.cz+Math.sin(r)*i.r),i.mesh.rotation.y=-r,i.mesh.rotation.z=Math.sin(n*5+i.ph)*.16}if(this.fireflyPoints){const i=this.fireflyPoints.geometry.attributes.position;for(let r=0;r<this.fireflies.length;r++){const a=this.fireflies[r],o=n*a.sp+a.ph;i.array[r*3]=a.bx+Math.sin(o*.9)*1.7,i.array[r*3+1]=a.by+Math.sin(o*1.7)*.55,i.array[r*3+2]=a.bz+Math.cos(o*.8)*1.7}i.needsUpdate=!0,this.fireflyMat.opacity=.68+.22*Math.sin(n*1.7)}};de.prototype.buildArchitecture=function(){this.buildCampArch(),this.buildCityArch(),this.buildForestArch(),this.buildMarshArch(),this.buildBeachArch(),this.buildWindmillArch(),this.buildTempleArch(),this.buildLakeDressing()};de.prototype.addStreetLamp=function(s,t,e=3.6){const n=rt(s,t);this.addMesh(new Et(.07,.11,e,6),this.mat(3884876,{metal:.3,rough:.6}),s,n+e/2,t),this.addMesh(new xt(.62,.07,.07),this.mat(3884876,{metal:.3,rough:.6}),s+.25,n+e-.06,t),this.addMesh(new xt(.34,.23,.34),this.mat(16770216,{emissive:16758869,ei:1.1}),s+.5,n+e-.2,t),this.addMesh(new xt(.42,.08,.42),this.mat(3095360,{metal:.3}),s+.5,n+e-.04,t)};de.prototype.buildCampArch=function(){const e=rt(-6.5,49.6),n=Math.atan2(2.18,1.36);this.addMesh(new xt(2.78,.1,3.75),this.mat(13200201),-6.5-.68,e+1.1,49.6,{rot:[0,0,n]}),this.addMesh(new xt(2.78,.1,3.75),this.mat(14387034),-6.5+.68,e+1.1,49.6,{rot:[0,0,-n]}),this.addMesh(new xt(.16,.12,3.95),this.mat(7096883),-6.5,e+2.27,49.6),this.addMesh(new Et(.065,.065,4,6),this.mat(7096883),-6.5,e+2.3,49.6,{rot:[Math.PI/2,0,0]}),this.addMesh(new xt(2.35,.07,3.45),this.mat(8083264),-6.5,e+.1,49.6);for(const[u,d]of[[-.55,14266746],[.52,9416370]])this.addMesh(new Et(.25,.25,1.65,7),this.mat(d),-6.5+u,e+.28,49.6+.35,{rot:[Math.PI/2,0,0]}),this.addMesh(new xt(.42,.16,.32),this.mat(15918281),-6.5+u,e+.42,49.6-.72);this.addMesh(new xt(.72,.04,.72),this.mat(15250535),-6.5-.83,e+1.47,49.6+.5,{rot:[0,0,n]}),this.addBoxCollider(-6.5,49.6,1.36,1.9),this.circleExclusions.push({x:-6.5,z:49.6,r:4.2});const i=9.8,r=45.1,a=rt(i,r);this.addMesh(new Et(.07,.1,5.2,6),this.mat(6112820),i,a+2.6,r);const o=new ne;o.position.set(i+.05,a+4.55,r);const l=new ht(new xt(1.5,.86,.055),this.mat(3126437,{rough:.8}));l.position.x=.78,l.castShadow=!0,o.add(l);const c=new ht(new xt(.28,.86,.065),this.mat(15770170,{rough:.8}));c.position.x=.2,c.castShadow=!0,o.add(c);const h=new ht(new xt(.22,.22,.06),this.mat(16773328,{emissive:5913618,ei:.2}));h.position.set(.86,.05,.03),h.rotation.z=Math.PI/4,o.add(h),this.root.add(o),this.flag=o,this.addCircleCollider(i,r,.24),this.addStreetLamp(3.2,51.6,3.4)};de.prototype.buildCityArch=function(){const s=rt(dn.x,dn.z),t=this.mat(11840409,{rough:.95});this.addMesh(new ss(dn.r,48),t,dn.x,s+.075,dn.z,{cast:!1,rot:[-Math.PI/2,0,0]}),this.addMesh(new cn(5.45,5.8,48),this.mat(9340791),dn.x,s+.095,dn.z,{cast:!1,rot:[-Math.PI/2,0,0]}),this.addMesh(new cn(2.4,2.58,40),this.mat(10064255),dn.x,s+.097,dn.z,{cast:!1,rot:[-Math.PI/2,0,0]}),this.circleExclusions.push({x:dn.x,z:dn.z,r:dn.r+.5});const e=47,n=21.5,i=rt(e,n);this.addMesh(new Et(2.05,2.22,.56,14),this.mat(11116685),e,i+.33,n),this.addMesh(new Et(1.68,1.68,.1,16),this.mat(3111805,{rough:.25,metal:.1,emissive:933187,ei:.35}),e,i+.62,n),this.addMesh(new Et(.3,.48,1.15,8),this.mat(10327170),e,i+1.1,n),this.addMesh(new Et(1.05,.6,.3,12),this.mat(11840408),e,i+1.76,n),this.addMesh(new ke(.26,0),this.mat(7249049,{rough:.4,metal:.2}),e,i+2.15,n),this.addCircleCollider(e,n,2.28),this.fountain={x:e,z:n,y:i+.68};const r=10392965,a=rt(39.5,8.75);this.addBox(39.5,8.75,9,.12,5.5,9274999,{dy:.02,cast:!1}),this.addBox(37.6,6,5.2,2.05,.45,r,{collider:!0}),this.addBox(42.1,6,3.8,1.55,.45,9735036,{collider:!0}),this.addBox(35,8.75,.45,2.1,5.5,9932414,{collider:!0}),this.addBox(44,8.75,.45,1.9,5.5,r,{collider:!0}),this.addBox(36.5,11.5,3,1.95,.45,r,{collider:!0}),this.addBox(42.5,11.5,3,1.85,.45,9800828,{collider:!0}),this.addBox(38,11.5,.32,2.25,.55,8353641),this.addBox(41,11.5,.32,2.25,.55,8353641),this.addBox(37,6.27,.95,.6,.06,2046534,{dy:1.22,cast:!1,matOpts:{rough:.35,emissive:1918548,ei:.55}}),this.addBox(42.4,6.27,.95,.6,.06,2046534,{dy:1.06,cast:!1,matOpts:{rough:.35,emissive:1918548,ei:.55}}),this.addMesh(new xt(6.4,.15,.19),this.mat(7232071),38.3,a+2.38,7.8,{rot:[0,.28,.14]}),this.addMesh(new xt(4.6,.14,.18),this.mat(6705727),41.4,a+2.3,9.6,{rot:[0,-.7,-.11]}),this.addBox(35.5,6.45,1.6,.16,2.4,7827558,{dy:2.1,rotY:.04}),this.mapData.buildings.push({x:39.5,z:8.75,w:9.4,d:5.9,name:"Dworzec"}),this.rectExclusions.push({x0:34.2,x1:44.8,z0:5.2,z1:12.3});const o=9213064,l=rt(56.5,25);this.addBox(56.5,25,7,.12,6,8946035,{dy:.02,cast:!1}),this.addBox(56.5,22,7,1.9,.45,o,{collider:!0}),this.addBox(56.5,28,7,1.75,.45,8752514,{collider:!0}),this.addBox(60,25,.45,2,6,o,{collider:!0}),this.addBox(53,23.075,.45,1.9,2.15,o,{collider:!0}),this.addBox(53,27.125,.45,1.8,1.75,8752514,{collider:!0}),this.addBox(53,24.15,.34,2.2,.5,7370349),this.addBox(53,26.25,.34,2.2,.5,7370349),this.addBox(56.2,22.27,1,.6,.06,2046534,{dy:1.1,cast:!1,matOpts:{rough:.35,emissive:1918548,ei:.55}}),this.addMesh(new xt(5.1,.15,.19),this.mat(7232071),56.4,l+2.25,24.6,{rot:[0,-.35,.12]}),this.addBox(59.1,22.65,1.6,.16,2.1,7827558,{dy:1.95});const c=51.7,h=25.2,u=rt(c,h);this.addMesh(new Et(.07,.09,3.5,6),this.mat(4674135),c,u+1.75,h);const d=this.mat(4113293,{emissive:2080122,ei:.9});this.addMesh(new xt(.3,1.15,.16),d,c,u+3.4,h,{rot:[0,.45,0]}),this.addMesh(new xt(.95,.3,.16),d,c,u+3.4,h,{rot:[0,.45,0]}),this.addCircleCollider(c,h,.22),this.mapData.buildings.push({x:56.5,z:25,w:7.4,d:6.4,name:"Apteka"}),this.rectExclusions.push({x0:52.1,x1:60.8,z0:21.2,z1:28.8}),this.addBox(39.5,30.6,3.5,.95,.45,9341308,{collider:!0}),this.addBox(37.8,29.2,.45,.85,2.8,9078136,{collider:!0}),this.addBox(39.5,30.6,3,.2,.64,8219994,{dy:.8}),this.addBox(37.8,29.2,.64,.2,2.3,8219994,{dy:.72});for(const[f,g]of[[38.5,30.6],[40.5,30.6],[37.8,28.6]])this.addMesh(new ke(.36,0),this.mat(7315029),f,rt(f,g)+1.2,g);this.rectExclusions.push({x0:37,x1:41.4,z0:27.6,z1:31});for(const[f,g]of[[30.2,20.6],[38.2,15.7],[45,20],[52.2,16.1],[56,20.4]])this.addStreetLamp(f,g)};de.prototype.buildForestArch=function(){const e=rt(-46,40.8);for(const[l,c]of[[-1.6,-1.3],[1.6,-1.3],[-1.6,1.3],[1.6,1.3]])this.addMesh(new Et(.085,.11,c>0?2:2.85,6),this.mat(6244148),-46+l,e+(c>0?1:1.42),40.8+c),this.addCircleCollider(-46+l,40.8+c,.16);this.addMesh(new xt(3.7,.12,3.1),this.mat(13138514,{rough:.86}),-46,e+2.42,40.8,{rot:[.26,0,.03]}),this.addMesh(new xt(.55,.14,3.15),this.mat(15254396,{rough:.86}),-46-.9,e+2.42,40.8,{rot:[.26,0,.03]}),this.addMesh(new Et(.24,.24,1.75,7),this.mat(14266746),-46-.25,e+.26,40.8+.25,{rot:[Math.PI/2,0,0]}),this.addMesh(new xt(1.9,.06,.7),this.mat(9268556),-46+.2,e+.08,40.8-.6),this.circleExclusions.push({x:-46,z:40.8,r:3.3});const n=-51.5,i=42.9,r=rt(n,i),a=8216389,o=7624253;this.addBox(n,i,5,.12,4.8,6966841,{dy:.02,cast:!1}),this.addBox(n,40.5,5.36,2.15,.36,a,{collider:!0}),this.addBox(-54,i,.36,2.1,5.16,o,{collider:!0}),this.addBox(-49,i,.36,2.05,5.16,o,{collider:!0}),this.addBox(-53.15,45.3,1.7,2,.36,a,{collider:!0}),this.addBox(-49.85,45.3,1.7,1.95,.36,a,{collider:!0}),this.addBox(-52.3,45.3,.26,2.25,.44,6309683),this.addBox(-50.7,45.3,.26,2.25,.44,6309683),this.addBox(n,41.1,4.9,.15,.18,6112563,{dy:2.28}),this.addBox(n,43.6,4.9,.15,.18,6112563,{dy:2.28}),this.addMesh(new xt(4.6,.14,.2),this.mat(6112563),n+.2,r+2.36,42.4,{rot:[0,.15,.08]}),this.addBox(n-1.8,41.1,1.4,.13,2.4,9069648,{dy:2.38,rotY:.05}),this.addBox(n+.6,40.7,.95,.66,.06,2178121,{dy:1.15,cast:!1,matOpts:{rough:.35,emissive:1918548,ei:.45}}),this.mapData.buildings.push({x:n,z:i,w:5.4,d:5.2,name:"Chata leśnika"}),this.rectExclusions.push({x0:-56.2,x1:-46.6,z0:39.1,z1:47}),this.circleExclusions.push({x:-42,z:38,r:4.4})};de.prototype.buildMarshArch=function(){const e=rt(-22.6,-39.6),n=5850165;for(const[i,r]of[[-1.4,-1.1],[1.4,-1.1],[-1.4,1.1],[1.4,1.1]])this.addMesh(new Et(.1,.13,3,6),this.mat(n),-22.6+i,e+1.5,-39.6+r);this.addMesh(new xt(3.3,.18,2.7),this.mat(7756098),-22.6,e+1.42,-39.6),this.addMesh(new xt(3.05,.6,.12),this.mat(6835513),-22.6,e+1.82,-39.6-1.22),this.addMesh(new ke(.3,0),this.mat(9272410),-22.6-.9,e+1.78,-39.6-.8),this.addMesh(new Et(.2,.16,.36,7),this.mat(4143670),-22.6+.9,e+1.69,-39.6+.6),this.addMesh(new Ke(2.75,1.3,4),this.mat(9136706),-22.6,e+3.22,-39.6,{rot:[0,Math.PI/4,0]}),this.addMesh(new xt(.5,.08,1.9),this.mat(9137229),-22.6+1.2,e+1.05,-39.6+1.05,{rot:[.85,.8,0]}),this.addCircleCollider(-22.6,-39.6,1.9),this.circleExclusions.push({x:-22.6,z:-39.6,r:3.3});for(let i=0;i<4;i++)this.addMesh(new xt(.85,.08,.5),this.mat(9071951),-20.2+i*.05-i*.38,rt(-20.2-i*.38,-37.4+i*.25)+.1,-37.4+i*.25,{rot:[0,.65,0]});for(const[i,r]of[[2.5,-40.5],[10.5,-37.4],[-1.5,-45.2],[18,-44.5]]){if(Math.abs(Vn(i,r))<1.5)continue;const a=rt(i,r);this.addMesh(new Et(.06,.09,1.7,5),this.mat(6179387),i,a+.85,r,{rot:[Math.sin(i*7)*.18,0,Math.cos(r*5)*.22]}),this.addMesh(new ke(.19,0),this.mat(14537398),i+.12,a+1.68,r+.02,{rot:[.2,.5,.1]})}this.circleExclusions.push({x:-18,z:-36,r:4.2})};de.prototype.buildBeachArch=function(){const s=new ne;s.position.set(je.x,rt(je.x,je.z),je.z),s.rotation.y=je.rot;const t=[],e=(l,c,h,u,d,f,g,v=0,m=0,p=0)=>t.push(bt(new xt(l,c,h),u,At(d,f,g,v,m,p))),n=(l,c,h,u,d,f,g,v=0,m=0,p=0,M=6)=>t.push(bt(new Et(l,c,h,M),u,At(d,f,g,v,m,p)));e(3.15,.85,7.2,5850167,0,.38,0),e(2.45,.12,5.7,8546386,0,1,0),e(3.3,.3,6.9,4995374,0,.12,0),e(2.7,.55,1.15,6902079,0,1.25,-3.65,-.08),e(.34,1.6,7.05,6244665,-1.62,1.02,0,0,0,.32),e(.34,1.6,7.05,6244665,1.62,1.02,0,0,0,-.32),e(.3,.95,7,8020044,-1.44,1.05,0,0,0,.32),e(.3,.8,6.7,8020044,1.44,1.05,.1,0,0,-.32),e(.34,1.5,2.5,6047287,-.73,1,4.22,0,.48,.3),e(.34,1.5,2.5,6047287,.73,1,4.22,0,-.48,-.3),e(1.6,.5,.16,5060909,0,.72,5.45);for(const l of[-2.9,-1.5,0,1.5,2.9])e(.17,1.72,.18,4732202,-1.6,1.05,l,0,0,.32),e(.17,1.72,.18,4732202,1.6,1.05,l,0,0,-.32);n(.15,.25,6.4,5981750,-.15,3.95,-.7,.07,0,.2),e(3.3,.14,.16,5981750,-.5,6,-.95,.05,0,.24),e(.75,.55,.75,9068866,1.1,1.3,2.1,.2,.4,.2),e(.6,.6,.6,8017467,-1,1.25,-2.5,.1,.6,.1);const i=new ht(ae(t),an);i.castShadow=!0,i.receiveShadow=!0,s.add(i);const r=new kl;r.moveTo(-.25,0),r.lineTo(1.95,.05),r.lineTo(2.15,-2.45),r.lineTo(1.45,-2.2),r.lineTo(.85,-2.75),r.lineTo(.1,-2.35),r.lineTo(-.25,-2.55),r.closePath();const a=new ht(new Ro(r),new wn({color:14930091,roughness:.95,side:Se}));a.position.set(.52,5.92,-.72),a.rotation.set(.06,.18,.14),a.castShadow=!0,s.add(a);const o=new ht(new xt(.24,.3,.24),this.basic(16762987,{opacity:.95}));o.position.set(0,1.95,-3.75),s.add(o),this.root.add(s),this.ship=s;for(const l of[-2.2,0,2.2]){const c=je.x+l*Math.sin(je.rot),h=je.z+l*Math.cos(je.rot);this.addCircleCollider(c,h,1.5)}this.circleExclusions.push({x:je.x,z:je.z,r:8.6}),this.mapData.ship={x:je.x,z:je.z,rot:je.rot};for(const[l,c,h,u]of[[-6,62.5,.5,3.2],[29.5,63,-.4,2.8],[5,72.5,1,3.4],[-17.5,70,-.6,2.6]])rt(l,c)<.4||(this.addMesh(new Et(.17,.25,u,6),this.mat(10191461),l,rt(l,c)+.22,c,{rot:[0,h,Math.PI/2]}),this.circleExclusions.push({x:l,z:c,r:1.8}))};de.prototype.buildWindmillArch=function(){const e=rt(-9,11);this.addMesh(new Et(1.58,2.15,5.8,10),this.mat(13615267),-9,e+2.9,11),this.addMesh(new Et(1.72,1.86,.72,10),this.mat(9072469),-9,e+4.72,11),this.addMesh(new Ke(2.18,2.25,10),this.mat(10242621),-9,e+6.92,11),this.addMesh(new ke(.22,0),this.mat(5457464),-9,e+8.15,11),this.addMesh(new xt(.85,1.55,.16),this.mat(5980208),-9,e+.8,11+2.06,{rot:[-.09,0,0]}),this.addMesh(new xt(.55,.62,.1),this.mat(2178121,{rough:.35,emissive:1918548,ei:.5}),-9-.04,e+3.3,11+1.76,{rot:[-.16,0,0]}),this.addCircleCollider(-9,11,2.3),this.circleExclusions.push({x:-9,z:11,r:5.8});const n=new ne;n.position.set(-9,e+5.42,11+2.15),n.rotation.z=.35;for(let r=0;r<4;r++){const a=new ne;a.rotation.z=r*Math.PI/2;const o=new ht(new xt(.24,4.45,.14),this.mat(6178614));o.position.y=2.2,o.castShadow=!0,a.add(o);const l=new ht(new xt(.84,2.8,.07),this.mat(r%2?15390647:15917765,{rough:.88}));l.position.set(.5,2.5,.07),l.castShadow=!0,a.add(l);for(const c of[1.25,2.5,3.75]){const h=new ht(new xt(.95,.1,.1),this.mat(7033664));h.position.set(.48,c,.02),a.add(h)}n.add(a)}const i=new ht(new Et(.36,.36,.42,10),this.mat(5915699));i.rotation.x=Math.PI/2,i.position.z=.15,i.castShadow=!0,n.add(i),this.root.add(n),this.windmill={blades:n},this.mapData.windmill={x:-9,z:11}};de.prototype.buildTempleArch=function(){const{x:s,z:t,r:e,h:n}=fn,i=Math.atan2(29.5-s,-39-t);this.gateAngle=i;const r=Math.sin(i),a=Math.cos(i);this.templeGate={x:s+r*e,z:t+a*e,dirX:r,dirZ:a},this.addMesh(new Et(12.22,12.55,.1,48),this.mat(11774357),s,n+.02,t,{cast:!1});const o=new ve({color:7861215,transparent:!0,opacity:.42,side:Se,depthWrite:!1,blending:pn}),l=new ve({color:16762478,transparent:!0,opacity:.34,side:Se,depthWrite:!1,blending:pn}),c=this.addMesh(new cn(5.9,6.14,72),o,s,n+.09,t,{cast:!1,receive:!1,rot:[-Math.PI/2,0,0]}),h=this.addMesh(new cn(2.35,2.5,48),l,s,n+.095,t,{cast:!1,receive:!1,rot:[-Math.PI/2,0,0]});for(let _=0;_<12;_++){const x=_/12*Math.PI*2;this.addMesh(new xt(.1,.02,1.3),o,s+Math.sin(x)*6.55,n+.09,t+Math.cos(x)*6.55,{cast:!1,receive:!1,rot:[0,x,0]})}this.runeMat=o,this.runeMat2=l,this.rune1=c,this.rune2=h;for(let _=0;_<3;_++){const x=e+.5+_*.82,T=n+.02-_*.16;this.addMesh(new xt(5.1-_*.25,.28,.9),this.mat(_%2?10919306:11642771),s+r*x,T-.14,t+a*x,{rot:[0,i,0]})}const u=[4.3,2.5,4,3.2,4.3,2.7,3.9];let d=0;for(let _=0;_<8;_++){const x=_/8*Math.PI*2+.15;let T=Math.atan2(Math.sin(x-i),Math.cos(x-i));if(Math.abs(T)<.48)continue;const E=u[d%u.length];d++;const P=s+Math.sin(x)*10.35,C=t+Math.cos(x)*10.35;this.addMesh(new xt(1.55,.3,1.55),this.mat(9406327),P,n+.19,C,{rot:[0,x,0]}),this.addMesh(new Et(.52,.65,E,8),this.mat(d%2?11774357:11050634),P,n+.08+E/2,C,{rot:[0,x+.2,0]}),E>3.6?(this.addMesh(new xt(1.45,.26,1.45),this.mat(9800826),P,n+.08+E+.13,C,{rot:[0,x,0]}),this.addMesh(new xt(.95,.16,.95),this.mat(10919306),P,n+.08+E+.33,C,{rot:[0,x,0]})):this.addMesh(new ke(.45,0),this.mat(11050634),P+Math.cos(x)*.2,n+.08+E+.12,C+Math.sin(x)*.2,{rot:[.4,x,.2]}),this.addCircleCollider(P,C,.82)}this.addMesh(new Et(3.05,3.25,.12,20),this.mat(10261376),s,n+.12,t,{cast:!1}),this.addMesh(new cn(2.5,2.64,36),this.basic(16765567,{opacity:.38,additive:!0}),s,n+.187,t,{cast:!1,receive:!1,rot:[-Math.PI/2,0,0]});const f=s,g=t-7.25,v=rt(f,g);this.addMesh(new Et(1,1.35,.8,8),this.mat(8353639),f,v+.4,g),this.addMesh(new Et(.55,.8,.36,8),this.mat(7169367),f,v+.95,g);const m=new wn({color:7337442,emissive:4122324,emissiveIntensity:1.2,roughness:.25,metalness:.15,flatShading:!0}),p=new ht(new Ci(.62,0),m);p.scale.set(.75,1.9,.75),p.position.set(f,v+2.05,g),p.castShadow=!0,this.root.add(p);for(const _ of[-1,1]){const x=new ht(new Ci(.28,0),m);x.scale.set(.7,1.5,.7),x.position.set(f+_*.55,v+1.35,g+.22),x.rotation.z=_*.3,x.castShadow=!0,this.root.add(x)}this.echoCrystal=p,this.addCircleCollider(f,g,1.3),this.braziers=[];const M={x:-a,z:r};for(const _ of[-1,1]){const x=s+r*(e+.15)+M.x*3*_,T=t+a*(e+.15)+M.z*3*_,E=rt(x,T);this.addMesh(new Et(.35,.55,.9,7),this.mat(7827556),x,E+.45,T),this.addMesh(new Et(.62,.38,.3,8),this.mat(6117198),x,E+1.03,T);const P=this.addMesh(new Ke(.3,.9,5),this.basic(9435625,{opacity:.9}),x,E+1.55,T,{cast:!1}),C=new zo(7337442,16,12,2);C.position.set(x,E+1.8,T),this.root.add(C),this.braziers.push({flame:P,light:C,ox:x,oz:T,oy:E,phase:_}),this.addCircleCollider(x,T,.55)}this.circleExclusions.push({x:s,z:t,r:15.8}),this.mapData.temple={x:s,z:t,r:e,gate:this.templeGate}};de.prototype.buildLakeDressing=function(){const s=this.shore.lake.x-1.45,t=this.shore.lake.z-1.9,e=.9;for(let c=0;c<4;c++)this.addMesh(new xt(.78,.1,.95),this.mat(c%2?10123863:9269071),this.shore.lake.x-.3-c*.82,e,t,{rot:[0,.02*c,0]});for(const[c,h]of[[.1,2],[-3.1,2],[.1,-2],[-3.1,-2]]){const u=s-.1+c,d=t+h*.5;this.addMesh(new Et(.1,.13,2,6),this.mat(6507321),u,e-.55,d)}const n=this.shore.lake.x+2.2,i=this.shore.lake.z+2.8,r=rt(n,i),a=new ne,o=new ht(new hs(.85,8,6,0,Math.PI*2,Math.PI/2,Math.PI/2),this.mat(9394758,{side:Se}));o.scale.set(.8,.55,1.9),o.castShadow=!0,a.add(o);const l=new ht(new Po(.72,.06,5,12),this.mat(7095864));l.rotation.x=Math.PI/2,l.scale.set(.82,1.9,1),l.position.y=.02,a.add(l),a.position.set(n,r+.28,i),a.rotation.y=.8,this.root.add(a),this.circleExclusions.push({x:n,z:i,r:2.2})};de.prototype.buildProps=function(){const s=new Map;xg.forEach((t,e)=>{const n=vg[t.kind],i=rt(t.x,t.z),r=new ne;r.position.set(t.x,i,t.z),r.rotation.y=t.rot||0;const a=mg(t.kind,t.variant||0),o=new ht(a.geo,an);if(o.castShadow=!0,r.add(o),a.glowGeo){s.has(a.glowColor)||s.set(a.glowColor,new ve({color:a.glowColor}));const c=new ht(a.glowGeo,s.get(a.glowColor));r.add(c)}this.root.add(r);const l={id:`p${e}`,kind:t.kind,def:n,x:t.x,z:t.z,y:i,rot:t.rot||0,group:r,body:o,hp:n.hp,maxHp:n.hp,alive:!0,radius:n.radius,special:t.special||null,variant:t.variant||0,collider:null,shake:0};n.solid&&(l.collider=this.addCircleCollider(t.x,t.z,n.radius)),this.props.push(l),this.circleExclusions.push({x:t.x,z:t.z,r:Math.max(1.15,n.radius+.85)})})};de.prototype.destroyProp=function(s){return s.alive?(s.alive=!1,s.group.visible=!1,s.collider&&(s.collider.active=!1),!0):!1};de.prototype.restoreProp=function(s){s.alive=!0,s.hp=s.maxHp,s.group.visible=!0,s.collider&&(s.collider.active=!0)};de.prototype.buildInteractables=function(){this.buildCampfires(),this.buildTowers(),this.buildWorkbench(),this.buildBarnabaNPC(),this.buildNotes(),this.buildFishingSpots()};de.prototype.buildCampfires=function(){for(const s of si){const t=rt(s.x,s.z),e=new ne;e.position.set(s.x,t,s.z);for(let c=0;c<9;c++){const h=c/9*Math.PI*2,u=new ht(new Ki(.22,0),this.mat(c%2?9013376:7631725));u.position.set(Math.cos(h)*.82,.11,Math.sin(h)*.82),u.scale.set(1,.7,.9),u.rotation.y=h,u.castShadow=!0,u.receiveShadow=!0,e.add(u)}for(let c=0;c<4;c++){const h=new ht(new Et(.085,.105,1.05,6),this.mat(5913643));h.position.set(0,.17+c*.075,0),h.rotation.set(0,c*Math.PI/4,Math.PI/2-.18),h.castShadow=!0,e.add(h)}const n=new ne,i=new ht(new Ke(.34,.95,5),this.basic(16747834,{opacity:.9}));i.position.y=.7,n.add(i);const r=new ht(new Ke(.19,.62,5),this.basic(16769155,{opacity:.96}));r.position.set(.03,.56,.05),n.add(r);const a=new ht(new Ke(.16,.55,4),this.basic(16755525,{opacity:.85}));a.position.set(-.25,.48,.08),a.rotation.z=.28,n.add(a),e.add(n);const o=new zo(16751178,24,12,2);o.position.set(0,1.35,0),e.add(o),this.root.add(e);const l={id:s.id,name:s.name,x:s.x,z:s.z,y:t,group:e,flames:n,light:o,active:!1,radius:2.35};this.addCircleCollider(s.x,s.z,.82),this.campfires.push(l),this.circleExclusions.push({x:s.x,z:s.z,r:2.4}),this.setCampfireActive(s.id,s.active)}};de.prototype.buildTowers=function(){const s={city:[-1.95,-.2],forest:[1.75,.75],bog:[1.35,1.55]};for(const t of An){const e=rt(t.x,t.z),n=new ne;n.position.set(t.x,e,t.z);const i=[],r=(R,I,F,G,V,W,Y,H=0,st=0,ut=0)=>i.push(bt(new xt(R,I,F),G,At(V,W,Y,H,st,ut))),a=(R,I,F,G,V,W,Y,H,st=0,ut=0,Pt=0)=>i.push(bt(new Et(R,I,F,G),V,At(W,Y,H,st,ut,Pt)));a(3,3.14,.14,20,9211011,0,.07,0),a(2.1,2.1,.035,20,10066319,0,.15,0);const o=[[-1,-1],[1,-1],[1,1],[-1,1]],l=(R,I,F)=>{const G=1.15-F/7.15*.67;return[R*G,F,I*G]};for(const[R,I]of o)i.push(yn(l(R,I,.14),l(R,I,7.15),.075,.06,6122097,4));for(const R of[2.45,4.65,6.75])for(let I=0;I<4;I++){const[F,G]=o[I],[V,W]=o[(I+1)%4];i.push(yn(l(F,G,R),l(V,W,R),.045,.045,7438471,4))}for(let R=0;R<3;R++){const I=[.16,2.45,4.65][R],F=[2.45,4.65,6.75][R];for(let G=0;G<4;G++){const[V,W]=o[G],[Y,H]=o[(G+1)%4];(G+R)%2?i.push(yn(l(V,W,I),l(Y,H,F),.032,.032,8096143,4)):i.push(yn(l(Y,H,I),l(V,W,F),.032,.032,8096143,4))}}r(2.15,.15,2.15,5727339,0,7.24,0);for(const[R,I]of o)r(.06,.68,.06,6582905,R*1,7.66,I*1);for(const R of[-1,1])r(2.05,.06,.06,6582905,0,7.98,R*1),r(.06,.06,2.05,6582905,R*1,7.98,0);r(.09,2.7,.09,7306628,-.3,5.6,1.35,-.09,0,0),r(.09,2.7,.09,7306628,.3,5.6,1.35,-.09,0,0),a(.055,.085,3.35,6,7372164,0,8.95,0),a(.015,.015,1.9,4,9279903,.15,9.85,.08,0,0,-.32),a(.5,.16,.28,10,14209989,.52,8.55,.42,Math.PI/2,.6,0),r(.08,.08,.48,6714234,.34,8.55,.24,0,.6,0),a(.34,.12,.2,9,13158591,-.42,9.1,-.3,Math.PI/2,-.7,0);const c=new ht(ae(i),an);c.castShadow=!0,c.receiveShadow=!0,n.add(c);const[h,u]=s[t.id],d=new ne;d.position.set(h,0,u),d.rotation.y=Math.atan2(h,u);const f=[],g=(R,I,F,G,V,W,Y,H=0,st=0,ut=0)=>f.push(bt(new xt(R,I,F),G,At(V,W,Y,H,st,ut)));g(.76,.94,.46,4543066,0,.55,0),g(.8,.1,.62,3226948,0,.96,.06,.25,0,0),g(.7,.08,.24,2897468,0,1.05,.38);for(let R=0;R<4;R++)g(.1,.04,.08,[15249487,5818552,14246224,15195070][R],-.23+R*.15,1.1,.39);g(.62,.2,.04,1778729,0,.64,.24),g(.5,.07,.07,7108991,0,1.56,-.06),g(.07,.06,.3,5069408,-.3,1.05,-.1,-.5,0,0),g(.07,.06,.3,5069408,.3,1.05,-.1,-.5,0,0),f.push(yn([.28,1,-.2],[.36,2.05,-.25],.025,.015,10201004,4));const v=new ht(ae(f),an);v.castShadow=!0,d.add(v);const m=new wn({color:1907737,emissive:16757575,emissiveIntensity:.45,roughness:.3}),p=new ht(new xt(.56,.32,.035),m);p.position.set(0,1.32,0),p.rotation.x=.8,d.add(p);const M=new ht(new xt(.68,.42,.06),new wn({color:1844522,roughness:.5,metalness:.2}));M.position.set(0,1.31,-.04),M.rotation.x=.8,d.add(M),n.add(d);const _=new wn({color:5913132,emissive:16734780,emissiveIntensity:.55,roughness:.3}),x=new ht(new ke(.26,1),_);x.position.set(0,10.72,0),n.add(x);const T=new ve({color:8847344,transparent:!0,opacity:.24,blending:pn,depthWrite:!1,side:Se,fog:!1}),E=new ht(new Et(.08,.22,26,8,1,!0),T);E.position.set(0,23.7,0),E.visible=!1,E.renderOrder=3,n.add(E);const P=new ve({color:9175024,transparent:!0,opacity:.55,blending:pn,depthWrite:!1,side:Se,fog:!1}),C=new ht(new cn(1.7,2.08,40),P);C.rotation.x=-Math.PI/2,C.position.y=.19,C.visible=!1,n.add(C);const w=new zo(6747624,0,14,2);w.position.set(0,6.8,0),n.add(w),this.root.add(n),this.addCircleCollider(t.x,t.z,1.38),this.circleExclusions.push({x:t.x,z:t.z,r:5.7});const b={id:t.id,name:t.name,region:t.region,x:t.x,z:t.z,y:e,group:n,beam:E,beamMat:T,ring:C,ringMat:P,beacon:x,beaconMat:_,screenMat:m,light:w,active:!1,radius:3.45};this.towers.push(b),this.setTowerActive(t.id,!1)}};de.prototype.buildWorkbench=function(){const e=rt(4.6,46.9),n=[],i=(l,c,h,u,d,f,g,v=0,m=0,p=0)=>n.push(bt(new xt(l,c,h),u,At(d,f,g,v,m,p)));i(1.95,.13,.86,10711624,0,.98,0);for(const l of[-1,1])for(const c of[-1,1])i(.11,.94,.11,8017465,l*.84,.47,c*.32);i(1.72,.08,.68,9265984,0,.33,0),i(.5,.35,.42,11565637,-.55,.55,.02),i(.4,.2,.34,5206144,.08,.47,.05),i(1.95,.95,.08,7164216,0,1.52,-.4),i(2.03,.09,.12,8806975,0,2.02,-.4),i(.065,.62,.06,13014874,-.58,1.52,-.34,0,0,.1),i(.34,.14,.08,11450813,-.62,1.83,-.34,0,0,.1),i(.07,.58,.06,11450813,-.1,1.5,-.34),i(.22,.1,.07,11450813,-.1,1.8,-.34),i(.08,.2,.07,11450813,-.2,1.72,-.34),i(.08,.2,.07,11450813,0,1.72,-.34),i(.56,.25,.04,13160657,.48,1.56,-.35,0,0,-.1),i(.24,.2,.08,11631173,.78,1.52,-.35,0,0,-.1),i(.44,.24,.05,4864558,.5,1.2,-.34),i(.32,.24,.3,5859182,.62,1.16,.12),i(.4,.13,.16,8030608,.62,1.3,.18),n.push(yn([.62,1.18,.25],[.62,1.18,.5],.035,.035,10267054,5)),n.push(yn([.5,1.18,.46],[.74,1.18,.46],.03,.03,10267054,5)),i(.07,.07,.72,7294003,-.5,1.08,.08,0,.25,0),i(.28,.18,.22,6053729,-.6,1.1,.22,0,.25,0);const r=new ht(ae(n),an);r.castShadow=!0,r.receiveShadow=!0;const a=new ne;a.position.set(4.6,e,46.9),a.rotation.y=-.32,a.add(r);const o=new ht(new xt(.22,.3,.22),new ve({color:16766346}));o.position.set(-.82,1.55,-.1),a.add(o),this.root.add(a),this.workbench={x:4.6,z:46.9,y:e,group:a,radius:2.4},this.addCircleCollider(4.6,46.9,.95),this.circleExclusions.push({x:4.6,z:46.9,r:2.4})};de.prototype.buildBarnabaNPC=function(){const e=rt(5.7,43.6),n=ug();n.position.set(5.7,e,43.6),n.rotation.y=-1.05,n.scale.setScalar(1.15),this.root.add(n),this.barnaba={x:5.7,z:43.6,y:e,group:n,radius:2.5,baseRot:-1.05},this.addCircleCollider(5.7,43.6,.56),this.circleExclusions.push({x:5.7,z:43.6,r:2})};de.prototype.buildNotes=function(){const s=[bt(new Et(.055,.085,1.08,6),7099196,At(0,.54,0)),bt(new Et(.2,.26,.12,7),7828587,At(0,.06,0)),bt(new xt(.54,.05,.42),9060147,At(0,1.1,0,.12,0,0)),bt(new xt(.23,.05,.36),15984590,At(-.125,1.145,0,.12,0,.16)),bt(new xt(.23,.05,.36),15984590,At(.125,1.145,0,.12,0,-.16)),bt(new xt(.04,.055,.4),14725709,At(0,1.15,0,.12,0,0))],t=ae(s);for(const e of Ye){const n=rt(e.x,e.z),i=new ne;i.position.set(e.x,n,e.z);const r=new ht(t,an);r.castShadow=!0,i.add(r);const a=new ht(new Ci(.16,0),this.basic(16765276));a.position.y=2.15,a.scale.y=1.35,i.add(a);const o=new ht(new cn(.24,.3,18),new ve({color:16765276,transparent:!0,opacity:.55,side:Se,depthWrite:!1,fog:!1}));o.rotation.x=-Math.PI/2,o.position.y=2.15,i.add(o),this.root.add(i),this.notes.push({...e,y:n,group:i,diamond:a,halo:o,collected:!1,radius:2.15,baseY:2.15}),this.circleExclusions.push({x:e.x,z:e.z,r:1.6})}};de.prototype.buildFishingSpots=function(){const s=[{id:"lake",name:"Łowisko nad jeziorem",spot:this.shore.lake},{id:"beach",name:"Brzeg morza",spot:this.shore.beach}];for(const t of s){const{x:e,z:n}=t.spot,i=new ne;i.position.set(e,0,n);const r=[];for(let o=0;o<3;o++){const l=new ve({color:14286840,transparent:!0,opacity:.55,side:Se,depthWrite:!1,fog:!1}),c=new ht(new cn(.44,.56,28),l);c.rotation.x=-Math.PI/2,c.position.y=.07+o*.005,i.add(c),r.push(c)}this.root.add(i);const a={...t,x:e,z:n,y:.2,group:i,rings:r,cooldown:0,radius:2.9};this.fishing.push(a),this.mapData.fishing.push({id:t.id,name:t.name,x:e,z:n}),this.circleExclusions.push({x:e,z:n,r:2.2})}};de.prototype.buildBarrier=function(){const{x:s,z:t,r:e,h:n}=fn,i=this.templeGate,r={uTime:{value:0},uOpacity:{value:1},uDome:{value:new pt(16756810)},uPortal:{value:new pt(16744250)}},a=new mn({uniforms:{uTime:r.uTime,uOpacity:r.uOpacity,uColor:r.uDome},transparent:!0,depthWrite:!1,side:Se,blending:pn,vertexShader:"varying vec2 vUv; varying vec3 vPos; void main(){ vUv = uv; vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}),o=new ht(new Et(e-.12,e-.12,7.4,72,1,!0),a);o.position.set(s,n+3.55,t),o.renderOrder=4;const l=Math.max(.3,rt(i.x,i.z));this.gateY=l;const c=new mn({uniforms:{uTime:r.uTime,uOpacity:r.uOpacity,uColor:r.uPortal},transparent:!0,depthWrite:!1,side:Se,blending:pn,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}),h=new ht(new In(4.8,3.8),c);h.position.set(i.x-i.dirX*.12,l+2,i.z-i.dirZ*.12),h.rotation.y=this.gateAngle,h.renderOrder=5;const u={x:-i.dirZ,z:i.dirX};for(const f of[-1,1]){const g=i.x+u.x*2.55*f,v=i.z+u.z*2.55*f,m=rt(g,v);this.addMesh(new xt(.9,3.6,.9),this.mat(9800826),g,m+1.8,v,{rot:[0,this.gateAngle,0]}),this.addMesh(new xt(1.2,.3,1.2),this.mat(8287846),g,m+3.7,v,{rot:[0,this.gateAngle,0]}),this.addMesh(new Ci(.25,0),this.basic(16765562),g,m+4.15,v),this.addCircleCollider(g,v,.62)}const d=new ne;d.add(o,h),this.root.add(d),this.barrierGroup=d,this.barrierUniforms=r,this.barrierDomeMat=a,this.barrierPortalMat=c};function Xn(s,t,e,n,i,r,a,o=0,l=0,c=0){return bt(new Ke(s,t,e,1),n,At(i,r,a,o,l,c))}function zn(s,t,e,n,i,r,a,o,l=0,c=0,h=0){return bt(new Et(s,t,e,n,1),i,At(r,a,o,l,c,h))}function bn(s,t,e,n,i,r,a=1,o=a,l=a){return bt(new ke(s,t),e,At(n,i,r,0,0,0,a,o,l))}const Ue={};Ue.pine=ae([zn(.18,.3,2,6,7031348,0,1,0),Xn(1.38,2.15,7,3893831,0,2.35,0,0,.3,0),Xn(1.06,1.9,7,4749648,0,3.28,0,0,.9,0),Xn(.74,1.55,7,5671766,0,4.12,0,0,.2,0),Xn(.4,.95,7,6526555,0,4.72,0)]);Ue.leafy=ae([zn(.21,.34,2.15,6,7031861,0,1.07,0),bn(1.28,1,6131784,0,3.15,0,1,.92,1),bn(.95,1,5078853,.74,2.68,.26,1,.9,1),bn(.9,1,7906390,-.7,2.88,-.16,1,.9,1),bn(.82,1,7117905,.08,3.98,.04,1,.85,1)]);{const s=[zn(.15,.26,4.15,6,8741959,.15,2.02,0,0,0,-.11),bn(.3,0,7295802,.38,4.02,0,1,.9,1)];for(let t=0;t<7;t++){const e=t/7*Math.PI*2+.2,n=new Qt().makeTranslation(.38,4.04,0).multiply(new Qt().makeRotationY(e)).multiply(new Qt().makeRotationX(.38+t%2*.2)).multiply(new Qt().makeTranslation(0,0,1.22));s.push(bt(new xt(.56,.075,2.5),t%2?6069331:7647579,n))}s.push(bn(.12,0,5980976,.5,3.82,.17)),s.push(bn(.11,0,6966581,.2,3.78,.25)),Ue.palm=ae(s)}Ue.dead=ae([zn(.16,.3,2.75,5,6116680,0,1.37,0),yn([0,2,0],[-1.05,3.35,.22],.075,.035,6774095,5),yn([0,2.35,0],[.95,3.65,-.16],.065,.03,7168595,5),yn([-.55,2.65,.1],[-.85,3.1,-.3],.045,.02,6774095,4),yn([.5,2.9,-.08],[.75,3.25,.32],.04,.02,7168595,4)]);Ue.rock=ae([bt(new Ki(1,0),10723478,At(0,.34,0,.2,.4,0,1.15,.7,.95)),bt(new Ki(.55,0),9342341,At(.78,.2,.42,.5,.1,.3,1,.8,1)),bt(new Ki(.4,0),11840926,At(-.72,.16,-.3,.1,.8,.5,1,.75,1))]);Ue.grass=ae([Xn(.08,.64,3,7775308,0,.31,0,0,0,.06),Xn(.07,.5,3,9090650,.13,.24,.05,.1,0,-.28),Xn(.07,.54,3,6854216,-.11,.26,-.04,-.12,0,.3),Xn(.06,.4,3,10273382,.02,.2,-.13,.32,0,.05)]);Ue.flower=ae([zn(.018,.026,.42,4,6197577,0,.21,0),zn(.018,.026,.32,4,7315538,.09,.16,.04,.25,0,-.3),bn(.115,0,16777215,0,.46,0,1,.65,1),bn(.118,0,16777215,0,.16+.3,.09,1,.6,1),bn(.05,0,16769921,0,.5,0),bn(.05,0,16769921,.2,.35,.09)]);Ue.reed=ae([zn(.028,.036,1.35,4,7248469,0,.68,0,.04,0,.05),zn(.065,.065,.25,5,6965554,.04,1.3,0,0,0,.05),zn(.022,.03,1,4,8300638,.16,.5,.05,.1,0,-.18),Xn(.055,1.05,3,6525006,-.15,.52,-.04,.08,0,.28),zn(.024,.032,1.15,4,7774809,-.02,.58,.16,-.12,0,-.04)]);{const s=bt(new ss(.4,9,.35,Math.PI*2-.7),6266467,At(0,.02,0,-Math.PI/2,0,0)),t=bt(new ss(.25,8,1,Math.PI*2-.8),7581037,At(.38,.03,.2,-Math.PI/2,0,0)),e=bt(new ke(.095,0),16167108,At(.08,.1,-.02,0,0,0,1,.6,1)),n=bt(new ke(.045,0),16768378,At(.08,.14,-.02));Ue.lily=ae([s,t,e,n])}de.prototype.isExcluded=function(s,t,e=0){for(const n of this.circleExclusions){const i=n.r+e,r=s-n.x,a=t-n.z;if(r*r+a*a<i*i)return!0}for(const n of this.rectExclusions)if(s>n.x0-e&&s<n.x1+e&&t>n.z0-e&&t<n.z1+e)return!0;return!1};de.prototype.addInstances=function(s,t,{cast:e=!0,receive:n=!0,colorize:i=!0}={}){if(!t.length)return null;const r=new bu(s,an,t.length),a=new Pe,o=new pt;return t.forEach((l,c)=>{a.position.set(l.x,l.y,l.z),a.rotation.set(0,l.ry||0,0),a.scale.set(l.s||1,l.sy||l.s||1,l.s||1),a.updateMatrix(),r.setMatrixAt(c,a.matrix),i&&(o.setRGB(l.tint?l.tint[0]:1,l.tint?l.tint[1]:1,l.tint?l.tint[2]:1),r.setColorAt(c,o))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.castShadow=e,r.receiveShadow=n,this.root.add(r),r};de.prototype.buildScatter=function(){const s=Ji(20261230),t=Math.PI*2;this.circleExclusions.push({x:Ze.x,z:Ze.z,r:Ze.r+.1});const e={};{const n=[];let i=0;for(;n.length<124&&i++<7e3;){const r=(s()*2-1)*86,a=(s()*2-1)*86,o=rt(r,a);if(o<.9||rn(r,a).id!=="forest"||Vn(r,a)<1.75||this.isExcluded(r,a,.9))continue;const l=.82+s()*.56,c=.82+s()*.3;n.push({x:r,y:o,z:a,ry:s()*t,s:l,tint:[c,c+(s()-.5)*.08,c*.94]}),this.addCircleCollider(r,a,.34*l)}e.pines=n.length,this.addInstances(Ue.pine,n)}{const n=[];let i=0;for(;n.length<54&&i++<8e3;){const r=(s()*2-1)*80,a=(s()*2-1)*80;if(r>23||a<-24||a>57)continue;const o=rt(r,a);if(o<.85||rn(r,a).id!=="meadow"||Vn(r,a)<2.1||this.isExcluded(r,a,.85)||Math.abs(r)<4.5&&a>28)continue;const l=.78+s()*.5,c=.84+s()*.28;n.push({x:r,y:o,z:a,ry:s()*t,s:l,tint:[c,c+.02,c*.92]}),this.addCircleCollider(r,a,.38*l)}e.leafy=n.length,this.addInstances(Ue.leafy,n)}{const n=[];let i=0;for(;n.length<36&&i++<7e3;){const r=-55+s()*112,a=57+s()*28,o=rt(r,a);if(o<.36||o>2.5||Vn(r,a)<1.75||this.isExcluded(r,a,.9))continue;const l=.82+s()*.45,c=.88+s()*.22;n.push({x:r,y:o,z:a,ry:s()*t,s:l,tint:[c,c,c*.92]}),this.addCircleCollider(r,a,.3*l)}e.palms=n.length,this.addInstances(Ue.palm,n)}{const n=[];let i=0;for(;n.length<38&&i++<7e3;){const r=(s()*2-1)*82,a=(s()*2-1)*82;if(a>-20)continue;const o=rt(r,a);if(o<.85||rn(r,a).id!=="marsh"||Vn(r,a)<1.8||this.isExcluded(r,a,.8))continue;const l=.8+s()*.55,c=.85+s()*.25;n.push({x:r,y:o,z:a,ry:s()*t,s:l,tint:[c,c*.97,c*.9]}),this.addCircleCollider(r,a,.3*l)}e.dead=n.length,this.addInstances(Ue.dead,n)}{const n=[];let i=0;for(;n.length<82&&i++<7e3;){const r=(s()*2-1)*82,a=(s()*2-1)*82,o=rt(r,a);if(o<.65)continue;const l=rn(r,a).id;if(l==="city"||l==="temple"||Vn(r,a)<1.5||this.isExcluded(r,a,.45))continue;const c=.45+s()*.85,h=.82+s()*.3;n.push({x:r,y:o,z:a,ry:s()*t,s:c,tint:[h,h,h*.97]}),c>.92&&this.addCircleCollider(r,a,.62*c)}e.rocks=n.length,this.addInstances(Ue.rock,n)}{const n=[];let i=0;for(;n.length<1150&&i++<16e3;){const r=(s()*2-1)*84,a=(s()*2-1)*84,o=rt(r,a);if(o<.56)continue;const l=rn(r,a).id;if(l==="beach"||l==="city"||l==="temple"||l==="marsh"&&s()>.42||Vn(r,a)<1.05||this.isExcluded(r,a,-.15))continue;const c=.66+s()*.72,h=.8+s()*.38;n.push({x:r,y:o,z:a,ry:s()*t,s:c,tint:[h,h+.03,h*.9]})}e.grass=n.length,this.addInstances(Ue.grass,n,{cast:!1,receive:!0})}{const n=[16767083,16751272,14267391,16774880,16747883,16762714],i=[];let r=0;for(;i.length<270&&r++<9e3;){const a=(s()*2-1)*80,o=(s()*2-1)*80;if(a>24||o<-27||o>58)continue;const l=rt(a,o);if(l<.7)continue;const c=rn(a,o).id;if(c!=="meadow"&&c!=="forest"||Vn(a,o)<1.3||this.isExcluded(a,o,-.2))continue;const h=new pt(n[Math.floor(s()*n.length)]),u=.78+s()*.55;i.push({x:a,y:l,z:o,ry:s()*t,s:u,tint:[h.r*1.3,h.g*1.3,h.b*1.3]})}e.flowers=i.length,this.addInstances(Ue.flower,i,{cast:!1,receive:!1})}{const n=[];let i=0;const r=this.shore.lake;for(;n.length<46&&i++<600;){const a=s()*t,o=8.15+s()*1.15,l=Ze.x+Math.sin(a)*o,c=Ze.z+Math.cos(a)*o,h=rt(l,c);if(h>1.15||h<-.45||Vn(l,c)<1.2||Math.hypot(l-r.x,c-r.z)<1.7||l>r.x-3.6&&l<r.x+.5&&c>r.z-2.8&&c<r.z-1)continue;const u=.78+s()*.55;n.push({x:l,y:Math.max(h,-.2),z:c,ry:s()*t,s:u,tint:[.88+s()*.2,.95+s()*.15,.85]})}e.reeds=n.length,this.addInstances(Ue.reed,n,{cast:!1,receive:!1})}{const n=[];let i=0;for(;n.length<30&&i++<500;){const r=s()*t,a=1.4+s()*6.1,o=Ze.x+Math.sin(r)*a,l=Ze.z+Math.cos(r)*a;if(rt(o,l)>-.35)continue;const c=.65+s()*.7;n.push({x:o,y:.055+s()*.015,z:l,ry:s()*t,s:c,tint:[.86+s()*.25,.95+s()*.1,.85]})}e.lilies=n.length,this.addInstances(Ue.lily,n,{cast:!1,receive:!0})}this.decorCounts=e};const jt=(s,t="")=>`<svg class="ico ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,el={scrap:jt('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>'),wood:jt('<path d="M5 8.2 15.1 4l4 3.2v8.6L8.9 20 5 16.8V8.2Z"/><ellipse cx="9.2" cy="12.2" rx="2.3" ry="3.5" transform="rotate(-8 9.2 12.2)"/><path d="M19.1 7.2 9.2 11.4"/>'),cloth:jt('<path d="M4 8.5c2.7 1.7 5.3 1.7 8 0s5.3-1.7 8 0v9c-2.7-1.7-5.3-1.7-8 0s-5.3 1.7-8 0v-9Z"/><path d="M8 11.8c1.3.5 2.6.5 4 .1M12.5 15c1.3.4 2.6.4 4 0"/>'),electronics:jt('<path d="M13.5 2.5 5 13.5h6l-1 8 8.5-11.5h-6l1-7.5Z"/>'),herbs:jt('<path d="M12 21V9"/><path d="M12 13c-4.2 0-7-2.4-7.5-6.5 4.5-.2 7.2 2 7.5 6.5ZM12 9.5c.3-4 2.8-6.3 7-6.5-.1 4.1-2.7 6.5-7 6.5Z"/><path d="M9 21h6"/>'),mushroom:jt('<path d="M4 13c.4-4.4 3.5-7 8-7s7.6 2.6 8 7c-2.5 1.3-5.2 1.9-8 1.9S6.5 14.3 4 13Z"/><path d="M9.2 15v4.2c0 1.3 1 2 2.8 2s2.8-.7 2.8-2V15"/><path d="M9 10.5h.01M13.5 8.5h.01M15.5 11.5h.01"/>'),canned:jt('<path d="M6.5 7.5h11v11.2c0 1.3-2.5 2.3-5.5 2.3s-5.5-1-5.5-2.3V7.5Z"/><ellipse cx="12" cy="7.5" rx="5.5" ry="2.2"/><path d="M6.5 11.5c1.4.8 3.3 1.2 5.5 1.2s4.1-.4 5.5-1.2"/>'),fish:jt('<path d="M3.5 12c2.8-4.5 8.8-5.2 12.7-1.4L20.5 7v10l-4.3-3.6C12.3 17.2 6.3 16.5 3.5 12Z"/><circle cx="8.2" cy="11.2" r=".7" fill="currentColor" stroke="none"/><path d="M12.5 9.6c.8 1.4.8 3.4 0 4.8"/>'),crystal:jt('<path d="m12 2.5 6 5.2-2.2 11.3L12 21.5l-3.8-2.5L6 7.7l6-5.2Z"/><path d="M6 7.7 12 10l6-2.3M12 10v11.3M12 10 8.2 19M12 10l3.8 9"/>'),amber:jt('<path d="m12 2.8 7 5.5-2.7 10L12 21.2l-4.3-2.9-2.7-10 7-5.5Z"/><path d="m12 6 3.2 3-1.4 5.6L12 16.6l-1.8-2L8.8 9 12 6Z"/>'),relic:jt('<path d="M7 3.5h10l2 5-3 3v6l-4 3-4-3v-6l-3-3 2-5Z"/><path d="M8.5 8.5h.01M15.5 8.5h.01M9.5 13.5c1.6 1.2 3.4 1.2 5 0M12 4v3"/>'),apteczka:jt('<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8.5 7V5.5c0-.8.7-1.5 1.5-1.5h4c.8 0 1.5.7 1.5 1.5V7M12 11v5M9.5 13.5h5"/>'),grilled_fish:jt('<path d="M2.5 14.5 17 6.5"/><path d="M14.5 8.6c2.3-1.5 4.7-1.4 7 .4-2.3 1.8-4.7 1.9-7 .4M15.2 7.2l-1.6 4.6"/><path d="M4.5 17c1.5 1.8 4 1.8 5.5 0M9.5 18.5c1 1.2 2.7 1.2 3.8 0"/>'),firecracker:jt('<path d="m8 21-2-7 8-11 5 4-8 11-3 3Z"/><path d="m11 6 5 4M6.5 15.5l4.5 2"/><path d="M17.5 5.5c.2-1.4 1.2-2.3 2.7-2.5M19.8 3.5l1.2 1.4"/>'),kij:jt('<path d="m4 20 12.5-13.5"/><path d="m14.5 4.5 5 4.5-2 2.2-5-4.5 2-2.2Z"/><path d="m5 15 4 4"/>'),topor:jt('<path d="m4 20 11-11"/><path d="M12.5 10.5c.8-3.2 3-4.8 6.5-4.5l1 3.4c-.4 3.5-2.5 5.3-6.2 5.3l-1.3-4.2Z"/><path d="M16 15.5 18.5 18"/>'),lom:jt('<path d="M4 20 15.5 8.5"/><path d="M13 5.5c2-2 4.6-2 6.5-.5l-2 3.3c2 .3 3.2 1.7 3.5 4l-3 .5c-.5-2-1.8-3-4.2-3.1"/>'),bejsbol:jt('<path d="m4 20 11.5-12"/><path d="m13 5.5 5.5 5-2.1 2.2-5.5-5L13 5.5Z"/><path d="m12.5 7.5-2 0M14.5 9.5l0-2M16 11l-2 0M11 9.5l0-2"/>'),taser:jt('<path d="M5 19 16 8"/><path d="M14 4.5 20 6l-2.5 5.5-5-1.5 1.5-5.5Z"/><path d="m18.5 10.5 2-2M19.5 12.5l2.5.2M17 12l.8 2.3"/>'),attack:jt('<path d="M4 17c4.5 2.5 10.5 2 15-1.5"/><path d="M8 13c2-4 5.5-7.5 10-9.5"/><path d="m14.5 4 4 1.2-1.2 4"/><path d="m15 16 3.5 4M18.5 16 15 20"/>'),dodge:jt('<path d="M5 9h9a4 4 0 0 1 0 8H8"/><path d="m8 6-3 3 3 3M11 14l-3 3 3 3"/>'),interact:jt('<path d="M8.5 11.5V6.8c0-1 .8-1.8 1.8-1.8s1.7.8 1.7 1.8v4.1"/><path d="M12 10.2V5.4c0-1 .7-1.7 1.7-1.7s1.8.7 1.8 1.7v5.1"/><path d="M15.5 10.5V7c0-1 .8-1.7 1.8-1.7s1.7.7 1.7 1.7v6.2c0 4.4-2.7 7.5-7 7.5-3.2 0-5-1.5-6.7-4.3l-2.6-4.5c-.6-1 .1-2.2 1.3-2.2.6 0 1.2.3 1.5.9l.9 1.5"/>'),heal:jt('<path d="M12 20.5S4 15.7 4 9.8C4 6.9 6.2 5 8.7 5c1.4 0 2.6.6 3.3 1.8C12.7 5.6 14 5 15.3 5 17.8 5 20 6.9 20 9.8c0 5.9-8 10.7-8 10.7Z"/><path d="M12 9.5v5M9.5 12h5"/>'),bomb:jt('<circle cx="11" cy="14" r="6.5"/><path d="M15.8 9.2 18 7M17 4.5v-.01M20.5 8.5v-.01M16 6.5c.8-1.8 2.2-2.5 4-2"/><circle cx="9" cy="12" r="1.4" opacity=".55"/>'),bag:jt('<path d="M5 8.5h14l1.5 11c-2.6 1.3-5.4 1.9-8.5 1.9s-5.9-.6-8.5-1.9l1.5-11Z"/><path d="M8.5 9V7a3.5 3.5 0 0 1 7 0v2"/><path d="M9 13.5h6"/>'),map:jt('<path d="m3 6.5 6-2.5 6 2.5 6-2.5v13.5L15 20l-6-2.5L3 20V6.5Z"/><path d="M9 4v13.5M15 6.5V20"/><path d="M6 11.5c1.5-1.8 3.2-1.8 4.5 0"/>'),menu:jt('<path d="M4 7h16M4 12h16M4 17h16"/>'),close:jt('<path d="m6 6 12 12M18 6 6 18"/>'),soundOn:jt('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5Z"/><path d="M15.5 9c1.3 1.7 1.3 4.3 0 6M18.3 6.5c2.6 3.1 2.6 7.9 0 11"/>'),soundOff:jt('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5Z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>'),quest:jt('<path d="M6 3.5h9l3.5 3.5v13.5H6V3.5Z"/><path d="M15 3.5V7h3.5M9 11h6M9 14.5h6M9 8h2.5"/>'),arrow:jt('<path d="M5 12h14M13 6l6 6-6 6"/>'),star:jt('<path d="m12 3 2.7 5.7 6.2.8-4.6 4.3 1.2 6.2L12 17l-5.5 3 1.2-6.2L3.1 9.5l6.2-.8L12 3Z"/>'),heart:jt('<path d="M12 20.5S4 15.7 4 9.8C4 6.9 6.2 5 8.7 5c1.4 0 2.6.6 3.3 1.8C12.7 5.6 14 5 15.3 5 17.8 5 20 6.9 20 9.8c0 5.9-8 10.7-8 10.7Z"/>'),check:jt('<path d="m4.5 12.5 5 5 10-11"/>'),lock:jt('<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2.5"/>'),note:jt('<path d="M6 3.5h9l3.5 3.5v13.5H6V3.5Z"/><path d="M15 3.5V7h3.5M9 11h6M9 14.5h4"/>'),camp:jt('<path d="M12 4c2.2 2.8 4.4 5 4.4 8.2A4.4 4.4 0 0 1 12 16.6a4.4 4.4 0 0 1-4.4-4.4C7.6 9 9.8 6.8 12 4Z"/><path d="M12 16.5V21M7 21h10M12 12.5c-.8-1.2-.4-2.6.6-3.5"/>'),shield:jt('<path d="M12 3 4.5 6v6c0 4.5 3.2 7.5 7.5 9 4.3-1.5 7.5-4.5 7.5-9V6L12 3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>')};function Bt(s,t=""){return el[s]||el.scrap}const mo=s=>s.id==="grillowana_ryba"?"grilled_fish":s.id,ot=s=>document.getElementById(s),yg=s=>{const t=Math.max(0,Math.floor(s)),e=Math.floor(t/60);return`${String(e).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`},xa=[{id:"eq",label:"Ekwipunek",icon:"bag",title:"EKWIPUNEK",sub:"Broń, zapasy i surowce"},{id:"craft",label:"Wytwarzanie",icon:"scrap",title:"WYTWARZANIE",sub:"Broń, apteczki i petardy"},{id:"skills",label:"Umiejętności",icon:"star",title:"UMIEJĘTNOŚCI",sub:"Rozwijaj Marę za punkty z poziomów"},{id:"quests",label:"Zadania",icon:"quest",title:"ZADANIA",sub:"Główny wątek i zlecenia"},{id:"journal",label:"Dziennik",icon:"note",title:"DZIENNIK",sub:"Pamiętniki znalezione na wyspie"},{id:"map",label:"Mapa",icon:"map",title:"MAPA WYSPY",sub:"Świt, trzy wieże i Świątynia"},{id:"more",label:"Więcej",icon:"menu",title:"MENU GRY",sub:"Zapis, dźwięk i pomoc"}],me={towerOn:"#58f0e2",towerOff:"#ffb24a",campOn:"#ff9a4a",campOff:"#8b9694",note:"#ffd15c",fishing:"#9fe6ff",amber:"#ff9d3c",player:"#fff3dc",boss:"#ff5a4a"};class Mg{constructor(t){this.game=t,this.isTouch=!1,this.floaters=[],this.promptLabel=null,this.lastPickup=null,this.promptAvailable=!1,this.menuTab="eq",this.menuSig="",this.questSig="",this.bannerTimer=null,this.dialog=null,this.helpFromTitle=!1,this.hudShown=!1,this.overlayOpen=!1,this.minimapAcc=0,this.confirmRestartAt=0,this.baseMap=null,this.pathSamples=Do.map(e=>({...e,samples:Ql(e,6)})),this._v=new L,this.el={body:document.body,loading:ot("loading"),loadingText:ot("loading-text"),title:ot("title-screen"),btnStart:ot("btn-start"),btnContinue:ot("btn-continue"),btnHowto:ot("btn-howto"),hud:ot("hud"),touchUI:ot("touch-ui"),joystick:ot("joystick"),joyKnob:ot("joystick-knob"),level:ot("hud-level"),barHp:ot("bar-hp"),barSta:ot("bar-sta"),barHunger:ot("bar-hunger"),txtHp:ot("txt-hp"),qTitle:ot("q-title"),qSteps:ot("q-steps"),qSide:ot("q-side"),btnBag:ot("btn-bag"),btnMap:ot("btn-map"),btnSound:ot("btn-sound"),btnPause:ot("btn-pause"),minimap:ot("minimap"),bossBar:ot("boss-bar"),bossName:ot("boss-name"),bossFill:ot("boss-fill"),bossHp:ot("boss-hp"),hotbar:ot("hotbar"),quickHeal:ot("quick-heal"),quickHealIco:ot("quick-heal-ico"),quickHealName:ot("quick-heal-name"),quickHealCount:ot("quick-heal-count"),quickBomb:ot("quick-bomb"),quickBombCount:ot("quick-bomb-count"),prompt:ot("interact-prompt"),promptText:ot("prompt-text"),tAttack:ot("t-attack"),tDodge:ot("t-dodge"),tInteract:ot("t-interact"),tHeal:ot("t-heal"),tBomb:ot("t-bomb"),toasts:ot("toasts"),banner:ot("region-banner"),rbName:ot("rb-name"),rbSub:ot("rb-sub"),floaters:ot("floaters"),vignette:ot("vignette"),menuOverlay:ot("menu-overlay"),menuTitle:ot("menu-title"),menuSub:ot("menu-sub"),menuClose:ot("menu-close"),menuTabs:ot("menu-tabs"),menuBody:ot("menu-body"),campOverlay:ot("campfire-overlay"),campTitle:ot("campfire-title"),campSub:ot("campfire-sub"),campClose:ot("campfire-close"),campBody:ot("campfire-body"),noteOverlay:ot("note-overlay"),notePlace:ot("note-place"),noteTitle:ot("note-title"),noteText:ot("note-text"),noteClose:ot("note-close"),helpOverlay:ot("help-overlay"),helpClose:ot("help-close"),helpBody:ot("help-body"),dialogue:ot("dialogue-overlay"),dlgAvatar:ot("dlg-avatar"),dlgName:ot("dlg-name"),dlgText:ot("dlg-text"),dlgDots:ot("dlg-dots"),dlgNext:ot("dlg-next"),death:ot("death-overlay"),deathStats:ot("death-stats"),btnRespawn:ot("btn-respawn"),ending:ot("ending-overlay"),endingStats:ot("ending-stats"),btnEndingContinue:ot("btn-ending-continue")},this.el.miniCtx=this.el.minimap.getContext("2d"),this.fillIcons(),this.bind(),this.detectTouch(),this.el.helpBody.innerHTML=this.helpHTML()}fillIcons(){document.querySelectorAll("[data-icon]").forEach(t=>{t.innerHTML=Bt(t.getAttribute("data-icon"))}),this.el.quickHealIco.innerHTML=Bt("apteczka")}detectTouch(){const t=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);this.isTouch=t||"ontouchstart"in window||window.innerWidth<=900,document.body.classList.toggle("touch",this.isTouch),this.syncChrome()}syncChrome(){this.el.touchUI.classList.toggle("hidden",!(this.hudShown&&this.isTouch));const t=this.game.modal;document.body.classList.toggle("modal-open",!!t&&t!=="title")}bind(){const t=this.game;this.el.btnStart.addEventListener("click",()=>t.startNewGame()),this.el.btnContinue.addEventListener("click",()=>t.continueGame()),this.el.btnHowto.addEventListener("click",()=>this.openHelp()),this.el.btnBag.addEventListener("click",()=>t.openMenu("eq")),this.el.btnMap.addEventListener("click",()=>t.openMenu("map")),this.el.btnPause.addEventListener("click",()=>t.openMenu("more")),this.el.btnSound.addEventListener("click",()=>t.toggleSound()),this.el.quickHeal.addEventListener("click",()=>t.tryHeal()),this.el.quickBomb.addEventListener("click",()=>t.tryBomb()),this.el.menuClose.addEventListener("click",()=>this.closeMenu()),this.el.menuOverlay.addEventListener("click",e=>{e.target===this.el.menuOverlay&&this.closeMenu()}),this.el.menuTabs.addEventListener("click",e=>{const n=e.target.closest("[data-tab]");n&&(this.menuTab=n.getAttribute("data-tab"),t.audio.play("ui"),this.renderMenu())}),this.el.menuBody.addEventListener("click",e=>this.onMenuClick(e)),this.el.campClose.addEventListener("click",()=>this.closeCampfire()),this.el.campOverlay.addEventListener("click",e=>{e.target===this.el.campOverlay&&this.closeCampfire()}),this.el.campBody.addEventListener("click",e=>{const n=e.target.closest("[data-camp]");if(!n)return;const i=n.getAttribute("data-camp");i==="rest"?t.restAt(n.getAttribute("data-id")):i==="travel"?t.travelTo(n.getAttribute("data-id")):i==="close"&&this.closeCampfire()}),this.el.noteClose.addEventListener("click",()=>this.closeNote()),this.el.noteOverlay.addEventListener("click",e=>{e.target===this.el.noteOverlay&&this.closeNote()}),this.el.helpClose.addEventListener("click",()=>this.closeHelp()),this.el.helpOverlay.addEventListener("click",e=>{e.target===this.el.helpOverlay&&this.closeHelp()}),this.el.dlgNext.addEventListener("click",e=>{e.stopPropagation(),this.advanceDialogue()}),this.el.dialogue.addEventListener("click",e=>{e.target.closest("#dlg-next")||(e.target===this.el.dialogue||e.target.closest(".dialogue-card"))&&this.advanceDialogue()}),this.el.btnRespawn.addEventListener("click",()=>t.respawn()),this.el.btnEndingContinue.addEventListener("click",()=>t.closeEnding()),this.bindTouch(),window.addEventListener("resize",()=>this.detectTouch())}bindTouch(){const t=this.game,e=this.el.joystick,n=this.el.joyKnob;let i=null;const r=c=>{const h=e.getBoundingClientRect(),u=h.left+h.width/2,d=h.top+h.height/2;let f=c.clientX-u,g=c.clientY-d;const v=h.width*.34,m=Math.hypot(f,g);m>v&&(f=f/m*v,g=g/m*v),n.style.transform=`translate(${f.toFixed(1)}px, ${g.toFixed(1)}px)`,t.input.joyX=f/v,t.input.joyY=-g/v,t.input.joyActive=!0},a=c=>{i===c.pointerId&&(i=null,e.classList.remove("active"),n.style.transform="translate(0px, 0px)",t.input.joyX=0,t.input.joyY=0,t.input.joyActive=!1)};e.addEventListener("pointerdown",c=>{if(c.preventDefault(),i===null){i=c.pointerId;try{e.setPointerCapture(i)}catch{}e.classList.add("active"),r(c)}}),e.addEventListener("pointermove",c=>{c.pointerId===i&&(c.preventDefault(),r(c))}),e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("lostpointercapture",a);const o=(c,h)=>{c.addEventListener("pointerdown",d=>{d.preventDefault(),c.classList.add("pressed");try{c.setPointerCapture(d.pointerId)}catch{}h(d)});const u=()=>c.classList.remove("pressed");c.addEventListener("pointerup",u),c.addEventListener("pointercancel",u),c.addEventListener("lostpointercapture",u)};this.el.tAttack.addEventListener("pointerdown",c=>{c.preventDefault(),this.el.tAttack.classList.add("pressed");try{this.el.tAttack.setPointerCapture(c.pointerId)}catch{}t.input.touchAttack=!0,t.tryAttack()});const l=()=>{this.el.tAttack.classList.remove("pressed"),t.input.touchAttack=!1};this.el.tAttack.addEventListener("pointerup",l),this.el.tAttack.addEventListener("pointercancel",l),this.el.tAttack.addEventListener("lostpointercapture",l),o(this.el.tDodge,()=>t.tryDodge()),o(this.el.tInteract,()=>t.doInteract()),o(this.el.tHeal,()=>t.tryHeal()),o(this.el.tBomb,()=>t.tryBomb())}setSoundIcon(t){this.el.btnSound.innerHTML=Bt(t?"soundOff":"soundOn")}hideLoading(){this.el.loading.classList.add("hidden")}setLoadingText(t){this.el.loadingText&&(this.el.loadingText.textContent=t)}showTitle(){this.el.title.classList.remove("hidden"),this.el.btnContinue.classList.toggle("hidden",!this.game.hasSave()),this.hudShown=!1,this.el.hud.classList.add("hidden"),this.syncChrome()}hideTitle(){this.el.title.classList.add("hidden")}showHUD(){this.hudShown=!0,this.el.hud.classList.remove("hidden"),this.syncChrome()}hideHUD(){this.hudShown=!1,this.el.hud.classList.add("hidden"),this.syncChrome()}setPrompt(t){const e=t?t.label:null;if(this.promptAvailable=!!t,this.el.tInteract.classList.toggle("available",!!t),this.el.tInteract.classList.toggle("empty",!t),e!==this.promptLabel){if(this.promptLabel=e,!e){this.el.prompt.classList.add("hidden");return}this.el.promptText.textContent=e,this.el.prompt.classList.remove("hidden")}}toast(t,e="check",n="",i=2800){const r=document.createElement("div");for(r.className=`toast ${n}`,r.innerHTML=`${Bt(e)}<span class="toast-txt"></span>`,r.querySelector(".toast-txt").textContent=t,this.el.toasts.appendChild(r);this.el.toasts.children.length>5;)this.el.toasts.firstElementChild.remove();const a=setTimeout(()=>this.dismissToast(r),i);return r._timer=a,r}dismissToast(t){!t||!t.isConnected||t.classList.contains("out")||(clearTimeout(t._timer),t.classList.add("out"),setTimeout(()=>t.remove(),240))}notifyPickup(t,e){const n=ei[t];if(!n)return;const i=performance.now(),r=this.lastPickup;if(r&&r.id===t&&i-r.t<1200&&r.el.isConnected){r.n+=e,r.t=i,r.el.querySelector(".toast-txt").textContent=`+${r.n} ${n.name}`,clearTimeout(r.el._timer),r.el._timer=setTimeout(()=>this.dismissToast(r.el),2300);return}const a=this.toast(`+${e} ${n.name}`,t,"",2300);r&&clearTimeout(r.el._timer),this.lastPickup={id:t,n:e,t:i,el:a}}addFloater(t,e,n="dmg"){if(!t)return;this.floaters.length>26&&this.floaters.shift().el.remove();const i=document.createElement("span");i.className=`floater ${n}`,i.textContent=e,i.style.opacity="1",this.el.floaters.appendChild(i),this.floaters.push({el:i,pos:new L(t.x,t.y,t.z),life:.9,max:.9,dx:(Math.random()-.5)*42})}clearFloaters(){for(const t of this.floaters)t.el.remove();this.floaters.length=0}updateFloaters(t,e){if(!this.floaters.length)return;const n=window.innerWidth,i=window.innerHeight,r=this._v;for(let a=this.floaters.length-1;a>=0;a--){const o=this.floaters[a];if(o.life-=t,o.life<=0){o.el.remove(),this.floaters.splice(a,1);continue}const l=1-o.life/o.max;if(r.copy(o.pos),r.y+=l*1.15,r.project(e),r.z>1){o.el.style.opacity="0";continue}const c=(r.x*.5+.5)*n+o.dx*l,h=(-r.y*.5+.5)*i,u=.72+Math.min(1,l*7)*.28+(o.life<.2?.12:0);o.el.style.transform=`translate(-50%, -50%) translate(${c.toFixed(1)}px, ${h.toFixed(1)}px) scale(${u.toFixed(3)})`,o.el.style.opacity=o.life<.25?String(Math.max(0,o.life/.25)):"1"}}hurtFlash(){const t=this.el.vignette;t.classList.remove("hurt"),t.offsetWidth,t.classList.add("hurt")}setLowHp(t){this.el.vignette.classList.toggle("low-hp",!!t)}updateHUD(){const t=this.game,e=t.state;if(!e)return;const n=t.maxHp(),i=t.maxStamina();this.el.level.textContent=String(e.level),this.el.barHp.style.width=`${Math.max(0,Math.min(100,e.hp/n*100))}%`,this.el.barSta.style.width=`${Math.max(0,Math.min(100,t.stamina/i*100))}%`,this.el.barHunger.style.width=`${Math.max(0,Math.min(100,e.hunger))}%`,this.el.txtHp.textContent=`${Math.ceil(Math.max(0,e.hp))} / ${Math.round(n)}`;const r=Mr.find(l=>(e.inv[l]||0)>0),a=Mr.reduce((l,c)=>l+(e.inv[c]||0),0),o=r?ei[r]:null;o?(this.el.quickHealIco.dataset.cur!==r&&(this.el.quickHealIco.dataset.cur=r,this.el.quickHealIco.innerHTML=Bt(r)),this.el.quickHealName.textContent=o.name,this.el.quickHealCount.textContent=String(a)):(this.el.quickHealName.textContent="Brak jedzenia",this.el.quickHealCount.textContent="0"),this.el.quickHeal.classList.toggle("empty",a<=0),this.el.tHeal.classList.toggle("empty",a<=0),this.el.quickBombCount.textContent=String(e.inv.firecracker||0),this.el.quickBomb.classList.toggle("empty",(e.inv.firecracker||0)<=0),this.el.tBomb.classList.toggle("empty",(e.inv.firecracker||0)<=0),this.el.tHeal.classList.toggle("empty",a<=0),this.setLowHp(e.hp/n<.28)}updateQuestCard(){const t=this.game.state;if(!t)return;const e=wi[t.quests.stage]||wi.q_talk,n=e.steps(t).map(l=>typeof l=="string"?{text:l,done:!1}:l),i=n.map(l=>`${l.done?1:0}:${l.text}`).join("|"),r=t.quests.amberOffered&&!t.quests.amberDone,a=r?`amber:${t.quests.amberFound}:${t.inv.amber}`:"off",o=`${t.quests.stage}|${i}|${a}`;o!==this.questSig&&(this.questSig=o,this.el.qTitle.textContent=e.title,this.el.qSteps.innerHTML=n.map(l=>`<div class="q-step${l.done?" done":""}">${this.esc(l.text)}</div>`).join(""),r?(this.el.qSide.classList.remove("hidden"),this.el.qSide.innerHTML=`${Bt("amber")}<span>Bursztyny Barnaby: ${Math.min(3,t.inv.amber)}/3</span>`):this.el.qSide.classList.add("hidden"))}updateBossBar(t){if(!t||t.dead||!t.aggro){this.el.bossBar.classList.add("hidden");return}this.el.bossBar.classList.remove("hidden"),this.el.bossName.textContent=t.def.name;const e=Math.max(0,Math.min(1,t.hp/t.maxHp));this.el.bossFill.style.width=`${(e*100).toFixed(1)}%`,this.el.bossHp.textContent=`${Math.ceil(Math.max(0,t.hp))} / ${t.maxHp}`}showBanner(t){t&&(this.el.rbName.textContent=t.name,this.el.rbSub.textContent=t.sub||"",this.el.banner.classList.add("show"),clearTimeout(this.bannerTimer),this.bannerTimer=setTimeout(()=>this.el.banner.classList.remove("show"),2900))}esc(t){return String(t).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}renderMenu(t=!1){const e=this.game.state;if(!e)return;const n=xa.find(a=>a.id===this.menuTab)||xa[0];this.el.menuTitle.textContent=n.title,this.el.menuSub.textContent=n.sub,this.el.menuTabs.innerHTML=xa.map(a=>`<button class="tab-btn${a.id===n.id?" active":""}" data-tab="${a.id}">${Bt(a.icon)}<span>${a.label}</span></button>`).join("");const i=t?this.el.menuBody.scrollTop:0;let r="";switch(n.id){case"eq":r=this.menuEquip(e);break;case"craft":r=this.menuCraft(e);break;case"skills":r=this.menuSkills(e);break;case"quests":r=this.menuQuests(e);break;case"journal":r=this.menuJournal(e);break;case"map":r=this.menuMap(e);break;default:r=this.menuMore(e);break}this.el.menuBody.innerHTML=r,this.el.menuBody.scrollTop=i,n.id==="map"&&this.drawBigMap()}menuEquip(t){const e=this.game,n=ii[t.weapon]||ii.kij,i=Math.round(n.dmg*(1+.12*(t.skills.sila||0))),r=Math.min(100,t.xp/po(t.level)*100);let a=`<div class="inv-summary">
      <div class="stat-pill">${Bt("star")}<span>Poziom</span><b>${t.level}</b></div>
      <div class="stat-pill">${Bt("attack")}<span>Obrażenia</span><b>${i}</b></div>
      <div class="stat-pill">${Bt("heart")}<span>Życie</span><b>${Math.ceil(Math.max(0,t.hp))}/${Math.round(e.maxHp())}</b></div>
      <div class="stat-pill">${Bt("camp")}<span>Czas</span><b>${yg(t.playTime)}</b></div>
      <div class="xp-track" title="Doświadczenie"><i style="width:${r.toFixed(1)}%"></i></div>
    </div>`;const o=da.filter(d=>t.weapons[d]);a+=`<div class="sec-title">${Bt("attack")} Broń <span class="count">${o.length}/${da.length}</span></div><div class="item-list">`;for(const d of da){const f=ii[d],g=!!t.weapons[d],v=t.weapon===d;a+=`<div class="item-card${v?" equipped":""}"${g?"":' style="opacity:.5"'}>
        <div class="item-ico">${Bt(g?d:"lock")}</div>
        <div class="item-main">
          <div class="item-name">${this.esc(f.name)} <span class="badge">${f.dmg} obr.</span>${v?'<span class="badge amber">Wyposażona</span>':""}</div>
          <div class="item-desc">${g?this.esc(f.desc):"Wytwórz tę broń w zakładce Wytwarzanie."}</div>
        </div>
        ${g&&!v?`<button class="btn-sm" data-equip="${d}">Załóż</button>`:""}
      </div>`}a+="</div>";const l=Mr.filter(d=>(t.inv[d]||0)>0);if(a+=`<div class="sec-title">${Bt("heal")} Leczenie i jedzenie <span class="count">${l.length}</span></div>`,l.length){a+='<div class="item-list">';for(const d of l){const f=ei[d];a+=`<div class="item-card">
          <div class="item-ico">${Bt(d)}</div>
          <div class="item-main">
            <div class="item-name">${this.esc(f.name)} <span class="badge amber">×${t.inv[d]}</span></div>
            <div class="item-desc">${this.esc(f.desc)}</div>
          </div>
          <button class="btn-sm teal" data-use="${d}">Użyj</button>
        </div>`}a+="</div>"}else a+='<div class="help-note">Nie masz przy sobie jedzenia ani apteczek. Szukaj konserw w skrzyniach i beczkach albo wytwórz apteczkę z tkaniny i ziół.</div>';const c=Zm.filter(d=>d!=="crystal"&&d!=="amber"&&d!=="relic"),h=c.filter(d=>(t.inv[d]||0)>0);if(a+=`<div class="sec-title">${Bt("scrap")} Surowce <span class="count">${h.length}/${c.length}</span></div>`,h.length){a+='<div class="mat-grid">';for(const d of h){const f=ei[d];a+=`<div class="mat-tile">
          <div class="mat-top"><span class="item-ico">${Bt(d)}</span><span class="mat-count">${t.inv[d]}</span></div>
          <div class="mat-name">${this.esc(f.name)}</div><div class="mat-desc">${this.esc(f.desc)}</div>
        </div>`}a+="</div>"}else a+='<div class="help-note">Plecak na surowce jest pusty. Rozbij skrzynie i beczki w obozie, atakując je bronią.</div>';const u=["amber","relic","crystal"].filter(d=>(t.inv[d]||0)>0);if(u.length){a+=`<div class="sec-title">${Bt("star")} Przedmioty specjalne</div><div class="mat-grid">`;for(const d of u){const f=ei[d];a+=`<div class="mat-tile">
          <div class="mat-top"><span class="item-ico">${Bt(d)}</span><span class="mat-count">${t.inv[d]}</span></div>
          <div class="mat-name">${this.esc(f.name)}</div><div class="mat-desc">${this.esc(f.desc)}</div>
        </div>`}a+="</div>"}return a}menuCraft(t){const e=this.game;let n='<div class="help-note"><b>Warsztat:</b> wytwarzaj broń, apteczki, grillowaną rybę i petardy. Surowce zdobywasz, rozbijając wszystko na wyspie. Broń po wytworzeniu zostaje z tobą na stałe.</div>';for(const i of Yl){const r=mo(i),a=i.type==="weapon",o=a&&!!t.weapons[r],l=!o&&e.canCraft(i),c=Object.entries(i.need).map(([h,u])=>{const d=t.inv[h]||0;return`<span class="need ${d>=u?"ok":"miss"}">${Bt(h)} ${this.esc(ei[h].name)} ${d}/${u}</span>`}).join("");n+=`<div class="item-list one" style="margin-bottom:8px"><div class="item-card recipe">
        <div class="item-ico">${Bt(r)}</div>
        <div class="item-main">
          <div class="item-name">${this.esc(i.name)} <span class="badge ${a?"amber":"teal"}">${a?"Broń":"Przedmiot"}</span></div>
          <div class="item-desc">${this.esc(i.desc)}</div>
          <div class="needs">${c}</div>
        </div>
        <div class="recipe-foot">
          <div class="recipe-status">${o?"Posiadasz tę broń":l?"Masz wszystkie surowce":"Brakuje surowców"}</div>
          <button class="btn-sm${a?"":" teal"}" data-craft="${i.id}" ${l?"":"disabled"}>${o?"Wytworzono":"Wytwórz"}</button>
        </div>
      </div></div>`}return n}menuSkills(t){const e=t.skillPoints||0;let n=`<div class="skill-pts">${Bt("star")} Dostępne punkty: <b>${e}</b></div>`;for(const i of Zl){const r=t.skills[i.id]||0,a=r>=i.max,o=Array.from({length:i.max},(l,c)=>`<span class="pip${c<r?" on":""}"></span>`).join("");n+=`<div class="skill-card">
        <div class="item-ico">${Bt(i.icon)}</div>
        <div class="item-main">
          <div class="skill-name">${this.esc(i.name)} <span class="badge">${r}/${i.max}</span></div>
          <div class="skill-desc">${this.esc(i.desc)}</div>
          <div class="pips">${o}</div>
        </div>
        <button class="btn-sm teal" data-skill="${i.id}" ${e<=0||a?"disabled":""}>${a?"MAX":"+ Rozwiń"}</button>
      </div>`}return n+='<div class="help-note" style="margin-top:4px"><b>Punkty umiejętności</b> zdobywasz za każdy nowy poziom. Zabijaj wrogów, rozbijaj przedmioty i wykonuj zadania, aby zdobywać doświadczenie.</div>',n}questBlock(t,e,n,i,r){const a=i.map(o=>{const l=typeof o=="string"?{text:o,done:!1}:o;return`<div class="step-row${l.done?" done":""}"><span class="step-box">${Bt("check")}</span><span>${this.esc(l.text)}</span></div>`}).join("");return`<div class="quest-block ${e}">
      <div class="qb-kicker">${Bt(e==="side"?"amber":"quest")} ${this.esc(n)}</div>
      <div class="qb-title">${this.esc(t.title)}</div>
      <div class="qb-desc">${this.esc(t.desc)}</div>
      ${a}
    </div>`}menuQuests(t){const e=t.quests.stage,n=wi[e]||wi.q_talk;let i=this.questBlock(n,e==="q_done"?"done":"","Główny wątek",n.steps(t),n.desc);if(t.quests.amberOffered){const o=Jm.s_amber;i+=this.questBlock(o,t.quests.amberDone?"done":"side",t.quests.amberDone?"Zadanie poboczne ukończone":"Zadanie poboczne",o.steps(t),o.desc)}else i+='<div class="help-note"><b>Zadanie poboczne:</b> Porozmawiaj z Barnabą przy ognisku w obozie Ocalałych.</div>';const r=Ye.filter(o=>t.notes[o.id]).length,a=si.filter(o=>t.campfires[o.id]).length;return i+=`<div class="sec-title">${Bt("map")} Postęp wyspy</div><div class="inv-summary">
      <div class="stat-pill">${Bt("note")}<span>Pamiętniki</span><b>${r}/${Ye.length}</b></div>
      <div class="stat-pill">${Bt("scrap")}<span>Rozbite</span><b>${t.stats.broken||0}</b></div>
      <div class="stat-pill">${Bt("attack")}<span>Pokonani</span><b>${t.stats.kills||0}</b></div>
      <div class="stat-pill">${Bt("camp")}<span>Ogniska</span><b>${a}/${si.length}</b></div>
    </div>`,i}menuJournal(t){const e=Ye.filter(i=>t.notes[i.id]).length;let n=`<div class="sec-title">${Bt("note")} Pamiętniki <span class="count">${e}/${Ye.length}</span></div>`;for(const i of Ye)t.notes[i.id]?n+=`<details class="jnote">
          <summary><span class="item-ico">${Bt("note")}</span><span><span class="jtitle">${this.esc(i.title)}</span><br><span class="jplace">${this.esc(i.place)}</span></span></summary>
          <div class="jtext">${this.esc(i.text)}</div>
        </details>`:n+=`<div class="jnote locked"><div style="display:flex;align-items:center;gap:9px">
          <span class="item-ico">${Bt("lock")}</span>
          <span><span class="jtitle">Nieodkryty pamiętnik</span><br><span class="jplace">${this.esc(i.place)}</span></span>
        </div></div>`;return e||(n+='<div class="help-note" style="margin-top:10px">Złote znaczniki w świecie oznaczają pamiętniki. Podejdź do nich i użyj interakcji, aby przeczytać.</div>'),n}menuMap(){return`<div class="map-wrap">
      <canvas id="big-map" width="600" height="600" aria-label="Mapa Wyspy Świt"></canvas>
      <div class="map-legend">
        <span class="lg"><i style="background:${me.player}"></i>Mara</span>
        <span class="lg"><i style="background:${me.towerOn}"></i>Wieża aktywna</span>
        <span class="lg"><i style="background:${me.towerOff}"></i>Wieża nieaktywna</span>
        <span class="lg"><i style="background:${me.campOn}"></i>Ognisko</span>
        <span class="lg"><i style="background:${me.note}"></i>Pamiętnik</span>
        <span class="lg"><i style="background:${me.amber}"></i>Bursztyn</span>
        <span class="lg"><i style="background:${me.fishing}"></i>Łowisko</span>
        <span class="lg"><i style="background:${me.boss}"></i>Namiestnik</span>
      </div>
    </div>`}menuMore(t){const e=this.game,n=e.audio.muted,i=jc[Math.floor((t.playTime||0)/50)%jc.length],r=performance.now()-e.restartArmedAt<4e3;return`<div class="more-grid">
      <button class="more-btn" data-action="resume">${Bt("arrow")}<span>Wróć do gry<small>Zamknij menu i wróć na wyspę</small></span></button>
      <button class="more-btn" data-action="save">${Bt("check")}<span>Zapisz grę<small>Zapis lokalny w tej przeglądarce</small></span></button>
      <button class="more-btn" data-action="help">${Bt("interact")}<span>Sterowanie i pomoc<small>Dotyk, klawiatura, mysz i pad</small></span></button>
      <button class="more-btn" data-action="sound">${Bt(n?"soundOff":"soundOn")}<span>Dźwięk: ${n?"wyłączony":"włączony"}<small>Muzyka, morze i efekty dźwiękowe</small></span></button>
      <button class="more-btn danger" data-action="restart">${Bt(r?"shield":"close")}<span>${r?"Kliknij ponownie, aby potwierdzić":"Nowa gra"}<small>${r?"Cały dotychczasowy postęp zostanie utracony":"Rozpoczyna wyspę od początku (z potwierdzeniem)"}</small></span></button>
    </div>
    <div class="help-note" style="margin-top:12px"><b>Wskazówka:</b> ${this.esc(i)}</div>
    <div class="credits">WYSPA ŚWIT · oryginalna gra przeglądarkowa<br>
      Three.js · proceduralna grafika, modele i dźwięk · zero zewnętrznych assetów<br>
      Postęp zapisuje się automatycznie po ważnych wydarzeniach, przy odpoczynku i co kilkanaście sekund.</div>`}onMenuClick(t){const e=this.game,n=t.target.closest("[data-action]");if(n){const l=n.getAttribute("data-action");l==="resume"?this.closeMenu():l==="save"?(e.saveGame(!0),this.renderMenu(!0)):l==="help"?this.openHelp():l==="sound"?(e.toggleSound(),this.renderMenu(!0)):l==="restart"&&(e.requestRestart(),this.renderMenu(!0));return}const i=t.target.closest("[data-equip]");if(i){e.equipWeapon(i.getAttribute("data-equip")),this.renderMenu(!0);return}const r=t.target.closest("[data-use]");if(r){e.useItem(r.getAttribute("data-use")),this.renderMenu(!0);return}const a=t.target.closest("[data-craft]");if(a){e.craft(a.getAttribute("data-craft")),this.renderMenu(!0);return}const o=t.target.closest("[data-skill]");if(o){e.upgradeSkill(o.getAttribute("data-skill")),this.renderMenu(!0);return}}closeMenu(){const t=this.game;this.el.menuOverlay.classList.add("hidden"),t.modal==="menu"&&(t.modal=null),t.audio.play("uiClose"),this.syncChrome()}openHelp(){const t=this.game,e=t.modal==="menu";this.helpFromTitle=t.modal==="title"||!this.hudShown&&!e,e&&this.el.menuOverlay.classList.add("hidden"),t.modal="help",t.audio.play("uiOpen"),this.el.helpOverlay.classList.remove("hidden"),this.syncChrome()}closeHelp(){const t=this.game;this.el.helpOverlay.classList.add("hidden"),t.audio.play("uiClose"),this.helpFromTitle?(t.modal="title",this.el.title.classList.remove("hidden")):t.modal=null,this.syncChrome()}helpHTML(){const t=(e,n)=>`<div class="help-row"><span>${e}</span><span>${n}</span></div>`;return`<div class="help-cols three">
      <div class="help-col">
        <h4>${Bt("interact")} Dotyk</h4>
        ${t("Ruch","<kbd>Lewy drążek</kbd>")}
        ${t("Atak","Płomień (można przytrzymać)")}
        ${t("Unik","Przycisk ze strzałkami")}
        ${t("Interakcja","Ręka — świeci, gdy coś jest w zasięgu")}
        ${t("Leczenie","Serce")}
        ${t("Petarda","Bomba")}
        ${t("Kamera","Przeciągnij palcem po ekranie")}
      </div>
      <div class="help-col">
        <h4>${Bt("attack")} Klawiatura i mysz</h4>
        ${t("Ruch","<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / strzałki")}
        ${t("Atak","<kbd>J</kbd> / <kbd>LPM</kbd>")}
        ${t("Unik","<kbd>Spacja</kbd>")}
        ${t("Interakcja","<kbd>E</kbd>")}
        ${t("Leczenie","<kbd>Q</kbd>")}
        ${t("Petarda","<kbd>R</kbd>")}
        ${t("Kamera","Przeciągnij myszą · <kbd>Z</kbd><kbd>X</kbd> · kółko = zoom")}
        ${t("Menu","<kbd>Tab</kbd> ekwipunek · <kbd>M</kbd> mapa · <kbd>Esc</kbd> pauza")}
      </div>
      <div class="help-col">
        <h4>${Bt("shield")} Pad</h4>
        ${t("Ruch","Lewy drążek")}
        ${t("Atak","<kbd>X</kbd> / <kbd>RT</kbd>")}
        ${t("Unik","<kbd>B</kbd> / <kbd>RB</kbd>")}
        ${t("Interakcja","<kbd>A</kbd>")}
        ${t("Leczenie","<kbd>Y</kbd>")}
        ${t("Petarda","<kbd>LB</kbd>")}
        ${t("Kamera","Prawy drążek")}
        ${t("Menu","<kbd>Start</kbd> pauza · <kbd>Back</kbd> mapa")}
      </div>
    </div>
    <div class="help-tip"><b>Wskazówka:</b> Prawie wszystko na wyspie można rozbić. Atakuj skrzynie, beczki, wraki aut, a nawet totemy — zdobędziesz surowce na broń i naprawę wież. Czerwony krąg na ziemi oznacza atak obszarowy: odejdź, zanim się zamknie.</div>`}openCampfire(t){const e=this.game,n=e.state;if(!n)return;this.campfireId=t.id,this.el.campTitle.textContent=t.name,this.el.campSub.textContent="Odpoczynek i podróż między ogniskami";const i=si.filter(a=>a.id!==t.id&&n.campfires[a.id]),r=i.length?i.map(a=>`<button class="camp-opt" data-camp="travel" data-id="${a.id}">
          <span class="item-ico">${Bt("camp")}</span>
          <span><b>${this.esc(a.name)}</b><small>${this.esc(rn(a.x,a.z)?.name||"Wyspa Świt")}</small></span>
          <span class="go">${Bt("arrow")}</span>
        </button>`).join(""):'<div class="help-note" style="margin:0">Nie odkryto jeszcze innych ognisk. Rozpal ognisko w terenie (2 drewna), aby móc do niego podróżować.</div>';this.el.campBody.innerHTML=`<div class="help-note"><b>Odpoczynek</b> przywraca pełne zdrowie i głód, zapisuje grę oraz odradza przeciwników na wyspie.</div>
      <div class="camp-list">
        <button class="camp-opt primary-opt" data-camp="rest" data-id="${t.id}">
          <span class="item-ico">${Bt("camp")}</span>
          <span><b>Odpocznij</b><small>Pełne zdrowie, zapis gry, odrodzenie wrogów</small></span>
          <span class="go">${Bt("arrow")}</span>
        </button>
      </div>
      <div class="sec-title">${Bt("map")} Podróż</div>
      <div class="camp-list">${r}</div>
      <div style="display:flex;justify-content:flex-end;margin-top:12px">
        <button class="btn ghost small" data-camp="close">Wróć</button>
      </div>`,e.modal="campfire",e.audio.play("uiOpen"),this.el.campOverlay.classList.remove("hidden"),this.syncChrome()}closeCampfire(){const t=this.game;this.el.campOverlay.classList.add("hidden"),t.modal==="campfire"&&(t.modal=null),t.audio.play("uiClose"),this.syncChrome()}openNote(t){const e=this.game;this.el.notePlace.textContent=t.place,this.el.noteTitle.textContent=t.title,this.el.noteText.textContent=t.text,e.modal="note",e.audio.play("uiOpen"),this.el.noteOverlay.classList.remove("hidden"),this.syncChrome()}closeNote(){const t=this.game;this.el.noteOverlay.classList.add("hidden"),t.modal==="note"&&(t.modal=null),t.audio.play("uiClose"),this.syncChrome()}openDialogue(t,e,n=null){const i=this.game;this.dialog={name:t,lines:Array.isArray(e)?e.slice():[e],idx:0,onDone:n},this.el.dlgName.textContent=t,this.el.dlgAvatar.textContent=t.trim().charAt(0).toUpperCase(),i.modal="dialogue",i.audio.play("uiOpen"),this.el.dialogue.classList.remove("hidden"),this.renderDialogue(),this.syncChrome()}renderDialogue(){const t=this.dialog;t&&(this.el.dlgText.textContent=t.lines[t.idx],this.el.dlgDots.innerHTML=t.lines.map((e,n)=>`<span class="dlg-dot${n===t.idx?" on":""}"></span>`).join(""),this.el.dlgNext.textContent=t.idx>=t.lines.length-1?"Zakończ":"Dalej")}advanceDialogue(){const t=this.dialog;if(!t)return;const e=this.game;if(e.audio.play("ui"),t.idx<t.lines.length-1){t.idx++,this.renderDialogue();return}this.el.dialogue.classList.add("hidden"),this.dialog=null,e.modal==="dialogue"&&(e.modal=null),this.syncChrome(),t.onDone&&t.onDone()}showDeath(t){const e=this.game;t&&(this.el.deathStats.textContent=t),e.modal="death",this.el.death.classList.remove("hidden"),this.syncChrome()}hideDeath(){this.el.death.classList.add("hidden")}showEnding(t){const e=this.game;this.el.endingStats.innerHTML=t.map(n=>`<div class="ending-stat"><b>${this.esc(n.v)}</b><span>${this.esc(n.k)}</span></div>`).join(""),e.modal="ending",this.el.ending.classList.remove("hidden"),this.syncChrome()}hideEnding(){this.el.ending.classList.add("hidden")}closeAllOverlays(){for(const t of[this.el.menuOverlay,this.el.campOverlay,this.el.noteOverlay,this.el.helpOverlay,this.el.death,this.el.ending])t.classList.add("hidden");this.el.dialogue.classList.add("hidden"),this.dialog=null,this.promptLabel=null,this.el.prompt.classList.add("hidden")}ensureBaseMap(){if(this.baseMap)return this.baseMap;const t=192,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),i=n.createImageData(t,t),r=i.data,a=new pt,o=$i;for(let c=0;c<t;c++){const h=((c+.5)/t*2-1)*o;for(let u=0;u<t;u++){const d=((u+.5)/t*2-1)*o,f=rt(d,h);let g,v,m;if(f<.34){const M=Math.min(1,Math.max(0,(.34-f)/3.2)),_=.5+.5*Math.sin(d*.11+h*.07);g=24+(1-M)*52+_*5,v=88+(1-M)*66+_*7,m=102+(1-M)*52+_*7}else{Jl(d,h,f,a);const M=.9+Math.min(.24,(f-.3)*.032);g=Math.min(255,a.r*255*1.08*M),v=Math.min(255,a.g*255*1.08*M),m=Math.min(255,a.b*255*1.08*M)}const p=(c*t+u)*4;r[p]=g,r[p+1]=v,r[p+2]=m,r[p+3]=255}}n.putImageData(i,0,0);const l=c=>(c+o)/(2*o)*t;n.lineCap="round",n.lineJoin="round";for(const c of this.pathSamples)n.beginPath(),c.samples.forEach((h,u)=>{const d=l(h.x),f=l(h.z);u===0?n.moveTo(d,f):n.lineTo(d,f)}),n.strokeStyle=c.kind==="asphalt"?"rgba(92,98,94,0.92)":c.kind==="sand"?"rgba(240,211,156,0.9)":"rgba(201,163,108,0.92)",n.lineWidth=Math.max(1.5,c.width/(2*o)*t*1.05),n.stroke();return this.baseMap=e,e}mapPos(t,e,n){const i=$i;return[(t+i)/(2*i)*n,(e+i)/(2*i)*n]}drawDot(t,e,n,i,r,a=!1){t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.fillStyle=r,t.fill(),a&&(t.lineWidth=1.6,t.strokeStyle="rgba(8,21,25,0.85)",t.stroke())}drawArrow(t,e,n,i,r,a){const o=Math.sin(i),l=Math.cos(i),c=-l,h=o;t.beginPath(),t.moveTo(e+o*r,n+l*r),t.lineTo(e-o*r*.62+c*r*.58,n-l*r*.62+h*r*.58),t.lineTo(e-o*r*.28,n-l*r*.28),t.lineTo(e-o*r*.62-c*r*.58,n-l*r*.62-h*r*.58),t.closePath(),t.fillStyle=a,t.fill(),t.lineWidth=Math.max(1.2,r*.16),t.strokeStyle="rgba(8,21,25,0.9)",t.stroke()}mapLabel(t,e,n,i,r=13,a="#fff3dc",o=800){t.font=`${o} ${r}px Manrope, system-ui, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=3.5,t.strokeStyle="rgba(6,18,22,0.82)",t.strokeText(e,n,i),t.fillStyle=a,t.fillText(e,n,i)}drawBigMap(){const t=document.getElementById("big-map"),e=this.game,n=e.state;if(!t||!n)return;const i=t.getContext("2d"),r=t.width;i.clearRect(0,0,r,r),i.imageSmoothingEnabled=!0,i.drawImage(this.ensureBaseMap(),0,0,r,r),i.textBaseline="middle";const a=e.world?.mapData?.buildings||[];for(const h of a){const[u,d]=this.mapPos(h.x,h.z,r),f=h.w/(2*$i)*r,g=h.d/(2*$i)*r;i.fillStyle="rgba(46,52,54,0.68)",i.fillRect(u-f/2,d-g/2,f,g),i.lineWidth=1.5,i.strokeStyle="rgba(255,236,200,0.45)",i.strokeRect(u-f/2,d-g/2,f,g)}if(e.world){const[h,u]=this.mapPos(fn.x,fn.z,r),d=fn.r/(2*$i)*r;i.beginPath(),i.arc(h,u,d,0,Math.PI*2),e.world.barrierActive?(i.fillStyle="rgba(255,150,70,0.2)",i.fill(),i.setLineDash([7,5]),i.lineWidth=2.2,i.strokeStyle="rgba(255,178,74,0.9)",i.stroke(),i.setLineDash([])):(i.lineWidth=2,i.strokeStyle="rgba(88,240,226,0.55)",i.stroke())}for(const h of si){const u=!!n.campfires[h.id],[d,f]=this.mapPos(h.x,h.z,r);this.drawDot(i,d,f,u?7:5,u?me.campOn:me.campOff,!0),u&&(i.beginPath(),i.arc(d,f,11.5,0,Math.PI*2),i.lineWidth=1.5,i.strokeStyle="rgba(255,154,74,0.45)",i.stroke())}if(e.world)for(const h of e.world.fishing){const[u,d]=this.mapPos(h.x,h.z,r);i.beginPath(),i.arc(u,d,6,0,Math.PI*2),i.lineWidth=2,i.strokeStyle=me.fishing,i.stroke()}if(n.quests.amberOffered&&!n.quests.amberDone&&e.world)for(const h of fo){const u=e.world.props.find(g=>g.kind==="amber"&&Math.abs(g.x-h.x)<.1&&Math.abs(g.z-h.z)<.1);if(u&&n.brokenProps[u.id])continue;const[d,f]=this.mapPos(h.x,h.z,r);i.save(),i.translate(d,f),i.rotate(Math.PI/4),i.fillStyle=me.amber,i.fillRect(-4.2,-4.2,8.4,8.4),i.lineWidth=1.4,i.strokeStyle="rgba(8,21,25,0.85)",i.strokeRect(-4.2,-4.2,8.4,8.4),i.restore()}for(const h of An){const u=!!n.towers[h.id],[d,f]=this.mapPos(h.x,h.z,r),g=u?me.towerOn:me.towerOff;i.beginPath(),i.arc(d,f,u?11:8.5,0,Math.PI*2),i.fillStyle=u?"rgba(88,240,226,0.22)":"rgba(255,178,74,0.14)",i.fill(),this.drawDot(i,d,f,6,g,!0),i.beginPath(),i.moveTo(d,f-14),i.lineTo(d,f-5),i.lineWidth=2.2,i.strokeStyle=g,i.stroke(),this.mapLabel(i,h.name,d,f+19,12.5,u?"#a8fff4":"#ffe1b5")}for(const h of Ye){if(n.notes[h.id])continue;const[u,d]=this.mapPos(h.x,h.z,r);i.save(),i.translate(u,d),i.rotate(Math.PI/4),i.fillStyle=me.note,i.fillRect(-4.6,-4.6,9.2,9.2),i.lineWidth=1.5,i.strokeStyle="rgba(8,21,25,0.85)",i.strokeRect(-4.6,-4.6,9.2,9.2),i.restore()}this.mapLabel(i,"ŚWIĄTYNIA ŚWITU",...this.mapPos(fn.x,fn.z+16,r),12.5,"#ffe9c4",800),this.mapLabel(i,"OCALALI",...this.mapPos(0,45.2,r).map((h,u)=>h+(u===1?-34:0)),12,"#ffe9c4",800),this.mapLabel(i,"RUINY PORTU",...this.mapPos(43,35,r),12,"#ffe9c4",800),this.mapLabel(i,"SOSNOWY LAS",...this.mapPos(-48,54,r),12,"#ffe9c4",800),this.mapLabel(i,"MGŁY BAGNA",...this.mapPos(-4,-62,r),12,"#ffe9c4",800),this.mapLabel(i,"PLAŻA ROZBITKÓW",...this.mapPos(4,78,r),12,"#ffe9c4",800);const o=e.enemies?.find(h=>h.isBoss&&!h.dead);if(o){const[h,u]=this.mapPos(o.x,o.z,r);this.drawDot(i,h,u,8,me.boss,!0),i.beginPath(),i.arc(h,u,13,0,Math.PI*2),i.lineWidth=1.8,i.strokeStyle="rgba(255,90,74,0.6)",i.stroke(),this.mapLabel(i,"NAMIESTNIK",h,u-21,12,"#ffb3a9")}const[l,c]=this.mapPos(e.player.x,e.player.z,r);i.beginPath(),i.arc(l,c,13,0,Math.PI*2),i.fillStyle="rgba(255,243,220,0.16)",i.fill(),this.drawArrow(i,l,c,e.player.facing,11,me.player),i.beginPath(),i.arc(r-34,34,18,0,Math.PI*2),i.fillStyle="rgba(8,21,25,0.65)",i.fill(),this.mapLabel(i,"N",r-34,35,16,"#ffd28a",800),i.lineWidth=3,i.strokeStyle="rgba(255,220,160,0.25)",i.strokeRect(1.5,1.5,r-3,r-3)}drawMinimap(t){if(this.minimapAcc+=t,this.minimapAcc<.1)return;this.minimapAcc=0;const e=this.game,n=e.state;if(!n||!e.player)return;const i=this.el.minimap,r=this.el.miniCtx,a=i.width,o=a/2,l=this.ensureBaseMap(),c=$i,h=l.width,u=84,d=e.player.x,f=e.player.z,g=d-u/2,v=f-u/2,m=a/u;r.save(),r.clearRect(0,0,a,a),r.beginPath(),r.arc(o,o,o-2,0,Math.PI*2),r.clip(),r.fillStyle="#12313a",r.fillRect(0,0,a,a);const p=Math.max(0,(g+c)/(2*c)*h),M=Math.max(0,(v+c)/(2*c)*h),_=Math.min(h,(g+u+c)/(2*c)*h),x=Math.min(h,(v+u+c)/(2*c)*h);if(_>p&&x>M){const C=p/h*2*c-c,w=M/h*2*c-c,b=_/h*2*c-c,R=x/h*2*c-c;r.imageSmoothingEnabled=!0,r.drawImage(l,p,M,_-p,x-M,(C-g)*m,(w-v)*m,(b-C)*m,(R-w)*m)}const T=(C,w)=>[o+(C-d)*m,o+(w-f)*m],E=(C,w,b,R,I=!1)=>{C<-b||w<-b||C>a+b||w>a+b||(r.beginPath(),r.arc(C,w,b,0,Math.PI*2),r.fillStyle=R,r.fill(),I&&(r.lineWidth=1.6,r.strokeStyle="rgba(8,21,25,0.85)",r.stroke()))},P=(C,w,b,R)=>{const I=C-o,F=w-o,G=Math.hypot(I,F),V=o-11;if(G<=V){E(C,w,b,R,!0);return}const W=V/G;r.beginPath(),r.arc(o+I*W,o+F*W,b*.8,0,Math.PI*2),r.globalAlpha=.75,r.fillStyle=R,r.fill(),r.globalAlpha=1,r.lineWidth=1.4,r.strokeStyle="rgba(8,21,25,0.8)",r.stroke()};if(e.world)for(const C of e.world.fishing){const[w,b]=T(C.x,C.z);Math.hypot(w-o,b-o)<o-8&&(r.beginPath(),r.arc(w,b,6.5,0,Math.PI*2),r.lineWidth=2.2,r.strokeStyle=me.fishing,r.stroke())}if(n.quests.amberOffered&&!n.quests.amberDone&&e.world)for(const C of fo){const w=e.world.props.find(I=>I.kind==="amber"&&Math.abs(I.x-C.x)<.1&&Math.abs(I.z-C.z)<.1);if(w&&n.brokenProps[w.id])continue;const[b,R]=T(C.x,C.z);Math.hypot(b-o,R-o)<o-10&&E(b,R,4.5,me.amber,!0)}for(const C of Ye){if(n.notes[C.id])continue;const[w,b]=T(C.x,C.z);Math.hypot(w-o,b-o)<o-10&&(r.save(),r.translate(w,b),r.rotate(Math.PI/4),r.fillStyle=me.note,r.fillRect(-4,-4,8,8),r.lineWidth=1.5,r.strokeStyle="rgba(8,21,25,0.85)",r.strokeRect(-4,-4,8,8),r.restore())}for(const C of si){const w=!!n.campfires[C.id],[b,R]=T(C.x,C.z);w?P(b,R,6.2,me.campOn):Math.hypot(b-o,R-o)<o-10&&E(b,R,4.2,me.campOff,!0)}for(const C of An){const[w,b]=T(C.x,C.z);P(w,b,6.6,n.towers[C.id]?me.towerOn:me.towerOff)}for(const C of e.enemies||[]){if(C.dead)continue;const[w,b]=T(C.x,C.z);Math.hypot(w-o,b-o)>o-8||(C.isBoss?(E(w,b,7.5,me.boss,!0),r.beginPath(),r.arc(w,b,12,0,Math.PI*2),r.lineWidth=2,r.strokeStyle="rgba(255,90,74,0.6)",r.stroke()):(C.aggro||Math.hypot(C.x-d,C.z-f)<22)&&E(w,b,C.def.scale>1.2?5:3.6,C.aggro?"#ff6b5e":"rgba(255,140,120,0.65)"))}r.beginPath(),r.arc(o,o,14,0,Math.PI*2),r.fillStyle="rgba(255,243,220,0.14)",r.fill(),this.drawArrow(r,o,o,e.player.facing,11,me.player),r.restore(),r.beginPath(),r.arc(o,o,o-3,0,Math.PI*2),r.lineWidth=3,r.strokeStyle="rgba(255,220,160,0.3)",r.stroke(),r.font="800 15px Manrope, system-ui, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillStyle="rgba(255,243,220,0.85)",r.fillText("N",o,17)}}class bg{constructor(){this.ctx=null,this.muted=!1,this.started=!1,this.nextNote=0,this.noteIndex=0,this.timer=null,this.intensity=0,this.musicTimer=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(t){try{this.ctx=new t}catch{return}this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.85,this.master.connect(this.ctx.destination),this.sfxBus=this.ctx.createGain(),this.sfxBus.gain.value=.62,this.sfxBus.connect(this.master),this.musicBus=this.ctx.createGain(),this.musicBus.gain.value=.3,this.musicBus.connect(this.master),this.ambBus=this.ctx.createGain(),this.ambBus.gain.value=.2,this.ambBus.connect(this.master),this.startAmbience(),this.startMusic(),this.ctx.resume().catch(()=>{})}}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.85,this.ctx.currentTime,.08)}noiseBuffer(t=1.2){const e=Math.floor(this.ctx.sampleRate*t),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);let r=0;for(let a=0;a<e;a++){const o=Math.random()*2-1;r=(r+.04*o)/1.04,i[a]=r*3.2+o*.18}return n}startAmbience(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuffer(4),e.loop=!0;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=480;const i=t.createGain();i.gain.value=.16;const r=t.createOscillator();r.frequency.value=.09;const a=t.createGain();a.gain.value=.09,r.connect(a).connect(i.gain),e.connect(n).connect(i).connect(this.ambBus),e.start(),r.start(),[110,164.81,220,277.18].forEach((l,c)=>{const h=t.createOscillator();h.type=c%2?"triangle":"sawtooth",h.frequency.value=l,h.detune.value=(c-1.5)*5;const u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=340+c*60,u.Q.value=.7;const d=t.createGain();d.gain.value=.055/(1+c*.28);const f=t.createOscillator();f.frequency.value=.05+c*.017;const g=t.createGain();g.gain.value=.022,f.connect(g).connect(d.gain),f.start(),h.connect(u).connect(d).connect(this.musicBus),h.start()})}startMusic(){const t=[0,3,5,7,10,12,15,12,10,7,5,3],e=[220,196,261.63,174.61];this.noteIndex=0,this.nextNote=this.ctx.currentTime+1.2;const n=()=>{if(this.ctx)for(;this.nextNote<this.ctx.currentTime+.8;){const i=Math.floor(this.noteIndex/6)%e.length,r=this.noteIndex%6,a=e[i],o=t[(this.noteIndex*5+i*2)%t.length];(r!==3||i%2===0)&&this.pluck(a*Math.pow(2,o/12),this.nextNote,.085+this.intensity*.025),this.noteIndex%12===0&&this.pluck(a*.5,this.nextNote,.11,2.4),this.nextNote+=.68-this.intensity*.08,this.noteIndex++}};this.timer=setInterval(n,180)}pluck(t,e,n=.1,i=1.4){const r=this.ctx,a=r.createOscillator(),o=r.createOscillator(),l=r.createGain(),c=r.createBiquadFilter();a.type="triangle",o.type="sine",a.frequency.value=t,o.frequency.value=t*2.002,c.type="lowpass",c.frequency.setValueAtTime(1800,e),c.frequency.exponentialRampToValueAtTime(420,e+i),l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(n,e+.015),l.gain.exponentialRampToValueAtTime(1e-4,e+i),a.connect(c),o.connect(c),c.connect(l).connect(this.musicBus),a.start(e),o.start(e),a.stop(e+i+.05),o.stop(e+i+.05)}tone(t,e,{type:n="sine",vol:i=.3,when:r=0,slide:a=null,attack:o=.005,bus:l=null}={}){if(!this.ctx)return;const c=this.ctx,h=c.currentTime+r,u=c.createOscillator(),d=c.createGain();u.type=n,u.frequency.setValueAtTime(t,h),a&&u.frequency.exponentialRampToValueAtTime(Math.max(20,a),h+e),d.gain.setValueAtTime(1e-4,h),d.gain.exponentialRampToValueAtTime(i,h+o),d.gain.exponentialRampToValueAtTime(1e-4,h+e),u.connect(d).connect(l||this.sfxBus),u.start(h),u.stop(h+e+.03)}noise(t,{freq:e=900,q:n=.8,vol:i=.35,type:r="bandpass",when:a=0,slide:o=null}={}){if(!this.ctx)return;const l=this.ctx,c=l.currentTime+a,h=l.createBufferSource();h.buffer=this.noiseBuffer(Math.max(.2,t+.1));const u=l.createBiquadFilter();u.type=r,u.frequency.setValueAtTime(e,c),o&&u.frequency.exponentialRampToValueAtTime(o,c+t),u.Q.value=n;const d=l.createGain();d.gain.setValueAtTime(i,c),d.gain.exponentialRampToValueAtTime(1e-4,c+t),h.connect(u).connect(d).connect(this.sfxBus),h.start(c),h.stop(c+t+.05)}play(t,e={}){if(!this.ctx||this.muted)return;const n=this.ctx;switch(n.state==="suspended"&&n.resume().catch(()=>{}),t){case"ui":this.tone(620,.06,{type:"triangle",vol:.12});break;case"uiOpen":this.tone(392,.1,{type:"triangle",vol:.13}),this.tone(587,.12,{type:"triangle",vol:.1,when:.05});break;case"uiClose":this.tone(440,.09,{type:"triangle",vol:.11,slide:300});break;case"swing":this.noise(.16,{freq:1500,slide:500,q:1.1,vol:.22+(e.power||0)*.1});break;case"hit":this.tone(150,.11,{type:"square",vol:.24,slide:62}),this.noise(.1,{freq:700,q:.6,vol:.3});break;case"break":this.noise(.3,{freq:950,slide:240,q:.5,vol:.42,type:"lowpass"}),this.tone(110,.22,{type:"sawtooth",vol:.16,slide:45});break;case"breakBig":this.noise(.55,{freq:500,slide:110,q:.4,vol:.55,type:"lowpass"}),this.tone(82,.45,{type:"sawtooth",vol:.25,slide:30});break;case"pickup":this.tone(880+(e.pitch||0)*70,.08,{type:"triangle",vol:.13,slide:1320+(e.pitch||0)*70});break;case"hurt":this.tone(220,.22,{type:"sawtooth",vol:.25,slide:88}),this.noise(.16,{freq:350,q:.7,vol:.2,type:"lowpass"});break;case"dodge":this.noise(.22,{freq:600,slide:1900,q:.9,vol:.22});break;case"heal":this.tone(523,.2,{type:"sine",vol:.18}),this.tone(659,.24,{type:"sine",vol:.15,when:.08}),this.tone(784,.3,{type:"sine",vol:.13,when:.16});break;case"levelup":[392,523.25,659.25,783.99,1046.5].forEach((i,r)=>this.tone(i,.42,{type:"triangle",vol:.2,when:r*.09})),this.noise(.7,{freq:3200,q:.5,vol:.06,when:.1});break;case"quest":[523.25,659.25,783.99].forEach((i,r)=>this.tone(i,.55,{type:"sine",vol:.16,when:r*.12}));break;case"explosion":this.noise(.65,{freq:380,slide:60,q:.4,vol:.65,type:"lowpass"}),this.tone(70,.5,{type:"sine",vol:.5,slide:28});break;case"zombie":this.tone(105+Math.random()*22,.55,{type:"sawtooth",vol:.1,slide:74,attack:.12}),this.noise(.5,{freq:240,q:1.7,vol:.09,type:"bandpass"});break;case"roar":this.tone(72,1.1,{type:"sawtooth",vol:.36,slide:42,attack:.1}),this.tone(108,1,{type:"square",vol:.16,slide:56,attack:.14}),this.noise(1,{freq:260,q:.7,vol:.3,type:"lowpass"});break;case"tower":[261.63,329.63,392,523.25,659.25].forEach((i,r)=>this.tone(i,1.2,{type:"triangle",vol:.18,when:r*.13})),this.noise(.9,{freq:1800,q:.4,vol:.08,when:.2});break;case"campfire":this.noise(.6,{freq:700,slide:1600,q:.5,vol:.24});break;case"hurtPlayer":this.tone(180,.25,{type:"square",vol:.22,slide:70}),this.noise(.18,{freq:420,q:.6,vol:.24,type:"lowpass"});break;case"barrier":this.tone(90,.5,{type:"sawtooth",vol:.22,slide:150}),this.tone(300,.4,{type:"sine",vol:.12,slide:180,when:.1});break;case"splash":this.noise(.35,{freq:1200,slide:600,q:.5,vol:.18});break;default:this.tone(500,.08,{type:"triangle",vol:.12})}}}const nl="wyspa_swit_muted_v1",va=2,wg=new L(0,1,0),il=s=>{const t=Math.max(0,Math.floor(s||0)),e=Math.floor(t/60);return`${String(e).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`},ji=(s,t)=>{let e=(s-t)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},_a=()=>new Promise(s=>requestAnimationFrame(()=>s())),Sg=[{x:2,z:27,r:13,count:5,types:["shambler","shambler","runner","shambler","runner"]},{x:46,z:16,r:13,count:7,types:["shambler","runner","spitter","brute","shambler","runner","spitter"]},{x:-44,z:37,r:11,count:6,types:["shambler","runner","brute","runner","shambler","spitter"]},{x:-15,z:-37,r:15,count:7,types:["shambler","spitter","brute","runner","shambler","spitter","brute"]},{x:9,z:65,r:11,count:4,types:["shambler","runner","spitter","shambler"]},{x:-12,z:8,r:11,count:3,types:["shambler","runner","shambler"]}],sl={chest_forest:{cloth:2,canned:1,wood:2},chest_beach:{cloth:2,apteczka:1,relic:1},chest_city:{electronics:2,scrap:3,crystal:1},chest_bog:{crystal:1,relic:1,cloth:1}},Eg={crate:11565637,barrel:11039811,fence:11039811,table:11039811,chair:11039811,mailbox:10134955,trash:7899019,sign:11565637,vending:6272708,tv:5333866,computer:5333866,car:7310744,grave:11182734,bush:8365391,mushroom:15181165,amber:16757310,crystal:8056031,totem:9071184,chest:14065994};class Tg{constructor(){this.audio=new bg;try{this.audio.muted=localStorage.getItem(nl)==="1"}catch{}this.input={joyX:0,joyY:0,joyActive:!1,touchAttack:!1},this.modal="loading",this.state=null,this.world=null,this.ui=null,this.scene=null,this.camera=null,this.renderer=null,this.playerModel=null,this.weaponMesh=null,this.enemies=[],this.projectiles=[],this.effects=[],this.telegraphs=[],this.particles=[],this.particleMats=new Map,this.orbMats=new Map,this.player={x:0,z:49.2,y:0,facing:Math.PI,radius:.42,walk:0,moving:!1,invuln:0,dodgeT:0,dodgeDur:.28,dodgeX:0,dodgeZ:0},this.stamina=100,this.staminaDelay=0,this.cam={yaw:0,pitch:.82,zoom:1,shake:0,tx:0,ty:0,tz:0,ready:!1},this.keys=new Set,this.pad=null,this.padPrev=[],this.padPrevModal=!1,this.dragId=null,this.dragMoved=0,this.dragX=0,this.dragY=0,this.dragButton=0,this.mouseAttackHeld=!1,this.lastPointerType="mouse",this.time=0,this.lastAttack=-10,this.attackAnim=0,this.attackDur=.3,this.swingDir=1,this.bombCd=0,this.healMsgCd=0,this.dodgeMsgCd=0,this.hungerWarned=!1,this.restartArmedAt=-99999,this.endTimer=-1,this.prompt=null,this.currentRegion=null,this.regionTarget=null,this.regionTimer=0,this.hudAcc=0,this.saveAcc=0,this.lastT=0,this.lowPower=!1,this._v=new L,this.onKeyDown=this.onKeyDown.bind(this),this.onKeyUp=this.onKeyUp.bind(this),this.onResize=this.onResize.bind(this),this.onBlur=this.onBlur.bind(this)}async boot(){this.canvas=document.getElementById("scene"),this.ui=new Mg(this),this.ui.setSoundIcon(this.audio.muted),this.ui.setLoadingText("Budzenie wyspy…");const t=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);this.lowPower=t||window.innerWidth<=820||(navigator.hardwareConcurrency||8)<=4,await _a();let e;try{e=new Ym({canvas:this.canvas,antialias:!this.lowPower,powerPreference:"high-performance"})}catch(i){throw this.ui.setLoadingText("Twoja przeglądarka nie obsługuje WebGL. Włącz akcelerację grafiki i odśwież stronę."),i}this.renderer=e,e.setPixelRatio(Math.min(window.devicePixelRatio||1,this.lowPower?1.5:2)),e.setSize(window.innerWidth,window.innerHeight,!1),e.shadowMap.enabled=!0,e.shadowMap.type=al,e.outputColorSpace=nn,e.toneMapping=cl,e.toneMappingExposure=1.06,this.scene=new _u,this.camera=new sn(50,window.innerWidth/Math.max(1,window.innerHeight),.1,620),this.camera.position.set(-2,17,66),this.camera.lookAt(4,3.5,42),this.ui.setLoadingText("Wznoszenie wyspy…"),await _a(),this.world=new de(this.scene,{lowPower:this.lowPower}),this.ui.setLoadingText("Strojenie światła…"),await _a(),this.setupSharedAssets(),this.setupPlayer(),this.setupTitleAmbient(),this.bindInput(),this.onResize(),window.addEventListener("resize",this.onResize),window.addEventListener("beforeunload",()=>{this.state&&this.state.hp>0&&this.saveGame(!1)}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state&&this.state.hp>0&&!this.modal&&this.saveGame(!1)}),this.updateCamera(.016),this.renderer.compile(this.scene,this.camera),this.renderer.render(this.scene,this.camera),this.ui.hideLoading(),this.modal="title",this.ui.showTitle(),this.ui.syncChrome(),this.lastT=performance.now();const n=i=>{this.frame(i),requestAnimationFrame(n)};requestAnimationFrame(n),window.__wyspa=this}setupSharedAssets(){this._particleGeo=new xt(.17,.17,.17),this._ringGeo=new cn(.8,1,44),this._orbGeo=new ke(1,0),this._bombGeo=new ke(.17,0),this._bombMat=new wn({color:2764851,roughness:.55,metalness:.35,flatShading:!0}),this._bombGlowGeo=new hs(.065,6,4),this._bombGlowMat=new ve({color:16757322}),this._hpQ=new $n,this._tmpQ=new $n,this._startPos={x:0,z:49.2,facing:Math.PI}}setupPlayer(){this.playerModel=ig(),this.scene.add(this.playerModel),this.playerModel.userData.weaponMount.rotation.set(-1.12,0,-.12),this.setWeaponMesh("kij"),this.player.x=this._startPos.x,this.player.z=this._startPos.z,this.player.facing=this._startPos.facing,this.playerModel.position.set(this.player.x,rt(this.player.x,this.player.z),this.player.z),this.playerModel.rotation.y=this.player.facing}setupTitleAmbient(){this.titleEnemies=[];for(const[t,e,n]of[["shambler",16,34],["runner",-8,30],["shambler",-3,25]]){const i=fa[t],r=Kc(t,i);r.position.set(e,rt(e,n),n),r.rotation.y=Math.random()*Math.PI*2,this.scene.add(r),this.titleEnemies.push({model:r,x:e,z:n,y:rt(e,n),def:i,type:t,t:Math.random()*5,dir:Math.random()<.5?1:-1})}}setWeaponMesh(t){const e=this.playerModel.userData.weaponMount;for(let n=e.children.length-1;n>=0;n--)e.remove(e.children[n]);this.weaponMesh=ng(t),e.add(this.weaponMesh)}defaultState(){return{v:va,level:1,xp:0,skillPoints:0,hp:100,hunger:100,weapon:"kij",weapons:{kij:!0},skills:{sila:0,kondycja:0,zwinnosc:0,zlomiarz:0},inv:{scrap:0,wood:0,cloth:0,electronics:0,herbs:0,mushroom:0,canned:0,fish:0,crystal:0,amber:0,relic:0,apteczka:0,grilled_fish:0,firecracker:0},quests:{stage:"q_talk",craftedAxe:!1,amberOffered:!1,amberFound:0,amberDone:!1,bossDefeated:!1},bonusHp:0,towers:{city:!1,forest:!1,bog:!1},campfires:{camp:!0,forest:!1,bog:!1,city:!1},notes:{},brokenProps:{},playTime:0,stats:{kills:0,broken:0,crafted:0,deaths:0},x:this._startPos.x,z:this._startPos.z,facing:this._startPos.facing,savedAt:0}}normalizeState(t){const e=this.defaultState(),n={...e,...t};n.v=va,n.inv={...e.inv,...t.inv||{}},n.weapons={...e.weapons,...t.weapons||{}},n.skills={...e.skills,...t.skills||{}},n.quests={...e.quests,...t.quests||{}},n.towers={...e.towers,...t.towers||{}},n.campfires={...e.campfires,...t.campfires||{}},n.stats={...e.stats,...t.stats||{}},n.notes={...t.notes||{}},n.brokenProps={...t.brokenProps||{}},n.level=Math.max(1,Math.floor(Number(n.level)||1)),n.xp=Math.max(0,Number(n.xp)||0),n.skillPoints=Math.max(0,Math.floor(Number(n.skillPoints)||0)),n.bonusHp=Math.max(0,Number(n.bonusHp)||0),n.playTime=Math.max(0,Number(n.playTime)||0),(!ii[n.weapon]||!n.weapons[n.weapon])&&(n.weapon="kij"),n.weapons.kij=!0;for(const i of Object.keys(n.inv))n.inv[i]=Math.max(0,Math.floor(Number(n.inv[i])||0));for(const i of Object.keys(n.skills))n.skills[i]=xe(Math.floor(Number(n.skills[i])||0),0,4);return wi[n.quests.stage]||(n.quests.stage="q_talk"),n.hp=xe(Number(n.hp)||1,1,100+22*n.skills.kondycja+n.bonusHp),n.hunger=xe(Number(n.hunger)||100,0,100),(!Number.isFinite(n.x)||!Number.isFinite(n.z))&&(n.x=e.x,n.z=e.z),n.x=xe(n.x,-92,92),n.z=xe(n.z,-92,92),n.facing=Number.isFinite(Number(n.facing))?Number(n.facing):e.facing,n}hasSave(){try{const t=localStorage.getItem(fr);if(!t)return!1;const e=JSON.parse(t);return!!(e&&typeof e=="object"&&Number(e.v)>=1)}catch{return!1}}saveGame(t=!1){const e=this.state;if(e){if(e.hp<=0){t&&this.ui.toast("Nie można zapisać podczas walki o życie","lock","red",2e3);return}e.v=va,e.x=this.player.x,e.z=this.player.z,e.facing=this.player.facing,e.savedAt=Date.now();try{localStorage.setItem(fr,JSON.stringify(e))}catch{t&&this.ui.toast("Nie udało się zapisać gry w tej przeglądarce","lock","red",2600);return}this.saveAcc=0,t&&(this.audio.play("pickup",{pitch:3}),this.ui.toast("Zapisano grę","check","green",2e3))}}applyWorldState(){const t=this.state,e=this.world;if(!t||!e)return;for(const i of e.props)t.brokenProps[i.id]?e.destroyProp(i):e.restoreProp(i);for(const i of e.campfires)e.setCampfireActive(i.id,!!t.campfires[i.id]);for(const i of e.towers){const r=!!t.towers[i.id];t.towers[i.id]=r,e.setTowerActive(i.id,r)}for(const i of e.notes)i.collected=!!t.notes[i.id],i.diamond.visible=!i.collected,i.halo.visible=!i.collected;for(const i of e.fishing)i.cooldown=0;An.every(i=>t.towers[i.id])?e.openBarrier(!0):(e.barrierActive=!0,e.barrierFade=0,e.barrierGroup&&(e.barrierGroup.visible=!0,e.barrierGroup.scale.set(1,1,1)),e.barrierUniforms&&(e.barrierUniforms.uOpacity.value=1))}resetTransient(){if(this.stamina=this.maxStamina(),this.staminaDelay=0,this.lastAttack=-10,this.attackAnim=0,this.bombCd=0,this.endTimer=-1,this.player.invuln=0,this.player.dodgeT=0,this.player.moving=!1,this.player.walk=0,this.prompt=null,this.ui.setPrompt(null),this.clearProjectiles(),this.clearEffects(),this.ui.clearFloaters(),this.hungerWarned=!1,this.saveAcc=0,this.hudAcc=0,this.cam.shake=0,this.cam.ready=!1,this.clearEnemies(),this.dodgeMsgCd=0,this.titleEnemies){for(const t of this.titleEnemies)this.scene.remove(t.model);this.titleEnemies=null}}startNewGame(){if(!this.world)return;this.audio.init(),this.audio.ctx&&this.audio.setMuted(this.audio.muted),this.ui.closeAllOverlays(),this.ui.hideDeath(),this.ui.hideEnding(),this.modal=null,this.state=this.defaultState(),this.resetTransient(),this.applyWorldState(),this.player.x=this.state.x,this.player.z=this.state.z,this.player.facing=this.state.facing,this.cam.yaw=0,this.cam.pitch=.82,this.cam.zoom=1,this.cam.tx=this.player.x,this.cam.tz=this.player.z,this.cam.ty=rt(this.player.x,this.player.z)+1.4,this.audio.intensity=.08,this.ui.hideTitle(),this.ui.showHUD(),this.ui.syncChrome(),this.spawnEnemies(),this.setWeaponMesh(this.state.weapon),this.hudAcc=1,this.saveGame(!1);const t=rn(this.player.x,this.player.z);this.currentRegion=t?t.id:null,this.ui.showBanner(t),this.ui.toast("Nowe zadanie: Przebudzenie","quest","quest",3400),this.ui.toast(this.ui.isTouch?"Drążek – ruch, płomień – atak. Porozmawiaj z Barnabą przy ognisku.":"WASD – ruch, J – atak. Porozmawiaj z Barnabą przy ognisku.","interact","",5200)}continueGame(){if(!this.world)return;let t;try{const o=localStorage.getItem(fr);if(!o){this.startNewGame();return}t=JSON.parse(o)}catch{this.startNewGame();return}this.audio.init(),this.audio.ctx&&this.audio.setMuted(this.audio.muted),this.ui.closeAllOverlays(),this.ui.hideDeath(),this.ui.hideEnding(),this.modal=null,this.state=this.normalizeState(t);const e=this.state,n=e.quests,i=An.every(o=>e.towers[o.id]);e.weapons.topor&&(n.craftedAxe=!0),n.bossDefeated?n.stage="q_done":i&&(n.stage==="q_gather"||n.stage==="q_towers")?n.stage="q_boss":n.craftedAxe&&n.stage==="q_gather"&&(n.stage="q_towers");const r=this.world.props.filter(o=>o.kind==="amber"&&e.brokenProps[o.id]).length;n.amberFound=Math.max(n.amberFound||0,r),this.resetTransient(),this.applyWorldState(),this.player.x=e.x,this.player.z=e.z,this.player.facing=e.facing,this.world.blocked(this.player.x,this.player.z,this.player.radius)&&(this.player.x=this._startPos.x,this.player.z=this._startPos.z,this.player.facing=this._startPos.facing),this.cam.yaw=0,this.cam.pitch=.82,this.cam.zoom=1,this.cam.tx=this.player.x,this.cam.tz=this.player.z,this.cam.ty=rt(this.player.x,this.player.z)+1.4,this.audio.intensity=.08,this.ui.hideTitle(),this.ui.showHUD(),this.ui.syncChrome(),this.spawnEnemies(),this.setWeaponMesh(e.weapon),this.hudAcc=1,this.saveAcc=0;const a=rn(this.player.x,this.player.z);this.currentRegion=a?a.id:null,this.ui.showBanner(a),this.ui.toast("Wczytano zapis gry","check","green",2200)}bindInput(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur);const t=this.canvas;t.addEventListener("contextmenu",n=>n.preventDefault()),t.addEventListener("pointerdown",n=>{if(!(n.pointerType==="mouse"&&n.button!==0)&&this.dragId===null){this.dragId=n.pointerId,this.dragMoved=0,this.dragX=n.clientX,this.dragY=n.clientY,this.dragButton=n.button,this.lastPointerType=n.pointerType;try{t.setPointerCapture(n.pointerId)}catch{}n.pointerType==="mouse"&&n.button===0&&(this.mouseAttackHeld=!0)}}),t.addEventListener("pointermove",n=>{if(n.pointerId!==this.dragId)return;const i=n.clientX-this.dragX,r=n.clientY-this.dragY;this.dragX=n.clientX,this.dragY=n.clientY,this.dragMoved+=Math.abs(i)+Math.abs(r),this.dragMoved>5&&this.state&&!this.modal&&(this.cam.yaw-=i*.0055,this.cam.pitch=xe(this.cam.pitch+r*.004,.34,1.28))});const e=n=>{if(n.pointerId===this.dragId){this.dragId=null,this.mouseAttackHeld=!1;try{t.releasePointerCapture(n.pointerId)}catch{}}};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("lostpointercapture",n=>{n.pointerId===this.dragId&&(this.dragId=null,this.mouseAttackHeld=!1)}),t.addEventListener("wheel",n=>{n.preventDefault(),this.cam.zoom=xe(this.cam.zoom+n.deltaY*.0011,.62,1.65)},{passive:!1})}onBlur(){this.keys.clear(),this.input.touchAttack=!1,this.mouseAttackHeld=!1,this.dragId=null}onResize(){if(!this.renderer||!this.camera)return;const t=window.innerWidth,e=Math.max(1,window.innerHeight);this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}onKeyDown(t){const e=t.code,n=t.target&&t.target.tagName||"";if(n==="INPUT"||n==="TEXTAREA"||(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&t.preventDefault(),t.repeat&&["Tab","KeyM","Escape","KeyE","KeyQ","KeyR","Space","Enter"].includes(e)))return;this.keys.add(e);const i=this.ui;if(e==="Escape"){switch(this.modal){case"menu":i.closeMenu();break;case"campfire":i.closeCampfire();break;case"note":i.closeNote();break;case"help":i.closeHelp();break;case"dialogue":i.advanceDialogue();break;case null:case void 0:this.state&&this.openMenu("more");break}return}if(this.modal==="dialogue"){(e==="KeyE"||e==="Space"||e==="Enter")&&i.advanceDialogue();return}if(this.modal==="title"){e==="Enter"&&(this.hasSave()?this.continueGame():this.startNewGame());return}if(e==="Tab"){this.modal==="menu"?i.closeMenu():!this.modal&&this.state&&this.openMenu("eq");return}if(e==="KeyM"){this.modal==="menu"?i.closeMenu():!this.modal&&this.state&&this.openMenu("map");return}if(!this.modal&&this.state)switch(e){case"KeyE":this.doInteract();break;case"KeyQ":this.tryHeal();break;case"KeyR":this.tryBomb();break;case"KeyJ":this.tryAttack();break;case"Space":this.tryDodge();break}}onKeyUp(t){this.keys.delete(t.code)}pollGamepad(t){const e=navigator.getGamepads?navigator.getGamepads():[];let n=null;for(const d of e)if(d&&d.connected){n=d;break}if(!n){this.pad=null,this.padPrev=[];return}const i=d=>Math.abs(d)<.22?0:(d-Math.sign(d)*.22)/.78,r=n.axes,a=i(r[0]||0),o=i(r[1]||0),l=i(r[2]||0),c=i(r[3]||0),h=d=>!!(n.buttons[d]&&n.buttons[d].pressed),u=d=>h(d)&&!this.padPrev[d];this.state&&!this.modal&&this.state.hp>0?(u(0)&&this.doInteract(),(u(1)||u(5))&&this.tryDodge(),(u(2)||u(7)||h(7))&&this.tryAttack(),u(3)&&this.tryHeal(),u(4)&&this.tryBomb(),u(9)&&this.openMenu("more"),u(8)&&this.openMenu("map"),(l||c)&&(this.cam.yaw-=l*2.4*t,this.cam.pitch=xe(this.cam.pitch+c*1.7*t,.34,1.28))):this.state&&this.modal&&((u(9)||u(1))&&(this.modal==="menu"?this.ui.closeMenu():this.modal==="campfire"?this.ui.closeCampfire():this.modal==="note"?this.ui.closeNote():this.modal==="help"?this.ui.closeHelp():this.modal==="dialogue"&&this.ui.advanceDialogue()),u(0)&&this.modal==="dialogue"&&this.ui.advanceDialogue());for(let d=0;d<n.buttons.length;d++)this.padPrev[d]=h(d);this.pad={lx:a,ly:o,rx:l,ry:c}}getMoveAxes(){let t=0,e=0;const n=this.keys;(n.has("KeyW")||n.has("ArrowUp"))&&(e+=1),(n.has("KeyS")||n.has("ArrowDown"))&&(e-=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(t-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(t+=1),this.input.joyActive&&(t+=this.input.joyX,e+=this.input.joyY),this.pad&&(t+=this.pad.lx,e+=-this.pad.ly);const i=Math.hypot(t,e);return i>1&&(t/=i,e/=i),{mx:t,my:e,len:Math.min(1,i)}}frame(t){const e=Math.min(.05,Math.max(.001,(t-this.lastT)/1e3));this.lastT=t,this.time+=e;try{this.update(e),this.renderer.render(this.scene,this.camera)}catch(n){this._errLogged||(this._errLogged=!0,console.error("WYSPA ŚWIT — błąd klatki:",n))}}update(t){this.pollGamepad(t);const e=this.state,n=!!e&&!this.modal&&e.hp>0;if(n&&((this.keys.has("KeyJ")||this.input.touchAttack||this.mouseAttackHeld&&this.dragMoved<8)&&this.tryAttack(),this.keys.has("KeyZ")&&(this.cam.yaw+=1.9*t),this.keys.has("KeyX")&&(this.cam.yaw-=1.9*t)),e){if(n){e.playTime+=t,this.updatePlayer(t),this.updateEnemies(t),this.updateProjectiles(t),this.updateTimers(t),this.updateRegion(t),this.updateEffects(t);for(const a of this.world.fishing)a.cooldown>0&&(a.cooldown-=t);this.modal?this.ui.setPrompt(null):this.updateInteractions();const r=this.enemies.some(a=>!a.dead&&a.aggro)?this.enemies.some(a=>a.isBoss&&!a.dead&&a.aggro)?1:.55:.08;this.audio.intensity+=(r-this.audio.intensity)*Math.min(1,t*2.5)}else this.updateEffects(t*.35),this.ui.setPrompt(null);this.world.update(t,this.player.x,this.player.z)}else this.updateEffects(t),this.world.update(t,this.player.x,this.player.z),this.updateTitleEnemies(t);if(this.updateCamera(t),this.updatePlayerVisual(t),this.ui.updateFloaters(t,this.camera),e&&this.ui.hudShown&&(this.hudAcc+=t,this.hudAcc>=.06)){this.hudAcc=0,this.ui.updateHUD(),this.ui.updateQuestCard();const i=this.enemies.find(r=>r.isBoss&&!r.dead);this.ui.updateBossBar(i),this.ui.drawMinimap(t)}}updateTitleEnemies(t){if(this.titleEnemies)for(const e of this.titleEnemies){e.t+=t;const n=e.x+Math.cos(e.t*.22)*2.4*e.dir,i=e.z+Math.sin(e.t*.17)*2,r=rt(n,i);r>.5&&(e.model.position.set(n,r,i),e.model.rotation.y=Math.atan2(Math.cos(e.t*.22)*e.dir,Math.cos(e.t*.17)*.8));const a=e.model.userData;a.bodyGroup.position.y=Math.abs(Math.sin(e.t*3.2))*.06,a.hp.visible=!1}}updateCamera(t){const e=this.camera;if(!e)return;if(!this.state||this.modal==="title"){const T=this.time*.055+.5,E=-2+Math.sin(T)*36,P=33+Math.cos(T)*36;e.position.set(E,17.5+Math.sin(T*1.7)*1.4,P),e.lookAt(5.5,3.2,43);return}const n=this.player,i=rt(n.x,n.z)+1.45;this.cam.ready||(this.cam.tx=n.x,this.cam.ty=i,this.cam.tz=n.z,this.cam.ready=!0);const r=1-Math.exp(-t*9);this.cam.tx+=(n.x-this.cam.tx)*r,this.cam.ty+=(i-this.cam.ty)*r,this.cam.tz+=(n.z-this.cam.tz)*r;let a=0,o=0,l=0;if(this.cam.shake>0){this.cam.shake=Math.max(0,this.cam.shake-t*2.2);const T=this.cam.shake*this.cam.shake*.55;a=(Math.random()-.5)*T,o=(Math.random()-.5)*T,l=(Math.random()-.5)*T}const c=e.aspect||1,u=(c<.75?16.5:c<1.05?15:13.2)*this.cam.zoom,d=Math.cos(this.cam.pitch),f=Math.sin(this.cam.pitch),g=Math.sin(this.cam.yaw)*d*u,v=Math.cos(this.cam.yaw)*d*u,m=f*u;let p=this.cam.tx+g+a,M=this.cam.ty+m+o,_=this.cam.tz+v+l;const x=rt(p,_)+1;M<x&&(M=x),e.position.set(p,M,_),e.lookAt(this.cam.tx+a*.4,this.cam.ty+.1,this.cam.tz+l*.4)}readMoveDir(){const{mx:t,my:e,len:n}=this.getMoveAxes();if(n<.04)return null;const i=this.cam.yaw,r=-Math.sin(i),a=-Math.cos(i),o=Math.cos(i),l=-Math.sin(i);let c=r*e+o*t,h=a*e+l*t;const u=Math.hypot(c,h)||1;return c/=u,h/=u,{dx:c,dz:h,mag:Math.min(1,n)}}updatePlayer(t){const e=this.state,n=this.player;n.invuln>0&&(n.invuln=Math.max(0,n.invuln-t));const i=this.readMoveDir();if(n.moving=!1,n.dodgeT>0){n.dodgeT=Math.max(0,n.dodgeT-t);const r=14.5*(n.dodgeT>0?1:0),a=this.world.tryMove(n.x,n.z,n.dodgeX*r*t,n.dodgeZ*r*t,n.radius);n.x=a.x,n.z=a.z,n.facing=Math.atan2(n.dodgeX,n.dodgeZ),n.moving=!0,Math.random()<t*22&&this.spawnBurst(n.x-n.dodgeX*.3,rt(n.x,n.z)+.25,n.z-n.dodgeZ*.3,15260864,1,1.3);return}if(i){let r=5.3;this.attackAnim>0&&(r*=.52),e.hunger<=0&&(r*=.86);const a=this.world.tryMove(n.x,n.z,i.dx*r*i.mag*t,i.dz*r*i.mag*t,n.radius);n.x=a.x,n.z=a.z,n.moving=!0;const o=Math.atan2(i.dx,i.dz),l=ji(o,n.facing);n.facing+=l*Math.min(1,t*14)}n.y=rt(n.x,n.z)}updatePlayerVisual(t){if(!this.playerModel)return;const e=this.player,n=this.playerModel.userData,i=rt(e.x,e.z);e.y=i,this.playerModel.position.set(e.x,i,e.z),this.playerModel.rotation.y=e.facing;const r=e.moving&&this.state&&!this.modal;r&&(e.walk+=t*(e.dodgeT>0?17:9.5));const a=Math.sin(e.walk),o=Math.cos(e.walk),l=r?.62:0;if(n.legL.rotation.x+=(a*l-n.legL.rotation.x)*Math.min(1,t*16),n.legR.rotation.x+=(-a*l-n.legR.rotation.x)*Math.min(1,t*16),n.visual.position.y=r?Math.abs(o)*.055:Math.sin(this.time*1.8)*.015,n.armL.rotation.x+=(.15-a*l*.75-n.armL.rotation.x)*Math.min(1,t*14),n.visual.rotation.z+=((e.dodgeT>0?.22:0)-n.visual.rotation.z)*Math.min(1,t*14),this.attackAnim>0){this.attackAnim=Math.max(0,this.attackAnim-t/Math.max(.1,this.attackDur));const h=1-this.attackAnim;let u;h<.28?u=-.35-h/.28*2.05:u=-2.4+(h-.28)/.72*2.25,n.armR.rotation.x=u,n.armR.rotation.z=.14+this.swingDir*Math.sin(h*Math.PI)*.32,n.visual.rotation.y=this.swingDir*Math.sin(h*Math.PI)*.3}else n.armR.rotation.x+=(-.35-n.armR.rotation.x)*Math.min(1,t*10),n.armR.rotation.z+=(.14-n.armR.rotation.z)*Math.min(1,t*10),n.visual.rotation.y+=(0-n.visual.rotation.y)*Math.min(1,t*10);const c=e.invuln>0&&e.dodgeT<=0&&this.state&&!this.modal;n.visual.visible=!c||Math.sin(this.time*46)>-.4}updateTimers(t){const e=this.state;if(this.player,this.bombCd=Math.max(0,this.bombCd-t),this.healMsgCd=Math.max(0,this.healMsgCd-t),this.dodgeMsgCd=Math.max(0,this.dodgeMsgCd-t),this.staminaDelay>0?this.staminaDelay-=t:this.stamina=Math.min(this.maxStamina(),this.stamina+17*t),e.hunger=Math.max(0,e.hunger-t*.12),e.hunger<20&&!this.hungerWarned?(this.hungerWarned=!0,this.ui.toast("Jesteś głodna. Zjedz coś z ekwipunku (Q).","canned","red",3200)):e.hunger>32&&(this.hungerWarned=!1),e.hunger<=0&&(e.hp-=t*1.3,e.hp<=0)){e.hp=0,this.die();return}e.hp>this.maxHp()&&(e.hp=this.maxHp()),this.saveAcc+=t,this.saveAcc>=12&&this.saveGame(!1),this.endTimer>=0&&(this.endTimer-=t,this.endTimer<=0&&(this.endTimer=-1,this.triggerEnding()))}updateRegion(t){const e=rn(this.player.x,this.player.z);e&&(this.currentRegion?e.id!==this.currentRegion&&(this.currentRegion=e.id,this.regionTarget=e,this.regionTimer=.5):(this.currentRegion=e.id,this.regionTarget=e,this.regionTimer=.8),this.regionTimer>0&&(this.regionTimer-=t,this.regionTimer<=0&&this.regionTarget&&(this.ui.showBanner(this.regionTarget),this.regionTarget=null)))}maxHp(){const t=this.state;return t?100+22*(t.skills.kondycja||0)+(t.bonusHp||0):100}maxStamina(){const t=this.state;return t?100+16*(t.skills.zwinnosc||0):100}addXp(t,e=null){const n=this.state;if(!(!n||!t))for(n.xp+=t,e&&this.ui.addFloater(e,`+${t} XP`,"xp");n.xp>=po(n.level);)n.xp-=po(n.level),n.level+=1,n.skillPoints=(n.skillPoints||0)+1,n.hp=Math.min(this.maxHp(),n.hp+35),this.audio.play("levelup"),this.ui.toast(`Poziom ${n.level}! Masz nowy punkt umiejętności.`,"star","quest",3600),this.ui.addFloater({x:this.player.x,y:rt(this.player.x,this.player.z)+2.5,z:this.player.z},"NOWY POZIOM","big"),this.spawnRing(this.player.x,this.player.z,16765276,.4,2.4,.6)}advanceQuest(t){const e=this.state;!e||!wi[t]||e.quests.stage===t||(e.quests.stage=t,this.audio.play("quest"),this.ui.toast(`Nowe zadanie: ${wi[t].title}`,"quest","quest",3600),this.saveGame(!1))}syncQuestProgress(){const t=this.state;if(!t)return;const e=t.quests;e.stage==="q_gather"&&e.craftedAxe&&this.advanceQuest("q_towers"),e.stage==="q_towers"&&An.every(n=>t.towers[n.id])&&this.advanceQuest("q_boss")}canCraft(t){const e=this.state;if(!e||!t)return!1;const n=mo(t);return t.type==="weapon"&&e.weapons[n]?!1:Object.entries(t.need).every(([i,r])=>(e.inv[i]||0)>=r)}craft(t){const e=this.state;if(!e||this.modal==="title")return;const n=Yl.find(r=>r.id===t);if(!n)return;const i=mo(n);if(!(n.type==="weapon"&&e.weapons[i])){if(!this.canCraft(n)){this.audio.play("uiClose"),this.ui.toast("Brakuje surowców do wytworzenia tego przedmiotu","lock","red",2e3);return}for(const[r,a]of Object.entries(n.need))e.inv[r]-=a;e.stats.crafted=(e.stats.crafted||0)+1,n.type==="weapon"?(e.weapons[i]=!0,e.weapon=i,this.setWeaponMesh(i),i==="topor"&&(e.quests.craftedAxe=!0),this.audio.play("quest"),this.ui.toast(`Wytworzono i założono: ${n.name}`,i,"quest",2800),this.addXp(15)):(e.inv[i]=(e.inv[i]||0)+1,this.audio.play("pickup",{pitch:2}),this.ui.toast(`Wytworzono: ${n.name}`,i,"teal",2400),this.addXp(8)),this.syncQuestProgress(),this.saveGame(!1)}}equipWeapon(t){const e=this.state;!e||!e.weapons[t]||!ii[t]||e.weapon===t||(e.weapon=t,this.setWeaponMesh(t),this.audio.play("ui"),this.ui.toast(`Założono: ${ii[t].name}`,t,"teal",1800),this.saveGame(!1))}upgradeSkill(t){const e=this.state;if(!e)return;const n=Zl.find(r=>r.id===t);if(!n)return;const i=e.skills[t]||0;(e.skillPoints||0)<=0||i>=n.max||(e.skills[t]=i+1,e.skillPoints-=1,t==="kondycja"&&(e.hp=Math.min(this.maxHp(),e.hp+22)),t==="zwinnosc"&&(this.stamina=Math.min(this.maxStamina(),this.stamina+16)),this.audio.play("quest"),this.ui.toast(`${n.name}: poziom ${i+1}`,"star","teal",2200),this.saveGame(!1))}useItem(t){const e=this.state,n=ei[t];if(!e||!n||(e.inv[t]||0)<=0)return!1;const i=n.heal||0,r=n.hunger||0;if((!i||e.hp>=this.maxHp()-.5)&&(!r||e.hunger>=99.5))return this.healMsgCd<=0&&(this.healMsgCd=1.2,this.ui.toast("Nie potrzebujesz tego teraz","check","",1600)),!1;e.inv[t]-=1;const a=e.hp;i&&(e.hp=Math.min(this.maxHp(),e.hp+i)),r&&(e.hunger=Math.min(100,e.hunger+r));const o=Math.round(e.hp-a);return o>0&&this.ui.addFloater({x:this.player.x,y:rt(this.player.x,this.player.z)+2.1,z:this.player.z},`+${o}`,"heal"),this.audio.play("heal"),this.ui.toast(`Użyto: ${n.name}`,t,"green",1800),this.saveAcc=Math.max(this.saveAcc,10),!0}tryHeal(){const t=this.state;if(!t||this.modal)return;const e=Mr.find(n=>(t.inv[n]||0)>0);if(!e){this.healMsgCd<=0&&(this.healMsgCd=1.4,this.audio.play("uiClose"),this.ui.toast("Brak apteczek i jedzenia. Szukaj konserw albo wytwórz apteczkę.","apteczka","red",2400));return}!this.useItem(e)&&this.healMsgCd>0&&this.audio.play("uiClose")}tryAttack(){const t=this.state,e=this.player;if(!t||this.modal||t.hp<=0||e.dodgeT>.06)return;const n=ii[t.weapon]||ii.kij;if(this.time-this.lastAttack<n.cd||this.attackAnim>.05)return;this.lastAttack=this.time,this.attackDur=xe(n.cd*.86,.24,.42),this.attackAnim=1,this.swingDir=this.swingDir===1?-1:1,this.audio.play("swing",{power:.25+n.tier*.18});let i=null,r=1/0;for(const c of this.enemies){if(c.dead)continue;const h=c.x-e.x,u=c.z-e.z,d=Math.hypot(h,u);if(d>n.range+2.4||d>=r)continue;Math.abs(ji(Math.atan2(h,u),e.facing))<=1.25&&(i=c,r=d)}i&&(e.facing=Math.atan2(i.x-e.x,i.z-e.z));const a=n.arc*.5+.1,o=1+.12*(t.skills.sila||0);let l=0;for(const c of this.enemies){if(c.dead)continue;const h=c.x-e.x,u=c.z-e.z,d=Math.hypot(h,u);if(d-c.radius>n.range)continue;const f=Math.abs(ji(Math.atan2(h,u),e.facing));if(d>.95&&f>a+c.radius/Math.max(.6,d))continue;const g=Math.random()<.08;let v=n.dmg*o*(.92+Math.random()*.16);g&&(v*=1.5),v=Math.max(1,Math.round(v)),this.damageEnemy(c,v,{crit:g,stun:n.stun||0}),l++}for(const c of this.world.props){if(!c.alive)continue;const h=c.x-e.x,u=c.z-e.z,d=Math.hypot(h,u);if(d-c.radius>n.range)continue;const f=Math.abs(ji(Math.atan2(h,u),e.facing));if(d>1&&f>a+c.radius/Math.max(.6,d))continue;let g=Math.max(1,Math.round(n.dmg*(.92+Math.random()*.16)));this.damageProp(c,g,{}),l++}l||(this.attackAnim=Math.min(1,this.attackAnim))}damageEnemy(t,e,n={}){if(!t||t.dead)return;t.hp-=e,t.aggro=!0,t.hitFlash=1;const i=t.y+1.55*t.def.scale+.25;if(this.ui.addFloater({x:t.x,y:i,z:t.z},String(e),n.crit?"big":"dmg"),this.audio.play("hit"),this.spawnBurst(t.x,t.y+1*t.def.scale,t.z,16757370,n.crit?5:2,2.6),n.stun){const r=t.isBoss?n.stun*.25:n.stun;r>(t.stunT||0)&&(t.stunT=r,t.windupKind==="slam"&&(t.telegraph&&(this.cancelTelegraph(t.telegraph),t.telegraph=null),t.windup=0,t.windupKind=null)),n.stun>0&&this.spawnBurst(t.x,t.y+1.1*t.def.scale,t.z,8060914,3,3.2)}if(!t.isBoss&&!t.dead){const r=t.x-this.player.x,a=t.z-this.player.z,o=Math.hypot(r,a)||1,l=this.world.tryMove(t.x,t.z,r/o*.22,a/o*.22,t.radius*.8);t.x=l.x,t.z=l.z}t.hp<=0&&this.killEnemy(t)}killEnemy(t){if(t.dead)return;t.dead=!0,t.hp=0,t.aggro=!1,t.deathT=0,t.windup=0,t.windupKind=null,t.telegraph&&(this.cancelTelegraph(t.telegraph),t.telegraph=null);const e=this.state;e.stats.kills=(e.stats.kills||0)+1,this.spawnBurst(t.x,t.y+.9*t.def.scale,t.z,t.def.color||8297575,t.isBoss?18:7,t.isBoss?7:4),this.audio.play(t.isBoss?"roar":"break"),this.rollLoot(t.def.loot,{x:t.x,y:t.y+1.2,z:t.z}),this.addXp(t.def.xp,{x:t.x,y:t.y+1.9*t.def.scale+.5,z:t.z}),this.cam.shake=Math.max(this.cam.shake,t.isBoss?.9:.14),t.isBoss&&this.onBossDefeated(t),this.saveAcc=Math.max(this.saveAcc,8)}onBossDefeated(){const t=this.state;if(!t||t.quests.bossDefeated)return;t.quests.bossDefeated=!0,t.quests.stage="q_done",this.audio.play("quest"),this.ui.toast("Namiestnik Świtu pokonany!","shield","quest",4200),this.ui.addFloater({x:this.player.x,y:rt(this.player.x,this.player.z)+2.6,z:this.player.z},"ZWYCIĘSTWO","big");const e=this.world.echoCrystal;e&&e.material&&(e.material.color.set(16770720),e.material.emissive.set(16761446),e.material.emissiveIntensity=1.6),this.saveGame(!1),this.endTimer=1.9}triggerEnding(){const t=this.state;if(!t)return;const e=Ye.filter(r=>t.notes[r.id]).length,n=t.quests.amberDone?3:Math.min(3,t.quests.amberFound||0),i=[{k:"Czas gry",v:il(t.playTime)},{k:"Poziom Mary",v:String(t.level)},{k:"Pokonani wrogowie",v:String(t.stats.kills||0)},{k:"Rozbite przedmioty",v:String(t.stats.broken||0)},{k:"Pamiętniki",v:`${e}/${Ye.length}`},{k:"Bursztyny",v:`${n}/3`}];this.audio.play("quest"),this.ui.showEnding(i)}closeEnding(){this.ui.hideEnding(),this.modal==="ending"&&(this.modal=null),this.ui.syncChrome(),this.saveGame(!1),this.ui.toast("Wyspa należy do ciebie. Odkrywaj dalej!","check","green",3200)}damageProp(t,e,n={}){!t||!t.alive||(t.hp-=e,t.shake=1,n.silent||this.ui.addFloater({x:t.x,y:t.y+1.15,z:t.z},String(Math.round(e)),"dmg"),t.hp<=0?this.breakProp(t,n):n.silent||this.audio.play("hit"))}breakProp(t){const e=this.state;if(!e||!t.alive)return;this.world.destroyProp(t),e.brokenProps[t.id]=!0,e.stats.broken=(e.stats.broken||0)+1;const n=["car","chest","vending","totem","crystal","amber","grave","computer","tv"].includes(t.kind);this.audio.play(n?"breakBig":"break"),this.cam.shake=Math.max(this.cam.shake,n?.28:.1);const i=Eg[t.kind]||13607787;this.spawnBurst(t.x,t.y+.6,t.z,i,n?12:6,n?5.2:3.6),n&&this.spawnRing(t.x,t.z,16767392,.4,2.4,.35);const r={x:t.x,y:t.y+1.4,z:t.z};if(this.rollLoot(t.def.loot,r),t.special&&sl[t.special]&&this.rollLoot(sl[t.special],r),t.kind==="amber"){const a=this.world.props.filter(o=>o.kind==="amber"&&e.brokenProps[o.id]).length;e.quests.amberFound=Math.max(e.quests.amberFound||0,a),this.ui.addFloater(r,"Bursztyn!","loot"),this.audio.play("quest")}t.kind==="crystal"&&this.ui.addFloater(r,"Kryształ!","loot"),this.addXp(t.def.xp||0,{x:t.x,y:t.y+2,z:t.z}),this.saveGame(!1)}rollLoot(t,e){const n=this.state;if(!n||!t)return{};const i={},r=.18*(n.skills.zlomiarz||0),a=Object.entries(t);for(const[l,c]of a){const h=c[0]||0,u=c[1]??h;let d=h+Math.floor(Math.random()*(u-h+1));d>0&&(i[l]=(i[l]||0)+d)}r>0&&Math.random()<r&&(i.scrap=(i.scrap||0)+1);let o=0;for(const[l,c]of Object.entries(i))c<=0||(n.inv[l]=(n.inv[l]||0)+c,this.ui.notifyPickup(l,c),this.audio.play("pickup",{pitch:Math.min(5,o++)}));return i}addItem(t,e){const n=this.state;!n||!ei[t]||e<=0||(n.inv[t]=(n.inv[t]||0)+e,this.ui.notifyPickup(t,e),this.audio.play("pickup"))}updateInteractions(){const t=this.state;if(!t||this.modal||t.hp<=0){this.prompt=null,this.ui.setPrompt(null);return}const e=this.player.x,n=this.player.z,i=this.world;let r=null,a=1/0;const o=(l,c,h,u,d,f)=>{d>f||d>=a||(a=d,r={type:l,ref:c,id:h,label:u})};i.barnaba&&o("barnaba",i.barnaba,null,"Porozmawiaj z Barnabą",Math.hypot(e-i.barnaba.x,n-i.barnaba.z),3.15),i.workbench&&o("workbench",i.workbench,null,"Warsztat — wytwarzanie",Math.hypot(e-i.workbench.x,n-i.workbench.z),2.95);for(const l of i.campfires){const c=Math.hypot(e-l.x,n-l.z);c>2.75||(t.campfires[l.id]?o("campfire",l,l.id,`Odpocznij: ${l.name}`,c,2.75):o("campfire",l,l.id,`Rozpal: ${l.name} (2 drewna)`,c,2.75))}for(const l of i.towers){if(t.towers[l.id])continue;const c=Math.hypot(e-l.x,n-l.z);o("tower",l,l.id,`Aktywuj: ${l.name} (${pa.scrap} złomu, ${pa.electronics} elektroniki)`,c,4.1)}for(const l of i.notes){if(l.collected)continue;const c=Math.hypot(e-l.x,n-l.z);o("note",l,l.id,`Przeczytaj: ${l.title}`,c,2.45)}for(const l of i.fishing){if(l.cooldown>0)continue;const c=Math.hypot(e-l.x,n-l.z);o("fishing",l,l.id,`Złów rybę (${l.name})`,c,3.15)}this.prompt=r,this.ui.setPrompt(r?{label:r.label}:null)}doInteract(){const t=this.state;if(!t||this.modal||t.hp<=0)return;this.updateInteractions();const e=this.prompt;if(e)switch(e.type){case"barnaba":this.talkBarnaba();break;case"workbench":this.openMenu("craft");break;case"campfire":this.useCampfire(e.ref,e.id);break;case"tower":this.tryActivateTower(e.ref);break;case"note":this.readNote(e.ref);break;case"fishing":this.tryFish(e.ref);break}}talkBarnaba(){const t=this.state,e=t.quests;if(this.audio.play("ui"),e.stage==="q_talk"){this.ui.openDialogue("Barnaba",Ms.barnaba_intro,()=>{this.advanceQuest("q_gather"),e.amberOffered?(this.syncQuestProgress(),this.saveGame(!1)):(e.amberOffered=!0,this.ui.openDialogue("Barnaba",Ms.barnaba_amber_offer,()=>{this.audio.play("quest"),this.ui.toast("Nowe zadanie poboczne: Bursztyny Barnaby","amber","quest",3600),this.saveGame(!1)}))});return}if(e.amberOffered&&!e.amberDone){(t.inv.amber||0)>=3?this.ui.openDialogue("Barnaba",Ms.barnaba_amber_done,()=>{t.inv.amber-=3,e.amberDone=!0,t.bonusHp=(t.bonusHp||0)+30,t.skillPoints=(t.skillPoints||0)+1,t.hp=Math.min(this.maxHp(),t.hp+30),this.audio.play("quest"),this.audio.play("levelup"),this.ui.toast("Amulet Bursztynowy: +30 maks. zdrowia i punkt umiejętności!","amber","quest",4400),this.addXp(60),this.saveGame(!1)}):this.ui.openDialogue("Barnaba",Ms.barnaba_amber_wait);return}this.ui.openDialogue("Barnaba",[Ms.barnaba_after[0]])}useCampfire(t,e){const n=this.state;if(n.campfires[e]){this.audio.play("ui"),this.ui.openCampfire({id:e,name:t.name});return}(n.inv.wood||0)>=2?(n.inv.wood-=2,n.campfires[e]=!0,this.world.setCampfireActive(e,!0),this.audio.play("campfire"),this.spawnBurst(t.x,t.y+.5,t.z,16753485,10,3.2),this.ui.toast(`Rozpalono ognisko: ${t.name}`,"camp","green",2800),this.addXp(14),this.saveGame(!1)):(this.audio.play("uiClose"),this.ui.toast("Potrzebujesz 2 drewna, aby rozpalić to ognisko","wood","red",2400))}tryActivateTower(t){const e=this.state;if(!t||e.towers[t.id])return;const n=pa;if((e.inv.scrap||0)<n.scrap||(e.inv.electronics||0)<n.electronics){this.audio.play("uiClose");const i=[];(e.inv.scrap||0)<n.scrap&&i.push(`złom ${e.inv.scrap||0}/${n.scrap}`),(e.inv.electronics||0)<n.electronics&&i.push(`elektronika ${e.inv.electronics||0}/${n.electronics}`),this.ui.toast(`Brakuje surowców: ${i.join(", ")}`,"lock","red",2800);return}e.inv.scrap-=n.scrap,e.inv.electronics-=n.electronics,e.towers[t.id]=!0,this.world.setTowerActive(t.id,!0),this.audio.play("tower"),this.cam.shake=Math.max(this.cam.shake,.3),this.spawnRing(t.x,t.z,5828834,1.2,6.5,.9),this.spawnBurst(t.x,rt(t.x,t.z)+2.2,t.z,9175024,14,5),this.ui.toast(`${t.name} aktywna!`,"shield","teal",3200),this.addXp(35),An.every(i=>e.towers[i.id])&&(this.world.openBarrier(),this.audio.play("barrier"),this.cam.shake=Math.max(this.cam.shake,.55),this.ui.showBanner({name:"Bariera opadła",sub:"Świątynia Świtu czeka na północnym wschodzie"}),this.ui.toast("Wszystkie trzy wieże płoną! Bariera Świątyni opadła.","shield","quest",4600),this.addXp(80)),this.syncQuestProgress(),this.saveGame(!1)}readNote(t){const e=this.state;if(!t||t.collected)return;e.notes[t.id]=!0,t.collected=!0,t.diamond.visible=!1,t.halo.visible=!1,this.audio.play("pickup",{pitch:1}),this.ui.openNote(t),this.addXp(14),this.saveGame(!1),Ye.filter(i=>e.notes[i.id]).length===Ye.length&&(this.audio.play("quest"),this.ui.toast("Odkryto wszystkie pamiętniki wyspy!","note","quest",3600),this.addXp(100))}tryFish(t){if(!t||t.cooldown>0)return;t.cooldown=9+Math.random()*4;const e=Math.random()<.25?2:1;this.addItem("fish",e),this.audio.play("splash"),this.world.spawn?.(0,0,0),this.spawnRing(t.x,t.z,10479359,.4,2.6,.7),this.spawnBurst(t.x,.5,t.z,14286840,8,3),this.ui.addFloater({x:t.x,y:1.8,z:t.z},`+${e} Ryba`,"loot"),this.addXp(6)}clearEnemies(){for(const t of this.enemies)t.model&&this.scene.remove(t.model),t.telegraph&&(this.cancelTelegraph(t.telegraph),t.telegraph=null);this.enemies=[]}spawnEnemies(){this.clearEnemies(),this.clearProjectiles();const t=this.state;if(!t)return;const e=Ji(Date.now()&16777215^2654435769),n=this.world,i=this.lowPower?.8:1,r=(a,o,l)=>{if(rt(a,o)<.75||n.blocked(a,o,l+.5)||Math.hypot(a-this.player.x,o-this.player.z)<12)return!0;for(const c of si)if(Math.hypot(a-c.x,o-c.z)<11)return!0;for(const c of An)if(Math.hypot(a-c.x,o-c.z)<7)return!0;if(Math.hypot(a-5.7,o-43.6)<10||Math.hypot(a-4.6,o-46.9)<7)return!0;for(const c of n.fishing)if(Math.hypot(a-c.x,o-c.z)<4.5)return!0;for(const c of Ye)if(Math.hypot(a-c.x,o-c.z)<4)return!0;return!1};for(const a of Sg){const o=Math.max(1,Math.round(a.count*i));for(let l=0;l<o;l++){const c=a.types[l%a.types.length],h=fa[c];for(let u=0;u<50;u++){const d=e()*Math.PI*2,f=Math.sqrt(e())*a.r,g=a.x+Math.sin(d)*f,v=a.z+Math.cos(d)*f;if(!r(g,v,h.radius)){this.createEnemy(c,g,v,e()*Math.PI*2);break}}}}t.quests.bossDefeated||(this.createEnemy("boss",38,-45.2,0),this.createEnemy("spitter",33.4,-45.4,1.2),this.createEnemy("spitter",42.6,-45.4,-1.2))}createEnemy(t,e,n,i=0){const r=fa[t];if(!r)return null;const a=rt(e,n),o=Kc(t,r);o.position.set(e,a,n),o.rotation.y=i,this.scene.add(o);const l={type:t,def:r,model:o,x:e,z:n,y:a,facing:i,hp:r.hp,maxHp:r.hp,dead:!1,isBoss:!!r.boss,aggro:!1,stunT:0,attackCd:.4+Math.random()*.7,windup:0,windupMax:0,windupKind:null,slamCd:2.2,volleyCd:2.4,slamX:0,slamZ:0,hitFlash:0,animT:Math.random()*5,deathT:0,radius:r.radius,telegraph:null,moving:!1,baseTilt:t==="runner"?.16:t==="brute"?.06:0};return this.enemies.push(l),l}updateEnemies(t){const e=this.player,n=e.x,i=e.z;for(let r=this.enemies.length-1;r>=0;r--){const a=this.enemies[r],o=a.model.userData;if(a.dead){a.deathT+=t;const v=Math.min(1,a.deathT/.45);a.model.rotation.x=-v*1.4,a.model.position.y=a.y-Math.max(0,a.deathT-.7)*1.1,o.hp.visible=!1,(a.deathT>1.45||a.model.position.y<a.y-3.2)&&(this.scene.remove(a.model),this.enemies.splice(r,1));continue}const l=n-a.x,c=i-a.z,h=Math.hypot(l,c)||1e-4;if(a.hitFlash=Math.max(0,a.hitFlash-t*5),a.attackCd=Math.max(0,a.attackCd-t),a.slamCd=Math.max(0,a.slamCd-t),a.volleyCd=Math.max(0,a.volleyCd-t),a.moving=!1,a.aggro?!a.isBoss&&h>a.def.aggro*1.9&&(a.aggro=!1,a.windup=0,a.windupKind=null):a.isBoss?h<18&&this.state.quests.stage==="q_boss"&&(a.aggro=!0,this.audio.play("roar"),this.cam.shake=Math.max(this.cam.shake,.5),this.ui.showBanner({name:"Namiestnik Świtu",sub:"Strażnik wiecznego świtu"}),this.ui.toast("Namiestnik budzi się! Unikaj czerwonych kręgów.","shield","red",3600)):h<a.def.aggro&&(a.aggro=!0,Math.random()<.3&&this.audio.play("zombie")),a.stunT>0){a.stunT=Math.max(0,a.stunT-t),this.animateEnemy(a,t,!1);continue}let u=0,d=0;const f=a.isBoss&&a.hp<a.maxHp*.4,g=a.def.speed*(f?1.22:1);if(a.windup>0)a.windup-=t,a.windup<=0&&this.resolveEnemyAttack(a);else if(a.aggro){const v=Math.atan2(l,c);a.facing+=ji(v,a.facing)*Math.min(1,t*8),a.isBoss?a.slamCd<=0&&h<9?(a.slamX=n,a.slamZ=i,a.windup=1.22,a.windupMax=1.22,a.windupKind="slam",a.slamCd=f?3.8:5,a.telegraph=this.spawnTelegraph(n,i,4.6,1.22),this.audio.play("roar")):a.volleyCd<=0&&h>5.5&&h<21?(a.windup=.62,a.windupMax=.62,a.windupKind="volley",a.volleyCd=f?2.8:3.7,this.audio.play("zombie")):h>a.def.range-.4?(u=l/h*g,d=c/h*g):a.attackCd<=0&&(a.windup=.5,a.windupMax=.5,a.windupKind="melee",a.attackCd=a.def.atkCd*(f?.8:1)):a.def.ranged?(h<4.2?(u=-(l/h)*g*.72,d=-(c/h)*g*.72):h>a.def.range&&(u=l/h*g,d=c/h*g),h<=a.def.range&&a.attackCd<=0&&(a.windup=.52,a.windupMax=.52,a.windupKind="spit",a.attackCd=a.def.atkCd)):(h>a.def.range-.35&&(u=l/h*g,d=c/h*g),h<=a.def.range&&a.attackCd<=0&&(a.windup=a.type==="brute"?.62:.38,a.windupMax=a.windup,a.windupKind="melee",a.attackCd=a.def.atkCd))}if(u||d){const v=this.world.tryMove(a.x,a.z,u*t,d*t,a.radius*.82);let m=v.x,p=v.z;const M=m-n,_=p-i,x=Math.hypot(M,_),T=a.radius+e.radius+.05;x<T&&(x>1e-4?(m=n+M/x*T,p=i+_/x*T):(m=a.x,p=a.z),this.world.blocked(m,p,a.radius*.8)&&(m=a.x,p=a.z));for(const E of this.enemies){if(E===a||E.dead)continue;const P=m-E.x,C=p-E.z,w=Math.hypot(P,C),b=a.radius+E.radius;if(w>1e-4&&w<b){const R=(b-w)*.5;m+=P/w*R,p+=C/w*R}}this.world.blocked(m,p,a.radius*.82)||(a.x=m,a.z=p,a.moving=!0)}a.y=rt(a.x,a.z),a.model.position.set(a.x,a.y,a.z),a.model.rotation.y=a.facing,this.animateEnemy(a,t,!0)}}animateEnemy(t,e,n){const i=t.model.userData;t.animT+=e*(t.moving?8.5*Math.min(1.6,t.def.speed/2.2):1.7);const r=t.moving?Math.abs(Math.sin(t.animT))*.075:Math.sin(this.time*1.7+t.animT*.2)*.02;i.bodyGroup.position.y=r;let a=t.baseTilt;if(t.windup>0&&t.windupMax>0){const h=1-Math.max(0,t.windup)/t.windupMax;a+=h*(t.windupKind==="slam"?-.35:t.windupKind==="spit"||t.windupKind==="volley"?-.2:.28)}i.bodyGroup.rotation.x+=(a-i.bodyGroup.rotation.x)*Math.min(1,e*14);const o=t.stunT>0?Math.sin(this.time*42)*.07:0;i.bodyGroup.rotation.z=o;const l=t.def.scale*(1+t.hitFlash*.09);i.bodyGroup.scale.setScalar(l),i.eyes.visible=t.stunT<=0||Math.sin(this.time*30)>0;const c=t.aggro||t.hp<t.maxHp;if(i.hp.visible=c&&n!==!1,i.hp.visible&&(hg(t.model,t.hp/t.maxHp),this._hpQ.setFromAxisAngle(wg,-t.model.rotation.y),i.hp.quaternion.copy(this._hpQ).multiply(this.camera.quaternion)),i.aura){i.aura.rotation.z+=e*.9;const h=.22+.12*Math.sin(this.time*3.2);i.aura.material.opacity=t.hp<t.maxHp*.4?.55:h,i.aura.scale.setScalar(t.hp<t.maxHp*.4?1.1:1)}}resolveEnemyAttack(t){const e=t.windupKind;t.windupKind=null,t.windup=0;const n=this.player,i=n.x-t.x,r=n.z-t.z,a=Math.hypot(i,r)||1e-4;if(e==="spit")a<=t.def.range+1.8&&this.fireEnemyProjectile(t.x,t.z,n.x,n.z,{speed:8.6,dmg:t.def.dmg,color:13103213,radius:.22,life:2.3}),this.audio.play("zombie");else if(e==="volley"){const o=Math.atan2(i,r);for(const l of[-.32,0,.32]){const c=o+l;this.fireEnemyProjectile(t.x,t.z,t.x+Math.sin(c)*6,t.z+Math.cos(c)*6,{speed:9.5,dmg:13,color:16738898,radius:.3,life:2.6,offsetY:1.7})}this.audio.play("swing",{power:1})}else if(e==="slam"){const o=t.slamX,l=t.slamZ,c=4.6;t.telegraph&&(this.cancelTelegraph(t.telegraph),t.telegraph=null),this.spawnRing(o,l,16742986,c*1.08,c*.22,.45),this.spawnRing(o,l,16770736,c*.55,c*.08,.3),this.spawnBurst(o,rt(o,l)+.5,l,16753485,16,6.5),this.audio.play("explosion"),this.cam.shake=Math.max(this.cam.shake,.62),Math.hypot(n.x-o,n.z-l)<c&&this.damagePlayer(26,{x:o,z:l})}else{const o=Math.abs(ji(t.facing,Math.atan2(i,r)));a<=t.def.range+.55&&o<1.15?(this.damagePlayer(t.def.dmg,t),this.spawnBurst(n.x,rt(n.x,n.z)+1.1,n.z,16747120,3,2.4)):this.audio.play("swing",{power:.35})}}damagePlayer(t,e=null){const n=this.state,i=this.player;if(!n||this.modal||n.hp<=0||i.invuln>0)return;const r=Math.max(1,Math.round(t));if(n.hp-=r,i.invuln=.45,this.ui.hurtFlash(),this.audio.play("hurtPlayer"),this.cam.shake=Math.max(this.cam.shake,.32+Math.min(.3,r*.012)),this.ui.addFloater({x:i.x,y:rt(i.x,i.z)+2.05,z:i.z},`-${r}`,"hurt"),e){const a=i.x-e.x,o=i.z-e.z,l=Math.hypot(a,o);if(l>.001){const c=this.world.tryMove(i.x,i.z,a/l*.5,o/l*.5,i.radius);i.x=c.x,i.z=c.z}}n.hp<=0&&(n.hp=0,this.die())}die(){const t=this.state;!t||this.modal==="death"||(t.hp=0,t.stats.deaths=(t.stats.deaths||0)+1,this.modal="death",this.prompt=null,this.ui.setPrompt(null),this.clearProjectiles(),this.audio.play("hurt"),this.ui.showDeath(`Padłeś na wiecznym świtcie po ${il(t.playTime)}. Poziom ${t.level}, pokonani wrogowie: ${t.stats.kills||0}. Ognisko w obozie wciąż płonie.`))}respawn(){const t=this.state;if(!t)return;t.hp=this.maxHp(),t.hunger=Math.max(t.hunger,80),this.stamina=this.maxStamina(),this.player.x=.8,this.player.z=49,this.player.facing=Math.PI,this.player.invuln=1.2,this.player.dodgeT=0,this.cam.yaw=0,this.cam.ready=!1,this.ui.hideDeath(),this.modal=null,this.ui.syncChrome(),this.clearEffects(),this.spawnEnemies(),this.ui.setPrompt(null);const e=rn(this.player.x,this.player.z);this.currentRegion=e?e.id:null,this.ui.showBanner(e),this.ui.toast("Odrodzono się przy ognisku Ocalałych","camp","green",2600),this.saveGame(!1)}openMenu(t="eq"){const e=this.state;!e||e.hp<=0||this.modal||(this.modal="menu",this.ui.menuTab=t,this.ui.renderMenu(),this.ui.el.menuOverlay.classList.remove("hidden"),this.audio.play("uiOpen"),this.ui.syncChrome())}toggleSound(){this.audio.init(),this.audio.setMuted(!this.audio.muted);try{localStorage.setItem(nl,this.audio.muted?"1":"0")}catch{}this.ui.setSoundIcon(this.audio.muted),this.audio.muted||this.audio.play("ui"),this.ui.toast(this.audio.muted?"Dźwięk wyłączony":"Dźwięk włączony",this.audio.muted?"soundOff":"soundOn","",1500)}restAt(t){const e=this.state;if(!e||this.modal!=="campfire")return;const n=this.world.campfires.find(i=>i.id===t);!n||!e.campfires[t]||(this.ui.closeCampfire(),e.hp=this.maxHp(),e.hunger=100,this.stamina=this.maxStamina(),this.staminaDelay=0,this.player.invuln=1.2,this.clearProjectiles(),this.clearEffects(),this.spawnEnemies(),this.cam.ready=!1,this.audio.play("campfire"),this.spawnRing(n.x,n.z,16758891,.6,5.2,.9),this.spawnBurst(n.x,n.y+.8,n.z,16761466,12,3.5),this.ui.addFloater({x:this.player.x,y:rt(this.player.x,this.player.z)+2.1,z:this.player.z},"Odpoczynek","heal"),this.saveGame(!1),this.ui.toast("Odpoczywasz przy ognisku. Zdrowie i głód odnowione, wrogowie wrócili na wyspę.","camp","green",3400))}travelTo(t){const e=this.state;if(!e||this.modal!=="campfire"||!e.campfires[t])return;const n=this.world.campfires.find(o=>o.id===t);if(!n)return;let i=n.x,r=n.z+1.9;for(let o=0;o<3;o++){const l=1.9+o*.35;let c=!1;for(let h=0;h<10;h++){const u=h/10*Math.PI*2+o*.35,d=n.x+Math.sin(u)*l,f=n.z+Math.cos(u)*l;if(!this.world.blocked(d,f,this.player.radius)&&rt(d,f)>.5){i=d,r=f,c=!0;break}}if(c)break}this.ui.closeCampfire(),this.player.x=i,this.player.z=r,this.player.facing=Math.atan2(n.x-i,n.z-r),this.player.invuln=1.2,this.player.dodgeT=0,this.cam.ready=!1,this.clearProjectiles(),this.clearEffects();const a=rn(i,r);this.currentRegion=a?a.id:null,this.regionTarget=null,this.regionTimer=0,this.ui.showBanner(a),this.audio.play("campfire"),this.spawnRing(n.x,n.z,16758891,.5,4,.8),this.saveGame(!1),this.ui.toast(`Podróż: ${n.name}`,"camp","green",2600)}requestRestart(){const t=performance.now();if(t-this.restartArmedAt>4e3){this.restartArmedAt=t,this.audio.play("ui");return}this.restartArmedAt=-99999;try{localStorage.removeItem(fr)}catch{}this.startNewGame(),this.ui.toast("Nowa gra rozpoczęta","check","green",2e3)}tryDodge(){const t=this.state,e=this.player;if(!t||this.modal||t.hp<=0||e.dodgeT>0)return;const n=Math.max(12,22-3*(t.skills.zwinnosc||0));if(this.stamina<n){this.dodgeMsgCd<=0&&(this.dodgeMsgCd=1.2,this.audio.play("uiClose"),this.ui.toast("Brak kondycji na unik","dodge","red",1500));return}const i=this.readMoveDir();let r,a;i?(r=i.dx,a=i.dz):(r=Math.sin(e.facing),a=Math.cos(e.facing)),e.dodgeX=r,e.dodgeZ=a,e.dodgeT=e.dodgeDur,e.invuln=Math.max(e.invuln,e.dodgeDur+.12),e.facing=Math.atan2(r,a),this.stamina=Math.max(0,this.stamina-n),this.staminaDelay=.65,this.audio.play("dodge"),this.spawnBurst(e.x,rt(e.x,e.z)+.25,e.z,15260864,5,2.2)}tryBomb(){const t=this.state,e=this.player;if(!t||this.modal||t.hp<=0||this.bombCd>0)return;if((t.inv.firecracker||0)<=0){this.healMsgCd<=0&&(this.healMsgCd=1.2,this.audio.play("uiClose"),this.ui.toast("Brak petard. Wytwórz je w menu (złom, tkanina, elektronika).","bomb","red",2600));return}t.inv.firecracker-=1,this.bombCd=.75,this.audio.play("swing",{power:.9});let n=5.2,i=e.x,r=e.z;for(let a=0;a<5&&(i=e.x+Math.sin(e.facing)*n,r=e.z+Math.cos(e.facing)*n,!(rt(i,r)>.35&&!this.world.blocked(i,r,.25)));a++)n*=.72;this.throwBomb(e.x,e.z,i,r)}throwBomb(t,e,n,i){const r=rt(t,e)+1.15,a=rt(n,i)+.2,o=new ht(this._bombGeo,this._bombMat),l=new ht(this._bombGlowGeo,this._bombGlowMat);l.position.set(0,.4,0),o.add(l),o.position.set(t,r,e),o.castShadow=!0,this.scene.add(o);const c=Math.hypot(n-t,i-e);this.projectiles.push({kind:"bomb",mesh:o,sx:t,sz:e,sy:r,x:t,z:e,y:r,tx:n,tz:i,ty:a,t:0,dur:Math.max(.42,c/10),spin:9})}explodeBomb(t,e){const i=rt(t,e);this.audio.play("explosion"),this.cam.shake=Math.max(this.cam.shake,.55),this.spawnRing(t,e,16747850,4.1*1.05,4.1*.2,.42),this.spawnRing(t,e,16770736,4.1*.62,4.1*.08,.3),this.spawnBurst(t,i+.5,e,16753485,18,7),this.spawnBurst(t,i+.4,e,5988707,8,4.5);for(const a of this.enemies.slice()){if(a.dead)continue;const o=Math.hypot(a.x-t,a.z-e);if(o-a.radius>4.1)continue;const l=Math.max(.45,1-o/(4.1+1.5)*.55);this.damageEnemy(a,Math.round(72*l),{stun:.45})}for(const a of this.world.props.slice()){if(!a.alive)continue;const o=Math.hypot(a.x-t,a.z-e);if(o-a.radius>4.1)continue;const l=Math.max(.5,1-o/(4.1+1.5)*.5);this.damageProp(a,Math.round(90*l),{silent:!0})}Math.hypot(this.player.x-t,this.player.z-e)<4.1*.62&&this.spawnBurst(this.player.x,i+1,this.player.z,16757370,4,2.4)}particleMat(t){return this.particleMats.has(t)||this.particleMats.set(t,new ve({color:t,fog:!1})),this.particleMats.get(t)}orbMat(t){return this.orbMats.has(t)||this.orbMats.set(t,new ve({color:t,fog:!1})),this.orbMats.get(t)}spawnBurst(t,e,n,i=16777215,r=6,a=3.2){if(!this.scene)return;const o=this.particleMat(i),l=Math.max(1,Math.min(26,Math.round(r)));for(let c=0;c<l;c++){if(this.particles.length>170){const v=this.particles.shift();this.scene.remove(v.mesh)}const h=new ht(this._particleGeo,o);h.position.set(t+(Math.random()-.5)*.25,e+(Math.random()-.5)*.25,n+(Math.random()-.5)*.25);const u=.55+Math.random()*.85;h.scale.setScalar(u),h.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.scene.add(h);const d=Math.random()*Math.PI*2,f=a*(.35+Math.random()*.75),g=.38+Math.random()*.38;this.particles.push({mesh:h,base:u,life:g,max:g,vx:Math.cos(d)*f,vy:a*(.45+Math.random()*.7),vz:Math.sin(d)*f,rx:(Math.random()-.5)*13,rz:(Math.random()-.5)*13})}}spawnRing(t,e,n=16777215,i=.4,r=2.4,a=.5,o=.85){if(!this.scene)return;const l=new ve({color:n,transparent:!0,opacity:o,side:Se,depthWrite:!1,fog:!1,blending:pn}),c=new ht(this._ringGeo,l);c.rotation.x=-Math.PI/2,c.position.set(t,Math.max(.12,rt(t,e)+.1),e),c.scale.setScalar(Math.max(.05,i)),c.renderOrder=3,this.scene.add(c),this.effects.push({kind:"ring",mesh:c,mat:l,life:a,max:a,r0:i,r1:r,opacity:o})}spawnTelegraph(t,e,n,i=1.2){if(!this.scene)return null;const r=new ne;r.position.set(t,Math.max(.12,rt(t,e)+.11),e);const a=new ve({color:16730678,transparent:!0,opacity:.14,side:Se,depthWrite:!1,fog:!1}),o=new ve({color:16742994,transparent:!0,opacity:.75,side:Se,depthWrite:!1,fog:!1}),l=new ht(new ss(1,44),a);l.rotation.x=-Math.PI/2,l.position.y=.005;const c=new ht(new cn(.92,1,56),o);c.rotation.x=-Math.PI/2,r.add(l,c),r.scale.setScalar(n),r.renderOrder=2,this.scene.add(r);const h={group:r,fillMat:a,ringMat:o,fill:l,rim:c,x:t,z:e,r:n,life:i,max:i,radius:n};return this.telegraphs.push(h),h}cancelTelegraph(t){if(!t)return;t.group&&t.group.parent&&t.group.parent.remove(t.group),t.fill&&t.fill.geometry&&t.fill.geometry.dispose(),t.rim&&t.rim.geometry&&t.rim.geometry.dispose(),t.fillMat&&t.fillMat.dispose(),t.ringMat&&t.ringMat.dispose();const e=this.telegraphs.indexOf(t);e>=0&&this.telegraphs.splice(e,1)}fireEnemyProjectile(t,e,n,i,r={}){const a=n-t,o=i-e,l=Math.hypot(a,o)||1,c=r.speed||8.5,h=r.radius||.24,u=r.color||13103213,d=rt(t,e)+1.1+(r.offsetY||0),f=new ht(this._orbGeo,this.orbMat(u));f.scale.setScalar(h),f.position.set(t,d,e),this.scene.add(f),this.projectiles.push({kind:"projectile",mesh:f,x:t,z:e,y:d,vx:a/l*c,vz:o/l*c,dmg:r.dmg||8,radius:h,life:r.life||2.3,color:u,spin:5+Math.random()*6})}updateProjectiles(t){const e=this.player;for(let n=this.projectiles.length-1;n>=0;n--){const i=this.projectiles[n];if(i.kind==="bomb"){i.t+=t/i.dur;const c=Math.min(1,i.t);i.x=Wn(i.sx,i.tx,c),i.z=Wn(i.sz,i.tz,c),i.y=Wn(i.sy,i.ty,c)+Math.sin(c*Math.PI)*2.2,i.mesh.position.set(i.x,i.y,i.z),i.mesh.rotation.x+=t*i.spin,i.mesh.rotation.z+=t*i.spin*.6,i.t>=1&&(this.scene.remove(i.mesh),this.projectiles.splice(n,1),this.explodeBomb(i.tx,i.tz));continue}i.life-=t;const r=i.x+i.vx*t,a=i.z+i.vz*t,o=rt(r,a);if(i.life<=0||o<.12||this.world.blocked(r,a,.02)){this.scene.remove(i.mesh),this.projectiles.splice(n,1),this.spawnBurst(r,Math.max(.3,o+.5),a,i.color,3,2);continue}i.x=r,i.z=a,i.y=o+1.08,i.mesh.position.set(i.x,i.y,i.z),i.mesh.rotation.x+=t*i.spin,i.mesh.rotation.y+=t*i.spin*.7,Math.hypot(e.x-i.x,e.z-i.z)<i.radius+e.radius+.12&&e.invuln<=0&&(this.scene.remove(i.mesh),this.projectiles.splice(n,1),this.damagePlayer(i.dmg,i),this.spawnBurst(i.x,i.y,i.z,i.color,5,2.8))}}clearProjectiles(){for(const t of this.projectiles)t.mesh&&this.scene.remove(t.mesh);this.projectiles.length=0}updateEffects(t){for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];if(n.life-=t,n.life<=0){this.scene.remove(n.mesh),this.particles.splice(e,1);continue}n.vy-=11*t,n.mesh.position.x+=n.vx*t,n.mesh.position.y+=n.vy*t,n.mesh.position.z+=n.vz*t,n.mesh.rotation.x+=n.rx*t,n.mesh.rotation.z+=n.rz*t;const i=rt(n.mesh.position.x,n.mesh.position.z)+.05;n.mesh.position.y<i&&(n.mesh.position.y=i,n.vy=Math.abs(n.vy)*.25,n.vx*=.6,n.vz*=.6),n.mesh.scale.setScalar(n.base*Math.max(.05,n.life/n.max))}for(let e=this.effects.length-1;e>=0;e--){const n=this.effects[e];if(n.life-=t,n.life<=0){this.scene.remove(n.mesh),n.mat.dispose(),this.effects.splice(e,1);continue}const i=1-n.life/n.max,r=1-Math.pow(1-i,2);n.mesh.scale.setScalar(Math.max(.05,Wn(n.r0,n.r1,r))),n.mat.opacity=n.opacity*Math.pow(1-i,1.6)}for(let e=this.telegraphs.length-1;e>=0;e--){const n=this.telegraphs[e];if(n.life-=t,n.life<=0){this.cancelTelegraph(n);continue}const i=1-n.life/n.max,r=1+Math.sin(this.time*22)*.018;n.group.scale.setScalar(n.r*r),n.fillMat.opacity=.1+i*.24,n.ringMat.opacity=.55+.4*i}}clearEffects(){for(const t of this.telegraphs.slice())this.cancelTelegraph(t);for(const t of this.effects)t.mesh&&this.scene.remove(t.mesh),t.mat&&t.mat.dispose();this.effects.length=0;for(const t of this.particles)t.mesh&&this.scene.remove(t.mesh);this.particles.length=0}}const Ag=new Tg;Ag.boot().catch(s=>{console.error("WYSPA ŚWIT — błąd uruchamiania:",s);const t=document.getElementById("loading-text");t&&(t.textContent="Nie udało się uruchomić gry. Sprawdź konsolę i odśwież stronę.")});
