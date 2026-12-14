var e={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},n=1e3,r=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,j=1030,M=1031,N=1033,P=33776,F=33777,I=33778,L=33779,R=35840,ee=35841,te=35842,ne=35843,re=36196,ie=37492,z=37496,B=37488,ae=37489,oe=37490,se=37491,ce=37808,le=37809,ue=37810,de=37811,fe=37812,pe=37813,me=37814,he=37815,ge=37816,_e=37817,ve=37818,ye=37819,be=37820,xe=37821,Se=36492,Ce=36494,we=36495,Te=36283,Ee=36284,De=36285,Oe=36286,V=2300,ke=2301,Ae=2302,je=2303,H=2400,Me=2401,U=2402,Ne=3200,Pe=`srgb`,Fe=`srgb-linear`,Ie=`linear`,Le=`srgb`,Re=7680,ze=35044,Be=35048,Ve=2e3;function He(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ue(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function We(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ge(){let e=We(`canvas`);return e.style.display=`block`,e}var Ke={};function qe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Je(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=Je(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=Je(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ye(...e){let t=e.join(` `);t in Ke||(Ke[t]=!0,W(...e))}function Xe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ze={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Qe=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},$e=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),et=1234567,tt=Math.PI/180,nt=180/Math.PI;function rt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return($e[e&255]+$e[e>>8&255]+$e[e>>16&255]+$e[e>>24&255]+`-`+$e[t&255]+$e[t>>8&255]+`-`+$e[t>>16&15|64]+$e[t>>24&255]+`-`+$e[n&63|128]+$e[n>>8&255]+`-`+$e[n>>16&255]+$e[n>>24&255]+$e[r&255]+$e[r>>8&255]+$e[r>>16&255]+$e[r>>24&255]).toLowerCase()}function K(e,t,n){return Math.max(t,Math.min(n,e))}function it(e,t){return(e%t+t)%t}function at(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ot(e,t,n){return e===t?0:(n-e)/(t-e)}function st(e,t,n){return(1-n)*e+n*t}function ct(e,t,n,r){return st(e,t,1-Math.exp(-n*r))}function lt(e,t=1){return t-Math.abs(it(e,t*2)-t)}function ut(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function dt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function ft(e,t){return e+Math.floor(Math.random()*(t-e+1))}function pt(e,t){return e+Math.random()*(t-e)}function mt(e){return e*(.5-Math.random())}function ht(e){e!==void 0&&(et=e);let t=et+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gt(e){return e*tt}function _t(e){return e*nt}function vt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function yt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function bt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function xt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function St(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ct(e,t){if(t.constructor===Float32Array)return e;let n=St(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function wt(e,t){if(t.constructor===Float32Array)return e;let n=St(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var q={DEG2RAD:tt,RAD2DEG:nt,generateUUID:rt,clamp:K,euclideanModulo:it,mapLinear:at,inverseLerp:ot,lerp:st,damp:ct,pingpong:lt,smoothstep:ut,smootherstep:dt,randInt:ft,randFloat:pt,randFloatSpread:mt,seededRandom:ht,degToRad:gt,radToDeg:_t,isPowerOfTwo:vt,ceilPowerOfTwo:yt,floorPowerOfTwo:bt,setQuaternionFromProperEuler:xt,normalize:wt,denormalize:Ct},J=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(K(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Et.copy(this).projectOnVector(e),this.sub(Et)}reflect(e){return this.sub(Et.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Et=new Y,Dt=new Tt,Ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ye(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(kt.makeScale(e,t)),this}rotate(e){return Ye(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(kt.makeRotation(-e)),this}translate(e,t){return Ye(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(kt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kt=new Ot,At=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jt=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mt(){let e={enabled:!0,workingColorSpace:Fe,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Pt(e.r),e.g=Pt(e.g),e.b=Pt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ft(e.r),e.g=Ft(e.g),e.b=Ft(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ie:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Fe]:{primaries:t,whitePoint:r,transfer:Ie,toXYZ:At,fromXYZ:jt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:r,transfer:Le,toXYZ:At,fromXYZ:jt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),e}var Nt=Mt();function Pt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ft(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var It,Lt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{It===void 0&&(It=We(`canvas`)),It.width=e.width,It.height=e.height;let t=It.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=It}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=We(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Pt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Pt(t[e]/255)*255):t[e]=Pt(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Rt=0,zt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rt++}),this.uuid=rt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Bt(r[t].image)):e.push(Bt(r[t]))}else e=Bt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Bt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Lt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var Vt=0,Ht=new Y,Ut=class e extends Qe{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=r,a=r,o=c,s=u,l=E,f=d,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vt++}),this.uuid=rt(),this.name=``,this.source=new zt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=l,this.internalFormat=null,this.type=f,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ht).x}get height(){return this.source.getSize(Ht).y}get depth(){return this.source.getSize(Ht).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case n:e.x-=Math.floor(e.x);break;case r:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case n:e.y-=Math.floor(e.y);break;case r:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null,Ut.DEFAULT_MAPPING=300,Ut.DEFAULT_ANISOTROPY=1;var Wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this.w=K(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this.w=K(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gt=class extends Qe{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ut({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new zt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Kt=class extends Gt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qt=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Jt=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Yt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Xt.setFromMatrixColumn(e,0).length(),i=1/Xt.setFromMatrixColumn(e,1).length(),a=1/Xt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qt,e,$t)}lookAt(e,t,n){let r=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),en.crossVectors(n,nn),en.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),en.crossVectors(n,nn)),en.normalize(),tn.crossVectors(nn,en),r[0]=en.x,r[4]=tn.x,r[8]=nn.x,r[1]=en.y,r[5]=tn.y,r[9]=nn.y,r[2]=en.z,r[6]=tn.z,r[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Xt.set(r[0],r[1],r[2]).length(),o=Xt.set(r[4],r[5],r[6]).length(),s=Xt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Zt.copy(this);let c=1/a,l=1/o,u=1/s;return Zt.elements[0]*=c,Zt.elements[1]*=c,Zt.elements[2]*=c,Zt.elements[4]*=l,Zt.elements[5]*=l,Zt.elements[6]*=l,Zt.elements[8]*=u,Zt.elements[9]*=u,Zt.elements[10]*=u,t.setFromRotationMatrix(Zt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ve,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ve,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xt=new Y,Zt=new Yt,Qt=new Y(0,0,0),$t=new Y(1,1,1),en=new Y,tn=new Y,nn=new Y,rn=new Yt,an=new Tt,on=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(K(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-K(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(K(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-K(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(K(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-K(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return an.setFromEuler(this),this.setFromQuaternion(an,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER=`XYZ`;var sn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},cn=0,ln=new Y,un=new Tt,dn=new Yt,fn=new Y,pn=new Y,mn=new Y,hn=new Tt,gn=new Y(1,0,0),_n=new Y(0,1,0),vn=new Y(0,0,1),yn={type:`added`},bn={type:`removed`},xn={type:`childadded`,child:null},Sn={type:`childremoved`,child:null},Cn=class e extends Qe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cn++}),this.uuid=rt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Y,n=new on,r=new Tt,i=new Y(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Ot}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return un.setFromAxisAngle(e,t),this.quaternion.multiply(un),this}rotateOnWorldAxis(e,t){return un.setFromAxisAngle(e,t),this.quaternion.premultiply(un),this}rotateX(e){return this.rotateOnAxis(gn,e)}rotateY(e){return this.rotateOnAxis(_n,e)}rotateZ(e){return this.rotateOnAxis(vn,e)}translateOnAxis(e,t){return ln.copy(e).applyQuaternion(this.quaternion),this.position.add(ln.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gn,e)}translateY(e){return this.translateOnAxis(_n,e)}translateZ(e){return this.translateOnAxis(vn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fn.copy(e):fn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),pn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(pn,fn,this.up):dn.lookAt(fn,pn,this.up),this.quaternion.setFromRotationMatrix(dn),r&&(dn.extractRotation(r.matrixWorld),un.setFromRotationMatrix(dn),this.quaternion.premultiply(un.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(G(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yn),xn.child=e,this.dispatchEvent(xn),xn.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bn),Sn.child=e,this.dispatchEvent(Sn),Sn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yn),xn.child=e,this.dispatchEvent(xn),xn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pn,e,mn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pn,hn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Cn.DEFAULT_UP=new Y(0,1,0),Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=class extends Cn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Tn={type:`move`},En=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},On={h:0,s:0,l:0},kn={h:0,s:0,l:0};function An(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var jn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Nt.workingColorSpace){if(e=it(e,1),t=K(t,0,1),n=K(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=An(i,r,e+1/3),this.g=An(i,r,e),this.b=An(i,r,e-1/3)}return Nt.colorSpaceToWorking(this,r),this}setStyle(e,t=Pe){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pe){let n=Dn[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pt(e.r),this.g=Pt(e.g),this.b=Pt(e.b),this}copyLinearToSRGB(e){return this.r=Ft(e.r),this.g=Ft(e.g),this.b=Ft(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pe){return Nt.workingToColorSpace(Mn.copy(this),e),Math.round(K(Mn.r*255,0,255))*65536+Math.round(K(Mn.g*255,0,255))*256+Math.round(K(Mn.b*255,0,255))}getHexString(e=Pe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,r=Mn.g,i=Mn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Pe){Nt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,r=Mn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(kn);let n=st(On.h,kn.h,t),r=st(On.s,kn.s,t),i=st(On.l,kn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new jn;jn.NAMES=Dn;var Nn=class extends Cn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pn=new Y,Fn=new Y,In=new Y,Ln=new Y,Rn=new Y,zn=new Y,Bn=new Y,Vn=new Y,Hn=new Y,Un=new Y,Wn=new Wt,Gn=new Wt,Kn=new Wt,qn=class e{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Pn.subVectors(e,t),r.cross(Pn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Pn.subVectors(r,t),Fn.subVectors(n,t),In.subVectors(e,t);let a=Pn.dot(Pn),o=Pn.dot(Fn),s=Pn.dot(In),c=Fn.dot(Fn),l=Fn.dot(In),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ln)!==null&&Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ln)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ln.x),s.addScaledVector(a,Ln.y),s.addScaledVector(o,Ln.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Wn.setScalar(0),Gn.setScalar(0),Kn.setScalar(0),Wn.fromBufferAttribute(e,t),Gn.fromBufferAttribute(e,n),Kn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Wn,i.x),a.addScaledVector(Gn,i.y),a.addScaledVector(Kn,i.z),a}static isFrontFacing(e,t,n,r){return Pn.subVectors(n,t),Fn.subVectors(e,t),Pn.cross(Fn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),Pn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Rn.subVectors(r,n),zn.subVectors(i,n),Vn.subVectors(e,n);let s=Rn.dot(Vn),c=zn.dot(Vn);if(s<=0&&c<=0)return t.copy(n);Hn.subVectors(e,r);let l=Rn.dot(Hn),u=zn.dot(Hn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Rn,a);Un.subVectors(e,i);let f=Rn.dot(Un),p=zn.dot(Un);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(zn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Bn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Bn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Rn,a).addScaledVector(zn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Xn):Xn.fromBufferAttribute(r,t),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Zn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Zn.copy(e.boundingBox)),Zn.applyMatrix4(e.matrixWorld),this.union(Zn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ir),ar.subVectors(this.max,ir),Qn.subVectors(e.a,ir),$n.subVectors(e.b,ir),er.subVectors(e.c,ir),tr.subVectors($n,Qn),nr.subVectors(er,$n),rr.subVectors(Qn,er);let t=[0,-tr.z,tr.y,0,-nr.z,nr.y,0,-rr.z,rr.y,tr.z,0,-tr.x,nr.z,0,-nr.x,rr.z,0,-rr.x,-tr.y,tr.x,0,-nr.y,nr.x,0,-rr.y,rr.x,0];return!cr(t,Qn,$n,er,ar)||(t=[1,0,0,0,1,0,0,0,1],!cr(t,Qn,$n,er,ar))?!1:(or.crossVectors(tr,nr),t=[or.x,or.y,or.z],cr(t,Qn,$n,er,ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yn=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Xn=new Y,Zn=new Jn,Qn=new Y,$n=new Y,er=new Y,tr=new Y,nr=new Y,rr=new Y,ir=new Y,ar=new Y,or=new Y,sr=new Y;function cr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){sr.fromArray(e,a);let o=i.x*Math.abs(sr.x)+i.y*Math.abs(sr.y)+i.z*Math.abs(sr.z),s=t.dot(sr),c=n.dot(sr),l=r.dot(sr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var lr=ur();function ur(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function dr(e){Math.abs(e)>65504&&W(`DataUtils.toHalfFloat(): Value out of range.`),e=K(e,-65504,65504),lr.floatView[0]=e;let t=lr.uint32View[0],n=t>>23&511;return lr.baseTable[n]+((t&8388607)>>lr.shiftTable[n])}function fr(e){let t=e>>10;return lr.uint32View[0]=lr.mantissaTable[lr.offsetTable[t]+(e&1023)]+lr.exponentTable[t],lr.floatView[0]}var pr=class{static toHalfFloat(e){return dr(e)}static fromHalfFloat(e){return fr(e)}},mr=new Y,hr=new J,gr=0,_r=class extends Qe{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ze,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:St(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix3(e),this.setXY(t,hr.x,hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix4(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyNormalMatrix(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.transformDirection(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ct(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?wt(e,this.array):Math.round(e*t)}},vr=class extends _r{constructor(e,t,n){super(new Uint16Array(e),t,n)}},yr=class extends _r{constructor(e,t,n){super(new Uint32Array(e),t,n)}},br=class extends _r{constructor(e,t,n){super(new Float32Array(e),t,n)}},xr=new Jn,Sr=new Y,Cr=new Y,wr=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?xr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Sr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(Cr)),this.expandByPoint(Sr.copy(e.center).sub(Cr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tr=0,Er=new Yt,Dr=new Cn,Or=new Y,kr=new Jn,Ar=new Jn,jr=new Y,Mr=class e extends Qe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=rt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(He(e)?yr:vr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Ot().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Er.makeRotationFromQuaternion(e),this.applyMatrix4(Er),this}rotateX(e){return Er.makeRotationX(e),this.applyMatrix4(Er),this}rotateY(e){return Er.makeRotationY(e),this.applyMatrix4(Er),this}rotateZ(e){return Er.makeRotationZ(e),this.applyMatrix4(Er),this}translate(e,t,n){return Er.makeTranslation(e,t,n),this.applyMatrix4(Er),this}scale(e,t,n){return Er.makeScale(e,t,n),this.applyMatrix4(Er),this}lookAt(e){return Dr.lookAt(e),Dr.updateMatrix(),this.applyMatrix4(Dr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new br(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];kr.setFromBufferAttribute(n),this.morphTargetsRelative?(jr.addVectors(this.boundingBox.min,kr.min),this.boundingBox.expandByPoint(jr),jr.addVectors(this.boundingBox.max,kr.max),this.boundingBox.expandByPoint(jr)):(this.boundingBox.expandByPoint(kr.min),this.boundingBox.expandByPoint(kr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Y,1/0);else if(e){let n=this.boundingSphere.center;if(kr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ar.setFromBufferAttribute(n),this.morphTargetsRelative?(jr.addVectors(kr.min,Ar.min),kr.expandByPoint(jr),jr.addVectors(kr.max,Ar.max),kr.expandByPoint(jr)):(kr.expandByPoint(Ar.min),kr.expandByPoint(Ar.max))}kr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)jr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(jr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)jr.fromBufferAttribute(a,t),o&&(Or.fromBufferAttribute(e,t),jr.add(Or)),r=Math.max(r,n.distanceToSquared(jr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new _r(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Y,s[e]=new Y;let l=new Y,u=new Y,d=new Y,f=new J,p=new J,m=new J,h=new Y,g=new Y;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Y,b=new Y,x=new Y,S=new Y;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new _r(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Y,i=new Y,a=new Y,o=new Y,s=new Y,c=new Y,l=new Y,u=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jr.fromBufferAttribute(e,t),jr.normalize(),e.setXYZ(t,jr.x,jr.y,jr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new _r(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Nr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ze,this.updateRanges=[],this.version=0,this.uuid=rt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Pr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=rt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Fr=new Y,Ir=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:St(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fr.fromBufferAttribute(this,t),Fr.applyMatrix4(e),this.setXYZ(t,Fr.x,Fr.y,Fr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fr.fromBufferAttribute(this,t),Fr.applyNormalMatrix(e),this.setXYZ(t,Fr.x,Fr.y,Fr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fr.fromBufferAttribute(this,t),Fr.transformDirection(e),this.setXYZ(t,Fr.x,Fr.y,Fr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){qe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new _r(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ct(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?wt(e,this.data.array):Math.round(e*t)}},Lr=new Y,Rr=new Y,zr=new Ot,Br=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Lr.subVectors(n,t).cross(Rr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Lr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zr.getNormalMatrix(e),r=this.coplanarPoint(Lr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vr=0,Hr=class extends Qe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vr++}),this.uuid=rt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Re,this.stencilZFail=Re,this.stencilZPass=Re,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new jn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Br().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new J().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new J().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ur=new Y,Wr=new Y,Gr=new Y,Kr=new Y,qr=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ur.copy(this.origin).addScaledVector(this.direction,t),Ur.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Wr.copy(e).add(t).multiplyScalar(.5),Gr.copy(t).sub(e).normalize(),Kr.copy(this.origin).sub(Wr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Gr),o=Kr.dot(this.direction),s=-Kr.dot(Gr),c=Kr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Wr).addScaledVector(Gr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ur.subVectors(e.center,this.origin);let n=Ur.dot(this.direction),r=Ur.dot(Ur)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ur)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,te=k-F*A,ne=j-P*N,re=M-F*N,ie=ne*te-re*ee,z=L*re-R*ne,B=ee*R-te*L;if(r){if(ie<0||z<0||B<0)return null}else if((ie<0||z<0||B<0)&&(ie>0||z>0||B>0))return null;let ae=ie+z+B;if(ae===0)return null;let oe=I*(ie*D+z*A+B*N);return(ae>0?oe<0:oe>0)?null:this.at(oe/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jr=class extends Hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new jn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yr=new Yt,Xr=new qr,Zr=new wr,Qr=new Y,$r=new Y,ei=new Y,ti=new Y,ni=new Y,ri=new Y,ii=new Y,ai=new Y,X=class extends Cn{constructor(e=new Mr,t=new Jr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ri.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ni.fromBufferAttribute(s,e),a?ri.addScaledVector(ni,r):ri.addScaledVector(ni.sub(t),r))}t.add(ri)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(i),Xr.copy(e.ray).recast(e.near),Zr.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(Zr,Qr)===null||Xr.origin.distanceToSquared(Qr)>(e.far-e.near)**2)||(Yr.copy(i).invert(),Xr.copy(e.ray).applyMatrix4(Yr),(n.boundingBox===null||Xr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=si(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=si(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=si(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=si(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function oi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ai.copy(s),ai.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ai);return l<n.near||l>n.far?null:{distance:l,point:ai.clone(),object:e}}function si(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,$r),e.getVertexPosition(c,ei),e.getVertexPosition(l,ti);let u=oi(e,t,n,r,$r,ei,ti,ii);if(u){let e=new Y;qn.getBarycoord(ii,$r,ei,ti,e),i&&(u.uv=qn.getInterpolatedAttribute(i,s,c,l,e,new J)),a&&(u.uv1=qn.getInterpolatedAttribute(a,s,c,l,e,new J)),o&&(u.normal=qn.getInterpolatedAttribute(o,s,c,l,e,new Y),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Y,materialIndex:0};qn.getNormal($r,ei,ti,t.normal),u.face=t,u.barycoord=e}return u}var ci=class extends Ut{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},li=class extends _r{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ui=new Yt,di=new Yt,fi=[],pi=new Jn,mi=new Yt,hi=new X,gi=new wr,_i=class extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,mi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ui),pi.copy(e.boundingBox).applyMatrix4(ui),this.boundingBox.union(pi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ui),gi.copy(e.boundingSphere).applyMatrix4(ui),this.boundingSphere.union(gi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(hi.geometry=this.geometry,hi.material=this.material,hi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gi.copy(this.boundingSphere),gi.applyMatrix4(n),e.ray.intersectsSphere(gi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ui),di.multiplyMatrices(n,ui),hi.matrixWorld=di,hi.raycast(e,fi);for(let e=0,n=fi.length;e<n;e++){let n=fi[e];n.instanceId=i,n.object=this,t.push(n)}fi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(r*this.count),r,this.count,k,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vi=new wr,yi=new J(.5,.5),bi=new Y,xi=class{constructor(e=new Br,t=new Br,n=new Br,r=new Br,i=new Br,a=new Br){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ve,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(e){return vi.center.set(0,0,0),vi.radius=.7071067811865476+yi.distanceTo(e.center),vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(bi.x=r.normal.x>0?e.max.x:e.min.x,bi.y=r.normal.y>0?e.max.y:e.min.y,bi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Si=new Yt,Ci=class e{constructor(){this.coordinateSystem=Ve,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Si.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new xi),n[e].setFromProjectionMatrix(Si,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new xi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},wi=class extends Hr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new jn(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ti=new Yt,Ei=new qr,Di=new wr,Oi=new Y,ki=class extends Cn{constructor(e=new Mr,t=new wi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Di.copy(n.boundingSphere),Di.applyMatrix4(r),Di.radius+=i,e.ray.intersectsSphere(Di)===!1)return;Ti.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(Ti);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Oi.fromBufferAttribute(l,n),Ai(Oi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Oi.fromBufferAttribute(l,a),Ai(Oi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ai(e,t,n,r,i,a,o){let s=Ei.distanceSqToPoint(e);if(s<n){let n=new Y;Ei.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ji=class extends Ut{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mi=class extends Ut{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ni=class extends Ut{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pi=class extends Ni{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fi=class extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ii=class e extends Mr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new br(c,3)),this.setAttribute(`normal`,new br(l,3)),this.setAttribute(`uv`,new br(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Y;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Li=class e extends Mr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new Y,l=new J;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new br(a,3)),this.setAttribute(`normal`,new br(o,3)),this.setAttribute(`uv`,new br(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ri=class e extends Mr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new br(u,3)),this.setAttribute(`normal`,new br(d,3)),this.setAttribute(`uv`,new br(f,2));function _(){let a=new Y,_=new Y,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new J,m=new Y,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new J:new Y);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,r=[],i=[],a=[],o=new Y,s=new Yt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new Y)}i[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(K(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(K(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Bi=class extends zi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new J){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vi=class extends Bi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Hi(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ui=new Y,Wi=new Y,Gi=new Hi,Ki=new Hi,qi=new Hi,Ji=class extends zi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Y){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Wi.subVectors(r[0],r[1]).add(r[0]),c=Wi);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ui.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ui),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Gi.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ki.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),qi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Gi.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ki.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),qi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Gi.calc(s),Ki.calc(s),qi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Y().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yi(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Xi(e,t){let n=1-e;return n*n*t}function Zi(e,t){return 2*(1-e)*e*t}function Qi(e,t){return e*e*t}function $i(e,t,n,r){return Xi(e,t)+Zi(e,n)+Qi(e,r)}function ea(e,t){let n=1-e;return n*n*n*t}function ta(e,t){let n=1-e;return 3*n*n*e*t}function na(e,t){return 3*(1-e)*e*e*t}function ra(e,t){return e*e*e*t}function ia(e,t,n,r,i){return ea(e,t)+ta(e,n)+na(e,r)+ra(e,i)}var aa=class extends zi{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ia(e,r.x,i.x,a.x,o.x),ia(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends zi{constructor(e=new Y,t=new Y,n=new Y,r=new Y){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Y){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ia(e,r.x,i.x,a.x,o.x),ia(e,r.y,i.y,a.y,o.y),ia(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sa=class extends zi{constructor(e=new J,t=new J){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new J){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends zi{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends zi{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set($i(e,r.x,i.x,a.x),$i(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends zi{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set($i(e,r.x,i.x,a.x),$i(e,r.y,i.y,a.y),$i(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new J){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Yi(o,s.x,c.x,l.x,u.x),Yi(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this}},fa=Object.freeze({__proto__:null,ArcCurve:Vi,CatmullRomCurve3:Ji,CubicBezierCurve:aa,CubicBezierCurve3:oa,EllipseCurve:Bi,LineCurve:sa,LineCurve3:ca,QuadraticBezierCurve:la,QuadraticBezierCurve3:ua,SplineCurve:da}),pa=class extends zi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new fa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new fa[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ma=class extends pa{constructor(e){super(),this.type=`Path`,this.currentPoint=new J,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new sa(this.currentPoint.clone(),new J(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new la(this.currentPoint.clone(),new J(e,t),new J(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new aa(this.currentPoint.clone(),new J(e,t),new J(n,r),new J(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new da([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Bi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ha=class extends ma{constructor(e){super(e),this.uuid=rt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ma().fromJSON(n))}return this}};function ga(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=_a(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=wa(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ya(a,o,n,s,c,l,0),o}function _a(e,t,n,r,i){let a;if(i===Ja(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Ga(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Ga(i/r|0,e[i],e[i+1],a);return a&&La(a,a.next)&&(Ka(a),a=a.next),a}function va(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(La(n,n.next)||Ia(n.prev,n,n.next)===0)){if(Ka(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ya(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ka(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?xa(e,r,i,a):ba(e))t.push(c.i,e.i,l.i),Ka(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Sa(va(e),t),ya(e,t,n,r,i,a,2)):o===2&&Ca(e,t,n,r,i,a):ya(va(e),t,n,r,i,a,1);break}}}function ba(e){let t=e.prev,n=e,r=e.next;if(Ia(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Pa(i,s,a,c,o,l,m.x,m.y)&&Ia(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function xa(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ia(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ja(p,m,t,n,r),v=ja(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Pa(s,u,c,d,l,f,y.x,y.y)&&Ia(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Pa(s,u,c,d,l,f,b.x,b.y)&&Ia(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Pa(s,u,c,d,l,f,y.x,y.y)&&Ia(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Pa(s,u,c,d,l,f,b.x,b.y)&&Ia(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Sa(e,t){let n=e;do{let r=n.prev,i=n.next.next;!La(r,i)&&Ra(r,n,n.next,i)&&Ha(r,i)&&Ha(i,r)&&(t.push(r.i,n.i,i.i),Ka(n),Ka(n.next),n=e=i),n=n.next}while(n!==e);return va(n)}function Ca(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Fa(o,e)){let s=Wa(o,e);o=va(o,o.next),s=va(s,s.next),ya(o,t,n,r,i,a,0),ya(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function wa(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=_a(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ma(o))}i.sort(Ta);for(let e=0;e<i.length;e++)n=Ea(i[e],n);return n}function Ta(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ea(e,t){let n=Da(e,t);if(!n)return t;let r=Wa(n,e);return va(r,r.next),va(n,n.next)}function Da(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(La(e,n))return n;do{if(La(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Na(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ha(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Oa(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Oa(e,t){return Ia(e.prev,e,t.prev)<0&&Ia(t.next,e,e.next)<0}function ka(e,t,n,r){let i=e;do i.z===0&&(i.z=ja(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Aa(i)}function Aa(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ja(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ma(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Na(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Pa(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Na(e,t,n,r,i,a,o,s)}function Fa(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Va(e,t)&&(Ha(e,t)&&Ha(t,e)&&Ua(e,t)&&(Ia(e.prev,e,t.prev)||Ia(e,t.prev,t))||La(e,t)&&Ia(e.prev,e,e.next)>0&&Ia(t.prev,t,t.next)>0)}function Ia(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function La(e,t){return e.x===t.x&&e.y===t.y}function Ra(e,t,n,r){let i=Ba(Ia(e,t,n)),a=Ba(Ia(e,t,r)),o=Ba(Ia(n,r,e)),s=Ba(Ia(n,r,t));return!!(i!==a&&o!==s||i===0&&za(e,n,t)||a===0&&za(e,r,t)||o===0&&za(n,e,r)||s===0&&za(n,t,r))}function za(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ba(e){return e>0?1:e<0?-1:0}function Va(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ra(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ha(e,t){return Ia(e.prev,e,e.next)<0?Ia(e,t,e.next)>=0&&Ia(e,e.prev,t)>=0:Ia(e,t,e.prev)<0||Ia(e,e.next,t)<0}function Ua(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Wa(e,t){let n=qa(e.i,e.x,e.y),r=qa(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ga(e,t,n,r){let i=qa(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ka(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function qa(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ja(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Ya=class{static triangulate(e,t,n=2){return ga(e,t,n)}},Xa=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Za(e),Qa(n,e);let a=e.length;t.forEach(Za);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Qa(n,t[e]);let o=Ya.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Za(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Qa(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var $a=class e extends Mr{constructor(e=new ha([new J(.5,.5),new J(-.5,.5),new J(-.5,-.5),new J(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new br(r,3)),this.setAttribute(`uv`,new br(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?eo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new Y,b=new Y,x=new Y}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Xa.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Xa.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||G(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new J(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new J(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=Xa.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ne(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ne(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=Xa.triangulateShape(e,t)}let I=F.length,L=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],L):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ne(x.x,x.y,x.z)):ne(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],L):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ne(x.x,x.y,x.z)):ne(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ne(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ne(i.x,i.y+g[s-1].y,g[s-1].x+n):ne(i.x,i.y,c+n)}}}R(),ee();function R(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];re(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];re(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];re(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];re(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ee(){let e=r.length/3,t=0;te(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];te(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function te(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ie(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ne(e,t,n){a.push(e),a.push(t),a.push(n)}function re(e,t,i){z(e),z(t),z(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);B(o[0]),B(o[1]),B(o[2])}function ie(e,t,i,a){z(e),z(t),z(a),z(t),z(i),z(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);B(s[0]),B(s[1]),B(s[3]),B(s[1]),B(s[2]),B(s[3])}function z(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function B(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return to(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new fa[i.type]().fromJSON(i)),new e(r,t.options)}},eo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new J(a,o),new J(s,c),new J(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new J(o,1-c),new J(l,1-d),new J(f,1-m),new J(h,1-_)]:[new J(s,1-c),new J(u,1-d),new J(p,1-m),new J(g,1-_)]}};function to(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var no=class e extends Mr{constructor(e=[new J(0,-.5),new J(.5,0),new J(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=K(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new Y,d=new J,f=new Y,p=new Y,m=new Y,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new br(a,3)),this.setAttribute(`uv`,new br(o,2)),this.setAttribute(`normal`,new br(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ro=class e extends Mr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new br(p,3)),this.setAttribute(`normal`,new br(m,3)),this.setAttribute(`uv`,new br(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},io=class e extends Mr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new Y,p=new J;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new br(s,3)),this.setAttribute(`normal`,new br(c,3)),this.setAttribute(`uv`,new br(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ao=class e extends Mr{constructor(e=new ha([new J(0,.5),new J(-.5,-.5),new J(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new br(r,3)),this.setAttribute(`normal`,new br(i,3)),this.setAttribute(`uv`,new br(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Xa.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Xa.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Xa.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return oo(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function oo(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var so=class e extends Mr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Y,d=new Y,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new br(p,3)),this.setAttribute(`normal`,new br(m,3)),this.setAttribute(`uv`,new br(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},co=class e extends Mr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new Y,f=new Y,p=new Y;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new br(c,3)),this.setAttribute(`normal`,new br(l,3)),this.setAttribute(`uv`,new br(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},lo=class e extends Mr{constructor(e=new ua(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Y,s=new Y,c=new J,l=new Y,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new br(u,3)),this.setAttribute(`normal`,new br(d,3)),this.setAttribute(`uv`,new br(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new fa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function uo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(po(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(po(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function fo(e){let t={};for(let n=0;n<e.length;n++){let r=uo(e[n]);for(let e in r)t[e]=r[e]}return t}function po(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function mo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ho(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Nt.workingColorSpace}var go={clone:uo,merge:fo},_o=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yo=class extends Hr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_o,this.fragmentShader=vo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=mo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new jn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Wt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Ot().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Yt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bo=class extends yo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},xo=class extends Hr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new jn(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},So=class extends Hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ne,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Co=class extends Hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function To(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Eo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Do=class extends Eo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:H,endingEnd:H}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Me:i=e,o=2*t-n;break;case U:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Me:a=e,s=2*n-t;break;case U:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Oo=class extends Eo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ko=class extends Eo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ao=class extends Eo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=No(n,t,g,y,r);i[p]=jo(x,o,_,b,m)}return i}};function jo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Mo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function No(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=jo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Mo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Po=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=wo(t,this.TimeBufferType),this.values=wo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wo(e.times,Array),values:wo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),To(e.settings)&&(n.settings={inTangents:wo(e.settings.inTangents,Array),outTangents:wo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ao(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case V:t=this.InterpolantFactoryMethodDiscrete;break;case ke:t=this.InterpolantFactoryMethodLinear;break;case Ae:t=this.InterpolantFactoryMethodSmooth;break;case je:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return V;case this.InterpolantFactoryMethodLinear:return ke;case this.InterpolantFactoryMethodSmooth:return Ae;case this.InterpolantFactoryMethodBezier:return je}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;To(this.settings)&&(Fo(this.settings.inTangents,e),Fo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;To(this.settings)&&(Io(this.settings.inTangents,e),Io(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ue(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ae,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,To(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Fo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Io(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Po.prototype.ValueTypeName=``,Po.prototype.TimeBufferType=Float32Array,Po.prototype.ValueBufferType=Float32Array,Po.prototype.DefaultInterpolation=ke;var Lo=class extends Po{constructor(e,t,n){super(e,t,n)}};Lo.prototype.ValueTypeName=`bool`,Lo.prototype.ValueBufferType=Array,Lo.prototype.DefaultInterpolation=V,Lo.prototype.InterpolantFactoryMethodLinear=void 0,Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}};Ro.prototype.ValueTypeName=`color`;var zo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}};zo.prototype.ValueTypeName=`number`;var Bo=class extends Eo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Tt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Vo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}};Vo.prototype.ValueTypeName=`quaternion`,Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Po{constructor(e,t,n){super(e,t,n)}};Ho.prototype.ValueTypeName=`string`,Ho.prototype.ValueBufferType=Array,Ho.prototype.DefaultInterpolation=V,Ho.prototype.InterpolantFactoryMethodLinear=void 0,Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}};Uo.prototype.ValueTypeName=`vector`;var Wo={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Go(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Go(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Go(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Ko=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},qo=class{constructor(e){this.manager=e===void 0?Ko:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qo.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Jo=new WeakMap,Yo=class extends qo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Wo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Jo.get(a);e===void 0&&(e=[],Jo.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=We(`img`);function s(){l(),t&&t(this);let n=Jo.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Jo.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Wo.remove(`image:${e}`);let n=Jo.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Jo.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Wo.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Xo=class extends qo{constructor(e){super(e)}load(e,t,n,r){let i=new Ut,a=new Yo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Zo=class extends Cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new jn(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qo=class extends Zo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},$o=new Yt,es=new Y,ts=new Y,ns=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;es.setFromMatrixPosition(e.matrixWorld),t.position.copy(es),ts.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ts),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){$o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($o,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply($o)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rs=new Y,is=new Tt,as=new Y,os=class extends Cn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Ve,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rs,is,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rs,is,as.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(rs,is,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rs,is,as.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ss=new Y,cs=new J,ls=new J,us=class extends os{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nt*2*Math.atan(Math.tan(tt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,cs,ls),t.subVectors(ls,cs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ds=class extends os{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fs=class extends ns{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ps=class extends Zo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new fs}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ms=class extends Mr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},hs=-90,gs=1,_s=class extends Cn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new us(hs,gs,e,t);r.layers=this.layers,this.add(r);let i=new us(hs,gs,e,t);i.layers=this.layers,this.add(i);let a=new us(hs,gs,e,t);a.layers=this.layers,this.add(a);let o=new us(hs,gs,e,t);o.layers=this.layers,this.add(o);let s=new us(hs,gs,e,t);s.layers=this.layers,this.add(s);let c=new us(hs,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vs=class extends us{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ys=`\\[\\]\\.:\\/`,bs=RegExp(`[\\[\\]\\.:\\/]`,`g`),xs=`[^\\[\\]\\.:\\/]`,Ss=`[^`+ys.replace(`\\.`,``)+`]`,Cs=`((?:WC+[\\/:])*)`.replace(`WC`,xs),ws=`(WCOD+)?`.replace(`WCOD`,Ss),Ts=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,xs),Es=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,xs),Ds=RegExp(`^`+Cs+ws+Ts+Es+`$`),Os=[`material`,`materials`,`bones`,`map`],ks=class{constructor(e,t,n){let r=n||As.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},As=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(bs,``)}static parseTrackName(e){let t=Ds.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Os.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};As.Composite=ks,As.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},As.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},As.prototype.GetterByBindingType=[As.prototype._getValue_direct,As.prototype._getValue_array,As.prototype._getValue_arrayElement,As.prototype._getValue_toArray],As.prototype.SetterByBindingTypeAndVersioning=[[As.prototype._setValue_direct,As.prototype._setValue_direct_setNeedsUpdate,As.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[As.prototype._setValue_array,As.prototype._setValue_array_setNeedsUpdate,As.prototype._setValue_array_setMatrixWorldNeedsUpdate],[As.prototype._setValue_arrayElement,As.prototype._setValue_arrayElement_setNeedsUpdate,As.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[As.prototype._setValue_fromArray,As.prototype._setValue_fromArray_setNeedsUpdate,As.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var js=class extends Nr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Ms=new Yt,Ns=class{constructor(e,t,n=0,r=1/0){this.ray=new qr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new sn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):G(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Ms.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ms),this}intersectObject(e,t=!0,n=[]){return Fs(e,this,n,t),n.sort(Ps),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Fs(e[r],this,n,t);return n.sort(Ps),n}};function Ps(e,t){return e.distance-t.distance}function Fs(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Fs(r[e],t,n,!0)}}var Is=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=K(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(K(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Ls=class extends Qe{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Rs(e,t,n,r){let i=zs(r);switch(n){case w:return e*t;case k:case A:return e*t/i.components*i.byteLength;case j:case M:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case N:return e*t*4/i.components*i.byteLength;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case I:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ee:case ne:return Math.max(e,16)*Math.max(t,8)/4;case R:case te:return Math.max(e,8)*Math.max(t,8)/2;case re:case ie:case B:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case z:case oe:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case de:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case be:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Se:case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*8;case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function zs(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Bs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Vs(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Hs={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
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
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`},Z={common:{diffuse:{value:new jn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jn(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new jn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new jn(0xffffff)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Us={basic:{uniforms:fo([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:Hs.meshbasic_vert,fragmentShader:Hs.meshbasic_frag},lambert:{uniforms:fo([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new jn(0)},envMapIntensity:{value:1}}]),vertexShader:Hs.meshlambert_vert,fragmentShader:Hs.meshlambert_frag},phong:{uniforms:fo([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new jn(0)},specular:{value:new jn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Hs.meshphong_vert,fragmentShader:Hs.meshphong_frag},standard:{uniforms:fo([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new jn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Hs.meshphysical_vert,fragmentShader:Hs.meshphysical_frag},toon:{uniforms:fo([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new jn(0)}}]),vertexShader:Hs.meshtoon_vert,fragmentShader:Hs.meshtoon_frag},matcap:{uniforms:fo([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:Hs.meshmatcap_vert,fragmentShader:Hs.meshmatcap_frag},points:{uniforms:fo([Z.points,Z.fog]),vertexShader:Hs.points_vert,fragmentShader:Hs.points_frag},dashed:{uniforms:fo([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Hs.linedashed_vert,fragmentShader:Hs.linedashed_frag},depth:{uniforms:fo([Z.common,Z.displacementmap]),vertexShader:Hs.depth_vert,fragmentShader:Hs.depth_frag},normal:{uniforms:fo([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:Hs.meshnormal_vert,fragmentShader:Hs.meshnormal_frag},sprite:{uniforms:fo([Z.sprite,Z.fog]),vertexShader:Hs.sprite_vert,fragmentShader:Hs.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Hs.background_vert,fragmentShader:Hs.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Hs.backgroundCube_vert,fragmentShader:Hs.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Hs.cube_vert,fragmentShader:Hs.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Hs.equirect_vert,fragmentShader:Hs.equirect_frag},distance:{uniforms:fo([Z.common,Z.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Hs.distance_vert,fragmentShader:Hs.distance_frag},shadow:{uniforms:fo([Z.lights,Z.fog,{color:{value:new jn(0)},opacity:{value:1}}]),vertexShader:Hs.shadow_vert,fragmentShader:Hs.shadow_frag}};Us.physical={uniforms:fo([Us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new jn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new jn(0)},specularColor:{value:new jn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Hs.meshphysical_vert,fragmentShader:Hs.meshphysical_frag};var Ws={r:0,b:0,g:0},Gs=new Yt,Ks=new Ot;Ks.set(-1,0,0,0,1,0,0,0,1);function qs(e,t,n,r,i,a){let o=new jn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new X(new Ii(1,1,1),new yo({name:`BackgroundCubeMaterial`,uniforms:uo(Us.backgroundCube.uniforms),vertexShader:Us.backgroundCube.vertexShader,fragmentShader:Us.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Gs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ks),l.material.toneMapped=Nt.getTransfer(i.colorSpace)!==Le,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new X(new ro(2,2),new yo({name:`BackgroundMaterial`,uniforms:uo(Us.background.uniforms),vertexShader:Us.background.vertexShader,fragmentShader:Us.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Nt.getTransfer(i.colorSpace)!==Le,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ws,ho(e)),n.buffers.color.setClear(Ws.r,Ws.g,Ws.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Js(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ys(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Xs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(W(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Zs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Br,s=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Qs=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ji(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ii(5,5,5),i=new yo({name:`CubemapFromEquirect`,uniforms:uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new X(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new _s(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},$s=256,ec=3,tc=20,nc=256,rc=16,ic=3,ac=new Y,oc=new jn,sc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _s(1,10,null),this._boxMesh=new X(new Ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ac}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(oc));let h=new _s(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($s,bt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?$s:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cc(e,!1,!1),n=Math.log2(e)-ec;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=mc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=uc(),this._integrationMaterial=dc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/rc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ic)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(nc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function cc(e,t,n){return new Qs(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:Fe,depthBuffer:n})}function lc(e,t,n){return new yo({name:e,uniforms:t,vertexShader:Hs.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function uc(){return lc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nc}u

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
	`)}function dc(){return lc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rc}},`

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
	`)}function fc(){return lc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tc}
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
	`)}function pc(){return lc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function mc(){return lc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Qs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new sc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new sc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function gc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ye(`WebGLRenderer: `+e+` extension not supported.`),t}}}function _c(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?yr:vr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function vc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function yc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function bc(e,t,n){let r=new WeakMap,i=new Wt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new qt(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new J(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function xc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Sc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Cc(e,t,n,r,i,a){let o=new Kt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Mr;u.setAttribute(`position`,new br([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new br([0,2,0,0,2,0],2));let d=new bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new X(u,d),p=new ds(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new Kt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new Kt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ni(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Nt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Sc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var wc=new Ut,Tc=new Ni(1,1),Ec=new Pi(1),Dc=new qt,Oc=new Jt,kc=new ji,Ac=[],jc=[],Mc=new Float32Array(16),Nc=new Float32Array(9),Pc=new Float32Array(4);function Fc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ac[i];if(a===void 0&&(a=new Float32Array(i),Ac[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ic(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Lc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Rc(e,t){let n=jc[t];n===void 0&&(n=new Int32Array(t),jc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function zc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ic(n,t))return;e.uniform2fv(this.addr,t),Lc(n,t)}}function Vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ic(n,t))return;e.uniform3fv(this.addr,t),Lc(n,t)}}function Hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ic(n,t))return;e.uniform4fv(this.addr,t),Lc(n,t)}}function Uc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ic(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Lc(n,t)}else{if(Ic(n,r))return;Pc.set(r),e.uniformMatrix2fv(this.addr,!1,Pc),Lc(n,r)}}function Wc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ic(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Lc(n,t)}else{if(Ic(n,r))return;Nc.set(r),e.uniformMatrix3fv(this.addr,!1,Nc),Lc(n,r)}}function Gc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ic(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Lc(n,t)}else{if(Ic(n,r))return;Mc.set(r),e.uniformMatrix4fv(this.addr,!1,Mc),Lc(n,r)}}function Kc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ic(n,t))return;e.uniform2iv(this.addr,t),Lc(n,t)}}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ic(n,t))return;e.uniform3iv(this.addr,t),Lc(n,t)}}function Yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ic(n,t))return;e.uniform4iv(this.addr,t),Lc(n,t)}}function Xc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ic(n,t))return;e.uniform2uiv(this.addr,t),Lc(n,t)}}function Qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ic(n,t))return;e.uniform3uiv(this.addr,t),Lc(n,t)}}function $c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ic(n,t))return;e.uniform4uiv(this.addr,t),Lc(n,t)}}function el(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function tl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?el(Tc):wc,n.setTexture2D(t||a,i)}function nl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Oc,i)}function rl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?el(Ec):kc,n.setTextureCube(t||a,i)}function il(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Dc,i)}function al(e){switch(e){case 5126:return zc;case 35664:return Bc;case 35665:return Vc;case 35666:return Hc;case 35674:return Uc;case 35675:return Wc;case 35676:return Gc;case 5124:case 35670:return Kc;case 35667:case 35671:return qc;case 35668:case 35672:return Jc;case 35669:case 35673:return Yc;case 5125:return Xc;case 36294:return Zc;case 36295:return Qc;case 36296:return $c;case 35678:case 36198:case 36298:case 36306:case 35682:return tl;case 35679:case 36299:case 36307:return nl;case 35680:case 36300:case 36308:case 36293:return rl;case 36289:case 36303:case 36311:case 36292:return il}}function ol(e,t){e.uniform1fv(this.addr,t)}function sl(e,t){let n=Fc(t,this.size,2);e.uniform2fv(this.addr,n)}function cl(e,t){let n=Fc(t,this.size,3);e.uniform3fv(this.addr,n)}function ll(e,t){let n=Fc(t,this.size,4);e.uniform4fv(this.addr,n)}function ul(e,t){let n=Fc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function dl(e,t){let n=Fc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fl(e,t){let n=Fc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function pl(e,t){e.uniform1iv(this.addr,t)}function ml(e,t){e.uniform2iv(this.addr,t)}function hl(e,t){e.uniform3iv(this.addr,t)}function gl(e,t){e.uniform4iv(this.addr,t)}function _l(e,t){e.uniform1uiv(this.addr,t)}function vl(e,t){e.uniform2uiv(this.addr,t)}function yl(e,t){e.uniform3uiv(this.addr,t)}function bl(e,t){e.uniform4uiv(this.addr,t)}function xl(e,t,n){let r=this.cache,i=t.length,a=Rc(n,i);Ic(r,a)||(e.uniform1iv(this.addr,a),Lc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?el(Tc):wc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Sl(e,t,n){let r=this.cache,i=t.length,a=Rc(n,i);Ic(r,a)||(e.uniform1iv(this.addr,a),Lc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Oc,a[e])}function Cl(e,t,n){let r=this.cache,i=t.length,a=Rc(n,i);Ic(r,a)||(e.uniform1iv(this.addr,a),Lc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?el(Ec):kc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function wl(e,t,n){let r=this.cache,i=t.length,a=Rc(n,i);Ic(r,a)||(e.uniform1iv(this.addr,a),Lc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Dc,a[e])}function Tl(e){switch(e){case 5126:return ol;case 35664:return sl;case 35665:return cl;case 35666:return ll;case 35674:return ul;case 35675:return dl;case 35676:return fl;case 5124:case 35670:return pl;case 35667:case 35671:return ml;case 35668:case 35672:return hl;case 35669:case 35673:return gl;case 5125:return _l;case 36294:return vl;case 36295:return yl;case 36296:return bl;case 35678:case 36198:case 36298:case 36306:case 35682:return xl;case 35679:case 36299:case 36307:return Sl;case 35680:case 36300:case 36308:case 36293:return Cl;case 36289:case 36303:case 36311:case 36292:return wl}}var El=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=al(t.type)}},Dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tl(t.type)}},Ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Al(e,t){e.seq.push(t),e.map[t.id]=t}function jl(e,t,n){let r=e.name,i=r.length;for(kl.lastIndex=0;;){let a=kl.exec(r),o=kl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Al(n,l===void 0?new El(s,e,t):new Dl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ol(s),Al(n,e)),n=e}}}var Ml=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);jl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Nl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Pl=37297,Fl=0;function Il(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ll=new Ot;function Rl(e){Nt._getMatrix(Ll,Nt.workingColorSpace,e);let t=`mat3( ${Ll.elements.map(e=>e.toFixed(4))} )`;switch(Nt.getTransfer(e)){case Ie:return[t,`LinearTransferOETF`];case Le:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function zl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Il(e.getShaderSource(t),r)}return i}function Bl(e,t){let n=Rl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Vl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Hl(e,t){let n=Vl[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ul=new Y;function Wl(){return Nt.getLuminanceCoefficients(Ul),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ul.x.toFixed(4)}, ${Ul.y.toFixed(4)}, ${Ul.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Gl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Jl).join(`
`)}function Kl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ql(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Jl(e){return e!==``}function Yl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zl=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(e){return e.replace(Zl,$l)}function $l(e,t){let n=Hs[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ql(n)}var eu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(e){return e.replace(eu,nu)}function nu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ru(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var iu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function au(e){return iu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var ou={302:`ENVMAP_MODE_REFRACTION`};function su(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ou[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var cu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function lu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:cu[e.combine]||`ENVMAP_BLENDING_NONE`}function uu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=au(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=su(n),d=lu(n),f=Gl(n),p=Kl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Jl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Jl).join(`
`),g.length>0&&(g+=`
`)):(h=[ru(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Jl).join(`
`),g=[ru(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Hs.tonemapping_pars_fragment,n.toneMapping===0?``:Hl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Hs.colorspace_pars_fragment,Bl(`linearToOutputTexel`,n.outputColorSpace),Wl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Jl).join(`
`)),o=Ql(o),o=Yl(o,n),o=Xl(o,n),s=Ql(s),s=Yl(s,n),s=Xl(s,n),o=tu(o),s=tu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Nl(i,i.VERTEX_SHADER,v),x=Nl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=zl(i,b,`vertex`),n=zl(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Ml(i,m),w=ql(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Pl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Fl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var du=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pu(e),t.set(e,n)),n}},pu=class{constructor(e){this.id=du++,this.code=e,this.usedTimes=0}};function mu(e){return e===1030||e===37490||e===36285}function hu(e,t,n,r,i,a){let o=new sn,s=new fu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Us[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,L=I&&b.isPMREMTexture===!0,R=!!i.aoMap,ee=!!i.lightMap,te=!!i.bumpMap&&i.wireframe===!1,ne=!!i.normalMap,re=!!i.displacementMap,ie=!!i.emissiveMap,z=!!i.metalnessMap,B=!!i.roughnessMap,ae=i.anisotropy>0,oe=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,le=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,pe=ae&&!!i.anisotropyMap,me=oe&&!!i.clearcoatMap,he=oe&&!!i.clearcoatNormalMap,ge=oe&&!!i.clearcoatRoughnessMap,_e=se&&!!i.diffuseRoughnessMap,ve=ue&&!!i.iridescenceMap,ye=ue&&!!i.iridescenceThicknessMap,be=de&&!!i.sheenColorMap,xe=de&&!!i.sheenRoughnessMap,Se=!!i.specularMap,Ce=!!i.specularColorMap,we=!!i.specularIntensityMap,Te=fe&&!!i.transmissionMap,Ee=fe&&!!i.thicknessMap,De=!!i.gradientMap,Oe=!!i.alphaMap,V=i.alphaTest>0,ke=!!i.alphaHash,Ae=!!i.extensions,je=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(je=e.toneMapping);let H=L?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Me={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:L,envMapMaxLod:L?H.length-1:null,envMapSize:L?H[0].width:null,aoMap:R,lightMap:ee,bumpMap:te,normalMap:ne,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:ne&&i.normalMapType===1,normalMapTangentSpace:ne&&i.normalMapType===0,packedNormalMap:ne&&i.normalMapType===0&&mu(i.normalMap.format),metalnessMap:z,roughnessMap:B,anisotropy:ae,anisotropyMap:pe,clearcoat:oe,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,diffuseRoughness:se,diffuseRoughnessMap:_e,dispersion:ce,retroreflection:le,iridescence:ue,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:de,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:fe,transmissionMap:Te,thicknessMap:Ee,gradientMap:De,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Oe,alphaTest:V,alphaHash:ke,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:R&&p(i.aoMap.channel),lightMapUv:ee&&p(i.lightMap.channel),bumpMapUv:te&&p(i.bumpMap.channel),normalMapUv:ne&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:z&&p(i.metalnessMap.channel),roughnessMapUv:B&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:me&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(i.sheenRoughnessMap.channel),specularMapUv:Se&&p(i.specularMap.channel),specularColorMapUv:Ce&&p(i.specularColorMap.channel),specularIntensityMapUv:we&&p(i.specularIntensityMap.channel),transmissionMapUv:Te&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:Oe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ne||ae),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Oe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ne===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Nt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ae&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ae&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Us[t];n=go.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new uu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function gu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function _u(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function yu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||_u),r.length>1&&r.sort(t||vu),i.length>1&&i.sort(t||vu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function bu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new yu,e.set(t,[i])):n>=r.length?(i=new yu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function xu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Y,color:new jn};break;case`SpotLight`:n={position:new Y,direction:new Y,color:new jn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Y,color:new jn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Y,skyColor:new jn,groundColor:new jn};break;case`RectAreaLight`:n={color:new jn,position:new Y,halfWidth:new Y,halfHeight:new Y}}return e[t.id]=n,n}}}function Su(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Cu=0;function wu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Tu(e){let t=new xu,n=Su(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Y);let i=new Y,a=new Yt,o=new Yt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(wu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Cu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Eu(e){let t=new Tu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Du(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Eu(e),t.set(n,[a])):r>=i.length?(a=new Eu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ou=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ku=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Au=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],ju=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Mu=new Yt,Nu=new Y,Pu=new Y;function Fu(e,t,n){let r=new xi,i=new J,o=new J,s=new Wt,l=new So,u=new Co,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new yo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:Ou,fragmentShader:ku}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new Mr;y.setAttribute(`position`,new _r(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new X(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){W(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Kt(i.x,i.y,{format:j,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ni(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new Qs(i.x),p.map.depthTexture=new Pi(i.x,g)):(p.map=new Kt(i.x,i.y),p.map.depthTexture=new Ni(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Nu.setFromMatrixPosition(d.matrixWorld),e.position.copy(Nu),Pu.copy(e.position),Pu.add(Au[t]),e.up.copy(ju[t]),e.lookAt(Pu),e.updateMatrixWorld(),n.makeTranslation(-Nu.x,-Nu.y,-Nu.z),Mu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Mu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Kt(i.x,i.y,{format:j,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Iu(e,t){function n(){let t=!1,n=new Wt,r=null,i=new Wt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ze[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new jn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,L={},R=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new Wt().fromArray(R),ne=new Wt().fromArray(ee);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),z(e.DEPTH_TEST),o.setFunc(3),fe(!1),pe(1),z(e.CULL_FACE),ue(0);function z(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function B(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ae(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function oe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function se(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(B(e.BLEND),g=!1);else if(g===!1&&(z(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ce[n],ce[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function de(t,n){t.side===2?B(e.CULL_FACE):z(e.CULL_FACE);let r=t.side===1;n&&(r=!r),fe(r),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)}function fe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function pe(t){t===0?B(e.CULL_FACE):(z(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function me(t){t!==k&&(N&&e.lineWidth(t),k=t)}function he(t,n,r){t?(z(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):B(e.POLYGON_OFFSET_FILL)}function ge(t){t?z(e.SCISSOR_TEST):B(e.SCISSOR_TEST)}function _e(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function ve(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=L[r];i===void 0&&(i={type:void 0,texture:void 0},L[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)}function ye(){let t=L[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function be(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function xe(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Se(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Ce(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function we(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Ee(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function De(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Oe(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function V(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function ke(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ae(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function je(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))}function H(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))}function Me(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function U(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ne(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,L={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new jn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:z,disable:B,bindFramebuffer:ae,drawBuffers:oe,useProgram:se,setBlending:ue,setMaterial:de,setFlipSided:fe,setCullFace:pe,setLineWidth:me,setPolygonOffset:he,setScissorTest:ge,activeTexture:_e,bindTexture:ve,unbindTexture:ye,compressedTexImage2D:be,compressedTexImage3D:xe,texImage2D:Oe,texImage3D:V,pixelStorei:Ae,getParameter:ke,updateUBOMapping:Me,uniformBlockBinding:U,texStorage2D:Ee,texStorage3D:De,texSubImage2D:Se,texSubImage3D:Ce,compressedTexSubImage2D:we,compressedTexSubImage3D:Te,scissor:je,viewport:H,reset:Ne}}function Lu(e,t,d,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new J,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):We(`canvas`)}function D(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ie:Nt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function L(e){ee(e.target)}function R(e){te(e.target)}function ee(e){e.removeEventListener(`dispose`,L),I(e),ne(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function te(e){e.removeEventListener(`dispose`,R),I(e),ie(e)}function ne(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&re(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function re(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ie(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ee(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let z=0;function B(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,n){let r=f.get(t);if(t.isVideoTexture&&Ce(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function oe(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?he(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let se={[n]:e.REPEAT,[r]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},ce={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&W(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,se[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,L),F(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=B(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=fe(r.start,n.width,4),c=fe(t.start,n.width,4);r.start<=i+1&&s===c&&fe(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function me(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=de(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Nt.getPrimaries(Nt.workingColorSpace),r=n.colorSpace===``?null:Nt.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=D(n.image,!1,p.maxTextureSize);t=we(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=M(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);ue(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=P(n,t);if(n.isDepthTexture)u=N(n.format===O,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&pe(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=Rs(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=Rs(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Te(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Te(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function he(t,n,r){if(n.image.length!==6)return;let i=de(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Nt.getPrimaries(Nt.workingColorSpace),s=n.colorSpace===``?null:Nt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=D(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=we(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=M(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=P(n,h);ue(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=N(n.format===O,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Te(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ge(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=M(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Se(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,xe(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=M(a.internalFormat,o,s,a.normalized,a.colorSpace);Se(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?oe(n.depthTexture,0):ae(n.depthTexture,0);let s=a.__webglTexture,c=xe(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Se(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)Se(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)ve(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(n.__webglFramebuffer[0],t,0):ve(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),_e(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(p.maxSamples,e.samples)}function Se(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Nt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=z;return e>=p.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),z+=1,e},this.resetTextureUnits=function(){z=0},this.getTextureUnits=function(){return z},this.setTextureUnits=function(e){z=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?me(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?me(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=oe,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&ge(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&ye(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,R),F(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Se(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=M(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),ue(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)ge(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else ge(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),ue(s,i),ge(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),ue(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)ge(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else ge(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):ee(t))}C.clear(),b.clear()}}function Ru(e,t){function n(n,r=``){let i,a=Nt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var zu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bu=`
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

}`,Vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yo({vertexShader:zu,fragmentShader:Bu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new ro(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends Qe{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new Vu,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new J,k=null,A=null,j=new us;j.viewport=new Wt;let M=new us;M.viewport=new Wt;let N=[j,M],P=new vs,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new En,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new En,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new En,C[e]=t),t.getHandSpace()};function L(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,z.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Kt(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new Ni(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Kt(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),z.setContext(r),z.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;te(P,i);for(let e=0;e<a.length;e++)te(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,P,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let re=null;function ie(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new us,o.layers.enable(n),o.viewport=new Wt,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Fi,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let z=new Bs;z.setAnimationLoop(ie),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},Uu=new Yt,Wu=new Ot;Wu.set(-1,0,0,0,1,0,0,0,1);function Gu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ho(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Uu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Wu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ku(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var qu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ju=null;function Yu(){return Ju===null&&(Ju=new ci(qu,16,16,j,v),Ju.name=`DFG_LUT`,Ju.minFilter=c,Ju.magFilter=c,Ju.wrapS=r,Ju.wrapT=r,Ju.generateMipmaps=!1,Ju.needsUpdate=!0),Ju}var Xu=class{constructor(e={}){let{canvas:t=Ge(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=d}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let S=h,C=new Set([N,M,A]),w=new Set([d,g,m,x,y,b]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,j=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,R=null,ee=null,te=null,ne=null;this._outputColorSpace=Pe;let re=0,ie=0,z=null,B=-1,ae=null,oe=new Wt,se=new Wt,ce=null,le=new jn(0),ue=0,de=t.width,fe=t.height,pe=1,me=null,he=null,ge=new Wt(0,0,de,fe),_e=new Wt(0,0,de,fe),ve=!1,ye=new xi,be=new Ci,xe=!1,Se=!1,Ce=new Yt,we=new Y,Te=new Wt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Oe(){return z===null?pe:1}let V=n;function ke(e,n){return t.getContext(e,n)}let Ae,je,H,Me,U,Ne,Fe,Ie,Le,Re,ze,Be,He,Ue,We,Ke,Je,Ye,Ze,Qe,$e,et,tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,K,!1),t.addEventListener(`webglcontextrestored`,it,!1),t.addEventListener(`webglcontextcreationerror`,at,!1),V===null){let t=`webgl2`;if(V=ke(t,e),V===null)throw ke(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nt()}catch(e){throw t.removeEventListener(`webglcontextlost`,K,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,at,!1),G(`WebGLRenderer: `+e.message),e}function nt(){Ae=new gc(V),Ae.init(),$e=new Ru(V,Ae),je=new Xs(V,Ae,e,$e),H=new Iu(V,Ae),je.reversedDepthBuffer&&p&&H.buffers.depth.setReversed(!0),ee=V.createFramebuffer(),te=V.createFramebuffer(),ne=V.createFramebuffer(),Me=new yc(V),U=new gu,Ne=new Lu(V,Ae,H,U,je,$e,Me),Fe=new hc(I),Ie=new Vs(V),et=new Js(V,Ie),Le=new _c(V,Ie,Me,et),Re=new xc(V,Le,Ie,et,Me),Ye=new bc(V,je,Ne),We=new Zs(U),ze=new hu(I,Fe,Ae,je,et,We),Be=new Gu(I,U),He=new bu,Ue=new Du(Ae),Je=new qs(I,Fe,H,Re,_,s),Ke=new Fu(I,Re,je),tt=new Ku(V,Me,je,H),Ze=new Ys(V,Ae,Me),Qe=new vc(V,Ae,Me),Me.programs=ze.programs,I.capabilities=je,I.extensions=Ae,I.properties=U,I.renderLists=He,I.shadowMap=Ke,I.state=H,I.info=Me}S!==1009&&(F=new Cc(S,t.width,t.height,o,r,i));let rt=new Hu(I,V);this.xr=rt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(e){e!==void 0&&(pe=e,this.setSize(de,fe,!1))},this.getSize=function(e){return e.set(de,fe)},this.setSize=function(e,n,r=!0){rt.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(de=e,fe=n,t.width=Math.floor(e*pe),t.height=Math.floor(n*pe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(de*pe,fe*pe).floor()},this.setDrawingBufferSize=function(e,n,r){de=e,fe=n,pe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(ge)},this.setViewport=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),H.viewport(oe.copy(ge).multiplyScalar(Oe()).round())},this.getScissor=function(e){return e.copy(_e)},this.setScissor=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),H.scissor(se.copy(_e).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){H.setScissorTest(ve=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){he=e},this.getClearColor=function(e){return e.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(z!==null){let t=z.texture.format;e=C.has(t)}if(e){let e=z.texture.type,t=w.has(e),n=Je.getClearColor(),r=Je.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,V.clearBufferuiv(V.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,V.clearBufferiv(V.COLOR,0,E))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),R=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,K,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,at,!1),Je.dispose(),He.dispose(),Ue.dispose(),Ne.dispose(),U.dispose(),Fe.dispose(),Re.dispose(),Le.dispose(),et.dispose(),tt.dispose(),ze.dispose(),rt.dispose(),rt.removeEventListener(`sessionstart`,ft),rt.removeEventListener(`sessionend`,pt),mt.stop()};function K(e){e.preventDefault(),qe(`WebGLRenderer: Context Lost.`),L=!0}function it(){qe(`WebGLRenderer: Context Restored.`),L=!1;let e=Me.autoReset,t=Ke.enabled,n=Ke.autoUpdate,r=Ke.needsUpdate,i=Ke.type;nt(),Me.autoReset=e,Ke.enabled=t,Ke.autoUpdate=n,Ke.needsUpdate=r,Ke.type=i}function at(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ot(e){let t=e.target;t.removeEventListener(`dispose`,ot),st(t)}function st(e){ct(e),U.remove(e)}function ct(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){ze.releaseProgram(e)}),e.isShaderMaterial&&ze.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ee);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=q(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Le.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;et.setup(i,r,s,n,c);let h,g=Ze;if(c!==null&&(h=Ie.get(c),g=Qe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*Oe()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*Oe()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(Ae.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ie.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function lt(e,t,n,r){R!==null&&e.isNodeMaterial&&R.setObject(r,e),xe===!0&&We.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xt(e,t,r),e.side=0,e.needsUpdate=!0,xt(e,t,r),e.side=2):xt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),R!==null&&R.renderStart(e,t,n),k=Ue.get(n),k.init(t),P.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),R!==null&&R.updateLights(k.state.lightsArray),Se=this.localClippingEnabled,xe=We.init(this.clippingPlanes,Se),xe===!0&&We.setGlobalState(this.clippingPlanes,t),R!==null&&Ke.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];lt(o,n,t,e),r.add(o)}else lt(i,n,t,e),r.add(i)}}),k=P.pop(),R!==null&&R.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ae.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ut=null;function dt(e){ut&&ut(e)}function ft(){mt.stop()}function pt(){mt.start()}let mt=new Bs;mt.setAnimationLoop(dt),typeof self<`u`&&mt.setContext(self),this.setAnimationLoop=function(e){ut=e,rt.setAnimationLoop(e),e===null?mt.stop():mt.start()},rt.addEventListener(`sessionstart`,ft),rt.addEventListener(`sessionend`,pt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(L===!0)return;R!==null&&R.renderStart(e,t);let n=rt.enabled===!0&&rt.isPresenting===!0,r=F!==null&&(z===null||n)&&F.begin(I,z);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(t),t=rt.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,z),k=Ue.get(e,P.length),k.init(t),k.state.textureUnits=Ne.getTextureUnits(),P.push(k),Ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?be.setFromArrayCamera(t):ye.setFromProjectionMatrix(Ce,Ve,t.reversedDepth),Se=this.localClippingEnabled,xe=We.init(this.clippingPlanes,Se),O=He.get(e,j.length),O.init(),j.push(O),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&ht(e,t,-1/0,I.sortObjects)}ht(e,t,0,I.sortObjects),O.finish(),R!==null&&R.updateLights(k.state.lightsArray),I.sortObjects===!0&&O.sort(me,he),De=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,De&&Je.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),xe===!0&&We.beginShadows();let i=k.state.shadowsArray;if(Ke.render(i,e,t),xe===!0&&We.endShadows(),(r&&F.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_t(n,r,e,i[t]);De&&Je.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gt(O,e,n,n.viewport)}}else r.length>0&&_t(n,r,e,t),De&&Je.render(e),gt(O,e,t)}z!==null&&ie===0&&(Ne.updateMultisampleRenderTarget(z),Ne.updateRenderTargetMipmap(z)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),et.resetDefaultState(),B=-1,ae=null,P.pop(),P.length>0?(k=P[P.length-1],Ne.setTextureUnits(k.state.textureUnits),xe===!0&&We.setGlobalState(I.clippingPlanes,k.state.camera)):k=null,j.pop(),O=j.length>0?j[j.length-1]:null,R!==null&&R.renderEnd()};function ht(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Te.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ce);let i=Re.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Te.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Re.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Te.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Te.copy(e.boundingSphere.center)),Te.applyMatrix4(e.matrixWorld).applyMatrix4(Ce)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Te.z,s,t)}}else a.visible&&O.push(e,i,a,n,Te.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ht(i[e],t,n,r)}function gt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),xe===!0&&We.setGlobalState(I.clippingPlanes,n),r&&H.viewport(oe.copy(r)),i.length>0&&vt(i,t,n),a.length>0&&vt(a,t,n),o.length>0&&vt(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function _t(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Ae.has(`EXT_color_buffer_half_float`)||Ae.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Kt(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,je.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||oe;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),l=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(le),ue=I.getClearAlpha(),ue<1&&I.setClearColor(0xffffff,.5),I.clear(),De&&Je.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),xe===!0&&We.setGlobalState(I.clippingPlanes,r),vt(e,n,r),Ne.updateMultisampleRenderTarget(a),Ne.updateRenderTargetMipmap(a),Ae.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ne.updateMultisampleRenderTarget(a),Ne.updateRenderTargetMipmap(a))}I.setRenderTarget(s,c,l),I.setClearColor(le,ue),p!==void 0&&(r.viewport=p),I.toneMapping=f}function vt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yt(o,t,n,s,l,c)}}function yt(e,t,n,r,i,a){R!==null&&i.isNodeMaterial&&R.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function bt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xt(e,t,n){t.isScene!==!0&&(t=Ee);let r=U.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=ze.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=ze.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Fe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ot),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wt(e,s),d}else s.uniforms=ze.getUniforms(e),R!==null&&e.isNodeMaterial&&R.build(e,n,s),e.onBeforeCompile(s,I),d=ze.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=We.uniform),wt(e,s),r.needsLights=Tt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function St(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ct(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ml.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wt(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function q(e,t,n,r,i){t.isScene!==!0&&(t=Ee),Ne.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=z===null?I.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Nt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Fe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),y=k.state.lights;if(xe===!0&&(Se===!0||e!==ae)){let t=e===ae&&r.id===B;We.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==We.numPlanes||v.numIntersection!==We.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?St(r,t,i,s,h):xt(r,t,i),R&&r.isNodeMaterial&&R.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(H.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==B&&(B=r.id,w=!0),C||ae!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(V,`projectionMatrix`,e.projectionMatrix),E.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(V,we.setFromMatrixPosition(e.matrixWorld)),je.logarithmicDepthBuffer&&E.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),ae!==e&&(ae=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(V,`sunShadowMap`,y.state.sunShadowMap,Ne),y.state.directionalShadowMap.length>0&&E.setValue(V,`directionalShadowMap`,y.state.directionalShadowMap,Ne),y.state.spotShadowMap.length>0&&E.setValue(V,`spotShadowMap`,y.state.spotShadowMap,Ne),y.state.pointShadowMap.length>0&&E.setValue(V,`pointShadowMap`,y.state.pointShadowMap,Ne)),i.isSkinnedMesh){E.setOptional(V,i,`bindMatrix`),E.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(V,`boneTexture`,e.boneTexture,Ne))}i.isBatchedMesh&&(E.setOptional(V,i,`batchingTexture`),E.setValue(V,`batchingTexture`,i._matricesTexture,Ne),E.setOptional(V,i,`batchingIdTexture`),E.setValue(V,`batchingIdTexture`,i._indirectTexture,Ne),E.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(V,`batchingColorTexture`,i._colorsTexture,Ne));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ye.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Yu()),w){if(E.setValue(V,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&J(O,T),a&&r.fog===!0&&Be.refreshFogUniforms(O,a),Be.refreshMaterialUniforms(O,r,pe,fe,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Ml.upload(V,Ct(v),O,Ne)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ml.upload(V,Ct(v),O,Ne),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(V,`center`,i.center),E.setValue(V,`modelViewMatrix`,i.modelViewMatrix),E.setValue(V,`normalMatrix`,i.normalMatrix),E.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tt.update(n,S),tt.bind(n,S)}}return S}function J(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Tt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){z=e,re=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),oe.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest,H.viewport(oe),H.scissor(se),H.setScissorTest(ce),B=-1;return}if(o.__webglFramebuffer===void 0)Ne.setupRenderTarget(e);else if(o.__hasExternalTextures)Ne.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ne.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ne.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,oe.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest}else oe.copy(ge).multiplyScalar(pe).floor(),se.copy(_e).multiplyScalar(pe).floor(),ce=ve;if(n!==0&&(r=ee),H.bindFramebuffer(V.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(oe),H.scissor(se),H.setScissorTest(ce),i){let r=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}B=-1};function Et(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=je.textureFormatReadable(e.format),t.__typeReadable=je.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){H.bindFramebuffer(V.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=Et(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,$e.convert(c),$e.convert(l),a)}finally{let e=z===null?null:U.get(z).__webglFramebuffer;H.bindFramebuffer(V.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){H.bindFramebuffer(V.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let d=Et(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,$e.convert(l),$e.convert(u),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let p=z===null?null:U.get(z).__webglFramebuffer;H.bindFramebuffer(V.FRAMEBUFFER,p);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Xe(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(f),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ne.setTexture2D(e,0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=$e.convert(t.format),_=$e.convert(t.type),v;t.isData3DTexture?(Ne.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ne.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(Ne.setTexture2D(t,0),v=V.TEXTURE_2D),H.activeTexture(V.TEXTURE0),H.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(V.UNPACK_ROW_LENGTH),b=H.getParameter(V.UNPACK_IMAGE_HEIGHT),x=H.getParameter(V.UNPACK_SKIP_PIXELS),S=H.getParameter(V.UNPACK_SKIP_ROWS),C=H.getParameter(V.UNPACK_SKIP_IMAGES);H.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(V.UNPACK_SKIP_PIXELS,l),H.pixelStorei(V.UNPACK_SKIP_ROWS,u),H.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,te),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(V.UNPACK_ROW_LENGTH,y),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(V.UNPACK_SKIP_PIXELS,x),H.pixelStorei(V.UNPACK_SKIP_ROWS,S),H.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&Ne.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ne.setTextureCube(e,0):e.isData3DTexture?Ne.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ne.setTexture2DArray(e,0):Ne.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){re=0,ie=0,z=null,H.reset(),et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ve}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};function Zu(e,t,n=1){let r=t?1280:1920,i=t?720:1080,a=Math.max(1,e.x),o=Math.max(1,e.y),s=Math.min(1,n*r/Math.max(a,o),n*i/Math.min(a,o));return e.set(Math.max(1,Math.round(a*s)),Math.max(1,Math.round(o*s)))}function Qu(e,t,n){return Zu(e.getDrawingBufferSize(n),t)}function $u(e,t){let n=new Kt(1,1,{depthBuffer:!1}),r=new X(e,new yo({uniforms:{grade:{value:n.texture}},vertexShader:t,depthTest:!1,depthWrite:!1,fragmentShader:`
      uniform sampler2D grade;
      varying vec2 screen;
      void main(){
        vec2 size=vec2(textureSize(grade,0));
        vec2 u=screen*size-.5;
        vec2 d=fract(u),q=1.-d;
        vec2 w0=q*q*q/6.;
        vec2 w1=(4.+d*d*(3.*d-6.))/6.;
        vec2 w3=d*d*d/6.;
        vec2 w2=1.-w0-w1-w3;
        vec2 a=w0+w1,b=w2+w3;
        vec2 lo=(floor(u)-.5+w1/a)/size;
        vec2 hi=(floor(u)+1.5+w3/b)/size;
        vec3 c=mix(mix(texture2D(grade,lo).rgb,texture2D(grade,vec2(hi.x,lo.y)).rgb,b.x),
                   mix(texture2D(grade,vec2(lo.x,hi.y)).rgb,texture2D(grade,hi).rgb,b.x),b.y);
        gl_FragColor=vec4(c,1.);
      }
    `}));return r.frustumCulled=!1,{frame:n,quad:r}}function ed(e,t){return t>0&&t<.1?Math.min(e/t,4):0}var td=`
  uniform sampler2D motionMap;
  uniform mat4 clipToPrevious;
  vec2 velocity(vec2 uv, vec4 prev){
    vec4 motion=texture2D(motionMap,uv);
    if(motion.a>.75){
      vec2 code=(motion.xy/motion.a*255.-128.)/127.;
      return .1*code*abs(code);
    }
    return prev.w>.00001?uv-(.5+.5*prev.xy/prev.w):vec2(0.);
  }
`;function nd(e,t){let n=new Kt(1,1),r=new Yt,i=new Yt,a=new Nn,o={value:0},s={value:new Yt},c=new yo({side:2,uniforms:{previous:{value:r},depth:{value:t}},vertexShader:`
      attribute vec3 lastPosition;
      uniform mat4 previous;
      varying vec4 now, then;
      void main(){
        now = projectionMatrix * modelViewMatrix * vec4(position,1.);
        then = previous * modelMatrix * vec4(lastPosition,1.);
        gl_Position = now;
      }`,fragmentShader:`
      uniform sampler2D depth;
      varying vec4 now, then;
      void main(){
        vec3 clip = now.xyz/now.w*.5+.5;
        float sceneZ = texture2D(depth,clip.xy).r;
        // Reject curtain motion through opaque architecture.
        if (1./mix(20.,.004,sceneZ)+.29 < now.w || then.w<=0.) discard;
        vec2 delta = clip.xy-(then.xy/then.w*.5+.5);
        vec2 code=sign(delta)*sqrt(min(abs(delta)*10.,1.));
        gl_FragColor = vec4((128.+127.*code)/255.,0.,1.);
      }`});function l(e){let t=e.geometry,n=new _r(new Float32Array(t.attributes.position.count*3),3);n.setUsage(Be),t.setAttribute(`lastPosition`,n);let r=new X(t,c);return r.matrixAutoUpdate=!1,a.add(r),{draw:r,mesh:e,last:n}}let u=e.map(l),d,f,p=!1,m=!1,h,g=new Y,_=new Tt,v=0;return{uniforms:{motionMap:{value:n.texture},clipToPrevious:s,scale:o},reset(){p=!1,m=!1},resize(e,t){n.setSize(Math.ceil(e*.5),Math.ceil(t*.5)),p=!1},trackGallery(e,t){f=t,d=l(e)},render(e,t,c,l,y,b,x){if(!b&&!x)return p=!1,m=!1,o.value=0,!1;i.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let S=t.projectionMatrix.elements[5],C=p&&h===l&&c>0&&t.position.distanceToSquared(g)<4&&Math.abs(t.quaternion.dot(_))>.989&&Math.abs(S/v-1)<.12;g.copy(t.position),_.copy(t.quaternion),v=S,o.value=C?ed(b,c):0,s.value.copy(i).invert().premultiply(r);for(let{draw:e,mesh:t}of u)e.visible=!y,e.visible&&e.matrix.copy(t.matrixWorld);if(d){let e=d.mesh.visible&&f===l;d.draw.visible=e&&m,m=e,d.draw.visible&&d.draw.matrix.copy(d.mesh.matrixWorld)}C&&(x||o.value>0)&&(e.setRenderTarget(n),e.render(a,t)),h=l,r.copy(i);for(let{mesh:e,last:t}of y?d&&m?[d]:[]:u)t.array.set(e.geometry.attributes.position.array),t.needsUpdate=!0;return p=!0,C}}}var rd=[`off`,`spatial`,`temporal`];function id(e){return rd.find(t=>t===e.get(`aa`))??`temporal`}var ad=[[-3,1],[1,3],[3,-1],[-1,-3],[3,1],[-1,3],[-3,-1],[1,-3]].map(([e,t])=>new J(e/8,t/8));function od(e,t,n,r,i){e.copy(t,!1);let a=e.projectionMatrix.elements;return a[8]+=2*n.x/r,a[9]+=2*n.y/i,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e}var sd=td+`
  varying vec2 screen;
  uniform sampler2D currentFrame,previousFrame,depthMap;
  uniform vec2 pixel;
  uniform vec3 weightsX,weightsY;
  uniform float history;
  // Separate luminance from chroma when constraining the reprojected
  // sample. This keeps a bright fibre from leaving a tinted afterimage.
  vec3 ycocg(vec3 c){
    return vec3(dot(c,vec3(.25,.5,.25)),(c.r-c.b)*.5, .5*c.g-.25*(c.r+c.b));
  }
  vec3 rgb(vec3 c){
    return vec3(c.x+c.y-c.z,c.x+c.z,c.x-c.y-c.z);
  }
  void main(){
    vec3 current=vec3(0.),low=vec3(1.),high=vec3(-1.);
    vec3 mean=vec3(0.),m2=vec3(0.);
    for(int y=0;y<3;y++)for(int x=0;x<3;x++){
      vec2 uv=screen+vec2(x-1,y-1)*pixel;
      vec3 c=ycocg(textureLod(currentFrame,uv,0.).rgb);
      low=min(low,c);high=max(high,c);
      mean+=c;m2+=c*c;
      current+=c*weightsX[x]*weightsY[y];
    }
    float z=texture2D(depthMap,screen).r;
    // Pack log eye depth into the spare history alpha channel. The orb
    // and gallery have the same 0.05 to 250 metre camera range.
    float logZ=log2(20./mix(20.,.004,z))*.08;
    vec4 previous=clipToPrevious*vec4(vec3(screen,z)*2.-1.,1.);
    if(history>0. && previous.w>.0){
      vec2 speed=velocity(screen,previous);
      vec2 uv=screen-speed;
      if(all(greaterThan(uv,vec2(0.))) && all(lessThan(uv,vec2(1.)))){
        vec4 prior=textureLod(previousFrame,uv,0.);
        float expected=logZ+.08*log2(previous.w);
        float mismatch=smoothstep(.003,.013,abs(prior.a-expected));
        float travel=length(speed/pixel);
        float moving=smoothstep(.18,5.,travel);
        // On a still edge the centre depth flips between its two surfaces
        // with the sample pattern. Keep accumulating coverage there. As
        // the camera moves, let depth reject newly uncovered background.
        float occluded=mismatch*smoothstep(.025,1.28,travel);
        mean/=9.;
        vec3 spread=sqrt(max(vec3(0.),m2/9.-mean*mean));
        vec3 radius=mix(2.35,1.16,moving)*spread;
        vec3 a=max(low,mean-radius)-.002;
        vec3 b=min(high,mean+radius)+.002;
        vec3 prev=ycocg(prior.rgb);
        vec3 clipped=clamp(prev,a,b);
        float changed=smoothstep(.024,.174,abs(current.x-prev.x)-mix(.95,.42,moving)*spread.x);
        float trust=(1.-occluded)*(1.-.76*changed)*(1.-.28*moving)*(1.-smoothstep(24.,91.,travel));
        current=mix(current,clipped,history*trust);
      }
    }
    gl_FragColor=vec4(max(vec3(0.),rgb(current)),logZ);
    #include <colorspace_fragment>
  }
`;function cd(e,t){let n=e=>Math.exp(-1.93*(e+t)**2);e.set(n(-1),n(0),n(1)),e.divideScalar(e.x+e.y+e.z)}function ld(e,t,n,r){let i=()=>new Kt(1,1,{colorSpace:Pe,depthBuffer:!1,generateMipmaps:!0,minFilter:u}),a=i(),o=[i(),i()],s=new J,c=new us,l=new Y,d=new Y,f={value:o[0].texture},p={value:0},m=new X(e,new yo({vertexShader:t,fragmentShader:sd,depthTest:!1,depthWrite:!1,uniforms:{...r,depthMap:{value:n},currentFrame:{value:a.texture},previousFrame:f,history:p,pixel:{value:s},weightsX:{value:l},weightsY:{value:d}}}));m.frustumCulled=!1;let h=0,g=0,_=0,v=`off`,y=()=>{_=h=0};return{frame:a,reset:y,resize(e,t){y(),s.set(1/e,1/t);for(let n of[a,...o])n.setSize(e,t)},sample(e,t){v!==t&&(v=t,y());let n=v===`temporal`?ad[h]:null;return v!==`off`&&(cd(l,n?.x??0),cd(d,n?.y??0)),n?(h=(h+1)%ad.length,od(c,e,n,a.width,a.height)):e},resolve(e,t,n){if(v===`off`)return a.texture;n&&v===`temporal`||(_=0),p.value=_/(_+1),f.value=o[g].texture;let r=o[1-g];return e.setRenderTarget(r),e.render(m,t),_=Math.min(ad.length,_+1),g=1-g,r.texture}}}var ud=1e3/30,dd=.75;function fd(){let e,t=0;return{reset(){e=void 0},tick(n){if(e===void 0)return e=n,t=n+ud,0;if(n<t-dd)return null;let r=(n-e)/1e3;return e=n,t=n>=t+ud-dd?n+ud:t+ud,Math.min(.1,r)}}}function pd(e){return e/10800}var md=[`curve`,`curveR`,`curveG`,`curveB`],hd=[0,25,50,75,100];function gd(e){let t=t=>{let n=e.get(t)?.split(`,`);return n?.length!==hd.length||n.some(e=>!/^\d{1,3}$/.test(e)||+e>100)?hd:[+n[0],+n[1],+n[2],+n[3],+n[4]]};return{curve:t(`curve`),curveR:t(`curveR`),curveG:t(`curveG`),curveB:t(`curveB`)}}function _d(e){return e.every((e,t)=>e===hd[t])}function vd(e,t){for(let n of md)_d(t[n])?e.delete(n):e.set(n,t[n].join(`,`))}function yd(e,t){let n=Math.max(0,Math.min(1,t))*4,r=Math.min(3,Math.floor(n)),i=n-r,a=e[r],o=e[r+1],s=o-a,c=e=>s*e<=0?0:2*s*e/(s+e),l=r===0?s:c(a-e[r-1]),u=r===3?s:c(e[r+2]-o);return(a+s*i*i*(3-2*i)+i*(1-i)*((1-i)*l-i*u))*.01}function bd(){let e=new Uint16Array(2048),t=new ci(e,512,1,E,v);t.minFilter=t.magFilter=c;let n={value:!1},r;return{uniforms:{toneMap:{value:t},useToneMap:n},update(i){if(r!==i&&(r=i,n.value=md.some(e=>!_d(i[e])),n.value)){for(let t=0;t<512;t++){let n=yd(i.curve,t/511);for(let r=0;r<3;r++)e[4*t+r]=pr.toHalfFloat(yd(i[md[r+1]],n))}t.needsUpdate=!0}}}}var xd={en:{channels:[`Master`,`Red`,`Green`,`Blue`],points:[`Blacks`,`Shadows`,`Midtones`,`Highlights`,`Whites`],looks:[`Linear`,`Soft`,`Contrast`,`Fade`]},ja:{channels:[`全体`,`赤`,`緑`,`青`],points:[`黒レベル`,`シャドウ`,`中間調`,`ハイライト`,`白レベル`],looks:[`リニア`,`ソフト`,`強調`,`フェード`]}},Sd=[hd,[3,28,51,74,96],[0,19,50,81,100],[10,29,51,75,98]];function Cd(e,t,n){e.innerHTML=`
    <div class="curve-channels"></div>
    <div class="curve-field">
      <div class="curve-graph">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <path d="M0 100L100 0" stroke="currentColor" stroke-dasharray="2 2" opacity=".27" />
          <path class="curve-line" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" />
        </svg>
      </div>
    </div>
    <div class="adjustments"><label><span></span><output for="curve-value"></output>
      <input id="curve-value" type="range" min="0" max="100" step="1">
    </label></div>
    <div class="curve-presets"></div>`;let r=e.querySelector(`.curve-graph`),i=r.querySelector(`.curve-line`),a=e.querySelector(`label span`),o=e.querySelector(`input`),s=e.querySelector(`output`),c=`curve`,l=2,u=xd.en;function d(e){t.curves={...t.curves,[c]:e},t.enabled=!0,n()}function f(e){let n=[...t.curves[c]];n[l]=Math.max(0,Math.min(100,Math.round(e))),n[l]!==t.curves[c][l]&&d(n)}o.oninput=()=>f(o.valueAsNumber);function p(e,t){let n=document.createElement(`button`);return n.type=`button`,n.onclick=t,e.append(n),n}let m=md.map(t=>p(e.querySelector(`.curve-channels`),()=>{c=t,b()})),h=Sd.map(t=>p(e.querySelector(`.curve-presets`),()=>d(t))),g=hd.map((e,n)=>{let i=p(r,()=>_(n));return i.style.left=e+`%`,i.setAttribute(`role`,`slider`),i.setAttribute(`aria-orientation`,`vertical`),i.setAttribute(`aria-valuemin`,`0`),i.setAttribute(`aria-valuemax`,`100`),i.onfocus=()=>_(n),i.ondblclick=()=>{_(n),f(e)},i.onkeydown=r=>{let i=t.curves[c][n],a=r.shiftKey?5:1,o={ArrowDown:i-a,ArrowLeft:i-a,ArrowUp:i+a,ArrowRight:i+a,PageDown:i-10,PageUp:i+10,Home:0,End:100,Backspace:e,Delete:e};Object.hasOwn(o,r.key)&&(r.preventDefault(),r.stopPropagation(),_(n),f(o[r.key]))},i});function _(e){l=e,b()}let v,y=e=>{let t=r.getBoundingClientRect();return 100*(t.bottom-e.clientY)/t.height};r.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;let n=r.getBoundingClientRect(),i=g.indexOf(e.target);_(i===-1?Math.max(0,Math.min(4,Math.round(4*(e.clientX-n.left)/n.width))):i),g[l].focus({preventScroll:!0});let a=y(e);v={id:e.pointerId,offset:i===-1?0:t.curves[c][l]-a},g[l].setPointerCapture(e.pointerId),i===-1&&f(a)},r.onpointermove=e=>{v?.id===e.pointerId&&f(y(e)+v.offset)},r.onlostpointercapture=()=>{v=void 0};function b(){let n=t.curves[c];e.dataset.channel=c,m.forEach((e,n)=>{e.setAttribute(`aria-pressed`,String(md[n]===c)),e.classList.toggle(`edited`,t.curves[md[n]].some((e,t)=>e!==hd[t]))}),h.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(Sd[t].every((e,t)=>e===n[t])))),g.forEach((e,t)=>{e.style.top=100-n[t]+`%`,e.setAttribute(`aria-valuenow`,String(n[t])),e.classList.toggle(`selected`,t===l)});let r=`M`;for(let e=0;e<=100;e++)r+=e+` `+(100-100*yd(n,e*.01)).toFixed(2)+` `;i.setAttribute(`d`,r),a.textContent=u.points[l],o.setAttribute(`aria-label`,u.points[l]),o.value=String(n[l]),o.style.setProperty(`--amount`,n[l]+`%`),s.value=hd[l]+` → `+n[l]+`%`}return{draw:b,language(){u=document.documentElement.lang===`ja`?xd.ja:xd.en,m.forEach((e,t)=>{e.textContent=u.channels[t]}),h.forEach((e,t)=>{e.textContent=u.looks[t]}),g.forEach((e,t)=>e.setAttribute(`aria-label`,u.points[t])),b()}}}var wd={shutter:[0,360,5],exposure:[-1.5,1.5,.05],softness:[0,2,.05],diffusion:[0,60,1],grain:[0,40,1],fringe:[0,3,.05],vignette:[0,50,1]},Td=Object.keys(wd);function Ed(e,t){let n={shutter:t?90:180,exposure:0,softness:.55,diffusion:11,aa:id(e),curves:gd(e),grain:8,fringe:.55,vignette:9,enabled:e.get(`look`)!==`off`};for(let t of Td){let r=e.get(t);if(r?.trim()&&Number.isFinite(Number(r))){let[e,i]=wd[t];n[t]=q.clamp(Number(r),e,i)}}return n}function Dd(e,t){let n=new URL(e);for(let e of Td)n.searchParams.set(e,String(t[e]));return n.searchParams.set(`look`,t.enabled?`on`:`off`),n.searchParams.set(`aa`,t.aa),vd(n.searchParams,t.curves),n.searchParams.delete(`camera`),n.href}var Od=`
  varying vec2 screen;
  uniform sampler2D image, toneMap;
  uniform bool useToneMap, film;
  uniform float exposure,softness,diffusion,grain,fringe,vignette,frameIndex;
  float random(vec2 p) {
    vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
  }
  void main(){
    if(!film){
      gl_FragColor=sRGBTransferOETF(vec4(textureLod(image,screen,0.).rgb,1.));
      return;
    }
    vec2 size=vec2(textureSize(image,0));
    vec2 offset=(screen-.5)*size;
    float radius2=4.*dot(offset,offset)/dot(size,size);
    // Red and blue separate radially and coincide on the optical axis.
    vec2 shift=fringe*radius2*(screen-.5)/length(size);
    vec3 centre=textureLod(image,screen,0.).rgb;
    if(fringe>0.){
      centre.r=textureLod(image,screen+shift,.0).r;
      centre.b=textureLod(image,screen-shift,.0).b;
    }
    vec3 c=centre;
    if(softness>0.){
      vec2 d=vec2(.84,.45)*softness;
      vec2 a=d/size,b=vec2(-d.y,d.x)/size;
      vec3 neighbours=textureLod(image,screen-a,0.).rgb+textureLod(image,screen+a,0.).rgb+
                      textureLod(image,screen-b,0.).rgb+textureLod(image,screen+b,0.).rgb;
      c=mix(centre,.25*neighbours,.53+.13*radius2);
    }
    if(diffusion>0.){
      vec3 halo=mix(textureLod(image,screen,2.26).rgb,textureLod(image,screen,4.12).rgb,.374);
      float lum=dot(halo,vec3(.2126,.7152,.0722));
      float strength=diffusion*.01*smoothstep(.21,.93,lum);
      c+=strength*(max(halo-c,vec3(0.))*.69+.198*halo*(1.-c));
    }
    c*=1.-vignette*.01*radius2*(.57+.43*radius2);
    // A fractional exposure lift compresses smoothly towards paper white.
    float gain=exp2(exposure);
    c=c*gain/(1.+max(.0,gain-1.)*c);
    // The destination is either the canvas or an untagged display-space
    // buffer for the cubic upscaler. Both need one display transfer.
    gl_FragColor=sRGBTransferOETF(vec4(c,1.));
    if(useToneMap) {
      float width=float(textureSize(toneMap,0).x);
      vec3 uv=(gl_FragColor.rgb*(width-1.)+.5)/width;
      gl_FragColor.rgb=vec3(texture2D(toneMap,vec2(uv.r,.5)).r,
                            texture2D(toneMap,vec2(uv.g,.5)).g,
                            texture2D(toneMap,vec2(uv.b,.5)).b);
    }
    // Correlated monochrome emulsion, resampled once per frame. A paused
    // gallery keeps one pattern. Shadows and whites receive less grain.
    vec2 q=gl_FragCoord.xy+mod(frameIndex,256.)*vec2(37.,19.);
    float noise=random(q)+random(q.yx+97.13)-1.;
    float luma=dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722));
    gl_FragColor.rgb+=noise*grain*.0025*(.35+2.6*luma*(1.-luma));
  }
`;function kd(e,t,n){let r=$u(e,t),i=!1,a={value:null},o=bd(),s=new yo({vertexShader:t,fragmentShader:Od,depthTest:!1,depthWrite:!1,uniforms:{...o.uniforms,image:a,film:{value:!0},frameIndex:{value:0},...Object.fromEntries(Td.map(e=>[e,{value:n[e]}]))}}),c=new X(e,s);return c.frustumCulled=!1,{resize(e,t,n){i=n,r.frame.setSize(n?e:1,n?t:1)},finish(e,t,l,u){a.value=t,s.uniforms.film.value=n.enabled,o.update(n.curves);for(let e of Td)s.uniforms[e].value=n[e];s.uniforms.frameIndex.value=Math.round(u*30),e.setRenderTarget(i?r.frame:null),e.render(c,l),i&&(e.setRenderTarget(null),e.render(r.quad,l))}}}var Ad={shutter:[`Shutter angle`,`シャッター開角度`],exposure:[`Exposure`,`露出`],softness:[`Lens softness`,`レンズの柔らかさ`],diffusion:[`Light diffusion`,`光の拡散`],grain:[`Film grain`,`粒子感`],fringe:[`Chromatic aberration`,`色収差`],vignette:[`Vignette`,`周辺減光`]};function jd(e,t){return e===`shutter`?t+`°`:e===`exposure`?(t>0?`+`:``)+t.toFixed(2)+` EV`:e===`fringe`||e===`softness`?t.toFixed(2)+` px`:t+`%`}function Md(e,t,n,r,i,a){if(e.get(`ui`)===`0`)return;let o=document.createElement(`aside`);o.className=`camera-panel`,document.body.appendChild(o),o.innerHTML=`
    <button class="camera-open" aria-controls="lens" aria-keyshortcuts="C">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5"/>
        <path d="M3.17 8.5H14.02" transform="rotate(0 12 12)"/>
        <path d="M3.17 8.5H14.02" transform="rotate(60 12 12)"/>
        <path d="M3.17 8.5H14.02" transform="rotate(120 12 12)"/>
        <path d="M3.17 8.5H14.02" transform="rotate(180 12 12)"/>
        <path d="M3.17 8.5H14.02" transform="rotate(240 12 12)"/>
        <path d="M3.17 8.5H14.02" transform="rotate(300 12 12)"/>
      </svg>
    </button>
    <section id="lens" hidden aria-labelledby="camera-heading">
      <header><h2 id="camera-heading"></h2><button class="camera-close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button></header>
      <div class="camera-switch"><button class="raw"></button><button class="film"></button></div>
      <div class="camera-pages">
        <button class="lens-page" aria-controls="lens-optics"></button>
        <button class="curves-page" aria-controls="lens-curves"></button>
      </div>
      <div id="lens-optics" class="adjustments">
        <div class="sampling-label"><span id="aa-heading"></span><output></output></div>
        <div class="sampling-switch" role="group" aria-labelledby="aa-heading"></div>
      </div>
      <div id="lens-curves" hidden></div>
      <footer><button class="camera-reset"></button><button class="camera-link"></button></footer>
    </section>`;let s=e=>o.querySelector(e),c=s(`.camera-open`),l=s(`#lens`),u=s(`.camera-close`),d=s(`.raw`),f=s(`.film`),p=s(`.camera-reset`),m=s(`.camera-link`),h=s(`.lens-page`),g=s(`.curves-page`),_=s(`#lens-optics`),v=s(`#lens-curves`),y=Cd(v,n,T);function b(e){h.setAttribute(`aria-pressed`,String(!e)),g.setAttribute(`aria-pressed`,String(e)),v.hidden=!e,_.hidden=e}h.onclick=()=>b(!1),g.onclick=()=>b(!0),b(e.get(`camera`)===`curves`);let x=rd.map(e=>{let t=document.createElement(`button`);return t.type=`button`,t.dataset.aa=e,t.onclick=()=>{n.aa=e,T()},s(`.sampling-switch`).appendChild(t),t}),S=()=>{s(`.sampling-label output`).textContent=a()};S(),window.addEventListener(`resize`,S);let C=Td.map(e=>{let t=document.createElement(`label`),r=document.createElement(`span`),i=document.createElement(`output`),a=document.createElement(`input`),[o,s,c]=wd[e];return a.type=`range`,a.min=String(o),a.max=String(s),a.step=String(c),a.name=e,a.id=`lens-`+e,i.htmlFor.add(a.id),a.addEventListener(`input`,()=>{n.enabled=!0,n[e]=a.valueAsNumber,T()}),t.append(r,i,a),_.append(t),{key:e,title:r,result:i,slider:a}}),w=(e,t)=>document.documentElement.lang===`ja`?t:e;function T(){x.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(n.aa===rd[t]))),d.setAttribute(`aria-pressed`,String(!n.enabled)),f.setAttribute(`aria-pressed`,String(n.enabled));for(let{key:e,slider:t,result:r}of C){r.value=jd(e,n[e]),t.value=String(n[e]),t.setAttribute(`aria-valuetext`,r.value);let[i,a]=wd[e];t.style.setProperty(`--amount`,100*(n[e]-i)/(a-i)+`%`)}y.draw(),i()}function E(){c.title=w(`Camera settings · C`,`カメラ設定 · C`),c.setAttribute(`aria-label`,c.title),u.setAttribute(`aria-label`,w(`Close camera controls`,`カメラ設定を閉じる`)),h.textContent=w(`Lens`,`レンズ`),s(`#aa-heading`).textContent=w(`Anti-aliasing`,`アンチエイリアス`);let e=[w(`Base`,`標準`),w(`Spatial`,`空間`),w(`Temporal`,`時間`)],t=[w(`Original edge coverage`,`標準のエッジ処理`),w(`Smooth the current frame`,`現在のフレームだけを滑らかに`),w(`Combine motion-aligned samples across frames`,`動きに合わせて複数のフレームを合成`)];x.forEach((n,r)=>{n.textContent=e[r],n.title=t[r]}),g.textContent=w(`Tone curves`,`トーンカーブ`),y.language(),s(`h2`).textContent=w(`Camera`,`カメラ`),d.textContent=w(`Original`,`オリジナル`),f.textContent=w(`Film`,`フィルム`),p.textContent=w(`Reset`,`リセット`),m.textContent=w(`Copy settings link`,`設定リンクをコピー`);for(let{key:e,title:t,slider:n}of C)t.textContent=w(...Ad[e]),n.setAttribute(`aria-label`,t.textContent)}function D(e){e&&r(),c.hidden=e,l.hidden=!e,c.setAttribute(`aria-expanded`,String(e))}c.onclick=()=>{D(!0),u.focus({preventScroll:!0})},u.onclick=()=>{D(!1),c.focus({preventScroll:!0})},d.onclick=()=>{n.enabled=!1,T()},f.onclick=()=>{n.enabled=!0,T()},p.onclick=()=>{Object.assign(n,Ed(new URLSearchParams,t)),T()};let O=0;m.onclick=async()=>{let e=Dd(new URL(location.href),n);try{await navigator.clipboard.writeText(e),m.textContent=w(`Copied`,`コピーしました`)}catch{window.prompt(w(`Copy this link`,`このリンクをコピー`),e)}clearTimeout(O),O=window.setTimeout(E,1800)},document.addEventListener(`keydown`,e=>{e.ctrlKey||e.altKey||e.metaKey||document.querySelector(`.orb-views[data-mode="reading"]`)||document.body.hasAttribute(`data-mouselook`)&&e.code!==`KeyC`||(e.code===`KeyC`||!l.hidden&&e.key===`Escape`?(e.stopImmediatePropagation(),e.preventDefault(),e.repeat||D(e.code===`KeyC`&&(!!l.hidden||document.body.hasAttribute(`data-mouselook`)))):!l.hidden&&e.code===`KeyB`?(e.repeat||(n.enabled=!n.enabled,T()),e.stopImmediatePropagation()):e.target instanceof HTMLInputElement&&o.contains(e.target)&&(e.key.startsWith(`Arrow`)||[`Home`,`End`,`PageUp`,`PageDown`].includes(e.key))&&e.stopPropagation())},!0),new MutationObserver(E).observe(document.documentElement,{attributes:!0,attributeFilter:[`lang`]}),E(),T(),D(e.get(`camera`)===`1`||e.get(`camera`)===`curves`)}var Nd={thickness:.006,loopPitch:.003,pile:.006,yarn:.001,hemEdge:.01,selvedge:.006,bandStart:.03,bandEnd:.065},Pd=[`loopPitch`,`pile`,`yarn`],Fd=(e,t)=>{if(!Number.isFinite(t)||t<=0)throw Error(`towel ${e} must be a positive number, got ${t}`)};function Id(e,t=1){Fd(`scale`,e),Fd(`loop size`,t);let n={};for(let r of Object.keys(Nd)){let i=Pd.includes(r)?t:1;n[r]=Nd[r]*e*i}return n}var Ld=Id(46,.75),Rd=44*Ld.loopPitch,zd=Ld.hemEdge,Bd=.434,Vd=.552,Hd=Vd*1.7;function Ud(e,t,n,r,i){let{widthSegments:a,heightSegments:o}=e.parameters,s=t*a,c=n*o,l=Math.min(a-1,Math.floor(s)),u=Math.min(o-1,Math.floor(c)),d=s-l,f=c-u,p=d+f>1,m=p?-1:1,h=(a+1)*u+l+(p?a+2:0),g=p?1-d:d,_=p?1-f:f,{position:v,normal:y}=e.attributes,b=(e,t)=>{for(let n=0;n<3;n++){let r=h*3+n;t.setComponent(n,e[r]*(1-g-_)+e[r+m*3]*g+e[r+m*3*(a+1)]*_)}};b(v.array,r),b(y.array,i),i.normalize()}function Wd(e){let t=new Y,n=new Y,r=new Y,i=new Y,a=(zd-.046)/14;Ud(e,Bd,a,n,t),Ud(e,Bd+1e-4,a,i,t),Ud(e,Bd,a+1e-4,r,t),r.sub(n).multiplyScalar(1e4),i.sub(n).multiplyScalar(1e4);let o=Vd/i.length(),s=-r.dot(i)/i.lengthSq();return{v0:a,du:o,dv:Hd/r.addScaledVector(i,s).length(),skew:s}}function Gd(e,t,n){let r=(n-e.v0)/e.dv,i=Math.abs((t-Bd-e.skew*(n-e.v0))/e.du),a=Math.max((i-.5)*Vd,(r-1)*Hd,-r*Hd);return q.smoothstep(a,.014,.218)}function Kd(e,t){let n=new ro(1,1,12,58),{position:r,uv:i}=n.attributes,a=n.index;for(let e=0;e<a.count;e+=3){let t=a.getX(e);a.setX(e,a.getX(e+2)),a.setX(e+2,t)}let o=new Y,s=new Y,{v0:c,du:l,dv:u,skew:d}=t,f=(t,a)=>{for(let n=0;n<=58;n++){let f=Math.min(1,n/26,(58-n)/26),p=Math.PI*q.clamp((n-26)/6,0,1),m=f+.025*Math.sin(p);for(let h=0;h<=12;h++){let g=h/12,_=m*u;Ud(e,Bd+(g-.5)*l+_*d,c+_,o,s);let v=.01+Ld.pile*(.8*(1-(1-f)**3)+.29*f)+.014*Math.cos(p)+(.004+.018*f)*Math.sin(g*4.8+f*2)+f*f*a*(.033*Math.sin(2.4*t+g)+.02*Math.cos(t*4-f));o.addScaledVector(s,v);let y=n*13+h;r.setXYZ(y,o.x,o.y,o.z),i.setXY(y,g,f)}}r.needsUpdate=!0,n.computeVertexNormals()};f(0,0);let p=new X(n,qd());return p.frustumCulled=!1,p.castShadow=p.receiveShadow=!0,{mesh:p,update:f}}function qd(e=0){let t=new xo({roughness:.85,side:2});return t.onBeforeCompile=t=>{t.uniforms.bounce={value:e},t.fragmentShader=`uniform float bounce;
`+t.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight += diffuseColor.rgb * bounce;
#include <opaque_fragment>`).replace(`#include <color_fragment>`,`
      vec2 s = vUv*vec2(1.,1.7);
      // Unbleached threads weave through the dyed warp. Filter the weave and
      // emblem separately so the three blue stripes survive at a distance.
      vec2 f = fwidth(s);
      vec2 strand = s*vec2(35.,51.);
      float thread = sin(6.283*strand.y);
      float twill = cos(6.283*strand.x+3.14*strand.y);
      float fine = 1.-smoothstep(.005,.021,max(f.x,f.y));
      s += fine*vec2(.0025*thread,.004*twill);
      float disk = length(s-vec2(.5,1.2))-.383;
      float red = smoothstep(.7-f.y*.5,.7+f.y*.5,s.y)*smoothstep(-.5*f.x,.5*f.x,disk);
      float blue = 0.;
      for(int i=0;i<3;i++){
        float d = s.y-(.068+.232*float(i));
        blue += smoothstep(-.068-f.y*.5,-.068+f.y*.5,d)-smoothstep(.068-f.y*.5,.068+f.y*.5,d);
      }
      vec3 dye = mix(vec3(.935,.925,.89),vec3(.017,.051,.295),min(1.,blue));
      dye = mix(dye,vec3(.76,.007,.022),red);
      float border = 1.-smoothstep(0.,.038,min(s.x,1.-s.x));
      diffuseColor.rgb = dye*(1.-.19*border+fine*(.15*thread+.097*twill));
      diffuseColor.rgb += fine*.072*pow(max(0.,twill*thread),3.);
      diffuseColor.rgb *= .79+.21*smoothstep(.0,.12,s.y);
    `)},t.defines={USE_UV:1},t.shadowSide=1,t}function Jd(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Yd=(e,t)=>(e%t+t)%t;function Xd(e,t){let n=new Float32Array(e.length);for(let r=0;r<t;r++)for(let i=0;i<t;i++){let a=0;for(let n=-1;n<=1;n++)for(let o=-1;o<=1;o++)a+=e[Yd(r+n,t)*t+Yd(i+o,t)];n[r*t+i]=a/9}return n}function Zd(e,t,n){let r=new Uint8Array(t*t*4),i=(n,r)=>e[Yd(r,t)*t+Yd(n,t)];for(let e=0;e<t;e++)for(let a=0;a<t;a++){let o=-(i(a+1,e)-i(a-1,e))*n,s=-(i(a,e+1)-i(a,e-1))*n,c=Math.hypot(o,s,1),l=(e*t+a)*4;r[l]=Math.round((o/c*.5+.5)*255),r[l+1]=Math.round((s/c*.5+.5)*255),r[l+2]=Math.round((1/c*.5+.5)*255),r[l+3]=255}return r}var Qd=[{id:`strait`,media:{study:`sea`},width:4.78,height:2.86,title:{en:`Across the Strait`,ja:`海峡の向こう`},description:{en:`The first light crosses the Seto Inland Sea. Look for a boat slipping through the narrow gap between islands.`,ja:`瀬戸内海に朝の光が差し込みます。島と島のあいだを進む、小さな船を探してみてください。`},subject:{en:`Water in Imabari`,ja:`今治の水`},story:{en:`Towels have been woven in Imabari, Ehime, for over 130 years. Some of the most important water in this coastal city lies out of sight. The soft groundwater of the Sojagawa River carries few impurities, making it well suited to bleaching and dyeing cotton.`,ja:`愛媛県今治市では、130年以上にわたりタオルが織られてきました。海に面したこの町でものづくりを支えるのは、目に見えない水。蒼社川の伏流水は不純物の少ない軟水で、綿の晒しや染めに適しています。`},source:`https://www.imabaritowel.jp/en`},{id:`untwist`,media:{study:`twist`},width:3.18,height:3.18,title:{en:`Loose Twist`,ja:`ほどける撚り`},description:{en:`A single white line turns back on itself. Each turn drifts a little further from the last, opening a space for air.`,ja:`一本の白い線が折り返され、ひと巡りごとに少しずつずれながら、空気の入る隙間をつくります。`},subject:{en:`Yoshii Towel`,ja:`吉井タオル`},story:{en:`A plain white towel from Yoshii helped persuade designer Kashiwa Sato to take on the Imabari Towel brand project. Its softness owes much to what happens before weaving. The cotton is bleached first, and the yarn is twisted more loosely than usual. A dobby loom handles that delicate yarn.`,ja:`佐藤可士和さんがブランドづくりを引き受けるきっかけとなったのが、吉井タオルの「今治生まれの白いタオル」。織る前に糸を晒し、撚りを甘くした糸をドビー織機で織り上げることで、柔らかな風合いが生まれます。`},source:`https://www.imabaritowel.jp/story/towel_story4411`},{id:`paper`,media:{study:`paper`},width:3.18,height:3.18,title:{en:`Paper Tide`,ja:`紙の潮目`},description:{en:`Narrow bands cross and recross. Follow a single strip as it alternates between catching the light and passing into shadow.`,ja:`細い帯が何度も交差します。光を受けては影に隠れる一本の帯を、目でたどってみてください。`},subject:{en:`Murakami Pile`,ja:`村上パイル`},story:{en:`At Murakami Pile, paper becomes a towel. Mino washi is cut into strips only two millimetres wide and twisted into yarn. Paper hardly stretches, so the weaver has to keep a particularly close watch on the tension of the long threads as they are prepared for the loom.`,ja:`村上パイルでは美濃和紙を使ったタオルを織っています。幅わずか2ミリに切った和紙を撚ってできる紙糸。ほとんど伸びないため、織る前にたて糸をそろえる「整経」では、張り具合の細やかな調整が欠かせません。`},source:`https://www.imabaritowel.jp/story/towel_story/story/towel_story9461`},{id:`air`,media:{study:`gauze`},width:4.78,height:2.86,title:{en:`Between Layers`,ja:`重なりのあいだ`},description:{en:`Four lengths of gauze drift across a red sun. A new pattern appears wherever two layers meet, then fades as they move apart.`,ja:`赤い太陽の前で四枚のガーゼが揺れます。二枚が重なるたびに模様が浮かび、離れるとまた消えていきます。`},subject:{en:`Imai Towel`,ja:`今井タオル`},story:{en:`Founded in Imabari in 1899, Imai Towel helped develop the towel blanket. On one of its four-layer gauzes, the mill keeps the points where the layers join to a minimum. Each layer can move a little on its own, giving the cloth a soft, fluid feel.`,ja:`1899年に今治で創業し、タオルケットを開発した今井タオル。四重ガーゼの製品には、層と層をつなぐ箇所をできる限り少なくしたものがあります。それぞれの層に動く余地が生まれ、しなやかで柔らかな肌触りになります。`},source:`https://www.imabaritowel.jp/imabari_life/popup/imabari_life/popup6674`}],$d=3.65,ef={inner:4.18,outer:13.69,eye:1.56,wall:.64},tf=8.85,nf=16.2,rf=Y,af=[[-9.59,-.28,.99],[-5.46,-10.64,.33],[5.46,-10.64,-.33],[9.59,-.28,-.99]],of=Qd.map((e,t)=>{let[n,r,i]=af[t],a=new rf(Math.sin(i),0,Math.cos(i)),o=new rf(a.z,0,-a.x);return{work:e,centre:new rf(n,2.06,r),yaw:i,normal:a,tangent:o,width:e.width+2.03,height:5.48}}),sf=e=>({eye:new rf(0,ef.eye,e<.85?13.62:12.35),target:new rf(0,e<.85?2.44:2.62,0),fov:e<.85?74:Math.max(53,Math.min(73,2*Math.atan(1.065/e)*180/Math.PI))});function cf(e,t,n=1){let r=of[e],i=Math.max(r.work.height*1.56,r.work.width*1.26/t),a=Math.min(5.12,i/(2*Math.tan(.36))),o=q.radToDeg(2*Math.atan(i/(2*a*n))),s=r.centre.clone().addScaledVector(r.normal,a),c=r.centre.clone();return c.y-=.037*i/n,s.y=c.y,{eye:s,target:c,fov:o}}function lf(e){Math.hypot(e.x,e.z)<1e-6&&(e.z=ef.inner);let t=Math.hypot(e.x,e.z),n=e.x/t,r=e.z/t,i=ef.outer;for(let e of of){let t=e.normal.x*n+e.normal.z*r;t<0&&(i=Math.min(i,(e.centre.dot(e.normal)+ef.wall)/t))}let a=q.clamp(t,ef.inner,i);return e.x=n*a,e.z=r*a,e}function uf(e,t,n,r=new Y){let i=t.x-e.x,a=t.z-e.z,o=q.clamp(-(e.x*i+e.z*a)/Math.max(1e-4,i*i+a*a),0,1);if(r.lerpVectors(e,t,n),Math.hypot(e.x+o*i,e.z+o*a)<ef.inner+.16){let i=Math.atan2(t.x*e.z-t.z*e.x,e.x*t.x+e.z*t.z),a=Math.atan2(e.x,e.z)+i*n,o=q.lerp(q.lerp(Math.hypot(e.x,e.z),Math.hypot(t.x,t.z),n),6.65,Math.sin(Math.PI*n));r.x=o*Math.sin(a),r.z=o*Math.cos(a)}if(r.z>ef.outer&&(e.z>ef.outer||t.z>ef.outer)){let e=1.03-.4*q.smoothstep(r.z,14,15.53);return r.x=q.clamp(r.x,-e,e),r}return lf(r)}var df=tf+1.71,ff=new J(3.24/df,-1.28/df),pf=1.46,mf=.319,hf=`
  float skylightBars(vec2 roofPoint,float softness){
    float across=dot(roofPoint,vec2(cos(${mf}),sin(${mf})));
    float bar=abs(fract(across/${pf})-.5)*${pf};
    return smoothstep(.038,.059+softness,bar);
  }
`,gf=`
  const float roof=${df.toFixed(4)};
  const vec2 slope=vec2(${ff.x.toFixed(6)},${ff.y.toFixed(6)});
  vec2 atRoof(vec3 p){return p.xz+(p.y-roof)*slope;}
  vec2 lightUV(vec3 p){return atRoof(p)/12.+.5;}
`,_f=gf+`
  uniform sampler2D skylight;
  float illumination(vec3 p,float lod){
    vec3 s=textureLod(skylight,lightUV(p),lod).rgb;
    float shadow=s.b*smoothstep(.0,.52,roof*s.g/max(.001,s.b)-p.y);
    return s.r*(1.-.87*shadow);
  }
`;function vf(e,t,n){let r=n?192:384,i=new Kt(r,r,{generateMipmaps:!0,minFilter:u}),a=new Nn,o=gf+hf+`
    uniform float t;
    varying vec3 p;
    void main(){
      vec2 q=atRoof(p);
      float edge=max(length(q),length(q+1.71*slope));
      float opening=1.-smoothstep(4.76,5.48,edge);
      // High wisps filter the direct light into broad and fine shafts.
      // Stay in light space so a walking camera can't drag them around.
      vec2 w=q+vec2(.063*t,.018*t);
      float u=w.x+.33*w.y+.14*sin(w.y*3.1+.23*w.x);
      float soft=.54+.32*sin(1.84*u+.54*sin(w.y))+.12*sin(4.29*u-.35*w.y);
      float fine=.5+.27*sin(8.71*u+.48*w.y)+.152*sin(u*13.1-w.y)+.078*sin(27.7*u+1.22*w.y);
      float intensity=opening*(.538+.462*smoothstep(.04,1.,soft*.825+.51*fine-.19));
      intensity*=.076+.924*skylightBars(q,.03);
      gl_FragColor=vec4(intensity,p.y/roof,step(.001,p.y),1.);
    }`,s=new X(new ro(2,2),new yo({uniforms:{t},fragmentShader:o,depthWrite:!1,depthTest:!1,vertexShader:gf+`
      varying vec3 p;
      void main(){
        vec2 xz=position.xy*6.+roof*slope;
        p=vec3(xz.x,0.,xz.y);gl_Position=vec4(position.xy,1.,1.);
      }`})),c=new X(e,new yo({uniforms:{t},fragmentShader:o,side:2,vertexShader:gf+`
      varying vec3 p;
      void main(){
        p=position;
        gl_Position=vec4(atRoof(p)/6.,1.-2.*p.y/roof,1.);
      }`}));return s.frustumCulled=c.frustumCulled=!1,s.renderOrder=-1,a.add(s,c),{stage:a,target:i}}function yf(e,t,n){let r=Jd(12391),i=n?510:1280,a=new Float32Array(i*3);for(let e=0;e<i;e++){let t=5.61*Math.sqrt(r()),n=r()*2*Math.PI;a[e*3]=t*Math.sin(n),a[e*3+1]=r()*tf,a[e*3+2]=t*Math.cos(n)}let o=new Mr;o.setAttribute(`position`,new _r(a,3));let s=new ki(o,new yo({uniforms:{skylight:{value:e},t},blending:2,depthWrite:!1,transparent:!0,vertexShader:_f+`
      uniform float t;
      varying float intensity;
      void main(){
        float id=float(gl_VertexID);
        float phase=id*41.345;
        float size=fract(phase);
        vec3 p=position;
        p.y=mod(p.y-t*(.024+.052*size)+.16*sin(t*.526+phase),8.85);
        p.xz+=slope*(roof-p.y)+.41*vec2(sin(.327*t+phase+p.y),cos(.38*t+id*37.14));
        p.x+=.23*sin(phase*.94+t*.507+p.y*1.6);
        vec4 view=modelViewMatrix*vec4(p,1.);
        float falloff=smoothstep(.72,2.4,-view.z)*(1.-smoothstep(15.,26.,-view.z));
        float glitter=.51+.49*pow(.5+.5*sin(phase+t*1.23),4.);
        intensity=illumination(p,1.5)*falloff*glitter*(.067+1.09*size*size)*smoothstep(0.,.45,p.y);
        gl_Position=projectionMatrix*view;
        gl_PointSize=clamp((12.+size*27.)/max(.1,-view.z),1.46,9.);
      }`,fragmentShader:`
      varying float intensity;
      void main(){
        vec2 q=gl_PointCoord-.5;
        float d=dot(q,q);
        gl_FragColor=vec4(1.,.85,.62,intensity*(.24*exp(-17.*d)+.76*exp(-63.*d)));
      }`}));return s.frustumCulled=!1,s.renderOrder=7,s}var bf=`
  uniform sampler2D air;
  uniform bool hasAir;
  // Joint bilateral reconstruction. A far bright sample on the other
  // side of the cloth must not spill onto the closer woven silhouette.
  vec3 scatter(vec3 c,vec2 uv,float z){
    if(!hasAir)return c;
    vec2 size=vec2(textureSize(air,0));
    vec2 p=uv*size-.5;
    vec2 f=fract(p);
    vec2 sum=vec2(0.);
    float total=0.;
    float distanceKey=sqrt(sqrt(max(0.,1.-z)));
    for(int i=0;i<4;i++){
      vec2 corner=vec2(float(i&1),float(i>>1));
      vec3 sampleAir=texture2D(air,(floor(p)+corner+.5)/size).rgb;
      vec2 bilinear=1.-abs(f-corner);
      float gap=abs(sampleAir.b-distanceKey);
      float weight=bilinear.x*bilinear.y*exp2(-min(14.,gap*gap*12400.));
      sum+=weight*sampleAir.rg;
      total+=weight;
    }
    vec2 glow=sum/max(.000001,total);
    float density=glow.r*glow.r;
    vec3 luminous=vec3(1.,.841,.604)*density;
    float sceneY=dot(c,vec3(.2126,.7152,.0722));
    return c*(1.-.091*glow.g)+luminous*(1.-.754*smoothstep(.186,1.,sceneY));
  }
`;function xf(e,t,n){let r=vf(e,t,n),i=r.target.texture,a=yf(i,t,n),o=new Y,s=new Yt,c={value:null},l=new Kt(1,1,{depthBuffer:!1}),u=new X(new ro(2,2),new yo({uniforms:{depth:c,t,skylight:{value:i},eye:{value:o},inverseClip:{value:s}},defines:{STEPS:n?18:38},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:_f+`
      uniform float t;
      uniform mat4 inverseClip;
      uniform sampler2D depth;
      uniform vec3 eye;
      varying vec2 st;
      void main(){
        // Reconstruct world space, including an oblique near clipping plane.
        float z=texture2D(depth,st).r;
        float distanceKey=sqrt(sqrt(max(0.,1.-z)));
        vec4 h=inverseClip*vec4(st*2.-1.,z*2.-1.,1.);
        vec3 v=h.xyz-h.w*eye;
        float d=length(v);
        vec3 ray=v/max(.0001,d);
        float far=d/max(.0001,h.w);
        // Clip to the light cylinder and the floor/soffit slab before marching.
        vec2 o=atRoof(eye),dir=ray.xz+ray.y*slope;
        float a=max(.0001,dot(dir,dir));
        float b=dot(o,dir);
        float disc=b*b-a*(dot(o,o)-30.25);
        float delta=sqrt(max(.0,disc));
        float entry=max(.0,(-b-delta)/a);
        float exitT=min(far,(-b+delta)/a);
        float dy=abs(ray.y)<.0001?.0001:ray.y;
        float f=-eye.y/dy,ceilT=(roof-eye.y)/dy;
        entry=max(entry,min(f,ceilT));
        exitT=min(exitT,max(f,ceilT));
        if(entry>=exitT||disc<=.0){
          gl_FragColor=vec4(0.,0.,distanceKey,1.);return;
        }
        float ds=(exitT-entry)/float(STEPS);
        float sum=0.;
        float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
        vec3 p=eye+ray*(entry+ds*(.12+.76*jitter));
        for(int i=0;i<STEPS;i++){
          float scatter=illumination(p,1.4);
          // Dust hangs in thin moving pockets. Keep the large, bright
          // patch on the floor coherent even as the air catches light.
          vec2 q=atRoof(p);
          float cloud=.76+.18*sin(.97*p.x+1.06*p.z+.83*p.y-.23*t);
          float u=q.x+.47*q.y+.043*sin(3.*q.y)+.056*t;
          float fine=.55+.22*sin(u*2.49+.31*q.y)+.18*sin(u*4.41-.32*q.y)+.081*cos(u*14.21);
          scatter*=cloud*(.42+1.12*smoothstep(.07,.92,fine));
          sum+=scatter*(.32+.68*smoothstep(.0,8.4,p.y));
          p+=ray*ds;
        }
        float cosine=dot(ray,normalize(vec3(-slope.x,1.,-slope.y)));
        float phase=.031+.178*pow(max(0.,cosine),4.1);
        gl_FragColor=vec4(sqrt(sum*ds*phase),(exitT-entry)/14.,distanceKey,1.);
      }`}));u.frustumCulled=!1;let d=new Yt,f=new xi,p=new Jn(new Y(-5.46,0,-6.78),new Y(8.76,df,5.46));return{light:i,dust:a,inView(e){return f.setFromProjectionMatrix(d.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),a.visible=f.intersectsBox(p),a.visible},prepare(e,t){let n=e.getRenderTarget();e.setRenderTarget(r.target),e.render(r.stage,t),e.setRenderTarget(n)},integrate(e,t,r){if(!a.visible)return null;let i=n?.33:.46;l.setSize(Math.max(1,Math.round(i*r.width)),Math.max(1,Math.round(i*r.height))),c.value=r.depthTexture,s.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),o.copy(t.position);let d=e.getRenderTarget();return e.setRenderTarget(l),e.render(u,t),e.setRenderTarget(d),l.texture}}}var Sf=_f+`
vec3 cottonSky(vec3 p,vec3 n){
  n=faceforward(n,p-cameraPosition,n);
  vec3 v=normalize(cameraPosition-p);
  vec3 light=normalize(vec3(-3.24,10.54,1.28)-.59*p);
  float facing=dot(n,light);
  float trans=max(0.,-facing);
  float grazing=pow(1.-max(0.,dot(n,v)),3.);
  // Two filter radii approximate contact-hardening under a wide sky.
  // Sample along the pile root so individual shell tips do not sparkle.
  vec2 uv=lightUV(p);
  vec3 crisp=textureLod(skylight,uv,1.57).rgb;
  vec3 wide=textureLod(skylight,uv,3.14).rgb;
  vec3 sampleLight=mix(crisp,wide,.53);
  float depth=roof*sampleLight.g/max(.001,sampleLight.b)-p.y;
  float selfShade=1.-.565*sampleLight.b*smoothstep(.137,.886,depth);
  float direct=selfShade*(.359+.648*crisp.r+.155*wide.r);
  float sky=smoothstep(-.2,6.7,p.y);
  vec3 c=mix(vec3(.264,.304,.365),vec3(.441,.497,.565),sky);
  c+=vec3(1.42,1.23,.944)*direct*pow(max(0.,facing),1.32);
  c+=vec3(.653,.531,.374)*direct*trans*trans;
  c+=vec3(.163,.174,.188)*(1.-abs(facing));
  c+=vec3(.11,.205,.273)*exp(-p.y*1.01);
  c+=vec3(.484,.52,.595)*grazing*(.25+.75*sky);
  c*=.864+.136*smoothstep(-.69,.21,n.z*.37+n.y*.55);
  return min(c,vec3(.64))+.36*(1.-exp(-max(vec3(0.),c-.64)/.36));
}
`,Cf=.133,wf=-2.35,Tf=.264,Ef=Math.PI*2,{sin:Df,cos:Of,exp:kf}=Math,Af=e=>kf(-e*e),jf=e=>q.smoothstep(e,0,1),Mf={x:0,y:0,z:0,pressure:0};function Nf(e,t,n,r,i,a,o,s=3.81){if(t===`curtain`){let t=13*(n-.5),o=t*5.1+1.8*Df(t*2.3)+(r+.3)*Df(t*2.8)+a*Df(i*1.5-t)*(1-r)*.38,c=a*(1-r)*(.3+.245*Df(t-i*1.3)),l=Tf+.105*Df(o)+.037*Df(2*o+.5)+c*.36+.17*Af(r/.054)*(1+.3*Of(t*6));e.set(t,s*r,l)}else{let t=Ef*(n-.5),o=Df(t),s=Of(t),c=jf((Of(t-.21)-.46)/.53),l=Af(2*Df((t-1.17)/2)/.48),u=-4.48+7.25*c+.78*Df(4*t+.35)+.29*Of(7*t)+.21*Df(2*t)+1.82*l,d=(1-jf(r/.81))**2,f=9*o,p=.59+.28*Df(.83*i-.31*f)+.13*Of(i*1.57+t*2),m=Df(.81*f-1.85*i+7*r+.6*Of(3*t)),h=a*d*(.48+.34*o+.18*s),g=h*(p*(1.33+1.75*l)+m*.28),_=Math.asin(u/10)*(1-r)+Math.PI*.5*r,v=t*13+.88*Df(5*t+5*r)+.84*Of(3*t-r*4)+3.6*r+h*Df(2*i-f*.42+r*8)*.62,y=.47*Of(v)-.15*Of(2*v+.28)+.18*Df(21*t-r*7+1.25*Df(6*t+4*r))+.05*Of(37*t+7*r),b=(10.22+(1-jf(r/.89))*(.77+.29*(1-c)+.5*l)*(1.02+y*1.35)+d*l*2.45+g)*Of(_),x=10*Df(_)+.22+d*(.15*y+.32*g+.31*h*m);e.set(o*b+1.14*g,x,s*b)}if(o.pressure&&r<.8){let i=(e.x-o.x)**2+(e.y-o.y)**2+(e.z-o.z)**2,a=o.pressure*kf(-i/1.85)*(1-jf(r/.8)),s=t===`wrap`?Ef*(n-.5):0;e.x-=a*Df(s),e.z-=a*Of(s),e.y+=a*.18}if(t===`curtain`){let t=e.z-Cf;e.z=Cf+.5*(t+Math.hypot(t,.042))}return e}function Pf(e,t,n=0,r=1,i=3.81){let a=Math.max(3,Math.ceil((t?144:256)*(r-n))),o=e===`wrap`?t?48:80:36,s=new ro(1,1,a,o),{position:c,normal:l,uv:u}=s.attributes,d=new _r(new Float32Array(c.count),1);e===`curtain`&&s.setAttribute(`border`,d);let f=new Y,p=(e,t)=>t*(a+1)+e;for(let t=0;t<=o;t++)for(let s=0;s<=a;s++){let c=n+(r-n)*s/a,l=t/o,f=(c-.5)*Ef;e===`curtain`?(u.setXY(p(s,t),c*13,l*i),d.setX(p(s,t),Math.min(c-n,r-c)*13)):u.setXY(p(s,t),Df(f)*(1-l)*14,Of(f)*(1-l)*14)}let m=s.index;for(let e=0;e<m.count;e+=3){let t=m.getX(e);m.setX(e,m.getX(e+2)),m.setX(e+2,t)}let h=[],g=new Float32Array(a+1);if(e===`curtain`){let e=Math.min(Math.floor((a-1)/2),Math.ceil(.079*a/((r-n)*13))),t=Math.max(1,Math.round(((r-n)*13-.16)/.32)),i=p(0,o),s=0;for(let n=0;n<=t;n++){let r=e+Math.round((a-2*e)*n/t);if(h.push(i+r),n>0)for(let e=s+1;e<r;e++)g[e]=Math.sin(Math.PI*(e-s)/(r-s))**2;s=r}}let _=(t,u,m,h)=>{for(let s=0;s<=o;s++)for(let l=0;l<=a;l++){if(Nf(f,e,n+(r-n)*l/a,s/o,t,u,m,i),e===`curtain`){if(h){let e=s/o,n=h.side,r=n<0?l/a:1-l/a,i=(1-e)*Df(t*1.33+1.5*n+2*e)*u,c=.014+.105*(1-e)+.023*i,d=.92+.14*Df(e*Math.PI*1.27)-.66*jf((e-.5)*2);f.x+=n*r*(c+h.open*d),f.z+=h.open*(.081*Df(18*r+e*3+i)+.064),f.y+=h.open*.083*(1-e)*r*r}let e=1-q.smoothstep(d.getX(p(l,s)),0,.102);f.z-=.051*e*q.smoothstep(f.z,Cf,.253);let n=jf(1-(1-s/o)*i/.67);f.z+=n*(Tf+.037*g[l]-f.z),f.y-=n*.014*g[l]}c.setXYZ(p(l,s),f.x,f.y,f.z)}if(c.needsUpdate=!0,s.computeVertexNormals(),e!==`curtain`)for(let e=0;e<=o;e++){let t=p(0,e),n=p(a,e);f.set(l.getX(t)+l.getX(n),l.getY(t)+l.getY(n),l.getZ(t)+l.getZ(n)).normalize(),l.setXYZ(t,f.x,f.y,f.z),l.setXYZ(n,f.x,f.y,f.z)}};return _(0,1,Mf),s.boundingSphere=new wr(new Y,19),{geometry:s,pins:h,update:_}}function Ff(e){let t=e.parameters.widthSegments,n=Ld.thickness*.5,r=new ro(1,1,t,10),{position:i,normal:a}=e.attributes,{position:o,uv:s}=r.attributes,c=new Y,l=new Y,u=new Y,d=()=>{for(let e=0;e<=t;e++){c.fromBufferAttribute(i,e),l.fromBufferAttribute(a,e),u.fromBufferAttribute(i,e+t+1).sub(c).negate().normalize();for(let r=0;r<=10;r++){let i=Math.PI*r/10,a=n*Df(i),d=n*(1-Of(i)),f=e+r*(t+1);o.setXYZ(f,c.x-l.x*d+u.x*a,c.y-l.y*d+u.y*a,c.z-l.z*d+u.z*a),s.setXY(f,e/t*66,i*n)}}o.needsUpdate=!0,r.computeVertexNormals()};return r.boundingSphere=new wr(new Y,19),d(),{geometry:r,update:d}}var Q={z:-2.68,half:1.44,track:2.71,plane:3.58,entry:15.6};function If(e,t){let n=Math.hypot(Math.max(0,Q.track-e),t-Q.z);return 1-q.smoothstep(n,.87,3.32)}var Lf=new Tt().setFromAxisAngle(new Y(0,1,0),Math.PI/2);function Rf(e,t=new Y){return t.set(e.z-Q.z,e.y-wf,Q.entry+Q.plane-e.x)}var zf=Lf.clone().invert();function Bf(e,t=new Y){return t.set(Q.plane+Q.entry-e.z,e.y+wf,e.x+Q.z)}function Vf(e,t){let n=(t?new Br(new Y(-1,0,0),Q.plane-.002):new Br(new Y(0,0,-1),Q.entry-.002)).applyMatrix4(e.matrixWorldInverse),r=new Wt(n.normal.x,n.normal.y,n.normal.z,n.constant),i=new Wt(Math.sign(r.x),Math.sign(r.y),1,1).applyMatrix4(e.projectionMatrixInverse),a=r.dot(i);if(a<=1e-5)return!1;r.multiplyScalar(2/a);let o=e.projectionMatrix.elements;return o[2]=r.x,o[6]=r.y,o[10]=r.z+1,o[14]=r.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),!0}function Hf(e,t,n=!1){let r=new us,i=new Kt(1,1,{colorSpace:Pe});n||(i.depthTexture=new Ni(1,1));let a={value:null},o={value:!1},s={air:a,hasAir:o,roomZ:{value:i.depthTexture},room:{value:i.texture},visibility:{value:0}},c=new X(new ro(Q.half*2,e),new yo({uniforms:s,vertexShader:`
      varying vec4 clip;
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=clip=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:bf+`
      uniform sampler2D room,roomZ;
      uniform float visibility;
      varying vec4 clip;
      varying vec2 st;
      void main(){
        vec2 uv=clip.xy/clip.w*.5+.5;
        vec4 through=texture2D(room,uv);
        vec3 beyond=scatter(through.rgb,uv,texture2D(roomZ,uv).r)+(1.-through.a)*vec3(.82,.89,.95);
        float halo=1.-smoothstep(.0,.5,abs(st.x-.5));
        vec3 glow=mix(vec3(.74,.848,.96),vec3(1.,.998,.967),halo);
        gl_FragColor=vec4(mix(glow,beyond,visibility),1.);
      }`}));c.rotation.y=n?Math.PI:-Math.PI/2,n?c.position.set(0,e/2,Q.entry):c.position.set(Q.plane,wf+e/2,Q.z);let l=new Jn().setFromObject(c),u=new xi,d=new Yt,f=new J;return{plane:c,render(e,c,p){let m=n?Q.entry-c.position.z:Q.plane-c.position.x,h=If(c.position.x,c.position.z),g=q.smoothstep;if(s.visibility.value=n?1-g(Math.hypot(m,c.position.x),3.4,9.5):g(h,0,.51)*(.78+.22*g(c.position.x,1.22,3.37)),m<.001||!s.visibility.value||(u.setFromProjectionMatrix(d.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),!u.intersectsBox(l)))return;Qu(e,t,f);let _=t?.59:.86;if(i.setSize(Math.max(1,Math.round(f.x*_)),Math.max(1,Math.round(f.y*_))),(n?Bf:Rf)(c.position,r.position),r.quaternion.multiplyQuaternions(n?zf:Lf,c.quaternion),r.projectionMatrix.copy(c.projectionMatrix),r.projectionMatrixInverse.copy(c.projectionMatrixInverse),r.updateMatrixWorld(),!Vf(r,n))return;let v=p(r),y=e.getRenderTarget();e.setRenderTarget(i),e.render(v instanceof Nn?v:v.scene,r),a.value=v instanceof Nn?null:v.volume.integrate(e,r,i),o.value=!!a.value,e.setRenderTarget(y)}}}var Uf={half:2.22,height:5.12,front:6.22,back:-6.53,centres:[-2.68,0,2.68],halfOpening:.96,sill:.12,head:4.76,depth:.71,offset:-.265,slope:.806,spread:.084},Wf={inner:1.66,lip:.055,beam:.166,track:.058,drop:.23,hanger:.185},Gf=Uf.height-Wf.beam-Wf.track-Wf.hanger;function Kf(e,t,n,r,i,a){let o=n*a-r*i,s=t*(r-a),c=t*(i-n),l=Math.hypot(o,s,c);if(l<1e-10)return;let u=Math.atan2(l,t*t+n*i+r*a)/(2*Math.PI*l);e.x+=o*u,e.y+=s*u,e.z+=c*u}function qf(e,t,n,r=new Wt){let i=Uf,a=e+i.half;if(r.set(0,0,0,0),a<=0)return r;let o=a+i.depth,s=o/a,c=i.sill+wf-t,l=i.head+wf-t,u=Math.max(c,c*s),d=Math.min(l,l*s);if(u>=d)return r;for(let e of i.centres){let t=e-i.halfOpening-n,a=e+i.halfOpening-n,c=Math.max(t+i.offset,t*s),l=Math.min(a+i.offset,a*s);if(c>=l)continue;let f=.04+i.spread*o,p=o*i.offset/i.depth,m=o*i.slope,h=q.smoothstep;r.w+=(h(p,c-f,c+f)-h(p,l-f,l+f))*(h(m,u-f,u+f)-h(m,d-f,d+f)),Kf(r,-o,u,c,u,l),Kf(r,-o,u,l,d,l),Kf(r,-o,d,l,d,c),Kf(r,-o,d,c,u,c)}return r}var Jf=new Y(-Uf.half,wf,Uf.back),Yf=new Y(2*Uf.half,Uf.height,7.8-Uf.back);function Xf(e){let t=new Uint16Array(414720),n=new Wt,r=0,i=pr.toHalfFloat;for(let e=0;e<144;e++)for(let a=0;a<20;a++)for(let o=0;o<36;o++)qf(Jf.x+Yf.x*o/35,Jf.y+Yf.y*a/19,Jf.z+Yf.z*e/143,n),t[r++]=i(n.x),t[r++]=i(n.y),t[r++]=i(n.z),t[r++]=i(n.w);let a=new Jt(t,36,20,144);a.type=v,a.format=E,a.magFilter=a.minFilter=c,a.needsUpdate=!0;let o=new ci(new Uint8Array(512),256,1,j);return o.minFilter=o.magFilter=c,o.needsUpdate=!0,{gateOpen:{value:0},drapeContact:{value:o},lightVolume:{value:a},lightOrigin:{value:Jf},lightExtent:{value:Yf},lightPower:{value:e}}}var Zf=`
uniform sampler2D drapeContact;
uniform highp sampler3D lightVolume;
uniform vec3 lightOrigin,lightExtent;
uniform float lightPower,gateOpen;
float gateDistance(vec3 p){return abs(p.z-(${Q.z}));}
vec4 irradiance(vec3 p){
  vec3 dim = vec3(textureSize(lightVolume,0));
  vec3 st = (p-lightOrigin)/lightExtent;
  return texture(lightVolume,(st*(dim-1.)+.5)/dim)*lightPower;
}
vec3 shoulder(vec3 value){
  return min(value,vec3(.73))+.27*(1.-exp(-max(value-.73,vec3(0.))/.27));
}
vec3 inPassage(vec3 p, vec3 n, float occlusion) {
  vec4 area = irradiance(p);
  float window = max(0.,dot(n,area.xyz));
  float door = smoothstep(.6,7.5,p.z);
  float up = .5+.5*n.y;
  float bounce = .17 + .07*up + lightPower*(.18+.045*up);
  bounce *= 1.+.045*n.z+.038*n.x;
  vec3 fill = vec3(1.,.941,.881)*bounce;
  fill += vec3(.135,.159,.196)*door;
  fill += vec3(.132,.108,.068)*length(area.xyz);
  // A warm return above the display, recessed into the last ceiling bay.
  fill += vec3(.128,.117,.088)*smoothstep(3.3,6.5,-p.z)*(.28+.72*up)*lightPower;
  vec3 beam = normalize(vec3(-1.,${Uf.slope},${Uf.offset/Uf.depth}));
  float focused = area.w*max(0.,dot(n,beam));
  vec3 wash = vec3(1.,.966,.884)*window*1.02 + vec3(1.,.92,.762)*focused*1.36;
  // Cool spill through the split in the opposite curtain.
  float lateral=gateDistance(p);
  float extent=.16+.94*gateOpen;
  float lengthwise=max(0.,${Q.track}-p.x);
  float spill=1.-smoothstep(0.,extent+.36+.47*lengthwise,lateral);
  float doorway=exp(-.9*lengthwise)*(spill+.11*gateOpen);
  fill += vec3(.56,.695,.856)*doorway*(.42+.65*up+.59*max(n.x,0.));
  return fill*occlusion + wash*(.13+.87*occlusion);
}
`;function Qf(e){return new yo({uniforms:{power:{value:e}},vertexShader:`
      varying vec2 screenUv;
      void main(){
        screenUv=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec2 screenUv;
      uniform float power;
      void main(){
        vec2 uv=screenUv;
        vec2 edge=min(uv,1.-uv)*vec2(1.92,4.64);
        float bevel=1.-exp(-min(edge.x,edge.y)*25.);
        float glow=.91+.09*bevel-.07*pow(1.-uv.y,4.);
        float weave=cos(uv.x*1310.)*(1.-smoothstep(.0009,.004,fwidth(uv.x)));
        glow+=.018*weave+.012*sin(uv.x*28.+uv.y*.4);
        vec3 lamp=vec3(1.,.98,.91)*glow;
        gl_FragColor=vec4(mix(vec3(.295,.286,.25),lamp,power),1.);
      }
    `})}function $f(e,t,n){let r=t.attributes.position,i=t.parameters.widthSegments,a=n*r.getX(0)-.28,o=n*r.getX(i)-.28,{width:s,data:c}=e.image,l=Math.max(0,Math.floor((Math.min(a,o)-Uf.back)/Yf.z*s)),u=Math.min(s,Math.ceil((Math.max(a,o)-Uf.back)/Yf.z*s));for(let e=l;e<u;e++){let t=q.clamp((Uf.back+Yf.z*(e+.5)/s-a)/(o-a),0,1)*i,l=Math.min(i-1,Math.floor(t)),u=q.lerp(r.getZ(l),r.getZ(l+1),t-l);c[2*e+ +(n===1)]=Math.round(255*q.clamp(u,0,1))}e.needsUpdate=!0}function ep(){let e=Jd(2948),t=new Float32Array(262144);for(let n=0;n<2304;n++){let r=(n%48+1.5*e())*512/48,i=(Math.floor(n/48)+1.5*e())*512/48,a=e()*Math.PI*2,o=Math.cos(a),s=Math.sin(a),c=3+e()*3,l=3+e()*8,u=.6+.4*e();for(let e=0;e<40;e++){let n=e/39,a=(n-.5)*5.1,d=c*Math.sin(a)+2*n,f=l*Math.cos(a),p=Math.round(r+o*d-s*f),m=Math.round(i+s*d+o*f),h=u*(.46+.54*Math.sin(n*Math.PI));for(let e=-2;e<=2;e++)for(let n=-2;n<=2;n++){let r=(m+e+512)%512*512+(p+n+512)%512;t[r]=Math.max(t[r],h*(1-.103*(n*n+e*e)))}}}let r=Xd(t,512),i=Xd(r,512);for(let n=0;n<t.length;n++)i[n]=.49*i[n]+.31*r[n]+.2*t[n]+.115*(e()-.5);let a=Zd(i,512,1.75);for(let e=0;e<t.length;e++)a[4*e+3]=Math.max(0,Math.min(255,255*i[e]));let o=new ci(a,512,512);return o.wrapS=o.wrapT=n,o.magFilter=c,o.minFilter=u,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o}var tp=`
${Zf}
vec3 cottonLight(vec3 p,vec3 n,vec3 baseNormal) {
  vec3 room = p-lightOrigin;
  vec2 bounds = min(room.xy,lightExtent.xy-room.xy);
  float edge = min(min(bounds.x,bounds.y),room.z);
  #ifdef FLOOR
    vec2 foot = texture2D(drapeContact,vec2(room.z/lightExtent.z,.5)).rg;
    edge = min(room.z, bounds.x-(p.x>0.?foot.g:foot.r)+.025);
    if(p.x>0.){
      float aperture = 1.-smoothstep(1.26,1.48,gateDistance(p));
      float hem=.08+.87*gateOpen;
      float gate=min(1.44-gateDistance(p),max(abs(p.x-2.29)-.06,hem-gateDistance(p)));
      edge=mix(edge,gate,aperture);
      edge=mix(edge,1.,smoothstep(3.81,4.35,p.z));
    }
  #endif
  #ifdef WALL
    edge = min(bounds.y,room.z);
  #endif
  #ifdef END
    edge = min(bounds.x,bounds.y);
  #endif
  #ifdef LINEN
    edge = 1.;
  #endif
  float contact = .49+.26*smoothstep(.0,.11,edge)+.25*smoothstep(.06,.67,edge);
  vec3 incident = inPassage(p,n,contact);
  #ifdef WALL
    // Broad, neutral spill on the edges of the hanging panels.
    float facing = smoothstep(.07,.84,abs(n.z));
    incident += vec3(.145,.138,.114)*facing*contact*lightPower;
    float transmission=exp(-gateDistance(p)*3.)*smoothstep(1.91,2.36,p.x);
    incident += vec3(.395,.474,.532)*transmission;
  #endif
  #ifdef LINEN
    // A concealed light under each shelf grazes the folded edges.
    float upper = smoothstep(.887,1.048,room.y);
    vec3 localKey = normalize(vec3(-.81,1.,.74));
    float highlight = max(.0,dot(localKey,n));
    incident += vec3(1.,.95,.856)*(.095+.28*highlight)*lightPower;
    incident *= .82+.18*upper;
  #endif
  // The compressed underside of a loop sees less of the luminous
  // ceiling. Preserve the white dye even in the return folds.
  float cottonScatter = dot(n-baseNormal,normalize(vec3(-.64,.79,.38)));
  incident += vec3(.2,.19,.18)*cottonScatter;
  vec2 rack = (p.xz-vec2(-.77,-5.91))*vec2(1.04,1.92);
  #ifndef LINEN
    incident *= 1.-.52*exp(-dot(rack,rack))*smoothstep(1.,2.3,-p.y);
    vec2 legs=abs(p.xz-vec2(-.79,-5.84))-vec2(.69,.343);
    incident *= 1.-.54*exp(-dot(legs,legs)*96.)*smoothstep(2.1,2.32,-p.y);
  #endif
  return incident;
}
`,np=`
vec3 canopy(vec3 p,vec3 n,vec3 baseN,float d,float hem) {
  float gap=length(p.xz)-8.4;
  float roll=max(0.,dot(n,normalize(vec3(-.62,-.32,.82))));
  float fill=smoothstep(.2,5.,gap);
  vec3 light=vec3(.36,.41,.485)*(.65+.41*fill);
  light+=vec3(.43,.405,.37)*roll;
  light+=vec3(.17,.156,.132)*exp(-max(d,0.)*1.2);
  float fleece=dot(n-baseN,vec3(.51,.09,.32));
  return light+fleece*(1.-.81*hem);
}
`,rp=`
varying vec3 clothPosition;
#ifdef HALL
${tp}
#endif
#if defined(LINEN) || defined(WALL)
varying float borderWidth;
#endif
uniform float slice;
uniform float pitch;
uniform sampler2D pileMap;
#ifdef LINING
${np}
#endif
#ifdef WRAP
uniform vec4 tagPattern;
#endif
float line(float x, float w) {
  float aa = max(.002, fwidth(x));
  return 1.-smoothstep(w-aa,w+aa,abs(x));
}
`,ip=`
  vec2 st = vNormalMapUv;
  vec4 fibre = texture2D(pileMap,st);
  // A single dye across all loops. Coverage depends on height. Light depends
  // on the normal, not the height: the dark crevices aren't grey cotton.
  float farPile = smoothstep(.004,.017,length(fwidth(st)));
  vec4 hair = texture2D(pileMap,st*3.91+slice*vec2(.14,.11));
  float height = fibre.a + .32*(hair.a-.48);
  float hem = 0.;
  #ifdef WRAP
    float d = ${14 .toFixed(1)}-length(st*pitch);
    float seam = ${zd.toFixed(4)};
    float selvedge = d-seam;
    hem = 1.-smoothstep(-.012,.014,selvedge);
    // The thread runs around the edge, across a compressed strip of plain
    // weave. The doubled-back stitches sit either side of a pinched seam.
    float angle = atan(st.x,st.y);
    float along = angle*${14 .toFixed(1)};
    #ifndef LINING
    float h = d/${14 .toFixed(1)}-tagPattern.x;
    float offset = (angle/6.283185+.5-${Bd}-h*tagPattern.w)/tagPattern.y;
    float contactTag = (1.-smoothstep(.46,.68,abs(offset))) * (1.-smoothstep(.86,1.1,h/tagPattern.z));
    height -= contactTag;
    diffuseColor.rgb *= 1.-.12*contactTag;
    #endif
    float bars = cos(along*205.) * (1.-smoothstep(.003,.031,fwidth(along)));
    float rib = cos(d*210.) * (1.-smoothstep(.004,.032,fwidth(d)));
    float stitch = .5+.5*cos(along*87.)*(1.-smoothstep(.01,.068,fwidth(along)));
    float join = line(selvedge+.05,.012)+line(selvedge+.145,.011);
    float channel = .15*line(selvedge+.007,.014) + .112*line(d-.109,.012);
    diffuseColor.rgb *= 1.-hem*(.061+.036*bars+.031*rib)-channel-join*(.095+.079*stitch);
  #endif
  #ifdef BINDING
    hem = 1.;
    float stitch = cos(st.x * pitch * 274.) * (1.-smoothstep(.002,.024,fwidth(st.x*pitch)));
    diffuseColor.rgb *= .935 + .04*stitch;
  #endif
  #ifdef WALL
    float up = st.y*pitch;
    float header = ${Gf.toFixed(4)}-up;
    height -= 1.-smoothstep(.015,.052,header);
    diffuseColor.rgb *= .59+.41*smoothstep(.0,.26,header);
    hem = 1.-smoothstep(.127,.149,up)*smoothstep(.044,.055,borderWidth)*smoothstep(.104,.124,header);
    float dash=.65+.35*cos(st.x*pitch*375.)*(1.-smoothstep(.003,.018,fwidth(st.x*pitch)));
    diffuseColor.rgb*=1.-.175*dash*(line(header-.024,.003)+line(header-.088,.003))
                        -.104*line(header-.099,.005);
    float thread = cos(st.x*pitch*584.) * (1.-smoothstep(.001,.01,fwidth(st.x*pitch)));
    diffuseColor.rgb *= 1.-hem*(.055+.04*thread)-.074*line(up-.114,.004)-.095*line(up-.133,.003)-.1*line(borderWidth-.034,.004);
  #endif
  #ifdef LINEN
    hem = 1.-smoothstep(.024,.03,borderWidth);
    float rib = sin(borderWidth*1910.)*(1.-smoothstep(.00065,.003,fwidth(borderWidth)));
    diffuseColor.rgb *= 1.-hem*(.032+.047*rib)-.097*line(borderWidth-.021,.0014);
  #endif
  if (slice > 0. && height < .4+slice*.395+hem) discard;
`;function ap(e,t,n,r,i){let a=t===`wrap`,o=a?Rd:t===`linen`?.46:t===`end`?.6:1.43,s=n?a?2:0:a?6:t===`wall`||t===`floor`?4:t===`linen`?2:0,c=[],l=a?-s-1:0;for(let n=l;n<=s;n++){let l=n<0?-1-n:n,u=l?l/s:0,d=(a?Ld.pile*.51:t===`linen`?.007:.021)*u,f=n<0?-Ld.thickness-d:d,p=new xo({color:0xfbfafa,vertexColors:t===`linen`,roughness:.97,normalMap:e,normalScale:new J().setScalar(i?.33:.204),side:n<0?1:n===0&&!a?2:0,shadowSide:2});p.defines={...p.defines,[t.toUpperCase()]:1,...n<0?{LINING:1}:{},...i?{HALL:1}:{}},p.onBeforeCompile=n=>{Object.assign(n.uniforms,{slice:{value:u},pitch:{value:o},pileMap:{value:e}}),i&&Object.assign(n.uniforms,i),r&&(n.uniforms.tagPattern={value:new Wt(r.v0,r.du,r.dv,r.skew)}),n.vertexShader=(t===`linen`||t===`wall`?`attribute float border; varying float borderWidth;
`:``)+`varying vec3 clothPosition; uniform float pitch;
`+n.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        #if defined(LINEN) || defined(WALL)
          borderWidth = border;
        #endif
        transformed += normal * ${f.toFixed(6)};
        clothPosition = (modelMatrix * vec4(transformed,1.)).xyz;
        vNormalMapUv = uv / pitch;
      `),n.fragmentShader=rp+n.fragmentShader.replace(`#include <normal_fragment_begin>`,ip+`
#include <normal_fragment_begin>`).replace(`#include <normal_fragment_maps>`,`
          vec3 nap = fibre.rgb * 2. - 1.;
          nap.xy = (nap.xy + .62*(hair.xy*2.-1.)) * normalScale * (1. - hem*.78) * (1.-.46*farPile);
          normal = normalize(tbn * nap);
        `).replace(`#include <opaque_fragment>`,`
          #ifdef HALL
            vec3 p = clothPosition;
            vec3 n = inverseTransformDirection(normal,viewMatrix);
            vec3 incident = cottonLight(p,n,inverseTransformDirection(nonPerturbedNormal,viewMatrix));
            outgoingLight = shoulder(incident * diffuseColor.rgb);
          #endif
          float rim = pow(max(0.,1. - abs(dot(normalize(vViewPosition), nonPerturbedNormal))), 3.);
          #ifdef WRAP
            // Soft skylight rakes the pile even in the shadow of a fold.
            float sky = dot(normal-nonPerturbedNormal,viewMatrix[1].xyz);
            outgoingLight += vec3(.21,.208,.20)*sky;
            outgoingLight = mix(outgoingLight,vec3(.855,.884,.93),.095);
            #ifdef LINING
              float gap = length(clothPosition.xz) - 8.4;
              vec3 innerN = inverseTransformDirection(normal, viewMatrix);
              float bounce = .35+.39*smoothstep(0.,4.,gap)-.125*innerN.y;
              outgoingLight = (outgoingLight*.55 + diffuseColor.rgb * vec3(.315,.294,.26)) * bounce;
              float deck = 1.-smoothstep(9.85,14.,length(cameraPosition.xz));
              vec3 baseN=inverseTransformDirection(nonPerturbedNormal,viewMatrix);
              outgoingLight = mix(outgoingLight,diffuseColor.rgb*canopy(clothPosition,innerN,baseN,d,hem),deck);
            #endif
          #endif
          outgoingLight *= .975+.025*slice;
          outgoingLight += vec3(.15,.145,.14)*rim;
          #include <opaque_fragment>
        `)},p.customProgramCacheKey=()=>t+n+`/`+s,c.push(p)}return(e,t,n=e)=>{let r;return c.forEach((i,o)=>{let s=new X(t,i);s.receiveShadow=!0;let c=l+o;s.castShadow=a&&c===0,c===0&&(r=s),(c<-1?n:e).add(s)}),r}}var op=`
  ivec2 cell = ivec2(root.xy);
  vec2 f = fract(root.xy);
  ivec2 dir = ivec2(1);
  if (f.x+f.y>1.) { cell+=1; f=1.-f; dir=-dir; }
  ivec2 stepX = ivec2(dir.x,0), stepY = ivec2(0,dir.y);
  vec3 w = vec3(1.-f.x-f.y,f.x,f.y);
  vec3 p0 = texelFetch(cage,cell,0).xyz;
  vec3 p1 = texelFetch(cage,cell+stepX,0).xyz;
  vec3 anchor = p0*w.x + p1*w.y + texelFetch(cage,cell+stepY,0).xyz*w.z;
  cell.y += textureSize(cage,0).y/2;
  vec3 up = normalize(texelFetch(cage,cell,0).xyz*w.x
    + texelFetch(cage,cell+stepX,0).xyz*w.y + texelFetch(cage,cell+stepY,0).xyz*w.z);
  #ifdef LINING
    up=-up;
    anchor+=up*${Ld.thickness.toFixed(6)};
  #endif
  #ifdef SUSPENDED
    up *= curl.w > 3.14159265 ? -1. : 1.;
    anchor+=.014*up;
  #endif
  vec3 forward = normalize(cross(up,(p1-p0)*float(dir.x)));
  vec3 across = cross(forward,up);
  vec3 x = across*cos(root.z) + forward*sin(root.z);
  vec3 y = cross(up,x);
  float a = position.y*3.14159265;
  float s = sin(a), c = cos(a);
  float h = root.w;
  // A skewed arch with a half twist, two buried ends and a loose crown.
  vec3 bend = up + x*curl.x + y*curl.y;
  vec3 p = anchor+h*(bend*s + x*c*(.21+.17*s) + y*s*c*.25);
  vec3 tangent = normalize(bend*c + x*(.17*(c*c-s*s)-.21*s) + y*.25*(c*c-s*s));
  vec3 toCamera=(cameraPosition-(modelMatrix*vec4(p,1.)).xyz)*mat3(modelMatrix);
  vec3 view = normalize(toCamera);
  vec3 lateral = normalize(cross(tangent,view));
  float twist = curl.w+11.*a;
  float distanceToEye = length(toCamera+anchor-p)*20./range;
  float taper = 1.-smoothstep(10.,20.,distanceToEye);
  float span = position.x*curl.z*taper;
  p += lateral * (span*(.94+.065*cos(twist)));
  thread = vec4(position.x,s,twist,distanceToEye);
  flank = normalMatrix*lateral;
  yarnPoint = (modelMatrix*vec4(p,1.)).xyz;
  #ifdef LINING
    threadDistance=root.y*${14 .toFixed(1)}/float(textureSize(cage,0).y/2-1);
  #endif
  vec3 objectNormal = up;
`,sp=`
  float soft = 1.-smoothstep(5.,14.,thread.w);
  // Irregular outer fibres follow the twist. The mipmapped coverage reduces
  // to a smooth core once the individual filaments are smaller than a pixel.
  vec2 local = vec2(.036*thread.x+.009*thread.z,.014*thread.z);
  vec4 cotton = texture2D(tufts,local);
  float bristle = cotton.a-.47;
  float across = thread.x*1.28;
  float fuzz = abs(across)-soft*(bristle*1.42+cotton.g*.28-.14);
  if(fuzz > 1.) discard;
  float ply = cos(thread.z+across*4.) * (1.-smoothstep(3.,10.,thread.w));
  float edge = min(1.,across*across);
  // Light reflected between the two legs keeps the cotton white. A small
  // round cross section and a twist break up the highlights at close range.
  normal = normalize(vNormal);
  normal = normalize(normal+flank*(.13*across*soft+.025*ply+(cotton.r-.5)*.33*soft));
`;function cp(e,t,n,r){let i=r.kind===`wrap`,a=r.kind===`suspended`,o=r.kind===`gallery`,s=i?Ld:Id(a?17:o?11.4:10,.75),c=i?20:a?t?6.8:10.5:t?2.75:3.85,{widthSegments:l,heightSegments:u}=e.parameters,d=l+1,f=u+1,p=new Float32Array(d*f*8),m=new ci(p,d,f*2,E,_),h=i?t?51e3:158e3:o?t?526:1628:Math.ceil(r.width*r.height*(a?t?780:3200:t?460:1770)),g=Jd(303),v=i?(zd+.026)/14:r.kind===`wall`?.157/r.height:0,y=i?16:Math.ceil(r.width),b=i?8:Math.ceil(r.height),x=[],S=new Float32Array(h*8),C=0;for(let e=0;e<b;e++)for(let t=0;t<y;t++){let n=C,c=o?h:Math.floor(i?h*(1-(1-e/b)**2+((1-e/b)**2-(1-(e+1)/b)**2)*(t+1)/y):h*(e*y+t+1)/(y*b)),d=Math.max(e/b,v),f=Math.min((e+1)/b,i?.987:1);for(;C<c;C++){let e=(t+g())/y,n=d+(f-d)*g(),o=g()<.21,c=Math.sin(e*157+Math.sin(86*n))*.19,p=a?q.smoothstep(Math.min(e,1-e,n,1-n),.019,.032)*q.smoothstep(Math.abs(Math.min(n,1-n)-.077),.012,.017)*q.smoothstep(Math.max(Math.abs(e-.832)-.027,1-n-.079),0,.011):i?Gd(r.pattern,e,n):r.kind===`wall`?q.smoothstep(Math.min(e,1-e)*r.width,.048,.09)*q.smoothstep((1-n)*r.height,.111,.147):1,m=s.pile*(.53+g()*.47)*(o?1.23:1)*p,h=s.yarn*p*(o?.082:.525)*(.72+g()*.5);S.set([e*l,n*u,g()*Math.PI*2,m,g()-.5+c,g()-.5,h,g()*6.2831853],C*8)}x.push({x0:t*l/y,y0:e*u/b,data:o?S:S.subarray(n*8,C*8),active:!1})}let w=o?Math.min(y*b,Math.ceil(2*c+4)**2):1,T=new js(new Float32Array(S.length*w),8);T.setUsage(Be);let D=new ms,O=new ro(2,1,1,t?5:o?6:8).translate(0,.5,0);D.setAttribute(`position`,O.attributes.position),D.setAttribute(`normal`,O.attributes.normal),D.setIndex(O.index),D.setAttribute(`root`,new Ir(T,4,0)),D.setAttribute(`curl`,new Ir(T,4,4)),D.instanceCount=0;let k=new xo({color:0xfbfafa,roughness:.98,side:2});o?(k.defines={GALLERY_LOOPS:1},k.customProgramCacheKey=()=>r.light.glsl):a?k.defines={SUSPENDED:1}:i||(k.defines={[r.kind.toUpperCase()]:1,HALL:1}),k.onBeforeCompile=e=>{o?Object.assign(e.uniforms,r.light.uniforms):!i&&!a&&Object.assign(e.uniforms,r.lighting),a&&(e.uniforms.skylight=r.skylight),e.uniforms.range={value:c},e.uniforms.cage={value:m},e.uniforms.tufts={value:n};let t=`centroid varying vec4 thread; centroid varying vec3 flank; centroid varying vec3 yarnPoint; varying float threadDistance;
`;e.vertexShader=t+`attribute vec4 root, curl; uniform sampler2D cage;uniform float range;
`+e.vertexShader.replace(`#include <beginnormal_vertex>`,op).replace(`#include <begin_vertex>`,`vec3 transformed = p;`),e.fragmentShader=t+(i?np:a?Sf:o?r.light.glsl:tp)+`uniform sampler2D tufts;
`+e.fragmentShader.replace(`#include <normal_fragment_maps>`,sp).replace(`#include <opaque_fragment>`,`
        float rim = pow(1.-min(1.,abs(dot(normalize(vViewPosition),nonPerturbedNormal))),3.);
        #ifdef GALLERY_LOOPS
          vec3 n=inverseTransformDirection(normal,viewMatrix);
          outgoingLight=roomCotton(yarnPoint,n);
        #elif defined(SUSPENDED)
          outgoingLight=cottonSky(yarnPoint,inverseTransformDirection(normal,viewMatrix));
        #elif defined(LINING)
          vec3 n=inverseTransformDirection(normal,viewMatrix);
          vec3 baseN=inverseTransformDirection(normalize(vNormal),viewMatrix);
          outgoingLight=diffuseColor.rgb*canopy(yarnPoint,n,baseN,threadDistance,0.);
        #elif defined(HALL)
          vec3 n = inverseTransformDirection(normal,viewMatrix);
          vec3 baseN = inverseTransformDirection(normalize(vNormal),viewMatrix);
          outgoingLight = shoulder(cottonLight(yarnPoint,n,baseN)*diffuseColor.rgb);
        #else
          outgoingLight = mix(outgoingLight,vec3(.855,.884,.93),.10);
        #endif
        outgoingLight *= 1. + soft*(.15*(thread.y-.61) + .02*ply - .085*edge + .082*bristle);
        outgoingLight += vec3(.147,.14,.133)*rim;
        #include <opaque_fragment>
      `)};let A=new X(D,k);A.frustumCulled=!1,A.receiveShadow=i;let j=i?new X(D,k.clone()):null;j&&(j.material.defines={LINING:1},j.material.onBeforeCompile=k.onBeforeCompile,j.frustumCulled=!1);let M=new xi,N=new Jn,P=new Y,F=new Yt;function I(t,n=c){A.updateWorldMatrix(!0,!1),M.setFromProjectionMatrix(F.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let a=!1;for(let r of x){if(!r.bounds){N.makeEmpty();for(let t=Math.floor(r.y0);t<=Math.min(u,Math.ceil(r.y0+u/b));t++)for(let n=Math.floor(r.x0);n<=Math.min(l,Math.ceil(r.x0+l/y));n++)N.expandByPoint(P.fromBufferAttribute(e.attributes.position,t*d+n));N.expandByScalar(i?Ld.thickness+Ld.pile*1.6:.11),i||N.applyMatrix4(A.matrixWorld),o&&(r.bounds=N.clone())}let s=r.bounds??N,c=s.distanceToPoint(t.position)<n&&M.intersectsBox(s);c!==r.active&&(a=!0),r.active=c}if(a){let e=0;for(let t of x)if(t.active){if(T.array.set(t.data,e),o)for(let n=e;n<e+t.data.length;n+=8)T.array[n]+=t.x0,T.array[n+1]+=t.y0;e+=t.data.length}D.instanceCount=e/8,e&&(T.clearUpdateRanges(),T.addUpdateRange(0,e),T.needsUpdate=!0)}if(A.visible=D.instanceCount>0,!(!A.visible||(o||r.kind===`floor`)&&m.version)){for(let[t,n]of[[0,e.attributes.position],[d*f*4,e.attributes.normal]])for(let e=0;e<n.count;e++){let r=t+e*4;p[r]=n.getX(e),p[r+1]=n.getY(e),p[r+2]=n.getZ(e)}m.needsUpdate=!0}}return{mesh:A,update:I,lining:j}}function lp(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Mr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=up(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=up(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function up(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new _r(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function dp(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,fp(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>fp(e,c,l));return h.setIndex(u),h}function fp(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var pp=new Y;function mp(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;pp.copy(t),pp[r]=0,pp.normalize();let l=.5*o/(o+s),u=1-pp.angleTo(e)/c;return Math.sign(pp[n])===1?u*l:s/(o+s)+l+l*(1-u)}var hp=class e extends Ii{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new Y,c=new Y,l=new Y(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new Y,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=mp(m,c,`z`,`y`,i,n),f[a+1]=1-mp(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-mp(m,c,`z`,`y`,i,n),f[a+1]=1-mp(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-mp(m,c,`x`,`z`,i,e),f[a+1]=mp(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-mp(m,c,`x`,`z`,i,e),f[a+1]=1-mp(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-mp(m,c,`x`,`y`,i,e),f[a+1]=1-mp(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=mp(m,c,`x`,`y`,i,e),f[a+1]=1-mp(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function gp(e,t,n,r,i){let a=n-Math.sign(n)*Tf,o=(r+i)*.5,s=i-r,c=wf+Gf+Wf.hanger;e(t,a,c+Wf.track-.008,o,.093,.016,s);for(let n of[-1,1])e(t,a+n*.034,c+.022,o,.019,.044,s),e(t,a+n*.017,c+.005,o,.015,.01,s),e(t,a,c+.014,o+n*(s*.5-.012),.06,.028,.024)}function _p(e,t,n){let r=new _i(lp(e.map(e=>e.index?e.toNonIndexed():e)),t,n);return r.instanceMatrix.setUsage(Be),r}function vp(e,t){let n=t.reduce((e,t)=>e+t.pins.length,0),r=Wf.hanger,i=new hp(.071,.026,.041,1,.004).translate(0,r+.023,0),a=new Ri(.008,.008,.074,10).translate(0,r-.026,0),o=new Ri(.016,.012,.02,12).translate(0,r-.05,0),s=(e,t)=>new Y(e,t,0),c=new lo(new Ji([s(-.036,.068),s(-.038,.09),s(0,r-.058),s(.038,.09),s(.036,.068),s(.027,.067),s(0,.067),s(-.027,.067)],!0),24,.006,7,!0),l=new xo({color:9728331,roughness:.294,metalness:.51});l.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec3 reflected=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      vec3 source=vec3(.26,.21,.14)+vec3(.905,.856,.756)*pow(abs(reflected.x),5.);
      outgoingLight+=source*(.078+.38*pow(1.-abs(dot(normal,normalize(vViewPosition))),4.));
      #include <opaque_fragment>
    `)};let u=_p([i,a,o,c],l,n),d=new xo({color:0xf0e7d7,roughness:.92}),f=new ha;f.moveTo(-.01,-.033),f.lineTo(-.01,.067),f.absarc(0,.067,.01,Math.PI,0,!0),f.lineTo(.01,-.033),f.lineTo(.0065,-.033),f.lineTo(.0065,.067),f.absarc(0,.067,.0065,0,Math.PI,!1),f.lineTo(-.0065,-.033),f.closePath();let p=new $a(f,{depth:.047,curveSegments:6,bevelEnabled:!1}).translate(0,0,-.0235).rotateY(-Math.PI/2);d.onBeforeCompile=e=>{e.vertexShader=`varying vec3 tab;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 tab=position;`),e.fragmentShader=`varying vec3 tab;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      float footprint=fwidth(tab.x);
      float thread=cos(tab.x*2630.)*(1.-smoothstep(.0005,.0018,footprint));
      float stitch=abs(tab.y+.024);
      float seam=(1.-smoothstep(.0006,.002+fwidth(tab.y),stitch))*(.11+.07*cos(tab.x*1110.));
      float fold=.76+.24*smoothstep(.0,.01,abs(tab.z));
      float contact=.76+.24*smoothstep(.0,.012,.0235-abs(tab.x));
      vec3 n=inverseTransformDirection(normal,viewMatrix);
      float sky=.47-.105*n.x+.095*n.z-.075*n.y;
      outgoingLight=diffuseColor.rgb*(sky*fold*contact*(1.-seam+.044*thread));
      #include <opaque_fragment>
    `)};let m=_p([p],d,n);e.add(u,m);let h=new Yt,g;function _(e){if(g===e)return;let n=0;for(let{geometry:e,pins:r,group:i,gather:a}of t){if(g!==void 0&&!a){n+=r.length;continue}i.updateMatrix();let t=e.attributes.position;for(let e of r)h.makeTranslation(t.getX(e),t.getY(e),t.getZ(e)).premultiply(i.matrix),u.setMatrixAt(n,h),m.setMatrixAt(n,h),n++}u.instanceMatrix.needsUpdate=m.instanceMatrix.needsUpdate=!0,g=e}return _(-1),_}var yp={firstBay:2,pathZ:5.21,radius:8.6,start:.69,end:1.28,bearing:1.04};function bp(e,t,n,r){let i=.36,a=1.18,o=(t,r)=>{let o=new no(t.map(([e,t])=>new J(e,t+wf)),96,i,a);if(r===n){let e=o.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)*5.51,e.getY(t)*.452)}let s=new X(o,r);s.receiveShadow=!0,e.add(s)};o([[9.78,0],[9.78,.104],[9.75,.134],[9.59,.134],[9.54,.106],[9.54,0]],r),o([[9.684,.131],[9.684,.878]],t);let s=new xo({color:8942169,roughness:.37});o([[9.702,.844],[9.702,.9],[9.666,.9],[9.666,.844],[9.702,.844]],s),o([[9.723,.886],[9.723,.916],[9.712,.932],[9.656,.932],[9.645,.916],[9.645,.886],[9.723,.886]],n);let c=new _i(new Ii(.014,.756,.021),s,6),l=new Yt;for(let e=0;e<c.count;e++){let t=i+e*a/(c.count-1);l.makeRotationY(t).setPosition(9.68*Math.sin(t),wf+.5,9.68*Math.cos(t)),c.setMatrixAt(e,l)}e.add(c)}function xp(e,t=0,n=!1){let r=new Y(Math.sin(e)*yp.radius,-.91,Math.cos(e)*yp.radius),i=e-(n?.155:.235)+t;return{eye:r,target:r.clone().add(new Y(10*Math.sin(i),n?.54:0,10*Math.cos(i))),fov:n?76:66}}var Sp={height:3.8,radius:7.9,panels:24,door:Math.asin(1.88/7.9)};function Cp(){let e=new URL(new URL(`entrance-light-Xyb1Xatv.png`,import.meta.url).href,``+import.meta.url),t=new Xo().load(e.href);return t.generateMipmaps=!0,t.minFilter=u,t.anisotropy=4,{entranceMap:{value:t}}}var wp=`
  uniform sampler2D entranceMap;
  const float baseY=${wf};
  const float oakY=${(wf+Sp.height).toFixed(3)};
  const float jambAngle=${Sp.door};
  const float bayAngle=${(Math.PI*2-2*Sp.door)/Sp.panels};
  const float paneRadius=${Sp.radius};
  vec3 indirect(vec2 xy,float blur){
    vec3 E=textureLod(entranceMap,xy/1536.,blur).rgb;
    return 2.*E*E;
  }
  vec3 ceilingLight(vec2 xz,float blur){
    return indirect(vec2(384.)+xz*38.4,blur);
  }
  vec3 floorLight(vec2 xz,float blur){
    return indirect(vec2(1152.,384.)+xz*38.4,blur);
  }
  vec3 screenLight(vec3 p,float u){
    return indirect(vec2(u+256.*step(.0,p.x),774.+64.*clamp(p.y-baseY,.02,3.78)),.0);
  }
  // Cycles bakes the ceiling, head boxes and beam undersides separately.
  // The narrow vertical faces retain the analytic light from the panels.
  vec3 overheadLight(vec3 p,vec3 n,vec3 diffuse,float power){
    const float roof=${(wf+Uf.height).toFixed(4)};
    const float beamY=roof-${Wf.beam};
    if(p.y < beamY-.09) return diffuse;
    float side=abs(p.x);
    float bay=clamp(floor((4.02-p.z)/2.68+.5),0.,3.);
    float dz=p.z-(4.02-2.68*bay);
    float face=abs(side-${Wf.inner});
    if(n.y>-.92){
      float depth=roof-p.y;
      float contact=min(depth,face<.001?max(0.,abs(dz)-.0875):face);
      if(side>${Wf.inner}+.05) contact=depth;
      return diffuse*(.57+.43*smoothstep(-.012,.128,contact));
    }
    vec2 xy;
    if(abs(p.y-roof)<.001){
      xy=vec2(768.,1256.)+p.zx*vec2(88.,56.);
    }else if(abs(p.y-beamY)<.001){
      if(side<${Wf.inner}){
        xy=vec2(1380.+38.*bay+dz*144.,1256.+56.*p.x);
      }else if(p.x>${Uf.half}){
        xy=vec2(93.,1256.)+(p.xz-vec2(2.9,-2.68))*vec2(92.,108.);
      }else{
        xy=vec2(768.+88.*p.z,1470.+70.*(p.x-sign(p.x)*${Wf.inner}));
      }
    }else return diffuse;
    vec3 bounced=indirect(xy,0.)*mix(.39,1.,power);
    return bounced*vec3(.97,.996,1.042)+diffuse*.104;
  }
  float batten(vec3 p){
    return clamp(floor((abs(p.x)-2.18)/.135+.5),.0,28.);
  }
  vec3 battenLight(vec3 p){
    return screenLight(p,1040.+8.*batten(p));
  }
  vec3 facadeLight(vec3 p){
    return screenLight(p,clamp((abs(p.x)-2.07)*64.,5.,250.));
  }
  vec3 sideLight(vec3 p){
    return screenLight(p,512.+clamp((p.z+2.84)*36.,6.,250.));
  }
  // A finite line source. The ends fall off independently, so that the
  // concealed fixture grazes the inner battens most strongly near the top.
  vec3 lightingStrip(vec3 p,vec3 n){
    vec2 dyz=vec2(oakY-p.y-.024,4.41-p.z);
    float dist=max(.02,length(dyz));
    vec2 ends=vec2(5.96-p.x,p.x-2.32);
    float arc=dot(ends/sqrt(ends*ends+dist*dist),vec2(.5));
    float spread=max(0.,dot(n.yz,dyz)/dist);
    return vec3(1.,.665,.37)*.131*spread*arc*max(0.,dyz.x/dist)/(dist+.03);
  }
`,Tp=`
  // Break the underside into long sawn boards. Filter the tiny recessed
  // joints when the ceiling is seen at a distance or reflected in glass.
  float joint=0.,bevel=0.,boardValue=1.;
  #ifdef TIMBER
    if(abs(galleryPos.y-oakY)<.001){
      float row=galleryPos.z/.203;
      float id=floor(row);
      float offset=fract(sin(id*7.871+1.816)*139.458);
      finishUV+=vec2(3.28*offset,offset*1.77);
      boardValue=.904+.192*offset;
      float d=fract(row)-.5;
      float profile=.5-abs(d);
      float aa=max(.002,fwidth(row));
      joint=(1.-smoothstep(.004,.013+aa,profile))*.024/(.024+aa);
      bevel=sign(d)*(1.-smoothstep(.007,.026+aa,profile))*.026/(.026+aa);
    }
  #endif
`,Ep=`
  // The bake contains cloud light, hidden strips and diffuse bounces.
  // Keep the sun, specular and the wind-driven shadow of the towel live.
  vec3 directSun=reflectedLight.directDiffuse+reflectedLight.directSpecular;
  float hAbove=world.y-baseY;
  float hBelow=oakY-world.y;
  float ax=abs(world.x);
  vec3 ray=reflectRay;
  float f0=.041+.959*pow(1.-clamp(dot(eye,n),0.,1.),5.);
  float radial=length(world.xz);
  float revealLight=smoothstep(.08,1.24,world.z-.23*ax);
  vec3 cove=vec3(1.,.714,.447);
  #ifdef TIMBER
    if(abs(hBelow)<.001 && n.y<-.9){
      vec3 wood=boardValue*diffuseColor.rgb;
      vec3 received=ceilingLight(world.xz,.0);
      vec3 finishN=normalize(n+vec3(.0,.0,bevel*.342));
      ray=reflect(-eye,finishN);
      // Look down from the varnish. At a shallow angle the bright band
      // reflected in it moves from the stone lip to the open cloud deck.
      vec2 foot=world.xz+ray.xz*3.8/max(.08,-ray.y);
      float openness=smoothstep(7.2,12.2,length(foot));
      vec3 low=floorLight(foot*min(1.,8.93/max(.01,length(foot))),3.2);
      vec3 band=mix(low*.75,vec3(.74,.826,.962),openness);
      band*=.16+.84*smoothstep(1.8,6.2,foot.y);
      // The mounting channel and its posts catch the sky near the edge.
      float casing=max(abs(radial-paneRadius)-.048,.0);
      float arc=abs(atan(world.x,world.z))-jambAngle;
      float bay=arc/bayAngle;
      float post=max(.0,abs(fract(bay+.5)-.5)*paneRadius*bayAngle-.028);
      float seat=arc>.0 && (bay<${yp.firstBay}. || bay>${yp.firstBay+1}.)?casing:length(vec2(casing,post));
      received*=.51+.49*smoothstep(.0,.091,seat);
      float wash=exp(-7.*abs(radial-8.63));
      float strip=exp(-8.2*abs(world.z-4.41))*smoothstep(2.25,2.5,world.x)*(1.-smoothstep(5.7,6.05,world.x));
      float warm=.127*wash+.18*strip;
      vec3 glint=band*(.26+.78*terrain.b)*f0*(1.1-roughnessFactor);
      vec3 colour=wood*(received*1.07+vec3(.022,.021,.02)+cove*warm);
      colour+=glint+.046*band*max(.0,dot(finishN,normalize(vec3(.34,-.41,.84))) - .38);
      colour*=1. - .64*joint;
      outgoingLight=shoulder(colour);
    }else if(abs(world.z-4.18)<.002 && ax>2.13 && ax<6.02){
      vec3 E=facadeLight(world);
      float edge=abs(ax-2.18-batten(world)*.135)-.022;
      float occlusion=.59+.41*smoothstep(0.,.03,edge);
      outgoingLight=shoulder((E*diffuseColor.rgb+.018*E+directSun)*occlusion);
    }else if(radial>9.6&&hAbove<1.){
      vec3 E=mix(vec3(.88,.811,.708),vec3(.475,.638,.83),smoothstep(.0,.54,ray.y));
      outgoingLight=directSun+diffuseColor.rgb*vec3(.48,.525,.593)+E*f0;
    }
  #endif
  #ifdef PLASTER
    if(abs(hAbove)<.003 && n.y>.92){
      vec3 E=floorLight(world.xz,.0);
      float runner=(1.-smoothstep(2.08,2.4,ax))*(1.-smoothstep(7.61,7.98,world.z));
      E=mix(E,vec3(.532,.494,.462),runner);
      vec3 returnLight=vec3(.828,.827,.806)*E+.023;
      vec3 polished=mix(vec3(.039,.059,.084),vec3(.28,.355,.46),smoothstep(.14,.72,ray.z));
      outgoingLight=shoulder(returnLight*diffuseColor.rgb+directSun+.31*f0*polished);
    }else if(abs(ax-5.31)<.003 && world.z<4.15 && world.z> -2.7){
      outgoingLight=shoulder((sideLight(world)+.009)*diffuseColor.rgb+directSun);
    }
  #endif
  #ifdef METAL
    if(world.z>=4.177 && world.z<4.275 && ax>=2.125 && ax<6.026 && hBelow>-.01){
      vec3 E=battenLight(world);
      float depth=smoothstep(4.18,4.256,world.z);
      float facing=abs(n.z);
      float gap=smoothstep(.11,.83,ray.z);
      float down=smoothstep(-.13,.31,-ray.y);
      vec3 reflection=mix(vec3(.112,.064,.034),mix(vec3(.49,.652,.83),vec3(.958,.887,.788),down),gap);
      float warm=exp(-abs(ray.z-.05)*8.)*(1.-down);
      vec3 face=.54*diffuseColor.rgb+.017;
      vec3 metal=E*(face+reflection*(.096+.14*rim)*(.68+.62*terrain.b));
      metal*=mix(.14+.22*depth,.88,facing);
      metal+=.26*lightingStrip(world,n)*face+cove*.035*warm*gap;
      outgoingLight=shoulder(metal+directSun);
    }
    if(abs(radial-paneRadius)<.095 && hAbove>-.01 && hBelow>-.01){
      float blocked=.47+.53*smoothstep(.0,.18,min(hAbove,hBelow));
      float open=smoothstep(.14,1.,ray.z+.2*ray.x);
      vec3 source=mix(vec3(.069,.052,.039),vec3(.802,.849,.918),open*revealLight);
      // A bronze chamfer catches a narrow strip of horizon, and the
      // recessed linear lights read as warm glints on the inside edge.
      float horizon=exp(-abs(ray.y+.02)*23.);
      float lamp=exp(-abs(ray.y-.31)*16.)*max(.0,-ray.z);
      float outsideFace=smoothstep(-.3,.65,dot(n.xz,world.xz)/radial);
      vec3 sky=vec3(.648,.807,.982)*smoothstep(-.47,.6,ray.y);
      float sheen=.108+.39*rim;
      vec3 metal=sheen*(source+outsideFace*sky)*(.4+terrain.b)+diffuseColor.rgb*vec3(.262,.255,.238);
      metal+=cove*(.106*lamp+.084*horizon*(.21+.79*open));
      outgoingLight=shoulder((metal+directSun)*blocked);
    }
  #endif
`;function Dp(){let e=new Uint16Array(1024),t=new ci(e,256,1,E,v);t.wrapS=n,t.magFilter=t.minFilter=c;let r=pr.toHalfFloat;return{texture:t,update(n){let i=n.parameters.widthSegments,{position:a,normal:o}=n.attributes;for(let t=0;t<256;t++){let n=t*i/256,s=Math.floor(n),c=s+1,l=n-s,u=q.lerp(a.getX(s),a.getX(c),l),d=q.lerp(a.getZ(s),a.getZ(c),l),f=2*Math.PI*(t/256-.5),p=Math.atan2(u*Math.cos(f)-d*Math.sin(f),d*Math.cos(f)+u*Math.sin(f));e[4*t]=r(q.lerp(a.getY(s),a.getY(c),l)),e[4*t+1]=r(Math.hypot(u,d)),e[4*t+2]=r(.5+.35*o.getX(s)-.15*o.getZ(s)),e[4*t+3]=r(p/(2*Math.PI))}t.needsUpdate=!0}}}var Op=`
  uniform sampler2D skyline,hemLine;
  uniform vec3 sun;
  varying vec3 pos;
  const float tau=6.28318530718;
  float azimuth(vec3 p){return atan(p.x,p.z)/tau+.5;}
  float radiusHit(vec3 p,vec3 d,float radius){
    float a=max(.00001,dot(d.xz,d.xz));
    float b=dot(p.xz,d.xz);
    return (sqrt(max(0.,b*b+a*(radius*radius-dot(p.xz,p.xz))))-b)/a;
  }
  vec3 outsideRay(vec3 p,vec3 d){
    float u=azimuth(p+radiusHit(p,d,11.4)*d);
    vec4 hem=texture2D(hemLine,vec2(u,.5));
    vec3 q=p+radiusHit(p,d,hem.g)*d;
    hem=texture2D(hemLine,vec2(azimuth(q)-hem.a+.5/256.,.5));
    float lift=p.y+radiusHit(p,d,hem.g)*d.y-hem.r;
    float fabric=smoothstep(-.074,.095,lift);
    vec3 sky=textureLod(skyline,vec2(azimuth(d),asin(clamp(d.y,-1.,1.))*2./tau+.5),1.52).rgb;
    float solar=1.-clamp(dot(sun,d),0.,1.);
    sky+=vec3(1.,.884,.66)*(18.*exp(-solar*7100.)+2.3*exp(-solar*245.)+.62*exp(-solar*26.));
    vec3 fold=vec3(.655,.729,.841)*(.84+.385*hem.b);
    fold*=1.-.21*exp(-abs(lift-.19)*21.);
    // Distant, backlit cloud tops are brighter than the shaded foreground.
    float bank=exp(-abs(d.y+.14)*4.);
    return mix(sky*(1.28+bank*.67),fold,fabric);
  }
  // Trace a reflected ray to the nearby opaque surfaces. A sky-only
  // reflection would show clouds where the timber ceiling should be.
  vec3 reflectedRoom(vec3 p,vec3 d){
    float farT=1e4;
    vec3 L=vec3(0.);
    float t=((d.y>0.?oakY:baseY)-p.y)/(abs(d.y)<.0001?.0001:d.y);
    vec3 q=p+t*d;
    float r=length(q.xz);
    if(t>.0 && r<(d.y>0.?9.18:9.84)){
      farT=t;
      if(d.y>0.){
        float grain=.88+.07*cos(q.z*31.);
        L=ceilingLight(q.xz,1.5)*vec3(.46,.31,.18)*grain+.017;
        // A narrow reflected image plus the scattered halo of each lamp.
        float line=length(vec2(max(abs(q.x-4.14)-1.82,.0),q.z-4.41));
        float separation=min(abs(r-8.63),line);
        float footprint=.016+.004*t;
        float glow=exp(-separation/(.052+t*.013));
        float core=exp(-pow(separation/footprint,2.));
        // The inner reflection separates just slightly on a thick pane.
        vec3 other=q+vec3(normalize(p.xz).x,0.,normalize(p.xz).y)*.026;
        float strip=length(vec2(max(abs(other.x-4.14)-1.82,.0),other.z-4.41));
        float second=min(abs(length(other.xz)-8.63),strip);
        float rear=exp(-pow(second/footprint,2.));
        L+=vec3(1.,.79,.49)*(.102*core+.07*rear+.022*glow)/footprint;
      }else{
        L=floorLight(q.xz,1.8)*vec3(.85,.813,.76);
        if(abs(q.x)<2.22 && q.z<7.8)L=vec3(.72,.65,.59);
      }
    }
    if(abs(d.z)>.001){
      t=(4.252-p.z)/d.z;q=p+t*d;
      if(t>.0 && t<farT && abs(q.x)>2.138 && abs(q.x)<6.01 && q.y>baseY && q.y<oakY){
        float fin=abs(abs(q.x)-2.18-.135*batten(q));
        float coverage=smoothstep(.014,.03+.002*t,fin);
        L=mix(.106*battenLight(q),vec3(.465,.286,.16)*facadeLight(q),coverage)+.011;
        farT=t;
      }
    }
    if(abs(d.x)>.001){
      float side=sign(p.x);
      t=(side*5.31-p.x)/d.x;q=p+t*d;
      if(t>.0 && t<farT && q.z> -2.68 && q.z<4.13 && q.y>baseY && q.y<oakY){
        L=sideLight(q)*.83;farT=t;
      }
      // Do not reflect a wall across the open walk to the lookout.
      float face=abs(p.x)<${Uf.half-Tf}?sign(d.x):side;
      t=(face*${Uf.half-Tf}-p.x)/d.x;q=p+t*d;
      float end=face<0.?${Uf.front}:4.02;
      if(t>.0 && t<farT && q.z<end && q.z>${Uf.back} && q.y>baseY && q.y<oakY){
        float lit=face<0.?1.-smoothstep(.86,1.,abs(mod(q.z+1.34,2.68)-1.34)):0.;
        float ripple=sin(q.z*5.1+1.8*sin(q.z*2.3)+.6*cos(q.y*.7));
        L=vec3(.96,.909,.854)*(.698+.112*ripple+.83*lit);
        farT=t;
      }
    }
    if(farT>1e3)L=outsideRay(p,d);
    // Reflected jambs show up at the far intersection of the cylinder.
    float hit=radiusHit(p,d,paneRadius);
    vec3 opposite=p+hit*d;
    float a=abs(atan(opposite.x,opposite.z));
    if(hit>.14 && hit<farT && opposite.y>baseY && opposite.y<oakY && a>=jambAngle){
      float post=abs(fract((a-jambAngle)/bayAngle+.5)-.5)*bayAngle*paneRadius;
      L=mix(vec3(.042,.034,.027),L,smoothstep(.018,.05,post));
    }
    return L;
  }
  void main(){
    vec3 v=normalize(cameraPosition-pos);
    float az=atan(pos.x,pos.z);
    float jamb=fract((abs(az)-jambAngle)/bayAngle)-.5;
    float radial=length(pos.xz);
    bool rail=radial>9.;
    // A slight difference of curvature per pane. Soft edge bevels make
    // narrow streaks travel with the eye below the bright opening.
    float edge=rail?min(pos.y-baseY-.134,baseY+.844-pos.y):
        min((.5-abs(jamb))*bayAngle*paneRadius-.028,min(pos.y-baseY,oakY-pos.y)-.051);
    float seal=1.-smoothstep(0.,.022,edge);
    float bend=(rail?.0:-.033*jamb*sign(az))+.0012*sin(18.*az+1.83*pos.y)+.0008*cos(64.*az);
    bend+=seal*.027*sign(jamb*az);
    vec3 n=normalize(vec3(sin(az+bend),.0008*sin(pos.y*3.+az*9.)+.0014*cos(4.*az),cos(az+bend)));
    float cosine=abs(dot(n,v));
    vec3 ray=reflect(-v,n);
    vec3 reflected=reflectedRoom(pos,ray);
    // Unpolarised Fresnel reflectance, including the return from the
    // rear faces. The facade is double glazed, the guard is one sheet.
    const float eta=1.52;
    float through=sqrt(1.-(1.-cosine*cosine)/(eta*eta));
    float rs=(cosine-eta*through)/(cosine+eta*through);
    float rp=(eta*cosine-through)/(eta*cosine+through);
    float F=.5*(rs*rs+rp*rp);
    float faces=rail?2.:4.;
    float weight=faces*F/(1.+(faces-1.)*F);
    float absorb=(.016+.048*(1.-cosine)+.22*seal)*(1.-weight);
    vec3 colour=reflected*weight+absorb*vec3(.032,.125,.138);
    // Premultiplied blending retains bright highlights on otherwise
    // almost transparent glass, including in front of the cloud pass.
    gl_FragColor=vec4(colour,weight+absorb);
  }
`;function kp(e){let t=Dp(),n={value:null},r={value:new Y};return{material:new yo({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:2,uniforms:{...e,skyline:n,sun:r,hemLine:{value:t.texture}},vertexShader:`
      varying vec3 pos;
      void main(){
        pos=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
      }
    `,fragmentShader:wp+Op}),update(e,i,a){t.update(e),n.value=i,r.value.copy(a)}}}var Ap=new Map,jp=e=>Math.min(1,Math.max(0,e)),Mp=e=>e*e*(3-2*e);function Np(e,t,n=t){let r=Float32Array.from({length:t*n},()=>e()-.5);return(e,i)=>{let a=e*t,o=i*n,s=Math.floor(a),c=Math.floor(o),l=Mp(a-s),u=Mp(o-c),d=(s%t+t)%t,f=(d+1)%t,p=(c%n+n)%n,m=(p+1)%n;return(1-u)*((1-l)*r[p*t+d]+l*r[p*t+f])+u*((1-l)*r[m*t+d]+l*r[m*t+f])}}function Pp(e){let t=Ap.get(e);if(t)return t;let r=e===`oak`,i=Jd(r?329405:333836),a=Np(i,r?3:5,r?9:5),o=Np(i,r?4:17,r?24:17),s=Np(i,r?17:49,r?103:49),l=Np(i,r?69:143,r?218:143),d=new Float32Array(262144),f=new Float32Array(262144);for(let e=0;e<262144;e++){let t=e%512/512,n=Math.floor(e/512)/512,c=a(t,n),u=o(t,n),p=s(t,n),m=l(t,n),h=i()-.5;if(r){let r=n+.013*c+.0042*u,i=(.5+.5*Math.sin(2*Math.PI*(r*39+u*.38)))**5,a=s(t,r)*.32+l(t,r)*.196;f[e]=.52+.24*c+.19*u+a-.156*i+.051*h,d[e]=.21*a+.019*h-.036*i+.03*c}else f[e]=.51+.138*c+.124*u+.115*p+.117*m+.114*h,d[e]=.06*c+.05*p+.086*m+.06*h}if(!r)for(let e=0;e<1900;e++){let e=i()*512,t=i()*512,n=.71+i()**6*3.81;for(let r=Math.floor(t-n);r<t+n;r++)for(let i=Math.floor(e-n);i<e+n;i++){let a=jp(1-((i-e)**2+(r-t)**2)/(n*n)),o=(r+512)%512*512+(i+512)%512;d[o]-=.36*a,f[o]-=.27*a}}let p=Zd(d,512,r?2.6:1.87);for(let e=0;e<d.length;e++)p[4*e+2]=Math.round(255*jp(f[e])),p[4*e+3]=Math.round(255*jp((r?.496:.778)-.31*(f[e]-.5)+.169*(i()-.5)));let m=new ci(p,512,512);return m.name=e,m.wrapS=m.wrapT=n,m.generateMipmaps=!0,m.anisotropy=4,m.minFilter=u,m.magFilter=c,m.needsUpdate=!0,Ap.set(e,m),m}var Fp=`
  // Recover the UV frame from screen derivatives, including mirrored UVs
  // and the back of a moving cloth. Ignore collapsed triangles at the hem.
  vec3 mappedNormal(vec3 p,vec3 n,vec2 uv,vec2 slope){
    vec3 xu=dFdx(p),xv=dFdy(p);
    vec2 u=dFdx(uv),v=dFdy(uv);
    vec3 a=cross(xv,n),b=cross(n,xu);
    vec3 du=a*u.x+b*v.x;
    vec3 dv=a*u.y+b*v.y;
    float inv=inversesqrt(max(1.e-18,max(dot(du,du),dot(dv,dv))));
    return normalize(n+inv*(du*slope.x+dv*slope.y));
  }

  // GGX with a finite light source. Kept in linear radiance until the
  // material's highlight shoulder, particularly on the bronze pool lip.
  float highlight(vec3 n,vec3 v,vec3 l,float rough,float f0){
    vec3 h=normalize(v+l);
    float nv=max(.001,dot(n,v)),nl=clamp(dot(n,l),0.,1.);
    float nh=clamp(dot(n,h),0.,1.);
    float a=rough*rough;
    float k=.5*a;
    float m=nh*nh*(a*a-1.)+1.;
    float d=a*a/(3.141593*m*m);
    float f=f0+(1.-f0)*pow(1.-clamp(dot(v,h),0.,1.),5.);
    return d*f*nl/(4.*mix(nl,1.,k)*mix(nv,1.,k));
  }
`;function Ip(e,t,n,r,i,a,o){let{position:s,normal:c,uv:l}=e.attributes,u=i>=Math.max(a,o)?0:a>=o?1:2,d=t*.137+n*.493+r*.581;for(let e=0;e<s.count;e++){let t=Math.abs(c.getX(e)),n=Math.abs(c.getY(e)),r=Math.abs(c.getZ(e)),i=t>=Math.max(n,r)?0:n>=r?1:2,a=i===u?(u+1)%3:u,o=3-i-a;l.setXY(e,s.getComponent(e,a)*.48+d,s.getComponent(e,o)*1.92-d)}}function Lp(e,t,n=``){e.uniforms.finish={value:Pp(t?`oak`:`concrete`)},e.vertexShader=`varying vec3 galleryPos;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 galleryPos=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=Fp+`uniform sampler2D finish; varying vec3 galleryPos;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        vec2 finishUV=vUv;
        #if defined(PLASTER) || defined(SLATE)
          vec3 axis=abs((vec4(normalize(vNormal),0.)*viewMatrix).xyz);
          vec2 wall=axis.y>.62?galleryPos.xz:vec2(axis.x>.69?galleryPos.z:galleryPos.x,galleryPos.y);
          finishUV=wall*.62;
        #endif
        ${n}
        vec4 terrain=texture2D(finish,finishUV);
        #ifdef TIMBER
          diffuseColor.rgb*=.48+1.04*terrain.b;
        #else
          diffuseColor.rgb*=.71+.58*terrain.b;
        #endif
      `).replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        #ifdef TIMBER
          roughnessFactor=clamp(roughnessFactor+.77*(terrain.a-.5),.26,.84);
        #else
          roughnessFactor=clamp(roughnessFactor+.694*(terrain.a-.69),.184,.95);
        #endif
      `).replace(`#include <normal_fragment_maps>`,`
        #include <normal_fragment_maps>
        normal=mappedNormal(-vViewPosition,normal,finishUV,(terrain.rg-.5)*.484);
      `)}function Rp(e,t){let n=e===`metal`,r=e===`timber`,i=new xo({color:t,metalness:n?.68:0,roughness:n?.317:r?.568:.816});return i.defines={USE_UV:1,[e.toUpperCase()]:1},i.onBeforeCompile=e=>{Lp(e,r),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
        // Broad daylight reflected from above and the horizontal reveals
        // in polished brass. These lobes turn with the viewing direction.
        vec3 view=normalize(vViewPosition);
        vec3 R=inverseTransformDirection(reflect(-view,normal),viewMatrix);
        float sky=pow(max(.0,R.y),3.);
        float grazing=pow(1.-max(.0,dot(view,normal)),4.);
        float altitude=smoothstep(.0,.64,galleryPos.y);
        vec3 fill=vec3(.91,.873,.756)*(.073+.051*altitude);
        #ifdef METAL
          float sliver=exp(-abs(R.y-.17)*21.);
          vec3 windowLight=vec3(.18,.25,.32)*(.32+.68*smoothstep(-.37,.61,R.y));
          windowLight+=vec3(.93,.927,.87)*(sliver*.66+.891*sky);
          outgoingLight+=diffuseColor.rgb*windowLight+.169*grazing;
        #else
          outgoingLight+=diffuseColor.rgb*fill;
          outgoingLight+=vec3(.12,.16,.205)*(sky+.42*grazing)*(1.-roughnessFactor);
        #endif
        outgoingLight*=.51+.34*smoothstep(.0,.204,galleryPos.y)+.15*altitude;
        #include <opaque_fragment>
      `)},i}var{sin:zp,cos:Bp,PI:Vp}=Math,Hp=.021,Up=.016,Wp=.116;function Gp(e,t,n,r){let i=[],a=t*.5-Hp-Up,o=r?8:16;function s(e,t,n){let r=i.at(-1),a=r?r.distance+Math.hypot(t-r.z,e-r.y):0;i.push({y:e,z:t,angle:n,distance:a})}for(let e=0;e<3;e++){let t=e===1?-1:1,n=e*Vp,r=Up+e*Hp*2;for(let i=0;i<=o;i++){if(e&&!i)continue;let c=e===0?.034*(1-i/o):e===2?.02*i/o:0;s(r,t*(a*(1-2*i/o)+(e===0?-c:c)),n)}if(e===2)break;for(let e=1;e<=o/2;e++){let i=e*2*Vp/o;s(r+Hp*(1-Bp(i)),-t*(a+Hp*zp(i)),n+t*i)}}let c=[],l=e/2-Up;for(let e of[1,-1]){for(let t=0;t<o;t++){let n=e*l*(2*t/o-1);c.push({x:n,offset:e*Up,across:n})}for(let t=0;t<6;t++){let n=t*Vp/6;c.push({x:e*(l+Up*zp(n)),offset:e*Up*Bp(n),across:e*(l+n*Up)})}}let u=[],d=[],f=[],p=[],m=[],h=c.length;for(let e=0;e<i.length;e++){let{y:t,z:r,angle:a,distance:o}=i[e];for(let s=0;s<h;s++){let{x:g,offset:_,across:v}=c[s],y=g/l,b=t/Wp,x=.004*zp(y*4+r*3+n)*zp(b*Vp)+.0035*Bp(r*9+n+2*y),S=(.007*Bp(2*y)-.005*y*y)*zp(b*Vp);u.push(g+.006*zp(r*4+n)+.006*Bp(a*.5)*y,t+_*Bp(a)+x+S,r+_*zp(a)+.009*zp(y*4+n)+.009*Bp(y*2.35+b*4.2)),d.push(v,o),m.push(Math.max(0,l-Math.abs(g)));let C=Math.abs(zp(a)),w=q.smoothstep(t+_*Bp(a),0,.024),T=Math.min(1,Math.abs(y)**8),E=(.71+.29*C+.06*T)*(.74+.26*w),D=b>.96&&_>0?.99:E;if(f.push(D,D,D),e+1<i.length){let t=e*h+s,n=e*h+(s+1)%h;p.push(t,n,t+h,n,n+h,t+h)}}}for(let e of[0,i.length-1]){let t=e*h,n=u.length/3,r=i[e];u.push(0,r.y,r.z),d.push(0,r.distance),f.push(.67,.67,.67),m.push(0);for(let r=0;r<h;r++){let i=t+r,a=t+(r+1)%h;e?p.push(n,i,a):p.push(n,a,i)}}let g=new Mr;return g.setAttribute(`position`,new br(u,3)),g.setAttribute(`uv`,new br(d,2)),g.setAttribute(`color`,new br(f,3)),g.setAttribute(`border`,new br(m,1)),g.setIndex(p),g.computeVertexNormals(),g}var Kp={x:-.79,z:-5.84,width:1.46,depth:.773,shelves:[.205,.572,.947]};function qp(e){let t=[],n=[];Kp.shelves.forEach((r,i)=>{let a=i===Kp.shelves.length-1?4:2;for(let o=0;o<a;o++){let s=i*5.35+o*1.71+.6,c=1.09-.052*o+.028*Bp(s),l=.632-.025*o,u=Gp(c,l,s,e),d=e=>e.rotateY(.092*Bp(s)).translate(Kp.x+.026*zp(s*2.1),wf+r+.026+o*.11800000000000001,Kp.z+.015+.029*zp(s));if(t.push(d(u)),o===a-1){let e=new ro(.032,.0544,6,12),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e)+c*.323,r=t.getY(e)/.046,i=l*.5-Hp-Up,a=n/(c*.5-Up),o=i+.009*zp(a*4+s)+.009*Bp(a*2.35+2.76);t.setXYZ(e,n,.079+.046*zp(r),o+.053*Bp(r))}e.computeVertexNormals(),n.push(d(e))}}});let r=lp(t),i=lp(n);return[...t,...n].forEach(e=>e.dispose()),{batch:r,labels:i}}var Jp=new URL(`imabari-towel-logo-CcyGdsZG.png`,import.meta.url).href,Yp=Math.PI*2,Xp=Sp.height,Zp=wf+Xp,Qp=Sp.radius;function $p(e,t,n,r=1){let i=Xf(r),a=Cp(),o=Uf,s=wf+o.height,c=new xo({color:0xb18c6a,roughness:.493}),l=new xo({color:5523513,roughness:.407,metalness:.53}),u=new xo({color:0xf3e9de,roughness:.9}),d=new Jr({color:0xffedca});d.name=`strip`;let f=new wn,p=new wn;e.add(f,p);for(let e of[c,l,u])e.defines={USE_UV:1,[e===c?`TIMBER`:e===l?`METAL`:`PLASTER`]:1},e.onBeforeCompile=t=>{Lp(t,e===c,Tp),Object.assign(t.uniforms,i,a),t.fragmentShader=Zf+wp+t.fragmentShader.replace(`#include <opaque_fragment>`,`
        vec3 world = galleryPos;
        float r = length(world.xz);
        float hall = (1.-smoothstep(2.28,2.54,abs(world.x)))*(1.-smoothstep(6.18,6.64,abs(world.z)));
        vec3 n = inverseTransformDirection(normal,viewMatrix);
        vec3 ambient = inPassage(world,n,1.);
        ambient += vec3(.12,.095,.063)*smoothstep(2.,2.9,world.y);
        ambient=overheadLight(world,n,ambient,lightPower);
        if(world.z < -5.3 && world.y < -1.3) {
          vec2 delta = world.xz-vec2(${Kp.x},${Kp.z});
          float pad=max(abs(delta.x)-.525,abs(delta.y)-.29);
          float underStack=.42+.58*smoothstep(-.024,.103,pad);
          float toe = smoothstep(.01,.15,length(abs(delta)-vec2(.69,.343)));
          ambient *= mix(.68,underStack*(.65+.35*toe),max(0.,n.y));
          ambient *= (.86+.14*smoothstep(-2.25,-1.45,world.y));
        }
        if(world.y>2.44 && world.x>2.22 && world.x<3.57 && abs(world.z-(${Q.z}))<${Q.half}) hall=1.;
        vec3 exterior = outgoingLight*(.49+.5*smoothstep(4.,10.,r));
        // Diffuse sky entering under the eave and a soft pool at the threshold.
        float threshold = (1.-smoothstep(3.,4.,abs(world.x-4.76))) * smoothstep(3.1,4.7,world.z);
        exterior += diffuseColor.rgb * (.22*threshold*vec3(.88,.962,1.)+.076*vec3(1.,.932,.81));
        float contact= max(0.,world.z-4.24);
        if(world.y< -2.336 && abs(world.x)>2.08 && abs(world.x)<6.01) {
          exterior *= .69+.31*smoothstep(.0,.52,contact);
        }
        outgoingLight = mix(exterior,shoulder(ambient*diffuseColor.rgb),hall);
        // Waxed oak catches a broad band of the left screens. Polished
        // fittings return a narrower image of the sky at grazing angles.
        vec3 eye=normalize(cameraPosition-world);
        vec3 reflectRay=reflect(-eye,n);
        float gleam=pow(max(0.,-reflectRay.x),5.)*hall;
        float rim=pow(1.-clamp(dot(n,eye),0.,1.),4.);
        float openSky=smoothstep(-.42,.21,reflectRay.y)*(1.-hall);
        #ifdef METAL
          float reveal=exp(-abs(reflectRay.y-.035)*15.);
          outgoingLight+=vec3(.83,.776,.698)*(.064*openSky+.219*reveal+.128*rim+.177*gleam)*(.58+terrain.b);
        #else
          float spec=highlight(n,eye,normalize(vec3(-1.,.81,.3)),roughnessFactor,.039);
          outgoingLight+=vec3(.974,.925,.856)*(1.-roughnessFactor)*(.132*gleam+.089*openSky+.109*rim+.36*spec);
        #endif
        ${Ep}
        #include <opaque_fragment>
      `)};let m=new Map;function h(e,t,n,r,i,a,o,s=0){m.has(e)||m.set(e,[]);let c=e===l&&a===Xp?dp(new hp(i,a,o,1,.004)):r<-5.35&&n<-1.25?dp(new hp(i,a,o,2,.008)):new Ii(i,a,o);e!==u&&Ip(c,t,n,r,i,a,o),m.get(e).push(c.rotateY(s).translate(t,n,r))}function g(e){for(let[t,n]of m){let r=new X(lp(n),t);r.receiveShadow=!0,r.castShadow=e===f,e.add(r),n.forEach(e=>e.dispose())}m.clear()}let _=(e,t,n,r)=>{let i=new X(new Ri(e,e,n,144),r);return i.position.y=t,i.receiveShadow=!0,f.add(i),i},v=new xo({color:0xe1e9e9,roughness:.32});v.onBeforeCompile=e=>{e.vertexShader=`varying vec3 surface;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      surface = (modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=`varying vec3 surface;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec3 n = inverseTransformDirection(normal,viewMatrix);
      vec3 view = normalize(cameraPosition-surface);
      vec3 ray = reflect(-view,n);
      float f = pow(1.-clamp(dot(view,n),0.,1.),3.);
      float cloud = smoothstep(-.42,.12,-ray.y+.025*sin(ray.x*12.));
      vec3 sky = mix(vec3(.19,.41,.69),vec3(.94,.96,1.),cloud);
      float reveal = 1.-.41*exp(-abs(surface.y+2.62)*6.);
      float lower = smoothstep(2.7,9.8,-surface.y);
      vec3 glaze = outgoingLight * (.93-.24*lower) + sky*(.14+.44*f);
      if(surface.y>0.) glaze = glaze * vec3(.86,.74,.62) * (.38+.55*smoothstep(1.73,3.8,surface.y));
      outgoingLight = glaze*reveal;
      #include <opaque_fragment>
    `)};let y=wf-.29,b=Math.acos(y/10),x=new X(new so(10,192,80,0,Yp,b,Math.PI-b),v);x.receiveShadow=!0,f.add(x),_(9.84,wf-.11,.22,u),_(9.78,wf-.27,.11,l);let S=new ha;S.absarc(0,0,9.18,0,Yp,!1);let C=new ma;C.moveTo(-o.half,o.front),C.lineTo(o.half,o.front),C.lineTo(o.half,4.02),C.lineTo(Q.plane+.06,4.02),C.lineTo(Q.plane+.06,o.back),C.lineTo(-o.half-o.depth-.18,o.back),C.lineTo(-o.half-o.depth-.18,4.02),C.lineTo(-o.half,4.02),C.closePath(),S.holes.push(C);let w=new X(new ao(S,72).rotateX(Math.PI/2),c);Ip(w.geometry,0,Zp,0,18.36,.1,18.36),w.position.y=Zp,w.castShadow=!0,f.add(w);for(let[e,t,n,r]of[[9.18,.13,.26,c],[9.23,.305,.09,l]]){let i=new X(new Ri(e,e,n,144,1,!0),r),a=i.geometry.attributes.uv;for(let e=0;e<a.count;e++)a.setXY(e,a.getX(e)*27,a.getY(e)*n*1.92);i.position.y=Zp+t,f.add(i)}let T=new X(new so(9.24,144,40,0,Yp,0,Math.PI/2),v);T.scale.y=.81,T.position.y=Zp+.32,T.receiveShadow=!0,f.add(T);let E=new X(new io(8.593,8.667,192).rotateX(Math.PI/2),l);E.position.y=Zp-.003,f.add(E);let D=new X(new co(8.63,.018,8,192),d);D.rotation.x=Math.PI/2,D.position.y=Zp,f.add(D);let O=Sp.door,k=Sp.panels;for(let e=0;e<=k;e++){let t=O+(Yp-2*O)*e/k;h(l,Qp*Math.sin(t),wf+Xp*.5,Qp*Math.cos(t),.055,Xp,.14,t)}let A=kp(a),j=A.material,M=(Yp-2*O)/k;for(let[e,t]of[[0,yp.firstBay],[yp.firstBay+1,k-yp.firstBay-1]]){let n=new Ri(Qp,Qp,Xp,t*6,1,!0,O+M*e,M*t);f.add(new X(n.translate(0,wf+Xp/2,0),j));for(let n of[!1,!0]){let r=[[.05,0],[.05,.034],[.049,.04],[.045,.044],[.039,.046],[.012,.046],[.009,.051],[-.009,.051],[-.012,.046],[-.039,.046],[-.045,.044],[-.049,.04],[-.05,.034],[-.05,0]];n&&r.reverse();let i=new no(r.map(([e,t])=>new J(Qp+e,n?Zp-t:wf+t)),t*6,O+M*e,M*t);m.get(l).push(i)}}bp(f,j,c,u);for(let e of[-1,1]){h(c,e*4.07,wf+Xp/2,4.1,3.86,Xp,.16);for(let t=0;t<29;t++)h(l,e*(2.18+t*.135),wf+Xp/2,4.21,.044,Xp,.1);h(u,e*5.22,wf+Xp/2,.72,.18,Xp,6.81)}g(f);let N=e=>ap(t,e,n,void 0,i),P=N(`wall`),F=[];function I(e,r,a,o,s){let c=cp(r,n,t,{kind:a,width:o,height:s,lighting:i});e.add(c.mesh),F.push(c)}function L(e,t,r,i=0){let a=r-t;i||h(u,e*(o.half+.044),wf+o.height/2,.5*(t+r),.086,o.height,a);let s=.5+e*(t+.28)/13,c=.5+e*(r+.28)/13,l=Pf(`curtain`,n,Math.min(s,c),Math.max(s,c),Gf),d=new wn;d.position.set(i?Q.track:e*o.half,wf,-.28),d.rotation.y=-e*Math.PI/2,p.add(d);let f=P(d,l.geometry);return I(d,l.geometry,`wall`,a,Gf),{...l,side:e,base:f,group:d,gather:i}}let R=Hf(Gf,n);p.add(R.plane);let ee=Q.z-Q.half,te=Q.z+Q.half,ne=[L(1,o.back,ee+.042),L(1,te-.042,4.02),L(1,ee,Q.z,-1),L(1,Q.z,te,1)],re=Q.plane-o.half,ie=new Jr({color:0xf0efec});for(let e of[-1,1])h(ie,o.half+.5*re,wf+o.height/2,Q.z+e*(Q.half+.034),re,o.height,.068);gp(h,l,Q.track,ee,te),h(u,o.half+.5*re,s-.5*Wf.beam,Q.z,re,Wf.beam,2*Q.half),h(c,(Q.plane+Q.track)*.5,wf+Gf+(Wf.hanger+Wf.track)*.5,Q.z,Q.plane-Q.track,Wf.hanger+Wf.track,2*Q.half);let z=o.back,B=Qf(r);B.name=`screen`;let ae=new Jr({color:0xfff8ed});ae.color.multiplyScalar(.31+.61*r);let oe=o.head-o.sill,se=wf+(o.head+o.sill)/2;for(let e of o.centres){ne.push(L(-1,z,e-o.halfOpening+.041)),z=e+o.halfOpening-.041;let t=new X(new ro(2*o.halfOpening,oe),B);t.rotation.y=Math.PI/2,t.position.set(-o.half-o.depth,se,e+o.offset),p.add(t);for(let t of[-1,1]){let n=e+t*o.halfOpening;h(c,-o.half+.016,wf+o.head/2,n+t*.035,.092,o.head,.074),h(ae,-o.half-o.depth*.5,se,n+o.offset*.5+t*.036,Math.hypot(o.depth,o.offset),oe,.078,Math.atan2(o.offset,o.depth))}h(ae,-o.half-o.depth*.5,wf+.5*o.sill,e+o.offset*.5,o.depth+.14,o.sill,2*o.halfOpening+Math.abs(o.offset)+.15),h(ae,-o.half-o.depth*.5,s-.5*(o.height-o.head),e+o.offset*.5,o.depth+.14,o.height-o.head,2*o.halfOpening+Math.abs(o.offset)+.15),h(c,-o.half+.028,wf+o.sill,e,.095,.038,2*o.halfOpening+.08)}ne.push(L(-1,z,o.front));let ce=vp(p,ne);gp(h,l,-o.half,o.back,o.front),gp(h,l,o.half,o.back,ee+.042),gp(h,l,o.half,te-.042,4.02),h(u,0,s+.08,-.25,6.28,.16,13.05),h(u,0,(s+Zp)/2,o.front+.045,4.76,s-Zp+.02,.085),h(u,3.63,(s+Zp)/2+.005,5.126,2.82,s-Zp,2.19),h(c,2.31,Zp-.043,5.126,.18,.086,2.19),h(l,4.14,Zp-.005,4.41,3.66,.012,.054),h(d,4.14,Zp-.012,4.41,3.64,.012,.024);let le=o.front-o.back,ue=(o.front+o.back)*.5;for(let e of[-1,1]){let t=Wf.inner+Wf.lip;h(u,e*(Wf.inner+.5*Wf.lip),s-.5*Wf.drop,ue,Wf.lip,Wf.drop,le),h(u,e*(o.half+t)/2,s-.5*Wf.beam,ue,o.half-t,Wf.beam,le),h(c,e*(Wf.inner+.5*Wf.lip),s-Wf.drop+.016,ue,Wf.lip+.007,.029,le)}for(let e=0;e<4;e++){let t=4.02-2.68*e;h(c,0,s-Wf.beam/2,t,2*Wf.inner,Wf.beam,.175)}let de=new ro(2*o.half+.035,14.68,72,160);de.rotateX(-Math.PI/2).translate(0,wf+.012,.46);let fe=de.attributes.position;for(let e=0;e<fe.count;e++){let t=fe.getX(e),n=fe.getZ(e);fe.setY(e,wf+.021+.006*Math.sin(4*t+n)*Math.sin(n*3)+.045*Math.exp(-((Math.abs(t)-2.17)**2)/.018)*(t<0?1:q.smoothstep(Math.abs(n-Q.z),1.24,1.56)*(1-q.smoothstep(n,3.92,4.28)))),de.attributes.uv.setXY(e,t,n)}de.computeVertexNormals();let pe=N(`floor`);pe(p,de);let me=Q.plane-o.half,he=new ro(me,Q.half*2,18,34);he.rotateX(-Math.PI/2).translate(o.half+me/2,wf+.02,Q.z);for(let e=0;e<he.attributes.position.count;e++){let t=he.attributes.position.getX(e),n=he.attributes.position.getZ(e);he.attributes.position.setY(e,wf+.021+.006*Math.sin(4*t+n)*Math.sin(n*3)-.002),he.attributes.uv.setXY(e,t,n)}he.computeVertexNormals(),pe(p,he),I(p,de,`floor`,de.parameters.width,de.parameters.height);let ge=new ro(2*o.half+.06,o.height).translate(0,wf+o.height/2,o.back);ge.attributes.uv.array.set([0,o.height,2*o.half,o.height,0,0,2*o.half,0]),N(`end`)(p,ge);let _e=new Xo().load(Jp);_e.colorSpace=Pe,_e.anisotropy=4;let ve=new Jr({map:_e,transparent:!0,depthWrite:!1}),ye=new X(new ro(1.1,1.365),ve);ye.position.set(.655,wf+2.26,-6.49),ye.renderOrder=2,p.add(ye);let be=Kp.shelves.at(-1);for(let e of[-1,1])for(let t of[-1,1])h(l,Kp.x+e*(Kp.width/2-.04),wf+be/2,Kp.z+t*(Kp.depth/2-.043),.042,be,.042);for(let e of Kp.shelves)h(c,Kp.x,wf+e,Kp.z,Kp.width,.043,Kp.depth),h(l,Kp.x,wf+e-.033,Kp.z,Kp.width-.065,.026,Kp.depth-.065);let xe=qp(n);return N(`linen`)(p,xe.batch),p.add(new X(xe.labels,qd())),g(p),{gate:R,updateReflection:A.update,curtains:ne.map(e=>e.base),update(e,t,n,r){let a=If(r.position.x,r.position.z);i.gateOpen.value=a;for(let{side:r,update:s,geometry:c,gather:l}of ne)s(e,t,n.pressure?{x:r*(n.z+.28),y:n.y-wf,z:(l?Q.track:o.half)-r*n.x,pressure:n.pressure}:Mf,l?{side:l,open:a}:void 0),l||$f(i.drapeContact.value,c,r);ce(a);for(let e of F)r.position.length()<12?e.update(r):e.mesh.visible=!1}}}var em=.42,tm=3.6,nm=6.45;function rm(e){let t=e===null?-.42:Math.min(nm,Math.max(0,e)-em),n=Math.max(0,Math.min(1,t/em+1)),r=Math.max(0,Math.min(tm,t));return{phase:e===null?`ready`:t<0?`falling`:t<3.6?`absorbing`:t<6.45?`sinking`:`settled`,time:t,elapsed:r,falling:n,wet:r/tm,descent:Math.max(0,t-tm)}}var im={title:{en:`Five seconds`,ja:`五秒のあいだ`},description:{en:`Watch the edges of the square darken as the cotton takes in water. The clock starts at contact and stops when the cloth begins to sink. The 3.6 seconds shown here are an illustration.`,ja:`綿が水を含むにつれ、布の縁が少しずつ濃くなります。水面に触れてから沈み始めるまでの時間を見てください。ここでの3.6秒は演出上の一例です。`},subject:{en:`The absorbency test`,ja:`吸水性の検査`},story:{en:`In the sinking test, a one-centimetre square of towel is set on water. To meet the Imabari standard, it must begin to sink within five seconds. The test is performed both before washing and after three washes.`,ja:`吸水性を調べる沈降法では、1センチ角のタオル片を水面に浮かべます。今治タオルの基準では、未洗濯の状態と3回洗濯した後の両方で、5秒以内に沈み始めることが求められます。`},source:`https://itia.or.jp/quality.html`},am=2*Math.PI,om=1.86;function sm(e,t=0,n=0){let r=new Y(0,.115,0),i=.766+n;return{eye:new Y(Math.sin(t)*Math.cos(i),Math.sin(i),Math.cos(t)*Math.cos(i)).multiplyScalar(5.13).add(r),target:r,fov:q.radToDeg(2*Math.atan(Math.max(.374,.46/e)))}}function cm(e){let t=Jd(8574),n=e?23:31,r=e?9:13,i=e?4:6,a=[],o=[],s=[],c=new Y,l=new Y,u=new Y,d=new Y,f=new Y,p=new Y;for(let e=0;e<n;e++)for(let m=0;m<n;m++){let h=((e+.5+.81*(t()-.5))/n-.5)*.976,g=((m+.5+.81*(t()-.5))/n-.5)*.976,_=.041+.035*t(),v=t()*am,y=Math.cos(v),b=Math.sin(v),x=(t()-.5)*.053,S=(t()-.5)*.041,C=(.307+.187*t())/n,w=(.241+.23*t())/n,T=(e,t)=>{let n=Math.sin(e*Math.PI),r=Math.cos(e*Math.PI);return t.set(h+y*r*C+n*x+.005*n*r,.018+_*n,g+b*r*C+n*S-.007*n*r)};l.set(-b,0,y);for(let e=0;e<=r;e++){let t=e/r;T(t,d),T(t+.001,c).sub(T(t-.001,p)).normalize(),u.crossVectors(c,l).normalize(),l.crossVectors(u,c).normalize();for(let n=0;n<i;n++){let c=n*am/i;f.copy(u).multiplyScalar(Math.cos(c)).addScaledVector(l,Math.sin(c));let p=w*(.963+.068*Math.cos(c*3+9*t)),m=a.length/3;if(a.push(d.x+p*f.x,d.y+p*f.y,d.z+p*f.z),o.push(f.x,f.y,f.z),e<r){let e=n===i-1?m-n:m+1;s.push(m,m+i,e,e,m+i,e+i)}}}}let m=new Mr;m.setAttribute(`position`,new br(a,3)),m.setAttribute(`normal`,new br(o,3)),m.setIndex(s);let h=new hp(1,.054,1,3,.019);h.deleteAttribute(`uv`);let g=lp([dp(h),m]);return g.boundingSphere=new wr(new Y,1.6),g}var lm=`
  uniform float t,fall,wet,sinking;
  varying vec3 p,n;
  varying float saturated;
  varying vec2 fibre;
  void main(){
    fibre=position.xz;
    float d=max(abs(fibre.x),abs(fibre.y));
    float variation=.086*cos(24.*fibre.y+fibre.x*14.)+.063*sin(fibre.y*65.-fibre.x*22.);
    float absorb=smoothstep(.0,.26,wet*1.46-(.51-d)*2.15+variation-.073);
    saturated=absorb;
    vec3 q=position;
    float bend=.071*(q.x*q.x+q.z*q.z)+.029*sin(q.x*7.+q.z*3.);
    q.y=.027+q.y*(1.-.485*absorb)+(.47+bend)*(1.-fall*fall);
    q.y+=.019*pow(2.*d,4.)*(1.-wet)*fall;
    q.y+=.003*(1.+sin(5.*q.x+2.2*t))*sin(wet*3.14159);
    float angle=-.31+.086*wet+.138*sinking;
    float tilt=1.16*sinking*(1.-sinking)*2.2;
    mat2 turn=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
    mat2 roll=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt));
    n=normal;
    q.xy=roll*q.xy;n.xy=roll*n.xy;
    q.xz=turn*q.xz;n.xz=turn*n.xz;
    q.y-=.789*sinking;
    q.x+=.051*wet;
    q.z-=.068*sinking;
    p=q;
    gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);
  }
`,um=`
  varying vec3 p,n;
  varying vec2 fibre;
  varying float saturated;
  uniform sampler2D pile;
  void main(){
    vec3 norm=normalize(n);
    vec3 light=normalize(vec3(-.65,.84,-.37));
    vec4 thread=texture2D(pile,fibre*4.);
    float ridge=dot(norm,light)+.32*(thread.r-.5);
    vec3 c=mix(vec3(.544,.588,.619),vec3(.995,.967,.886),.54+.46*ridge);
    c+=.135*norm.y+.088*(thread.g-.5);
    c*=mix(vec3(1.),vec3(.47,.697,.774),saturated);
    c+=.19*saturated*pow(max(0.,dot(reflect(-light,norm),normalize(cameraPosition-p))),18.);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }
`,dm=`
  varying vec3 p,n;
  varying vec4 clip;
  void main(){
    p=position;n=normal;
    gl_Position=clip=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
`,fm=`
  varying vec3 p,n;
  uniform float clock;
  float band(float d,float w){
    float aa=max(.0008,min(w*2.,fwidth(d)*.6));
    return 1.-smoothstep(w-aa,w+aa,abs(d));
  }
  void main(){
    float r=length(p.xz);
    vec3 N=normalize(n);
    vec3 sun=normalize(vec3(-.61,.74,-.52));
    vec3 eye=normalize(cameraPosition-p);
    float incidence=clamp(dot(N,sun),0.,1.);
    float spec=max(0.,dot(reflect(-sun,N),eye));
    float angle=atan(p.x,-p.z);
    float turns=angle/6.2831853;
    float flecks=fract(52.982*fract(dot(floor(530.*p.xz),vec2(.06711,.00584))))-.5;
    vec3 c=vec3(.832,.808,.754)*(.645+.486*incidence);
    c+=.33*pow(spec,16.)+.18*pow(1.-abs(dot(N,eye)),4.);
    vec3 brass=vec3(.55,.381,.194)*(.74+.33*cos(angle*3.1+1.5))+.38*pow(spec,5.);
    if(r>2.243){
      float shade=smoothstep(0.,.087,r-2.242)*.29+.48+.23*smoothstep(.0,.53,r-2.24);
      float windows=smoothstep(.36,.83,cos(3.72*p.x-2.47*p.z));
      c=vec3(.738,.713,.673)*shade*(.835+.34*windows);
      c+=.15*exp(-abs(r-2.31)*2.4)*windows;
      c*=1.-.13*band(r-2.59,.01);
    }else{
      float trim=band(r-1.899,.015)+band(r-2.199,.012);
      c=mix(c,brass,clamp(trim,0.,1.));
      // One fifth of the circumference is a second. A vermilion inlay
      // follows the timing between contact and the beginning of descent.
      float primary=abs(fract(turns*5.+.5)-.5)*2.51;
      float minor=abs(fract(turns*50.+.5)-.5)*.251;
      float ticks=band(primary,.009)*band(r-2.041,.076)+band(minor,.003)*band(r-2.01,.031);
      c=mix(c,brass*.48,clamp(ticks,0.,1.));
      c*=1.-.19*band(r-1.955,.004);
      float arc=(1.-step(clock,fract(turns)))*band(r-1.953,.008);
      vec2 pointer=p.xz-vec2(sin(clock*6.2831853),-cos(clock*6.2831853))*1.953;
      c=mix(c,vec3(.655,.025,.032),max(arc,band(length(pointer),.027)));
      c*=.85+.15*smoothstep(-.021,.065,p.y);
    }
    gl_FragColor=vec4(c+.025*flecks,1.);
    #include <colorspace_fragment>
  }
`,pm=`
  varying vec3 p;
  varying vec4 clip;
  uniform float t,time,sinking,descent,wet;
  uniform sampler2D atlas,below;
  vec2 waves(vec2 q,float t){
    return vec2(sin(q.x*4.2+t*.72+sin(q.y*6.1-t*.29))+cos(6.*q.y+.94*t),
      cos(q.y*4.7+.52*t+sin(7.1*q.x-t*.64))+sin(4.4*q.x+.43*t));
  }
  float front(float r,float t) {
    float f=r-.43-1.17*t;
    return sin(35.*f)*exp(-12.*abs(f))*smoothstep(0.,.067,t)*exp(-.68*t);
  }
  void main(){
    vec2 q=p.xz;
    float r=length(q);
    vec3 eye=normalize(cameraPosition-p);
    float ripple=front(r,time)+.73*front(r,time-.19)+.52*front(r,time-.35);
    ripple+=front(length(q-vec2(.15,.0)),descent)+.48*front(r,descent-.32);
    vec2 normal=waves(q,t)*.006+(.073*ripple+.082*exp(-abs(1.855-r)*53.))*q/max(r,.01);
    vec3 N=normalize(vec3(normal.x,1.,normal.y));
    vec3 down=refract(-eye,N,.7519);
    vec2 bed=q+.99*down.xz/max(.23,-down.y);
    vec2 caustic=waves(bed*1.31+waves(bed,t)*.137,t*.85);
    float caustics=pow(max(0.,1.-.51*abs(caustic.x+caustic.y)),7.);
    float depth=1.-smoothstep(1.17,2.13,length(bed));
    vec3 bottom=mix(vec3(.44,.699,.681),vec3(.115,.378,.454),depth);
    bottom+=vec3(.061,.092,.085)*caustics;
    float inner=1.-smoothstep(1.66,1.866,r);
    bottom*=.613+.387*inner;
    vec2 shadow=bed-vec2(.38,.36)*(1.-sinking*.82);
    vec2 d=max(vec2(0.),abs(shadow)-.376);
    bottom*=1.-(.24+.12*sinking)*exp(-dot(d,d)*(7.+72.*sinking));
    vec3 ray=reflect(-eye,N);
    vec2 sky=vec2(atan(ray.x,ray.z)/6.2831853,asin(ray.y)/3.1415927)+.5;
    vec3 glass=texture2D(atlas,sky).rgb;
    vec2 ceiling=q+ray.xz*5.5/max(.26,ray.y);
    float frame=smoothstep(.781,.963,cos(ceiling.x*2.89-ceiling.y*.829));
    glass=mix(glass,vec3(.956,.924,.851),.63*frame);
    float fresnel=.142+.76*pow(1.-max(0.,dot(N,eye)),3.);
    vec2 screen=clip.xy/clip.w*.5+.5;
    // Project the submerged sample into the refracted ray. Main depth
    // testing covers only the part that has risen above the waterline.
    vec2 bend=normal*.224*smoothstep(0.,.29,sinking);
    vec4 swatch=texture2D(below,screen+bend);
    vec3 soaked=swatch.rgb*vec3(.911,.988,.988)+vec3(.029,.082,.102);
    float submerged=smoothstep(.0,.012,sinking);
    bottom=mix(bottom,mix(soaked,bottom,.27*sinking),swatch.a*submerged);
    vec3 c=mix(bottom,glass,fresnel);
    c+=.266*ripple+vec3(.98,.965,.854)*pow(max(0.,dot(ray,normalize(vec3(-.23,1.,-.627)))),84.);
    c+=.19*exp(-abs(r-1.846)*120.);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }
`;function mm(e,t,n){let r=new Nn;r.background=new jn(0xf4f3ef);let i=new J,a=new Kt(1,1),o={t:{value:0},time:{value:0},clock:{value:0},wet:{value:0},fall:{value:0},sinking:{value:0},descent:{value:0},pile:{value:e},below:{value:a.texture},atlas:{value:t}},s=new X(cm(n),new yo({uniforms:o,side:2,vertexShader:lm,fragmentShader:um}));s.layers.enable(1);let c=new X(new no([[om,-.989],[om,.025],[1.875,.062],[1.905,.079],[1.926,.087],[2.185,.087],[2.219,.073],[2.241,.031],[2.242,-.132],[2.25,-.133],[64,-.133]].map(([e,t])=>new J(e,t)),n?144:288),new yo({uniforms:o,vertexShader:dm,fragmentShader:fm,side:2})),l=new X(new Li(1.861,192).rotateX(-Math.PI*.5),new yo({uniforms:o,vertexShader:dm,fragmentShader:pm}));return r.add(c,l,s),{scene:r,prepare(e,t,s,c){if(o.t.value=s,o.time.value=c.time,o.clock.value=c.elapsed/5,o.fall.value=c.falling,o.wet.value=c.wet,o.descent.value=c.descent,o.sinking.value=q.smoothstep(c.descent,0,2.46),!c.descent)return;Qu(e,n,i);let l=n?.68:1;a.setSize(Math.ceil(l*i.x),Math.ceil(l*i.y));let u=e.getRenderTarget(),d=t.layers.mask,f=r.background;t.layers.set(1),r.background=null,e.setRenderTarget(a),e.render(r,t),e.setRenderTarget(u),t.layers.mask=d,r.background=f}}}var hm=e=>e===0||e===2||e===14,gm={radius:nf+.08,width:5.88,low:.07,high:8.76},_m=`
  uniform sampler2D indirect;
  const float split=${(of.length/(of.length+1)).toFixed(6)};
  const float count=${of.length}.;
  vec2 floorCoord(vec2 xz){
    vec2 p=xz/${(nf*2+1).toFixed(2)}+.5;
    return vec2(p.x,p.y*split);
  }
  vec2 wallCoord(float i,vec2 st){
    return vec2((i+st.x)/count,mix(split,1.,st.y));
  }
  vec3 energy(vec2 uv){
    vec3 c=texture2D(indirect,uv).rgb;
    return c*c;
  }
`;function vm(e){let t=of.length,n=e?40:72,r=t*n,i=r+n,a=new Kt(r,i,{depthBuffer:!1}),o=new Kt(r,i,{depthBuffer:!1}),s=Array.from({length:16},(e,t)=>{let n=Math.PI*2*t/16,r=hm(t),i=r?t===0?1.12:.52:1,a=r?3.42*4.15:gm.width*(gm.high-gm.low);return new Wt(Math.sin(n),Math.cos(n),r?2.14:(gm.low+gm.high)/2,a*i)}),c={indirect:{value:null},bounce:{value:!1},planes:{value:of.map(e=>new Wt(e.centre.x,e.centre.z,e.normal.x,e.normal.z))},extents:{value:of.map(e=>new J(e.width,e.height))},openings:{value:s}},l=new X(new ro(2,2),new yo({uniforms:c,depthTest:!1,depthWrite:!1,defines:{N:t,SLOTS:16},vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:_m+gf+`
      varying vec2 st;
      uniform bool bounce;
      uniform vec4 planes[N],openings[SLOTS];
      uniform vec2 extents[N];
      vec3 origin(vec4 wall){
        return vec3(wall.x,0.,wall.y);
      }
      vec3 normalOf(vec4 wall){
        return vec3(wall.z,0.,wall.w);
      }
      vec3 along(vec4 wall){
        return vec3(wall.w,0.,-wall.z);
      }
      // Projected solid angle between two small surfaces. The area term
      // in the denominator keeps the near field finite.
      float form(vec3 delta,vec3 n,vec3 emitter,float area){
        float d2=dot(delta,delta);
        return max(0.,dot(n,delta))*max(0.,-dot(emitter,delta))*area/
          max(.0001,d2*(3.141593*d2+area));
      }
      float visibility(vec3 p,vec3 d){
        float value=1.;
        for(int k=0;k<N;k++){
          vec4 wall=planes[k];
          float side=dot(d,normalOf(wall));
          float ratio=dot(origin(wall)-p,normalOf(wall))/(abs(side)<1e-4?.0001:side);
          if(ratio>.001 && ratio<.999){
            vec3 hit=p+d*ratio;
            float x=dot(hit-origin(wall),along(wall));
            float edge=max(abs(x)-.5*extents[k].x,hit.y-extents[k].y);
            float penumbra=.048+.79*ratio;
            value*=smoothstep(-penumbra,penumbra,edge);
          }
        }
        return value;
      }
      void main(){
        vec3 up=vec3(0.,1.,0.);
        vec3 n=up;
        vec3 p;
        int chart=-1;
        if(st.y<split){
          vec2 q=(st/vec2(1.,split)-.5)*${(nf*2+1).toFixed(2)};
          p=vec3(q.x,0.,q.y);
        }else{
          chart=min(N-1,int(st.x*count));
          vec4 plane=planes[chart];
          vec2 uv=vec2(fract(st.x*count)-.5,(st.y-split)/(1.-split))*extents[chart];
          n=normalOf(plane);
          p=origin(plane)+along(plane)*uv.x+up*uv.y+.014*n;
        }
        vec3 light=vec3(.0);
        if(!bounce){
          for(int i=0;i<SLOTS;i++){
            vec4 slot=openings[i];
            vec3 axis=vec3(slot.x,.0,slot.y);
            // Two halves of each tall, diffusing opening.
            for(int j=0;j<2;j++){
              vec3 q=axis*${gm.radius.toFixed(3)}+up*slot.z*(.59+.82*float(j));
              vec3 d=q-p;
              light+=vec3(.716,.796,.904)*form(d,n,-axis,slot.w*.5)*visibility(p,d);
            }
          }
          // Diffuse sky through the oculus. Direct sun is added separately.
          vec3 delta=vec3(0.,roof,0.)-p;
          light+=vec3(.92,.94,.968)*form(delta,n,-up,87.)*visibility(p,delta);
          light+=vec3(.006,.008,.013);
        }else{
          light=energy(st);
          // Gather the light returned by each wall.
          for(int i=0;i<N;i++){
            if(i==chart)continue;
            vec4 wall=planes[i];
            vec3 axis=normalOf(wall);
            vec2 size=extents[i];
            for(int j=0;j<3;j++){
              float x=(float(j)+.5)/3.;
              vec3 d=origin(wall)+axis*.025+along(wall)*size.x*(x-.5)+up*size.y*.47-p;
              vec3 returnLight=energy(wallCoord(float(i),vec2(x,.47)))*vec3(.882,.846,.788);
              light+=returnLight*form(d,n,axis,size.x*size.y/3.);
            }
          }
          if(chart>=0){
            // Surface colours of the pool and the sunlit terry tint
            // the return. Average over a breeze, never bake the cloth pose.
            for(int j=0;j<32;j++){
              float angle=2.39996*float(j);
              vec2 q=roof*slope+5.23*sqrt((float(j)+.5)/32.)*vec2(cos(angle),sin(angle));
              vec3 d=vec3(q.x,.0,q.y)-p;
              vec3 albedo=length(q)<${$d}?vec3(.049,.182,.216):vec3(.877,.853,.814);
              vec3 radiance=energy(floorCoord(q))+vec3(1.042,.989,.845);
              light+=albedo*radiance*form(d,n,up,2.68);
            }
          }
        }
        gl_FragColor=vec4(sqrt(light),1.);
      }`}));l.frustumCulled=!1;let u=!1;return{texture:o.texture,bake(e,t){if(u)return;let n=e.getRenderTarget();c.bounce.value=!1,c.indirect.value=null,e.setRenderTarget(a),e.render(l,t),c.bounce.value=!0,c.indirect.value=a.texture,e.setRenderTarget(o),e.render(l,t),e.setRenderTarget(n),a.dispose(),l.geometry.dispose(),l.material.dispose(),u=!0}}}function ym(e,t){let n=of[e],r=n.width,i=n.height,a=new ro(r,i,t?76:132,t?32:64),{uv:o,position:s}=a.attributes;for(let t=0;t<s.count;t++){let n=o.getX(t),a=o.getY(t),c=(n-.5)*(r+.429),l=a*(i+.134),u=.5*r-Math.abs(c),d=q.clamp((.155-u)/.158,0,Math.PI*.5),f=q.clamp((l-i+.099)/.134,0,Math.PI*.5),p=Math.sign(c)*(Math.min(.5*r-.155,Math.abs(c))+.158*Math.sin(d)),m=Math.min(l,i-.099)+.134*Math.sin(f),h=.133*Math.exp(-l*3.52)+.048*Math.exp(-(((l-.14)*13)**2)),g=Math.exp(-(((l-.232)*17)**2)),_=c*8.2+1.78*Math.sin(4*c+e+l*.184)+Math.sin(l*.75+e)*.48,v=.83*Math.sin(_)+.17*Math.cos(2*_-.3),y=1-q.smoothstep(Math.min(u,.78*l,i-l),.12,1.13),b=.004+.02*v+y*(.047*v+.013*Math.sin(27*c+.46*l))+h*(1+v*.49)-.023*g-.158*(1-Math.cos(d))-.134*(1-Math.cos(f))-Math.max(0,-.091-u)-Math.max(0,l-i-.111);s.setXYZ(t,p,m,b),o.setXY(t,c,l)}return a.computeVertexNormals(),a}var bm=$d+.134;function xm(e){let t=nf*2,n=(e?3:5)*Math.ceil(t),r=new ro(t,t,n,n).rotateX(-Math.PI/2),{position:i,uv:a}=r.attributes;for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getZ(e),r=Math.hypot(t,n)-bm,o=q.smoothstep(r,.05,.22),s=.007*Math.sin(t*2.9+Math.sin(3.6*n))*Math.sin(n*3.32+t*.83)+.007*Math.cos(5.1*n+t);for(let e of of){let r=t-e.centre.x,i=n-e.centre.z,a=Math.max(0,Math.abs(r*e.tangent.x+i*e.tangent.z)-e.width*.5),o=r*e.normal.x+i*e.normal.z;s+=.074*Math.exp(-26*(a*a+o*o))}i.setY(e,.012+o*(.009+s)),a.setXY(e,t,n)}return r.computeVertexNormals(),r}var Sm=`
  vec3 cottonWhite(vec3 light,vec3 normal,vec3 eye){
    // A broad, fuzzy backscatter lobe and a gentle roll-off into sun.
    float rim=pow(1.-abs(dot(eye,normal)),3.);
    light*=vec3(.988,.974,.963);
    light+=vec3(.074,.087,.105)*rim;
    return min(light,vec3(.671))+.329*(1.-exp(-max(vec3(0.),light-.671)/.329));
  }
`,Cm=_m+_f+Sm+`
  uniform vec4 walls[${of.length}];
  uniform float widths[${of.length}];
  float welt(vec3 p){return length(p.xz)-${bm.toFixed(4)};}
  vec3 roomCotton(vec3 p,vec3 n){
    float d=welt(p);
    if(d<0. || d>${(nf-bm).toFixed(4)})discard;
    #ifdef GALLERY_LOOPS
      if(d<.142)discard;
    #endif
    float shadow=1.;
    for(int i=0;i<${of.length};i++){
      vec2 q=p.xz-walls[i].xy;
      vec2 local=vec2(dot(q,vec2(walls[i].w,-walls[i].z)),dot(q,walls[i].zw));
      float gap=length(max(vec2(0.),abs(local+vec2(.0,.093))-vec2(widths[i],.18)));
      shadow*=1.-.295*exp(-gap*2.47)-.34*exp(-gap*16.);
    }
    shadow*=1.-.36*exp(-d*18.)-.094*exp(-d*3.);
    vec3 sun=normalize(vec3(-slope.x,1.,-slope.y));
    vec3 bounce=energy(floorCoord(p.xz));
    vec3 diffuse=vec3(.417,.395,.369)+bounce*vec3(.93,.875,.815);
    float rim=smoothstep(13.6,15.8,length(p.xz));
    diffuse*=1.-.137*rim;
    diffuse+=vec3(.018,.058,.078)*exp(-d*1.4);
    float key=illumination(p,2.23);
    vec3 light=diffuse+vec3(1.56,1.287,.924)*key*max(.0,dot(n,sun));
    light+=.206*dot(n-vec3(0.,1.,0.),normalize(vec3(-.7,.74,.56)));
    return cottonWhite(light*shadow,n,normalize(cameraPosition-p));
  }
`,wm=_m+Sm+`
  uniform vec4 mounting;
  uniform vec2 panelSize,picture;
  uniform float chart;
  vec2 onPanel(vec3 p){
    return vec2(dot(p.xz-mounting.xy,vec2(mounting.w,-mounting.z)),p.y);
  }
  float welt(vec3 p){return p.y-.094;}
  vec3 roomCotton(vec3 p,vec3 n){
    vec2 xy=onPanel(p);
    float edge=.5*panelSize.x-abs(xy.x);
    #ifdef GALLERY_LOOPS
      if(edge<.031 || welt(p)<.14)discard;
    #endif
    vec2 tc=xy/panelSize+vec2(.5,0.);
    vec3 indirectLight=energy(wallCoord(chart,clamp(tc,.018,.982)));
    vec3 sky=normalize(vec3(-p.x,10.51-p.y,-p.z));
    vec3 base=vec3(mounting.z,0.,mounting.w);
    float daylight=max(0.,dot(n,sky));
    float key=dot(n-base,normalize(vec3(-.58,.77,.477)));
    vec3 colour=vec3(.386,.36,.327)+indirectLight*vec3(1.027,.962,.904);
    colour*=.83+.33*daylight+.163*key;
    colour+=vec3(.125,.15,.181)*(1.-smoothstep(.0,.47,edge));
    colour+=vec3(.074,.082,.092)*smoothstep(panelSize.y-.4,panelSize.y,p.y);
    vec2 gap=abs(xy-vec2(0.,2.06))-picture*.5;
    vec2 shadow=abs(xy-vec2(.029,1.967))-picture*.5;
    float penumbra=smoothstep(-.083,.159,max(shadow.x,shadow.y));
    colour*=.727+.273*penumbra;
    colour*=1.-.348*exp(-length(max(gap,vec2(.0)))*12.1);
    colour*=.458+.271*smoothstep(.031,.221,p.y)+.271*smoothstep(.163,.798,p.y);
    return cottonWhite(colour,n,normalize(cameraPosition-p));
  }
`;function Tm(e,t,n,r,i,a){let o=a===void 0,s=o?xm(n):ym(a,n),c=of[a??0],l={glsl:o?Cm:wm,uniforms:{indirect:{value:r},...o?{skylight:{value:i},walls:{value:of.map(e=>new Wt(e.centre.x,e.centre.z,e.normal.x,e.normal.z))},widths:{value:of.map(e=>e.width*.5)}}:{chart:{value:a},mounting:{value:new Wt(c.centre.x,c.centre.z,c.normal.x,c.normal.z)},picture:{value:new J(c.work.width,c.work.height)},panelSize:{value:new J(c.width,c.height)}}}},u=o?n?0:2:n?1:3,d=new wn;e.add(d);let f=l.glsl+Fp+`
    varying vec2 textile;
    varying vec3 p,n;
    uniform sampler2D loops;
    uniform float layer;
    void main(){
      vec2 uv=textile/1.49;
      vec4 loop=texture2D(loops,uv);
      vec4 fine=texture2D(loops,uv*3.91+layer*vec2(.14,.11));
      float d=welt(p);
      float hem=1.-smoothstep(.119,.148,d);
      float height=loop.a+.32*(fine.a-.48);
      float farPile=smoothstep(.006,.018,length(fwidth(uv)));
      vec2 tilt=(loop.rg-.5)+.62*(fine.rg-.5);
      vec3 normal=mappedNormal(p,normalize(n),uv,tilt*(.731-.315*farPile)*(1.-.79*hem));
      float aa=max(.001,fwidth(d));
      float seam=1.-smoothstep(.004-aa,.004+aa,abs(abs(d-.115)-.015));
      float weft=cos(d*421.)*(1.-smoothstep(.002,.013,aa));
      float fade=smoothstep(3.6,7.4,length(p-cameraPosition));
      if(layer>0. && height < (.35+.445*layer+hem+fade))discard;
      vec3 c=roomCotton(p,normal);
      c*=1.-.108*seam-hem*(.055+.042*weft);
      c+=.055*layer+.054*(loop.g-loop.r)+.021*(fine.g-fine.r);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`;for(let e=0;e<=u;e++){let n=new yo({uniforms:{...l.uniforms,loops:{value:t},layer:{value:u?e/u:0}},vertexShader:`
    varying vec2 textile;
    varying vec3 p,n;
    uniform float layer;
    void main(){
      textile=uv;
      n=mat3(modelMatrix)*normal;
      p=(modelMatrix*vec4(position+normal*.026*layer,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:f});d.add(new X(s,n))}let{width:p,height:m}=s.parameters,h=cp(s,n,t,{kind:`gallery`,light:l,width:p,height:m});d.add(h.mesh);let g=new Jn;s.computeBoundingBox();let _=s.boundingBox;function v(e){g.copy(_).applyMatrix4(d.matrixWorld);let t=g.distanceToPoint(e.position)<7.5;for(let e=1;e<=u;e++)d.children[e].visible=t;t?h.update(e):h.mesh.visible=!1}function y(e){if(o)d.visible=!e;else if(e)for(let e=1;e<d.children.length;e++)d.children[e].visible=!1}return{group:d,update:v,mirror:y}}var Em=new Y(0,1,0),Dm=new Tt;function Om(e){let t=new Map;function n(e,n){t.has(e)||t.set(e,[]),t.get(e).push(n.index?n.toNonIndexed():n)}function r(e,t,r,i,a,o,s,c=0){let l=c?new hp(a,o,s,2,c):new Ii(a,o,s);Ip(l,t,r,i,a,o,s),n(e,l.translate(t,r,i))}function i(e,t,r,i,a=12){let o=new Y().fromArray(t),s=new Y().fromArray(r),c=s.clone().sub(o),l=new Ri(i,i,c.length(),a),u=l.attributes.uv;for(let e=0;e<u.count;e++)u.setXY(e,u.getY(e)*c.length()*.59,u.getX(e)*i*9.4);Dm.setFromUnitVectors(Em,c.normalize());let d=o.lerp(s,.5);n(e,l.applyQuaternion(Dm).translate(d.x,d.y,d.z))}function a(){for(let[n,r]of t){let t=new X(lp(r),n);t.receiveShadow=!0,e.add(t);for(let e of r)e.dispose()}t.clear()}return{box:r,rod:i,add:n,flush:a}}function km(){return{oak:Rp(`timber`,0xb4885b),ash:Rp(`timber`,0xe1b785),bronze:Rp(`metal`,0x99683b),gold:Rp(`metal`,0xf2c984),ink:Rp(`slate`,3754329),basalt:Rp(`slate`,3425366),linen:new xo({color:0xfffaf2}),ivory:Rp(`plaster`,0xe8dfcb),white:new Jr({color:0xfffcf2})}}function Am(e,t,n,r,i=`#433d34`,a=768){let o=document.createElement(`canvas`);o.width=a,o.height=Math.round(a*r/n);let s=o.getContext(`2d`);s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=i;let c=o.height/t.length;t.forEach((e,t)=>{let n=t===0?`400`:`500`,r=t===0?`Georgia, "Yu Mincho", serif`:`system-ui, sans-serif`,i=c*(t===0?.84:.5);s.font=n+` `+i+`px `+r,i*=Math.min(1,a*.965/Math.max(1,s.measureText(e).width)),s.font=n+` `+i+`px `+r,s.fillText(e,a/2,c*(t+.51))});let l=new Mi(o);l.anisotropy=4,l.colorSpace=Pe;let u=new X(new ro(n,r),new Jr({map:l,transparent:!0,depthWrite:!1}));return u.renderOrder=6,e.add(u),u}function jm(e,t,n,r,i,a,o){let s=new X(new ro(i,a),o);return s.position.set(t,n,r),e.add(s),s}var Mm=new Jr({side:2});function Nm(e,t,n,r,i,a){let o=jm(e,t,n,r,i,a,Mm);return o.visible=!1,o}var $=(e,t)=>({en:e,ja:t}),Pm={art:$(`Art`,`作品`),makers:$(`Makers`,`メーカー`),history:$(`History`,`歴史`)},Fm=`https://www.imabaritowel.jp/digital-art-gallery/`,Im=`https://imabari-towel.jp/shop/`,Lm=`https://www.imabaritowel.jp/`,Rm=[{id:`kusubashi`,title:$(`Kusubashi Monori`,`楠橋紋織`),product:$(`DOUBLE STAR colour magic · Nuance Colour`,`DOUBLE STAR colour magic ニュアンスカラー`),description:$(`Kusubashi opened in Imabari in 1931 with six looms. For many years the mill wove towels that bore other companies’ names. DOUBLE STAR is a series of its own.`,`1931年、今治で6台の織機から始まった楠橋紋織。長く他社ブランドのタオルを手がけてきた同社が、自らの名で届けるシリーズがDOUBLE STARです。`),subject:$(`Before the first pick`,`試し織り`),story:$(`The air in the mill affects how far a thread will stretch. Even with a familiar yarn, the weavers make a trial piece before setting the loom for the day.`,`工場の湿度によって、糸の伸び方も変わります。使い慣れた糸でも、織り始める前に試し織りをして、その日の織機の設定を決めます。`),source:`https://www.kusubashi.jp/pages/concept-double-star`,reference:`https://www.kusubashi.jp/pages/company`,palette:[0xa2b9be,7574168],pattern:`band`},{id:`oriza`,title:$(`Kobo Oriza`,`工房織座`),product:$(`MOFA`,`MOFA モフア 肌着のタオル`),description:$(`In the hills outside central Imabari, weaver Masatoshi Takeda founded Kobo Oriza in 2005. The workshop has restored and adapted old shuttle looms, including two made in 1915.`,`今治の山あいで、織り職人の武田正利さんが2005年に創業した工房織座。工房には1915年製の2台をはじめ、復元と改造を重ねたシャトル織機が並びます。`),subject:$(`A yarn borrowed from clothing`,`肌着の糸をパイルに`),story:$(`Consider what you wear against your skin all day. For MOFA the workshop chose a yarn normally used in underwear and put it in the loops that touch the body.`,`一日中、肌に触れるもの。それは肌着です。MOFAでは肌着のための糸を、体に直接触れる部分であるパイルに使っています。`),source:`https://oriza.jp/product/20080`,reference:`https://oriza.jp/company/`,palette:[0xf8f6f0,0xd9c4b2],pattern:`plain`},{id:`uewaki`,title:$(`Uewaki`,`上脇`),product:$(`Nami · Wave`,`波`),description:$(`Uewaki brings the curling lines of a wave in a Japanese woodblock print into the surface of a towel. Its blues range from pale water to deep indigo.`,`浮世絵の波のうねりをタオルの表面に描いた上脇。水色から紺色まで、さまざまな青が波の表情を伝えます。`),subject:$(`Drawing at the loom`,`織機で描く`),story:$(`A Jacquard loom can lift selected warp threads for each pass across the cloth. The image takes shape as the threads cross. Trace a single crest to see where the colours exchange places.`,`ジャカード織機は、よこ糸を通すたびに、どのたて糸を上げるかを選べます。糸の交差で生まれる模様。ひとつの波頭をたどり、色が入れ替わる様子をご覧ください。`),source:Im+`g/g1422535/`,palette:[2376299,0xe5edea],pattern:`wave`},{id:`ohiso`,title:$(`Ohiso Towel`,`大磯タオル`),product:$(`Puchi-puchi`,`プチプチ`),description:$(`At the foot of Mount Ishizuchi in Saijo, Ehime, Ohiso makes towels for other brands and under the Imabari mark. A sheet of bubble wrap inspired this handkerchief.`,`愛媛県西条市、石鎚山のふもとでブランドタオルや今治タオルを作る大磯タオル。このハンカチの出発点は、一枚の気泡緩衝材でした。`),subject:$(`One bubble at a time`,`ひと粒ずつ`),story:$(`The artist coloured the little air pockets individually with markers. Ohiso translated the colours and the uneven, raised surface into cloth.`,`横道泉美さんがマーカーで気泡をひとつずつ塗った原画。大磯タオルはその色合いと、指に触れる粒の立体感を布の上に表しました。`),source:Im+`g/g1422067/`,reference:`https://ohisotowel.co.jp/`,palette:[0xf1ded6,0xcd8370],shape:`square`,pattern:`bubbles`},{id:`onaru`,title:$(`Onaru Towel`,`大成タオル`),product:$(`Épatant`,`エパトン`),description:$(`Onaru chose Sea Island cotton for Épatant. The unusually long, fine fibres give the white cloth a quiet lustre.`,`大成タオルが「エパトン」に選んだのは海島綿。長くて細い繊維が、白い布にほのかな光沢を与えます。`),subject:$(`A long fibre`,`繊維の長さ`),story:$(`Along a given length of yarn, longer fibres mean fewer loose ends. The surface stays smooth as it turns from light into shade.`,`同じ長さの糸でも、長い繊維を使うと表に出る繊維の端が少なくなります。光から影に移るところにも、なめらかな表情が現れます。`),source:`https://shop.onarutowel.com/products/海島綿タオル`,palette:[0xfffdf7,0xdad9d4],pattern:`plain`},{id:`johnan`,title:$(`Johnan Orimono`,`城南織物`),product:$(`MOU CUBE ORGANIC`,`モウキューブ オーガニック`),description:$(`Johnan Orimono began in 1914. Its everyday textiles range from a handkerchief that slips into a pocket to a towel blanket that covers a bed.`,`1914年創業の城南織物。ポケットに収まるハンカチからベッドを覆うタオルケットまで、日々の暮らしのための布を織っています。`),subject:$(`Spaces between squares`,`四角のすき間`),story:$(`Mou Cube uses organic cotton. Its relief divides the surface into small raised areas, leaving channels where air can move.`,`オーガニックコットンで織り上げたモウキューブ。布の表面に凹凸をつけ、盛り上がりの間に空気の通り道を残しています。`),source:Im+`c/c4026/`,reference:`https://www.johnan-orimono.com/`,palette:[0xb2bdb6,9019286],pattern:`checks`},{id:`tanaka`,title:$(`Tanaka Industries`,`田中産業`),product:$(`Otta`,`Otta オッタ`),description:$(`Tanaka Industries has made towels in Imabari since 1932. Otta starts with the dimensions of a pocket.`,`1932年から今治でタオルを作り続ける田中産業。Ottaはポケットに入れて使うことを考えたハンカチです。`),subject:$(`A fold down the middle`,`真ん中の折り目`),story:$(`A narrow line marks the fold across this half-size handkerchief. It slips into a pocket with just two layers of pile against each other.`,`ハーフサイズのハンカチの中央には細い折り目が入っています。ここで二つ折りにすると、パイルが重なるのは二枚分。ポケットにすっきり収まります。`),source:`https://imabari-towel.jp/information/blog/t田中産業/`,reference:`https://www.goldpearl.co.jp/company/`,palette:[0xe3bb53,4545382],pattern:`checks`,shape:`half`},{id:`fujitaka`,title:$(`Fujitaka`,`藤高`),product:$(`Five-colour weave · Farmhouse in Buchberg`,`五彩織りタオル クリムト「農家の家」`),description:$(`Fujitaka translated a landscape by Gustav Klimt into a woven towel. Here a study of five interlacing colours stands in for the original piece.`,`クリムトの風景画をタオルに織り上げた藤高。ここでは製品の代わりに、五色の糸の交わりを描く習作を展示しています。`),subject:$(`Five threads, many colours`,`五色の糸で`),story:$(`Five yarn colours are enough to suggest many more. Up close, the individual marks separate. Step back and the eye blends them into a field of colour.`,`五彩織りに使う糸は五色。近くではひとつずつ見分けられる色が、離れて眺めると目の中で混ざり、豊かな色の面をつくります。`),source:`https://fujitaka.co.jp/craftsmanship/`,palette:[8095846,0xcba353],pattern:`five`},{id:`masaoka`,title:$(`Masaoka Towel`,`正岡タオル`),product:$(`Sugoi Towel`,`すごいタオル`),description:$(`Masaoka has woven towels for hotels for generations. The mill opened in 1921. Sugoi began with a challenge familiar to anyone packing a bath towel. Can something so full feel light?`,`1921年創業の正岡タオルは、長くホテル向けのタオルを手がけてきました。たっぷりした厚みを保ちながら、軽くできないか。「すごいタオル」の挑戦です。`),subject:$(`Air inside the yarn`,`糸の中の空気`),story:$(`The mill formed long loops from a yarn with a hollow core. Air fills the centre of each thread, giving the pile height without all the weight of solid cotton.`,`中心が空洞になった糸で長いループを織ります。糸の中に空気を抱き込むことで、ふくらみのあるパイルを軽く仕上げることができます。`),source:Lm+`story/towel_story/story/towel_story5045`,palette:[0xfefcfb,0xede9df],pattern:`band`},{id:`maruyama`,title:$(`Maruyama Towel`,`丸山タオル`),product:$(`World’s Best Towel`,`世界一のタオル`),description:$(`Maruyama uses an extra-long cotton called Ultimate Pima for this series. “World’s Best Towel” is the name the maker gave the collection.`,`丸山タオルの「世界一のタオル」は、繊維が長いアルティメイトピマを使ったシリーズです。`),subject:$(`Letting cotton open`,`綿をひらく`),story:$(`In the Pure Cotton version, untwisted pile lets the fibres spread apart. The weaver relies on the strength of the cotton as the yarn travels through the loom.`,`ピュアコットンのタイプには、繊維がふんわりと広がる無撚糸を使用。綿そのものの強さを生かして糸が切れないように織り上げます。`),source:`https://maruyamatowel.co.jp/originaltowel/world/`,palette:[0xfdfaf4,0xe2d4c7],pattern:`plain`},{id:`murakami`,title:$(`Murakami Pile`,`村上パイル`),product:$(`Melange`,`メランジ`),description:$(`The grey of Melange comes from four colours of yarn. At arm’s length the eye reads a single soft tone.`,`「メランジ」のグレーをつくるのは四色の糸。少し離れて見ると、柔らかなひとつの色に見えます。`),subject:$(`Experiments with yarn`,`糸をめぐる試み`),story:$(`Elsewhere in the mill, Murakami has explored a very different fibre. Strips of Mino washi just two millimetres wide can be twisted to make paper yarn.`,`村上パイルは、素材の異なる糸にも挑戦しています。別の製品では、美濃和紙を幅わずか2ミリに切り、撚りをかけて紙糸にしています。`),source:Im+`c/c4050_srd/`,reference:Lm+`story/towel_story/story/towel_story9461`,palette:[0xadaba7,7831431],pattern:`fleck`},{id:`watanabe`,title:$(`Watanabe Pile`,`渡辺パイル織物`),product:$(`BUNCH OF FLOWERS`,`BUNCH OF FLOWERS`),description:$(`Watanabe Pile worked with illustrator norahi on this series. The blue bath towel in the exhibition is about 140 centimetres long, enough space to draw at the scale of a body.`,`渡辺パイル織物とイラストレーターのnorahiさんが手がけたシリーズ。展示品の青いバスタオルは長さ約140センチ。体を包む大きな画面です。`),subject:$(`Choosing a cotton`,`綿を選ぶ`),story:$(`Watanabe begins by imagining the feel of the finished cloth. The mill compares cottons from different growing regions before selecting a fibre for the yarn.`,`渡辺パイル織物は、仕上がった布の手ざわりを思い描くところから始めます。世界各地で育った綿の特徴を見比べて、糸の原料を選びます。`),source:`https://www.watanabe-pile.co.jp/`,reference:`https://timelesscomfort.com/collections/watanabepile_towel/products/watanabe-pile-bunch-of-flowers-face-towel`,palette:[6788789,0xede0bf],pattern:`flowers`},{id:`yoshii`,title:$(`Yoshii Towel`,`吉井タオル`),product:$(`White Towel Born in Imabari`,`今治生まれの白いタオル`),description:$(`A plain white towel from Yoshii helped convince designer Kashiwa Sato to take on the Imabari Towel brand project.`,`佐藤可士和さんが今治タオルのブランドづくりを引き受けるきっかけとなったのが、吉井タオルの「今治生まれの白いタオル」です。`),subject:$(`Before weaving`,`先晒し`),story:$(`The mill removes oils and waxes from the yarn before weaving. It then feeds loosely twisted yarn through a dobby loom, allowing the cotton to open out into the pile.`,`織る前の糸から油分やろう質を取り除く「先晒し」。撚りの甘い糸をドビー織機で織り上げ、綿のふくらみをパイルに生かします。`),source:Lm+`story/towel_story4411`,palette:[0xfffdf8,0xe8e6df],pattern:`plain`}],zm=[{id:`loom`,year:`1894`,title:$(`The first looms`,`今治タオルのはじまり`),description:$(`In 1894, the weaver Heisuke Abe turned to towels as demand for plain white cotton cloth fell in Imabari. By 1921 the region was second only to Osaka in towel production.`,`1894年、白木綿の不振を打開するため、阿部平助が今治でタオルを織り始めました。1921年には生産高で大阪に次ぐ全国第2位の産地に成長します。`),subject:$(`Where the loops come from`,`パイルができるまで`),story:$(`Follow the threads through this enlarged weaving study. One set stays taut to form the ground cloth. A second set is fed in with extra length. As the cross threads are packed together, the slack rises into loops.`,`拡大した織りの模型で、糸をたどってください。地たて糸は張ったまま、パイルたて糸は少し長めに送り出します。よこ糸をまとめて打ち込むと、余った長さが輪になります。`),source:`https://www.city.imabari.ehime.jp/sangyou/jibasan/`,reference:`https://www2.cs.arizona.edu/patterns/weaving/monographs/ics513.pdf#page=26`},{id:`project`,year:`2006`,title:$(`A white towel`,`一枚の白いタオル`),description:$(`In 2006, Imabari’s towel makers began a shared brand project with creative director Kashiwa Sato. They chose an everyday white towel to introduce their craft.`,`2006年、今治のタオルメーカーはクリエイティブディレクターの佐藤可士和さんとともにブランド再生に取り組み始めました。産地を伝えるために選んだのは、日常で使う白いタオルでした。`),subject:$(`A shared mark`,`産地のしるし`),story:$(`Mills with their own names and techniques could now make a shared promise. Products that pass the association’s inspections can carry the red, blue and white mark.`,`それぞれに名前も技術も異なるメーカーが、ひとつの約束を掲げました。組合が定める検査に合格した商品には、赤・青・白の認定マークをつけることができます。`),source:Lm+`news/news719`,reference:`https://itia.or.jp/quality.html`},{id:`london`,year:`2014`,title:$(`Water in the hand`,`手のひらの水`),description:$(`At 100% Design in London, visitors held out a hand. Someone poured water from a Japanese ladle, then offered a white towel. The demonstration lasted only a moment.`,`ロンドンの「100% Design」で、来場者が差し出した手にひしゃくで水をかけ、白いタオルを渡しました。ほんの一瞬の実演です。`),subject:$(`A test you can feel`,`触れてわかること`),story:$(`Try pressing a dry towel gently to wet skin. The way the water leaves your hand is a clue to a property the association measures in the laboratory.`,`濡れた手に乾いたタオルをそっと押し当てる。手のひらから水が移るときに感じる吸水性は、組合の検査室で測っている品質のひとつです。`),source:Lm+`en`,reference:Lm+`lab`},{id:`mark`,year:`今治`,title:$(`Sun, sea and cloud`,`太陽、海、雲`),description:$(`Look closely at the little ribbon sewn into the towel. Red evokes the sun. Blue recalls the sea and the sources of fresh water. White suggests the clouds above them.`,`タオルに縫い込まれた小さな織りネーム。赤は太陽、青は海と水源、白はその上に広がる雲。今治の風景が織り込まれています。`),subject:$(`Inside the mark`,`マークが伝えるもの`),story:$(`The colours also carry a message about the people who work here. The brand connects red with energy, blue with trust in the region’s craft and white with gentleness.`,`色には、ものづくりへの思いも込められています。赤は活力、青は産地の技術への信頼、白は優しさを表します。`),source:Lm+`en`}],Bm={art:Qd,makers:Rm,history:zm},Vm=[`art`,`makers`,`history`],Hm=[`makers`,`history`],Um=Math.SQRT1_2,Wm=e=>e===`makers`?-1:1,Gm=e=>-Wm(e)*Math.PI*.75;function Km(e,t,n=0,r=1.56,i=new Y){let a=Wm(e);return i.set((a*t-n)*Um,r,(t+a*n)*Um)}function qm(e,t){return(Wm(e)*t.z-t.x)*Um}function Jm(e,t){return(Wm(e)*t.x+t.z)*Um}var Ym=1.39,Xm={start:Math.sqrt(ef.outer**2-Ym**2),front:15.36,width:3.64,halfWalk:Ym,end:21.2},Zm=3.2,Qm={makers:{bays:6,step:Zm,half:4.15,walk:2.15,end:Xm.end+6*Zm+2.93},history:{bays:3,step:4.58,half:4.36,walk:2.23,end:Xm.end+13.74+2.95}};function $m(e){let t=e.x<0?`makers`:`history`,n=Jm(t,e),r=n>Xm.end?Qm[t].half:Xm.halfWalk;return n>Xm.start&&Math.abs(qm(t,e))<=r+1e-6?t:null}function eh(e,t,n){let r=t<0?`makers`:`history`,i=Wm(r),a=(i*n-t)*Um,o=(i*t+n)*Um,s=Jm(r,e),c=qm(r,e);if(s<=Xm.start||o<=Xm.start&&Math.abs(c)>Xm.halfWalk)return!1;let l=Qm[r];o>Xm.end&&Math.abs(a)>Xm.halfWalk&&Math.abs(c)>Xm.halfWalk&&(s=Math.max(s,Xm.end+.02));let u=s>Xm.end?l.walk:Xm.halfWalk;return Km(r,Math.min(l.end-1.97,s),q.clamp(c,-u,u),e.y,e),!0}function th(e,t){return{eye:Km(e,Xm.end-.76),target:Km(e,Xm.end+8,0,1.94),fov:t<.85?82:65}}function nh(e,t){let n=Qm[e],r=t===n.bays*(e===`makers`?2:1),i=e===`makers`?Math.floor(t/2):t,a=r?n.end-.86:Xm.end+1.36+(i+.5)*n.step,o=r?0:e===`history`?-3.43:(t%2?1:-1)*3.29;return{x:o,s:a,angle:r?0:-Math.sign(o)*(Math.PI*.5-(e===`makers`?.128:0)),far:r}}function rh(e,t,n,r=1){let{x:i,s:a,angle:o}=nh(e,t),s=e===`makers`?1.433:1.548,c=e===`makers`?3.14:3.92,l=e===`makers`?Math.max(4.34,2.92/n):Math.max(4.72,4.56/n),u=Km(e,a,i,s);return{eye:Km(e,a-c*Math.cos(o),i+c*Math.sin(o),s+.139),target:u,fov:q.radToDeg(2*Math.atan(l/(2*c*r)))}}function ih(e,t){let n=Xm.start-.96;return{eye:Km(e,n),target:Km(e,t?n+9:n-9,0,t?1.87:2.16),fov:66}}function ah(e,t,n){let r=e.shape===`half`,i=e.shape===`square`,a=i?1.54:r?.92:1.24,o=i?1.49:r?1.71:1.82,s=new ro(a,1,n?25:53,n?38:68),{uv:c,position:l}=s.attributes;for(let e=0;e<l.count;e++){let n=c.getX(e)-.5,r=(1-c.getY(e))*2-1,i=r>0?1:-1,s=q.smoothstep(Math.abs(r),.158,1),u=1-Math.cos(Math.max(0,Math.abs(r)-.158)/.842*Math.PI*.5),d=Math.min(1,Math.abs(r)/.158)*Math.PI*.5,f=o*(i>0?1:.84)*(.51*s+.49*u),p=15.7*n+.4*Math.sin(t+2.9*s)+t,m=.047*Math.sin(p)+.023*Math.sin(2.14*p),h=n*n*4,g=i*(.065*Math.sin(d)+s*(.097+.07*h+m)),_=2.78+.065*Math.cos(d)-f+s*(.077*h+.017*Math.sin(p));l.setXYZ(e,n*a*(1-.086*s)+.055*s*Math.sin(t+1),_,g),c.setXY(e,n+.5,(d*.065+f)/(o+Math.PI*.0325))}return s.computeVertexNormals(),s}var oh=`
  uniform float t,phase,width,depth;
  varying vec3 n,positionLocal;
  varying vec2 st;
  varying float ao;
  void main(){
    vec3 p=position;
    st=uv;
    n=normal;
    #ifdef FOLDED
      ao=color.r;
      st=vec2(uv.x/width+.5,uv.y/depth);
    #else
      ao=1.;
      float loose=pow(max(0.,st.y),2.);
      p.x+=.026*sin(t*.74+phase)*loose;
      p.z+=.035*cos(t*.81+2.*phase+st.x*3.5)*loose;
      p+=normal*depth*smoothstep(.012,.035,min(min(st.x,1.-st.x),1.-st.y));
    #endif
    positionLocal=p;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
`,sh=Fp+`
  uniform sampler2D tile;
  uniform vec3 cotton,accent;
  uniform float depth;
  varying vec3 n,positionLocal;
  varying vec2 st;
  varying float ao;
  float band(float v,float w){
    float aa=min(w,max(.0001,fwidth(v)));
    return 1.-smoothstep(w-aa,w+aa,abs(v));
  }
  vec3 dyes(vec2 uv,vec4 yarn){
    float amount=0.;
    #ifdef WAVE
      float wave=uv.y*14.+.62*sin(uv.x*4.3+uv.y*21.)+.19*sin(uv.x*12.-uv.y*28.);
      amount=.21+.36*sin(6.283*wave)+.32*band(fract(wave*2.)-.5,.09);
      amount+=.4*smoothstep(.45,.67,uv.x+.21*cos(uv.y*17.));
    #endif
    #ifdef BUBBLES
      vec2 cell=uv*13.;
      amount=(1.-smoothstep(.19,.27,length(fract(cell)-.5)))*(.7+.27*cos(floor(cell.x)*4.+floor(cell.y)));
    #endif
    #ifdef CHECKS
      vec2 cell=uv*vec2(11.,18.);
      amount=.33-.25*cos(3.14159*floor(cell.x))*cos(3.14159*floor(cell.y));
      amount+=.18*band(fract(cell.y)-.5,.027);
    #endif
    #ifdef BAND
      amount=.43*band(uv.y-.896,.019)+.27*band(uv.y-.85,.003);
    #endif
    #ifdef FLOWERS
      vec2 petal=fract(uv*vec2(4.,6.))-.5;
      float r=length(petal);
      float a=atan(petal.y,petal.x);
      amount=.86*band(r-.26-.093*cos(a*6.),.028)+.84*band(r,.071);
    #endif
    #ifdef FIVE
      // A five-yarn sample, independently designed for this preview.
      vec2 cell=floor(uv*vec2(67.,118.));
      float k=fract((cell.x+cell.y*2.)*.2+.26*sin(cell.y*.39+cos(cell.x*.3))+.064*cos(cell.x*.91));
      return k<.2?cotton:k<.4?accent:k<.6?vec3(.064,.185,.156):k<.8?vec3(.638,.37,.175):vec3(.76,.746,.52);
    #endif
    #ifdef FLECK
      amount=smoothstep(.33,.68,yarn.r);
    #endif
    return mix(cotton,accent,clamp(amount,0.,1.));
  }
  void main(){
    vec2 uv=st;
    float distanceToEdge=min(min(uv.x,1.-uv.x),1.-uv.y);
    float hem=(1.-smoothstep(.016,.022,distanceToEdge));
    vec2 u=st*vec2(1.45,2.32);
    #ifdef FOLDED
      u*=vec2(.61,.69);
    #endif
    vec4 yarn=texture2D(tile,u);
    vec4 fuzz=texture2D(tile,u*4.28);
    #ifndef FOLDED
      if(depth>0.&&yarn.a+.29*(fuzz.a-.5)<.55+depth*10.+hem)discard;
    #endif
    vec3 N=normalize(n);
    if(!gl_FrontFacing)N=-N;
    vec3 diffuse=dyes(uv,yarn);
    float thread=(.096*(yarn.g-yarn.r)+.042*(fuzz.g-fuzz.r))*(1.-hem*.72);
    N=mappedNormal(positionLocal,N,st,((yarn.rg-.5)*.419+(fuzz.rg-.5)*.19)*(1.-.81*hem));
    float key=max(0.,dot(N,normalize(vec3(-.77,1.,.66))));
    float translucence=.28*max(0.,-N.z);
    vec3 light=vec3(.264,.304,.384)+vec3(1.124,.973,.73)*key+thread+translucence;
    light*=.776+.224*smoothstep(.621,2.646,positionLocal.y);
    light+=vec3(.22,.27,.342)*pow(1.-clamp(N.z,0.,1.),3.);
    #ifdef FOLDED
      light+=vec3(.144,.156,.166);
    #endif
    float seam=.134*band(distanceToEdge-.016,.0012);
    float dobby=band(uv.y-.924,.014);
    float rib=cos(uv.x*1220.)*(1.-smoothstep(.001,.004,fwidth(uv.x)));
    float binding=(.085+.051*rib)*(hem+dobby)+seam+.089*band(abs(uv.y-.924)-.014,.001);
    vec3 colour=diffuse*light*(1.-binding)*ao;
    colour=min(colour,vec3(.81))+.19*(1.-exp(-max(vec3(0.),colour-.81)/.19));
    gl_FragColor=vec4(colour,1.);
    #include <colorspace_fragment>
  }
`;function ch(e,t,n,r,i,a){let o=Rm[t],s=Om(e),{box:c,rod:l}=s;c(i.ink,0,.1,.085,2.22,.2,.916),c(i.ivory,0,.357,.085,2.43,.45,1.03,.018),c(i.oak,0,.61,.085,2.465,.071,1.072,.015);for(let e of[-1,1]){let t=e*.998;l(i.bronze,[t,.64,0],[t,2.79,0],.022),l(i.gold,[t,.645,0],[t,.69,0],.043)}l(i.oak,[-1.105,2.78,0],[1.105,2.78,0],.053,20);for(let e of[-1,1])l(i.gold,[e*1.045,2.78,0],[e*1.117,2.78,0],.055,20);if(s.flush(),Am(e,[o.title.en,o.title.ja+`    /    `+o.product.en],1.932,.288).position.set(0,.372,.603),o.photo){let{src:t,aspect:n}=o.photo,r=new Xo().load(t);r.colorSpace=Pe;let i=Math.min(1.99,1.9/n);jm(e,0,2.71-i*.5,.06,i*n,i,new Jr({map:r}));return}function u(i,a,s=!1){let c=new X(i,new yo({side:2,vertexColors:s,defines:{[o.pattern.toUpperCase()]:1,...s?{FOLDED:1}:{}},vertexShader:oh,fragmentShader:sh,uniforms:{t:r,tile:{value:n},depth:{value:a},phase:{value:t},width:{value:.84},cotton:{value:new jn(o.palette[0])},accent:{value:new jn(o.palette[1])}}}));return e.add(c),c}let d=ah(o,t,a);u(d,0);let f=[];for(let e of a?[.016]:[.008,.016,.024])f.push(u(d,e));let p=u(Gp(.844,.436,.58+t,a),1.45,!0);p.position.set(-.565,.653,.284),p.rotation.y=.082;let m=p.clone();m.position.y+=Wp,m.position.x+=.021,m.scale.set(.932,1,.935),m.rotation.y=-.016,e.add(m);let h=jm(e,-.558,.646,.29,1.18,.679,new yo({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 s;void main(){s=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 s;void main(){vec2 d=max(vec2(0.),abs(s-.5)-vec2(.306,.24));gl_FragColor=vec4(.056,.023,.009,.56*exp(-dot(d,d)*174.));}`}));return h.rotation.x=-Math.PI/2,f}function lh(e){let t=e*.72,n=Math.floor(t),r=t-n,i=q.smoothstep(r,0,.63),a=q.smoothstep(r,.61,.81)*(1-q.smoothstep(r,.83,1)),o=n%3==2,s=Math.floor(n/3)+(o?q.smoothstep(r,.68,.86):0);return{x:(n%2?1:-1)*(i*2-1),beat:a*(o?1:.46),takeUp:s,open:Math.sin((t+.18)*Math.PI)}}function uh(e,t,n,r){let i=Om(e),a=new xo({color:0xfffbf2,roughness:1,normalMap:t,normalScale:new J(.4,.4)});a.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight += diffuseColor.rgb * vec3(.196,.198,.204);
#include <opaque_fragment>`)};let o=Rp(`metal`,0xc8ced1),s=new xo({color:3696007});for(let e of[-1,1]){let t=1.318*e;i.box(n.ink,t,1.89,.014,.158,2.296,.63,.035),i.box(n.oak,t,2.146,.343,.097,1.874,.064,.018),i.box(n.bronze,t,.812,.046,.336,.148,.82,.027);for(let e of[1.109,1.69,2.59,2.933])i.rod(n.gold,[t,e,.367],[t,e,.413],.071,18),i.rod(o,[t,e,.411],[t,e,.429],.029,6);for(let e=0;e<8;e++){let r=e*Math.PI*.25,a=[.321*Math.cos(r),.321*Math.sin(r)];i.rod(n.gold,[t,1.469,.232],[t+a[0],1.469+a[1],.232],.015,6)}i.add(n.bronze,new co(.321,.037,9,44).translate(t,1.469,.232))}i.rod(n.oak,[-1.43,3.018,0],[1.43,3.018,0],.071,18);for(let[e,t,r]of[[2.797,-.186,.147],[2.499,.193,.095],[1.092,.187,.197]]){i.rod(n.bronze,[-1.26,e,t],[1.26,e,t],r+.01,24),i.rod(a,[-1.02,e,t],[1.02,e,t],r+.018,36);for(let a=0;a<37;a++){let o=-.985+a*.0544;i.rod(a%6?n.linen:s,[o,e,t],[o+.009,e,t],r+.021,36)}}let c=r?35:57;for(let e=0;e<c;e++){let t=(e/(c-1)-.5)*1.998;i.rod(e%6?n.linen:s,[t,2.79,-.04],[t,1.71,.328],.006,5)}i.box(n.oak,0,1.637,.193,2.632,.069,.496),i.box(n.gold,0,1.61,.432,2.632,.029,.026),i.box(a,0,1.349,.348,2.075,.55,.053,.019),i.flush();let l=new wn,u=new wn;e.add(l,u);let d=Om(l);d.box(n.oak,0,1.837,.39,.54,.107,.11,.041),d.rod(n.gold,[-.165,1.837,.454],[.165,1.837,.454],.04),d.rod(s,[-.121,1.837,.454],[.121,1.837,.454],.044),d.flush();let f=Om(u);f.box(n.bronze,0,2.125,.279,2.427,.072,.101,.009),f.box(n.gold,0,1.958,.284,2.394,.026,.063);for(let e=0;e<c;e++){let t=(e/(c-1)-.5)*2.057;f.rod(o,[t,1.962,.283],[t,2.116,.283],.005,5)}f.flush();let p=new _i(new co(.032,.011,5,9,Math.PI),a,168),m=new Yt,h=new Tt().setFromAxisAngle(new Y(1,0,0),Math.PI*.5),g=new Y,_=new Y;p.frustumCulled=!1,e.add(p);let v=new _i(new Ri(.011,.011,1,6),a,c);v.frustumCulled=!1,e.add(v);let y=new Y(0,1,0),b=new Y,x=new Tt;return e=>{let t=lh(e);l.position.x=t.x*1.163,u.position.y=-.302*t.beat;for(let e=0;e<c;e++){let n=(e/(c-1)-.5)*1.998,r=.189+.09*t.open*(e%2?1:-1);g.set(n,2.092,(r+.357)*.5),b.set(0,.822,r-.357),_.set(1,b.length(),1),x.setFromUnitVectors(y,b.normalize()),v.setMatrixAt(e,m.compose(g,x,_))}v.instanceMatrix.needsUpdate=!0;let n=t.takeUp%1;for(let e=0;e<7;e++)for(let t=0;t<24;t++){let r=e*24+t;g.set(-.978+.085*t,1.588-.071*(e+n),.378),_.set(1,(e===0?.22+.78*q.smoothstep(n,0,.78):1)*1.93,1),p.setMatrixAt(r,m.compose(g,h,_))}p.instanceMatrix.needsUpdate=!0}}function dh(e,t,n,r){let i=[];for(let e=0;e<9;e++){let t=Gp(1.44-e*.031,.79-e*.015,e*1.6,r);t.rotateY(.106*Math.cos(1.831*e)).translate(.044*Math.cos(e*2.07),Wp*e,0),i.push(t)}let a=lp(i);a.scale(1.43,1.58,1.14),a.translate(0,.768,0);let o=new xo({vertexColors:!0,color:0xfffcf5,normalMap:t,roughness:.96,side:2});o.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
vNormalMapUv*=2.31;`),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      outgoingLight+=.207*diffuseColor.rgb;
      #include <opaque_fragment>
    `)};let s=new X(a,o);e.add(s);let c=Om(e);c.rod(n.gold,[-1.4,2.978,0],[1.4,2.978,0],.03);for(let e of[-1.35,1.35])c.rod(n.bronze,[e,.75,0],[e,2.97,0],.022);c.rod(n.white,[-1.1,2.967,.019],[1.1,2.967,.019],.035),c.flush()}function fh(e,t,n){let r=new wn,i=Om(r),a=new no([[0,-.16],[.245,-.16],[.26,-.14],[.26,.155],[.24,.155],[.24,-.123],[0,-.123]].map(([e,t])=>new J(e,t)),48);i.add(n.ash,a);for(let e of[-.102,.112])i.add(n.gold,new co(.26,.012,8,54).rotateX(Math.PI/2).translate(0,e,0));i.box(n.ash,.956,-.018,0,1.52,.089,.071,.02),i.rod(n.bronze,[.319,-.015,0],[.415,-.015,0],.07),i.flush(),e.add(r);let o=new wn;e.add(o),o.scale.set(.836,1,.621),o.position.z=.029;let s=Om(o);s.add(n.ink,new no([[.32,.75],[.73,.88],[.856,1.154],[.82,1.154],[.7,.954],[.1,.89]].map(([e,t])=>new J(e,t)),64)),s.add(n.gold,new co(.842,.016,8,72).rotateX(Math.PI/2).translate(0,1.15,0)),s.flush();let c=new X(new Li(.804,72).rotateX(-Math.PI/2),new yo({uniforms:{t},vertexShader:`varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform float t;void main(){
      float r=length(p);
      float wave=sin(38.*r-5.*t)*exp(-r*2.);
      vec3 c=mix(vec3(.052,.17,.252),vec3(.614,.795,.88),.46+wave*.34-p.y*.5);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));c.position.y=1.107,o.add(c);let l=new X(new so(.046,20,14),new xo({color:0x9fc6d8,roughness:.09}));return e.add(l),e=>{r.position.set(.19,2.023+.044*Math.sin(e),0),r.rotation.z=1.173+.095*Math.cos(e);let t=e*.74%1,n=r.rotation.z,i=r.position.x-.255*Math.cos(n)-.155*Math.sin(n),a=r.position.y-.255*Math.sin(n)+.155*Math.cos(n);l.position.set(i,q.lerp(a,1.11,t*t),.016),l.scale.setScalar(Math.min(.95,5*t,7-7*t)),l.scale.y*=1.26+t}}function ph(e,t){let n=Om(e);n.rod(t.gold,[-1.58,3.19,0],[1.58,3.19,0],.052);for(let e of[-1.49,1.49])n.rod(t.ash,[e,.692,0],[e,3.26,0],.039);n.flush();let r=new ro(1.276,2.17,29,30),i=new X(r,qd(.366));i.position.set(0,2.097,.051),e.add(i);let a=r.attributes.position,o=r.attributes.uv;return e=>{for(let t=0;t<a.count;t++){let n=o.getX(t),r=1-o.getY(t);a.setZ(t,.02+r*(.041*Math.sin(n*9.4+r+e*.59)+.123*Math.sin(r+e*.91)))}a.needsUpdate=!0,r.computeVertexNormals()}}function mh(e,t,n,r,i,a){let o=Om(e);o.box(i.ink,0,.351,.061,3.23,.702,1.08,.03),o.box(i.gold,0,.692,.061,3.31,.018,1.104),o.box(i.oak,0,.73,.063,3.35,.061,1.13,.018),o.flush();let s=zm[t];switch(Am(e,[s.title.en,s.title.ja],2.36,.328,`#f5e8cd`).position.set(0,.398,.606),s.id){case`loom`:return uh(e,n,i,a);case`project`:dh(e,n,i,a);return;case`london`:return fh(e,r,i);case`mark`:return ph(e,i)}}var hh=`
  varying vec3 p,vEye;
  varying vec2 st;
  void main(){
    p=position;st=uv;
    vEye=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix)-p;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`;function gh(e){let t=Qm[e];return new yo({vertexShader:hh,fragmentShader:Fp+`
    varying vec3 p,vEye;
    uniform float stepSize,first,end;uniform sampler2D stoneMap;
    float line(float x,float w) {
      float aa=min(w*2.,fwidth(x));
      return 1.-smoothstep(w-aa,w+aa,abs(x));
    }
    void main(){
      float z=-p.z;
      float x=p.x;
      float side=abs(x);
      float slot=mod(z-first,stepSize)-stepSize*.5;
      float d=abs(slot);
      float rim=max(side-2.,0.);
      vec4 pores=texture2D(stoneMap,p.xz*.39);
      vec4 aggregate=texture2D(stoneMap,p.xz*1.041);
      vec2 tilt=pores.rg+aggregate.rg-1.;
      vec3 surface=normalize(vec3(tilt.x,.87,tilt.y));
      vec3 eye=normalize(vEye);

      vec2 photo=vec2(x,z);
      float fleck=fract(52.982*fract(dot(floor(600.*photo),vec2(.06711,.00584))))-.5;
      float stripe=mod(z-first+x*.33+.76,stepSize);
      float arch=1.-smoothstep(.0,.24,abs(stripe-stepSize*.5)-stepSize*.379);
      float sky=smoothstep(-3.65,4.,x);
      float open=.82+.18*cos(z*2.63-.89*x);
      float atEnd=1.-smoothstep(.0,1.79,end-z);
      vec2 shadow=max(vec2(0.),vec2(2.634-side,d-1.21));
      float occlusion=(1.-.39*exp(-2.43*length(shadow))-.43*exp(-12.*length(shadow)));
      vec2 endWall=max(vec2(0.),vec2(side-1.21,end-z-1.43));
      occlusion*=1.-.59*exp(-4.6*length(endWall));
      vec3 c;
      #ifdef HISTORY
        c=mix(vec3(.032,.041,.059),vec3(.178,.207,.236),sky);
        c+=vec3(.437,.391,.298)*arch*open*smoothstep(-3.1,1.4,x);
        c+=vec3(.013,.021,.032)*sin(7.*stripe)*sky;
        occlusion=mix(occlusion,1.,step(.0,x));
      #else
        c=vec3(.203,.192,.162)*(.62+.38*(1.-smoothstep(.0,2.83,side)));
        float opening=abs(x-.826-.264*sin(z*.4));
        c+=vec3(.493,.401,.31)*arch*open*(1.-smoothstep(.32,1.14,opening));
      #endif
      float joint=abs(mod(z-first,stepSize*.5)-stepSize*.25);
      float across=abs(mod(x+1.82,1.82)-.91);
      c*=1.-.13*max(line(joint,.003),line(across,.003));
      vec3 skyward=normalize(vec3(-x,4.89,-.21));
      c*=.58+.54*pores.b+.29*aggregate.b+.06*fleck;
      c+=vec3(.731,.811,.923)*.59*highlight(surface,eye,skyward,pores.a,.038);
      c*=occlusion*(1.-.08*rim-.1*atEnd);
      vec3 edge=vec3(.82,.63,.336);
      c=mix(c,edge,.61*line(side-1.22,.007));
      c=min(vec3(.75),c)+.25*(1.-exp(-4.*max(vec3(0.),c-.75)));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`,defines:{[e.toUpperCase()]:1},uniforms:{stoneMap:{value:Pp(`concrete`)},first:{value:Xm.end+1.36},end:{value:t.end},stepSize:{value:t.step}}})}function _h(e,t,n){let r=Om(t),{box:i,rod:a}=r,o=Xm.width/2,s=Xm.front,c=e===`history`?n.basalt:n.oak,l=4.21;for(let e of[-1,1]){i(n.ivory,e*2.65,2.52,-s,1.65,5.04,.582,.031),i(c,e*(o+.046),l/2,-s+.005,.112,l,.71,.012),i(n.gold,e*(o+.124),l/2,-s+.302,.017,l,.019);let t=Xm.end-s,r=e*1.864;i(n.ash,r,.974,-s-t*.5,.094,.067,t,.022),i(n.bronze,r,.922,-s-t*.5,.043,.047,t);let u=e=>[r,3.76-5.64*e*(1-e),-s-t*e];for(let e=0;e<28;e++){let i=e/28;a(n.bronze,u(i),u((e+1)/28),.013,8),e%2==0&&a(n.gold,[r,.945,-s-t*i],u(i),.006,6),e%4==0&&a(n.bronze,[r,.018,-s-t*i],[r,.971,-s-t*i],.016,8)}}i(n.ivory,0,4.649,-s,6.94,.88,.582,.018),i(c,0,l,-s,3.873,.13,.71,.012),i(n.white,0,4.15,-s+.012,3.634,.021,.047);for(let e=0;e<23;e++){let t=(Xm.end-16.04)/23;i(e%4==0?n.ash:n.oak,0,-.074,-16.04-t*(e+.5),3.84,.16,t-.004,.006)}i(n.bronze,0,-.192,-18.62,3.65,.174,5.2),r.flush(),Am(t,[e===`history`?`Brand history`:`Towel makers`,e===`history`?`今治タオルの歴史`:`タオルメーカー`],4.29,.726,`#fff1d7`).position.set(0,4.683,-s+.294);let u=Nm(t,0,2.56,-s+.316,6.83,5.12),d=Nm(t,0,2.16,-s-.318,3.66,4.31),f=Am(t,[`Art gallery`,Pm.art.ja],3.46,.621,`#fff1d7`);return f.rotation.y=Math.PI,f.position.set(0,4.67,-s-.294),{entrance:u,reverse:d}}function vh(e,t,n){let{half:r,step:i,bays:a,end:o}=Qm[e],s=o-Xm.end,c=-(Xm.end+o)/2,l=e===`history`,u=l?5.41:5.04,d=l?n.basalt:n.oak,f=Om(t),{box:p}=f;p(n.ivory,0,-.184,c,r*2,.351,s);let m=new ro(2*r,s).rotateX(-Math.PI/2).translate(0,0,c);t.add(new X(m,gh(e)));for(let e of[-1,1]){let t=r*e;p(d,t,u*.5,-Xm.end,.25,u,.28),p(d,t,u-.13,c,.274,.29,s),p(d,t*.618,u,c,r*.809,.173,s),p(n.white,t*.215,u+.25,c,r*.098,.19,s),p(n.ivory,e*2.98,u*.5,-Xm.end,2.15,u,.18),p(d,e*1.916,u*.5,-Xm.end,.146,u,.31),p(d,t,u*.5,-o,.326,u,.28),p(d,t,1.003,c,.142,.087,s),p(n.gold,t,.944,c,.044,.033,s);for(let o=0;o<=a;o++){let a=-Xm.end-1.36-i*o;if(p(d,t,u*.5,a,.18,u,.169),e<0||!l)for(let t=-2;t<=2;t++)p(n.ash,e*(r-.065),2.24,a+t*.117,.104,4.48,.049);e===1&&p(d,0,u-.147,a,r*2,.264,.146)}}p(d,0,u-.19,-Xm.end,2*r,.39,.34),p(d,0,u-.19,-o,2*r,.39,.34),p(l?n.basalt:n.ivory,0,2.12,-o,r*1.297,4.24,.156),l&&(p(n.basalt,-r,2.265,c,.17,4.53,s),p(n.gold,-r+.112,4.48,c,.064,.023,s)),f.flush()}function yh(e){return new yo({defines:{[e.toUpperCase()]:1},vertexShader:hh,uniforms:{stoneMap:{value:Pp(`concrete`)}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D stoneMap;
      void main(){
        vec4 plaster=texture2D(stoneMap,st*vec2(2.,2.78));
        float y=st.y;
        float x=st.x-.5;
        float border=1.-smoothstep(.33,.53,abs(x));
        vec3 colour;
        #ifdef MAKERS
          vec2 d=max(abs(vec2(x+.028,y-.459))-vec2(.204,.185),vec2(0.));
          float shade=1.-.53*exp(-8.*length(d));
          colour=mix(vec3(.117,.101,.08),vec3(.581,.523,.429),border);
          colour*=shade*(.67+.33*smoothstep(.0,.27,y));
          colour*=.47+.56*smoothstep(.27,.93,y);
          colour+=vec3(.184,.159,.125)*exp(-abs(y-.967)*15.);
        #else
          float glow=exp(-4.*x*x-3.8*(y-.46)*(y-.46));
          colour=vec3(.018,.039,.054)+glow*vec3(.119,.147,.172);
          colour+=vec3(.19,.181,.132)*exp(-abs(y-.99)*25.);
        #endif
        colour*=.659+.624*plaster.b+.097*(plaster.g-.5);
        gl_FragColor=vec4(colour,1.);
        #include <colorspace_fragment>
      }`})}function bh(e,t,n,r){let i=km(),a=new Map,o=Hm.map(o=>{let s=new wn;s.rotation.y=Gm(o),e.add(s);let{entrance:c,reverse:l}=_h(o,s,i);a.set(c,o),a.set(l,`art`),vh(o,s,i);let u=yh(o),d=new yo({transparent:!0,depthWrite:!1,vertexShader:hh,uniforms:{foot:{value:o===`makers`?new J(.361,.248):new J(.371,.299)}},fragmentShader:`varying vec2 st;uniform vec2 foot;void main(){
        float d=length(max(abs(st-.5)-foot,vec2(0.)));
        float amount=.55*exp(-55.*d)+.31*exp(-19.*d);
        gl_FragColor=vec4(.004,.002,.001,amount);
      }`});return{root:s,details:Bm[o].map((e,c)=>{let{x:l,s:f,angle:p}=nh(o,c),m=new wn;m.position.set(l,0,-f),m.rotation.y=p,s.add(m);let h=o===`makers`,g=h?2.64:4.15;jm(m,0,2.058,-.571,g,4.116,u);let _=jm(m,0,.0025,.077,h?3.06:4.34,1.81,d);_.rotation.x=-Math.PI/2,Am(m,[h?String(c+1).padStart(2,`0`):zm[c].year],1.63,h?.263:.392,h?`#211b13`:`#f8e8c8`,384).position.set(0,h?3.481:3.642,-.564);let v=Nm(m,0,1.999,.618,g,4.05);a.set(v,{section:o,index:c});let y=Km(o,f,l),b=[],x;return h?b=ch(m,c,t,n,i,r)??[]:x=mh(m,c,t,n,i,r),m.traverse(e=>{e instanceof X&&e.visible&&!e.material.transparent&&!b.includes(e)&&(e.castShadow=!0,e.receiveShadow=!0)}),{point:y,group:m,layers:b,animate:x}}),centre:Km(o,Xm.end+8)}}),s=new Yt,c=new xi,l=new wr;return{portals:a,prepare(e,t){c.setFromProjectionMatrix(s.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let{root:n,centre:i,details:a}of o)if(n.visible=c.intersectsSphere(l.set(i,16.7)),n.visible)for(let{point:n,group:i,layers:o,animate:s}of a){if(i.visible=c.intersectsSphere(l.set(n,3.86)),!i.visible)continue;let a=e.position.distanceToSquared(n)<(r?26:64);for(let e of o)e.visible=a;s?.(t)}}}}var xh=`
  varying vec2 st;
  uniform float t;
  uniform float aspect;
  const float tau = 6.2831853;
  float grain(vec2 p){
    vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    a+=dot(a,a.yxz+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(grain(i),grain(i+vec2(1.,0.)),f.x),
               mix(grain(i+vec2(0.,1.)),grain(i+1.),f.x),f.y);
  }
  float stroke(float d,float w){
    float px=max(.0001,fwidth(d)*.63);
    return 1.-smoothstep(w-px,w+px,abs(d));
  }
  float ink(float x,float coverage){
    float delta=min(1.,fwidth(x));
    float w=.5*coverage;
    float s=abs(fract(x)-.5);
    return mix(1.-smoothstep(w-.52*delta,w+.52*delta,s),coverage,smoothstep(.35,.97,delta));
  }
  float disc(vec2 p,float r){return stroke(length(p),r);}
`,Sh={sea:`
  float crags(float x,float i){
    float h=noise(vec2(x*7.,i))+.38*noise(vec2(x*17.,i))+.185*noise(vec2(x*35.,i));
    h+=.078*noise(vec2(x*82.,i))+.04*noise(vec2(x*198.,i))+.025*noise(vec2(x*445.,i));
    return h*.56;
  }
  vec3 printColour(vec2 uv){
    float x=uv.x,y=uv.y;
    vec2 p=uv*vec2(aspect,1.);
    vec2 sun=vec2(.655*aspect,.672);
    vec3 deep=vec3(.065,.176,.272),haze=vec3(1.,.901,.758);
    vec3 c=mix(haze,vec3(.38,.607,.702),smoothstep(.432,1.064,y));
    float fog=noise(uv*vec2(4.,22.)+t*.009)+.33*noise(uv*vec2(12.,68.));
    c+=.127*(fog-.54)+vec3(.232,.116,.048)*exp(-length(p-sun)*4.3);
    c=mix(c,vec3(1.,.983,.832),disc(p-sun,.047));
    float dist=max(0.,.39-y);
    // At the entry these ripples can be five times finer than a pixel.
    // Retain the broad moving reflection as the small glints fall below
    // the pixel footprint, before temporal sampling sees them as flashes.
    float dy=fwidth(y);
    float swell=noise(uv*vec2(15.,56.)+vec2(-t*.144,t*.09))-.5;
    float wave=noise(uv*vec2(48.,328.)+vec2(-t*.27,t*.18))-.5;
    float fine=noise(uv*vec2(31.,716.)+vec2(.0,t*.41))-.5;
    float glint=.5+mix(wave,.66*swell,smoothstep(.47,2.12,328.*dy));
    float rip=mix(fine,.32*wave,smoothstep(.54,1.94,716.*dy))*(1.-smoothstep(.92,2.7,328.*dy));
    float chop=(glint-.5)*.067+rip*.047;
    vec3 water=mix(vec3(.815,.828,.78),vec3(.115,.337,.43),pow(dist/.39,.65));
    water+=vec3(.23,.183,.095)*exp(-abs(p.x-sun.x+chop)*5.)+.056*rip;
    c=mix(c,water,1.-smoothstep(.386,.391,y));
    for(int i=0;i<7;i++){
      float j=float(i),base=.391-.0043*j*j;
      float side=mod(j,2.)<.5 ? x:1.-x;
      float cut=1.47-.156*j+.057*sin(j*6.7);
      float edge=1.-smoothstep(cut-.217,cut,side);
      float h=crags(x+j*.5,j+3.)*(.244+.015*j)*edge;
      float a= y-base;
      float k=stroke(a-h*.5,h*.5)*smoothstep(.001,.006,h);
      vec3 ridge=mix(vec3(.711,.755,.741),deep,pow(j/6.,.87));
      ridge+=vec3(.102,.093,.057)*smoothstep(.0,.12,base+h-y)*(.95-.1*j);
      c=mix(c,ridge,k);
      float reflectY=base-y+dist*chop;
      float refl=smoothstep(.0,.007,base-y)*(1.-smoothstep(h*.5,h+.01,reflectY))*edge;
      c=mix(c,ridge,.47*refl);
    }
    float path=exp(-abs(p.x-sun.x+chop*2.)*21.);
    c+=vec3(1.,.774,.451)*smoothstep(.37,.74,glint+rip*.31)*path*.82*smoothstep(.02,.08,dist);
    // A little ferry with a wake trailing towards shore.
    vec2 b=p-vec2(.75+.136*sin(t*.13),.193);
    float wake=stroke(b.y+.003+.052*abs(b.x),.0012)*(1.-smoothstep(.081,.28,-b.x))*step(b.x,.0);
    c=mix(c,vec3(.892,.96,.981),wake*.76);
    c=mix(c,deep,stroke(b.y,.0041)*stroke(b.x,.037+b.y*.45));
    c=mix(c,vec3(.974,.947,.841),stroke(b.y-.007,.004)*stroke(b.x-.002,.023));
    c=mix(c,deep,stroke(b.y-.019,.008)*stroke(b.x+.006,.00145));
    for(int i=0;i<5;i++){
      float j=float(i);
      vec2 q=p-vec2(.424+.041*j+.044*sin(.25*t),.734+.021*sin(j*2.)+.011*j+.006*cos(t*.63+j));
      c=mix(c,deep,.84*stroke(q.y-.004*sin(abs(q.x)*179.),.00099)*stroke(q.x,.012-.00095*j));
    }
    return c;
  }
`,twist:`
  vec3 printColour(vec2 uv){
    vec2 p=uv-.5;
    float r=length(p),a=atan(p.y,p.x);
    vec3 deep=vec3(.041,.087,.153);
    vec3 c=deep+vec3(.065,.139,.176)*smoothstep(.16,.58,r);
    for(int i=0;i<9;i++){
      float j=float(i);
      float b=a+.184*j+.14*sin(t*.343)+.044*sin(t*.21+j);
      float w=3.*b+.73*sin(2.*a-t*.19)+.72*j;
      float radius=.254+.086*cos(w)+.032*sin(4.*b+j*.76)+.016*cos(9.*b);
      float wide=.013+.069*pow(.52+.48*cos(w-1.41),2.);
      float v=(r-radius)/wide;
      float d=v*.5+.5;
      float twist=sin(w+.84*v-1.3);
      float filaments=ink(34.*d+.18*sin(63.*v+a*4.),.47);
      float sheen=.69+.18*cos(w+v*1.8)+.13*cos(5.*a-2.*v);
      vec3 pearl=mix(vec3(.28,.44,.532),vec3(1.,.993,.933),sheen);
      float a1=stroke(v,1.)*(.186+.761*filaments+.08*ink(114.*d,.6));
      c*=1.-.26*exp(-abs(v+1.)*1.6);
      c=mix(c,pearl,a1);
      c+=vec3(.225,.239,.25)*stroke(abs(v)-1.,.006)*(.6+.4*twist);
    }
    return c;
  }
`,paper:`
  // An over-under paper weave. The bands bend as a single sheet, but
  // the occlusion, ribs and slightly torn edges follow each strip.
  vec3 printColour(vec2 uv) {
    vec2 p=uv-.5;
    float phase=t*.22;
    float a=.55+.95*cos(5.*p.y+.53*sin(phase)+1.8*p.x);
    vec2 q=mat2(.7071,.7071,-.7071,.7071)*p;
    q+=vec2(.143*sin(6.*q.y+.33*sin(phase)),.086*cos(9.*q.x+.28*sin(phase+.3)));
    q*=15.;
    vec2 cell=floor(q);
    vec2 d=fract(q)-.5;
    float lift=mod(cell.x+cell.y,2.);
    vec2 s=mix(d,d.yx,lift);
    vec3 inkBlue=vec3(.073,.178,.239);
    vec3 white=vec3(.965,.912,.816);
    vec3 indigo=vec3(.101,.296,.357);
    vec3 base=vec3(.737,.659,.529);
    vec3 x=mix(white,inkBlue,step(0.,sin(cell.x*.485+.47)));
    vec3 y=mix(white,indigo,step(.04,cos(cell.y*.492+.4)));
    y=mix(y,vec3(.754,.245,.125),step(abs(cell.y-4.),.25));
    vec3 top=mix(x,y,lift),under=mix(y,x,lift);
    float height=cos(2.95*s.y);
    float rough=noise(q*vec2(8.,61.))*.008;
    float edge=stroke(s.x,.468+rough);
    float crease=pow(abs(s.y)*2.,3.);
    float dent=pow(abs(s.x)*2.,5.);
    float thread=ink(23.*s.x+.3*sin(s.y*6.),.32);
    top*=.973-.087*dent+.048*thread-.32*crease+.091*sin(s.y*4.);
    under*=.61+.17*height;
    vec3 c=mix(under,top,edge);
    c=mix(base*.34,c,max(edge,stroke(s.y,.467)));
    c+=.046*(noise(q*18.)-.5)+.067*stroke(s.x+.45,.012);
    c*=.86+.142*cos(4.*p.x-2.*p.y+a);
    return c;
  }
`,gauze:`
  vec3 printColour(vec2 uv){
    vec2 p=(uv-.5)*vec2(aspect,1.);
    float f=t*.31;
    vec3 scarlet=vec3(.796,.137,.102);
    float r=length(p-vec2(.146,.098));
    vec3 c=mix(vec3(.95,.898,.797),vec3(1.,.968,.898),uv.y);
    c=mix(c,scarlet+vec3(.128,.12,.024)*uv.y,stroke(r,.242));
    for(int i=0;i<4;i++){
      float j=float(i),k=sin(f+j*1.54);
      float x=p.x+.038*k;
      float fold=sin(x*(4.+.46*j)+j*1.6+.35*k);
      float y=p.y+.024+j*.065+.103*fold+.061*sin(x*7.-.37*j+.24*k)+.044*k;
      float edge=.076+.021*sin(8.*x+2.*j);
      float fall=smoothstep(-.52,.18,y);
      float v=(y-edge)*(.957+.397*fold*fall);
      float u=x*.855+v*(.05+.07*cos(j+1.));
      float ply=ink(v*(207.+3.*j),.44);
      float warp=ink((u+.011*sin(v*12.+j))*250.,.33);
      float weight=1.-(1.-ply)*(1.-warp);
      vec3 cloth=mix(vec3(.945,.83,.678),vec3(1.,.968,.891),.58+.36*fold);
      if(i==1)cloth=vec3(.825,.319,.174);
      if(i==2)cloth=vec3(.491,.213,.199);
      if(i==3)cloth=mix(vec3(.11,.173,.222),vec3(.178,.269,.344),uv.y);
      float thread=.12+.78*weight+.06*cos(76.*v+3.*j);
      c=mix(c,cloth,(1.-smoothstep(-.002,.002,v))*thread);
      c=mix(c,cloth,stroke(v,.0013)*.9);
    }
    return c;
  }
`};function Ch(e,t){let n=new ro(e.width,e.height);if(`src`in e.media){let t=new Xo().load(e.media.src);return t.anisotropy=4,t.colorSpace=Pe,new X(n,new Jr({map:t}))}return new X(n,new yo({uniforms:{t,aspect:{value:e.width/e.height}},vertexShader:`
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:xh+Sh[e.media.study]+`
      void main(){
        vec3 c=printColour(st);
        float tooth=grain(floor(st*vec2(aspect,1.)*1350.))-.5;
        c+=.049*tooth*(1.-smoothstep(.00075,.003,fwidth(st.y)));
        c*=.976+.015*ink(st.y*632.,.48);
        gl_FragColor=sRGBTransferEOTF(vec4(clamp(c,0.,1.),1.));
        #include <colorspace_fragment>
      }`}))}function wh(e,t,n){let r=new us,i=new J,a=new Kt(1,1,{minFilter:u,generateMipmaps:!0}),o=new yo({uniforms:{t:e,skylight:{value:n},reflection:{value:a.texture}},vertexShader:`
      varying vec3 world;
      varying vec4 clip;
      void main(){
        world=position;
        gl_Position=clip=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:_f+Fp+`
      varying vec3 world;
      varying vec4 clip;
      uniform sampler2D reflection;
      uniform float t;
      float hash21(vec2 p){
        vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),f.x),
                   mix(hash21(i+vec2(0.,1.)),hash21(i+1.),f.x),f.y);
      }
      float arc(float d,float width,float aa){
        return 1.-smoothstep(width-aa,width+aa,abs(d));
      }
      void main(){
        vec2 p=world.xz;
        float r=length(p);
        vec2 st=clip.xy/clip.w*vec2(.5,-.5)+.5;
        vec3 eye=normalize(cameraPosition-world);
        float grazing=pow(1.-clamp(eye.y,0.,1.),4.);
        float aa=max(.001,fwidth(r)*.6);
        float lip=r-${$d};
        float direct=illumination(world,2.52);
        vec3 sun=normalize(vec3(-slope.x,1.,-slope.y));
        vec3 toSky=normalize(vec3(-p.x,roof,-p.y));
        vec3 result;
        if(lip<.0){
          vec2 wind=vec2(noise(p*2.17+t*.116),noise(p*vec2(2.1,3.42)-t*.14))-.5;
          float wave=sin(14.*r-3.32*t+.35*wind.x)+.32*sin(28.*r-6.41*t-.25*wind.y);

          float ring=fract(r*.28-.172*t+.15);
          float swell=exp(-ring*5.)*wave*smoothstep(0.,.12,ring);
          vec2 ripple=vec2(noise(p*7.8+t*.18),noise(p*vec2(14.,8.)-t*.29))-.5;
          vec2 gradient=.024*wind+.014*ripple+(.011*swell+.0027*wave)*p/max(.001,r);
          vec3 water=normalize(vec3(gradient.x,1.,gradient.y));
          vec3 front=normalize(vec3(-eye.x,0.,-eye.z)+vec3(.0001));
          vec2 bend=vec2(dot(gradient,vec2(-front.z,front.x)),dot(gradient,front.xz))*1.36;
          vec3 reflected=textureLod(reflection,clamp(st+bend,.002,.998),.49).rgb;
          vec3 bed=mix(vec3(.011,.062,.087),vec3(.079,.218,.271),smoothstep(.1,3.6,r));
          bed*=(.43+.57*smoothstep(-.03,.43,-lip))*(.37+.94*direct);
          vec2 distortion=p*3.42+wind*.34+ripple*.16;
          vec2 crests=abs(vec2(noise(distortion-t*.04),noise(distortion*1.6+t*.07))-.51);
          float caustic=pow(max(0.,1.-min(crests.x,crests.y)*6.1),5.);
          bed+=vec3(.104,.165,.147)*direct*caustic;
          float reflectance=.176+.8*pow(1.-max(0.,dot(water,eye)),3.);
          result=mix(bed,reflected,reflectance);
          result+=vec3(1.,.923,.837)*direct*min(1.42,highlight(water,eye,sun,.118,.022));
          result+=max(.0,swell)*vec3(.03,.067,.08);
          result*=.78+.22*smoothstep(0.,.112,-lip);
        } else {
          vec3 trim=normalize(vec3(p.x/max(r,.01),0.,p.y/max(r,.01))*(lip-.06)*6.9+vec3(.0,1.,.0));
            vec3 glint=reflect(-eye,trim);
            float opening=1.-smoothstep(4.9,7.61,length(p+10.56*glint.xz/max(.001,glint.y)));
            result=vec3(.304,.198,.103)*(.23+direct*.57+.84*opening+grazing*.73);
            result+=vec3(.83,.632,.374)*min(.729,highlight(trim,eye,toSky,.38,.31));
            result*=.89+.11*arc(lip-.073,.019,aa);

          }

        gl_FragColor=vec4(max(result,vec3(.0)),1.);
        #include <colorspace_fragment>
      }
    `}),s=new X(new Li($d+.154,192).rotateX(-Math.PI/2),o);function c(e,n,o){Qu(e,t,i);let c=t?.31:.49;a.setSize(Math.max(1,Math.round(i.x*c)),Math.max(1,Math.round(i.y*c)));let l=o.quaternion;r.quaternion.set(-l.x,l.y,-l.z,l.w),r.position.copy(o.position),r.position.y*=-1,r.projectionMatrix.copy(o.projectionMatrix),r.projectionMatrix.elements[9]*=-1,r.projectionMatrixInverse.copy(r.projectionMatrix).invert();let u=e.getRenderTarget();s.visible=!1,e.setRenderTarget(a),e.render(n,r),e.setRenderTarget(u),s.visible=!0}return{surface:s,reflect:c}}var{sin:Th,cos:Eh}=Math;function Dh(e,t,n,r,i){let a=t-n,o=(t+n)*.5,s=Th(Math.PI*o),c=i*(Th(1.61*r+o*4.3-a*1.62)*.36+Th(.76*r-2.1*o+a)*.64)*s,l=2.72*(o-.5)+.68*Th(5.7*o+r*.4)+.33*c,u=8.7*a+2.2*Th(5.4*o+.5*a)+1.8*c,d=s*(.254*Th(u)+.076*Th(2*u-.5)+.064*Th(21*a+5*o+c)),f=Th(6.283*o)*(.76+.14*Eh(r*.47)),p=a*(2.89-.15*c),m=d+.57*c+s*.31*Th(9.2*o+a*3),h=p*Eh(l)-m*Th(l)+f,g=p*Th(l)+m*Eh(l),_=.186*r+.29,v=.08+.109*(1+Eh(1.08*r))+.055*Th(.76*r)+6.76*o+s*(a*(.53+.23*c)+.12*Th(u)+.22*c);return e.set(h*Eh(_)-g*Th(_),v,g*Eh(_)+h*Th(_))}function Oh(e,t){let n=new wn,r=new ro(1,1,t?56:92,t?56:92),{uv:i,position:a}=r.attributes;a.setUsage(Be),r.boundingSphere=new wr(new Y(0,3.5,0),4.6);let o=t?1:3,s={value:null},c=cp(r,t,e,{kind:`suspended`,width:4.62,height:4.62,skylight:s});n.add(c.mesh);let l=kh(r,s);n.add(l.mesh);for(let t of[-1,1])for(let i=0;i<=o;i++){let a=new yo({side:t>0?0:1,uniforms:{skylight:s,tile:{value:e},layer:{value:i/o},face:{value:t}},vertexShader:`
        varying vec3 p,n;
        varying vec2 st;
        uniform float layer,face;
        void main(){
          st=uv;n=normal;
          float d=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
          p=position+face*n*(.014+layer*.043*smoothstep(.018,.028,d));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        }
      `,fragmentShader:Sf+Fp+`
        uniform sampler2D tile;
        uniform float layer,face;
        varying vec3 p,n;
        varying vec2 st;
        void main(){
          vec4 yarn=texture2D(tile,st*3.74);
          vec4 hair=texture2D(tile,st*13.16);
          vec2 edge=min(st,1.-st);
          float d=min(edge.x,edge.y);
          float band=1.-smoothstep(.019,.022,d);
          float dobby=1.-smoothstep(.009,.012,abs(edge.y-.077));
          float rib=cos(st.x*2360.)*(1.-smoothstep(.0005,.003,fwidth(st.x)));
          float label=step(.0,face)*(1.-smoothstep(.019,.026,abs(st.x-.832)))*(1.-smoothstep(.067,.076,st.y));
          float opacity=yarn.a+.31*(hair.a-.5);
          if(layer!=0. && opacity<.37+.422*abs(layer)+band+label+dobby) discard;
          vec3 normal=normalize(n);
          if(dot(normal,cameraPosition-p)<0.)normal=-normal;
          float rim=1.-abs(dot(normal,normalize(cameraPosition-p)));
          vec2 pile=smoothstep(.021,.035,d)*(.216*(yarn.rg-.5)+.126*(hair.rg-.5));
          vec3 nap=mappedNormal(p,normal,st,pile);
          vec3 c=cottonSky(p,nap);
          float thread=(yarn.g-yarn.r+.52*(hair.g-hair.r))*(1.-band*.75);
          float seam=1.-smoothstep(.0001,.0026,abs(d-.015));
          float selvedge=1.-smoothstep(.0003,.00194,abs(abs(edge.y-.077)-.0114));
          c*=1.-band*(.093+.058*rib)-.164*seam-.198*label-dobby*(.078+.066*rib)-.13*selvedge;
          c+=.081*thread+.092*pow(max(0.,rim),3.)+.031*abs(layer);

          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }
      `});n.add(new X(r,a))}let u=new ro(1,1,8,12),d=new X(u,qd(.366));d.frustumCulled=!1,n.add(d);let f=new Y,p=new Y;function m(e,t,n){for(let n=0;n<a.count;n++)Dh(f,i.getX(n),i.getY(n),e,t),a.setXYZ(n,f.x,f.y,f.z);a.needsUpdate=!0,r.computeVertexNormals(),l.update(),c.update(n);let{uv:o,position:s}=u.attributes;for(let e=0;e<s.count;e++){let t=.832+(o.getX(e)-.5)*.032,n=.009+o.getY(e)*.0544;Ud(r,t,1-n,f,p),f.addScaledVector(p,.039+.014*Th(o.getY(e)*Math.PI)),s.setXYZ(e,f.x,f.y,f.z)}s.needsUpdate=!0,u.computeVertexNormals()}let h=new X(r,new Jr({side:2}));return{group:n,nap:c.mesh,surface:h,skylight:s,update:m}}function kh(e,t){let n=e.parameters.widthSegments,r=4*n,i=new ro(1,1,r,6),a=i.attributes.position,{position:o,normal:s}=e.attributes,c=new X(i,new yo({side:2,uniforms:{skylight:t},vertexShader:`
      varying vec3 p,n;
      void main(){
        p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:Sf+`
      varying vec3 p,n;
      void main(){
        gl_FragColor=vec4(.902*cottonSky(p,normalize(n)),1.);
        #include <colorspace_fragment>
      }`}));c.frustumCulled=!1;let l=new Y,u=new Y,d=new Y;function f(e){let t=e%n;switch(Math.floor(e/n)){case 0:return t;case 1:return n+(n+1)*t;case 2:return(n+1)*(n+1)-1-t;default:return(n-t)*(n+1)}}function p(){for(let e=0;e<=r;e++){let t=f(e%r);l.fromBufferAttribute(o,t),u.fromBufferAttribute(s,t),d.fromBufferAttribute(o,f((e+1)%r)).sub(l).normalize(),d.crossVectors(u,d);for(let t=0;t<=6;t++){let n=Math.PI*t/6,i=.014*Eh(n),o=.014*Th(n);a.setXYZ(e+t*(r+1),l.x+u.x*i+d.x*o,l.y+u.y*i+d.y*o,l.z+u.z*i+d.z*o)}}a.needsUpdate=!0,i.computeVertexNormals()}return{mesh:c,update:p}}var Ah=Math.PI*2,jh=`
  varying vec3 p,n;
  varying vec2 st;
  void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    n=mat3(modelMatrix)*normal;
    st=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }
`,Mh=Fp+hf+gf+`
  varying vec3 p,n;
  varying vec2 st;
  uniform sampler2D pile,stoneMap,oakMap;
  uniform float t;
  vec3 shoulder(vec3 c){
    return min(c,vec3(.73))+.27*(1.-exp(-max(vec3(0.),c-.73)/.27));
  }
  void main(){
    vec3 N=normalize(n);
    float y=p.y;
    float r=length(p.xz);
    float a=atan(p.x,p.z);
    float foot=.62+.27*smoothstep(.0,.23,y)+.11*smoothstep(.0,1.12,y);
    float sun=max(0.,dot(N,normalize(vec3(-.415,.882,.218))));
    float sky=max(0.,dot(N,normalize(vec3(-p.x,y-8.7,-p.z))));
    vec3 c=vec3(.7,.683,.643);
    #ifdef CEILING
      vec2 grainUV=vec2(r*.527,fract(a/6.283185)*114.);
      vec4 oak=texture2D(oakMap,grainUV);
      vec3 eye=normalize(cameraPosition-p);
      vec3 varnish=mappedNormal(p,vec3(0.,-1.,0.),grainUV,(oak.rg-.5)*.37);
      float edge=r-5.46;
      float ribs=abs(fract(a*30.55775)-.5);
      float aa=min(.49,fwidth(a)*18.);
      float detail=smoothstep(.018-aa,.064+aa,ribs);
      float wells=smoothstep(.48,.51,edge)*(1.-smoothstep(8.64,8.73,edge));
      vec3 cedar=vec3(.364,.186,.089)*(.955+.072*sin(r*92.+8.*sin(r*2.+a*42.))+.11*cos(192.*a));
      cedar*=(.24+.76*detail)*(.61+.81*oak.b);
      float sheen=highlight(varnish,eye,normalize(vec3(-p.x,-1.34,-p.z)),oak.a,.045);
      // Sky bounce on the underside of the cedar ring falls away
      // rapidly as it recedes from either opening.
      vec3 bounce=vec3(.67,.694,.718)*(.86+.29*smoothstep(3.,11.,edge));
      bounce+=vec3(.69,.67,.596)*exp(-1.24*edge);
      vec3 whiteOak=mix(vec3(.644,.5,.366),cedar,.48)*(.868+.271*detail);
      c=mix(vec3(.926,.91,.864),whiteOak,wells)*bounce+vec3(.396,.33,.283)*sheen;
      c*=1.-.27*exp(-abs(edge-.51)*33.);
      c+=vec3(.25,.246,.227)*smoothstep(6.6,10.3,edge)*detail;
    #endif
    #ifdef OCULUS
      c=mix(vec3(.595,.626,.67),vec3(.831,.889,.929),smoothstep(8.84,10.46,y));
      float sunlit=smoothstep(-.02,.41,sin(a-.376));
      // The southern wall of the light well receives shadows from the
      // crossbars and a little occlusion along the mounting ring.
      float bar=skylightBars(atRoof(p),.028+.048*(roof-y));
      sunlit*=.32+.68*bar;
      c*=.71+.29*smoothstep(.02,.21,roof-y);
      vec2 uv=vec2(a*3.6,y*.64);
      vec4 lime=texture2D(stoneMap,uv);
      vec3 Ln=mappedNormal(p,N,uv,(lime.rg-.5)*.51);
      c*=.826+.34*lime.b;
      c+=vec3(.083,.104,.135)*highlight(Ln,normalize(cameraPosition-p),normalize(vec3(-.3,1.,.13)),lime.a,.044);
      c+=vec3(1.06,.917,.68)*sunlit*smoothstep(8.74,10.29,y);
    #endif
    #ifdef WOOD
      vec2 uv=vec2(.39*(p.x+p.z),.69*y);
      vec4 grainMap=texture2D(oakMap,uv);
      vec3 cut=mappedNormal(p,N,uv,(grainMap.rg-.5)*.72);
      float u=p.x+p.z*1.44+.26*p.y;
      float grain=.038*sin(37.*u+1.42*sin(14.*p.y+u));
      c=vec3(.531,.358,.211)*(.692+.177*sky+.413*sun+grain)*(.53+.893*grainMap.b);
      c+=vec3(.51,.363,.22)*highlight(cut,normalize(cameraPosition-p),normalize(vec3(-p.x,9.-y,-p.z)),.407,.137);
    #endif
    #ifdef BACK
      vec2 uv=vec2(.71*(p.x+p.z),.71*y);
      vec4 towel=texture2D(pile,uv);
      c=vec3(.612,.6,.586)*foot*(.92+.16*towel.g);
    #endif
    #ifdef SHADE
      vec2 uv=vec2(a*9.,y*.54);
      vec4 lime=texture2D(stoneMap,uv);
      vec3 Ln=mappedNormal(p,N,uv,(lime.rg-.5)*.32);
      c=vec3(.69,.675,.639)*(.78+.43*lime.b)*foot;
      c+=vec3(.224,.232,.237)*smoothstep(16.31,16.96,r);
      c+=vec3(.068,.072,.083)*max(0.,dot(Ln,normalize(vec3(-p.x,8.7-y,-p.z))));
    #endif
    float alpha=1.;
    #ifdef REVEAL
      float recess=1.-smoothstep(1.44,2.65,abs(p.x));
      c=(vec3(.612,.578,.525)+vec3(.391,.367,.319)*exp(-1.16*abs(abs(p.x)-1.45)-.44*max(0.,y-4.26)))*foot;
      c*=1.-.13*exp(-abs(4.7-y)*7.);
      vec4 reveal=texture2D(stoneMap,p.xy*.373);
      c*=.78+.44*reveal.b;
    #endif
    #ifdef GAUZE
      // The sky remains visible through one thickness of cotton. At a
      // grazing angle more threads overlap, especially at a doubled hem.
      float incidence=abs(dot(N,normalize(cameraPosition-p)));
      float density=.279/max(.27,incidence);
      vec2 edge=min(st,1.-st);
      float hem=1.-smoothstep(.006,.007,edge.x);
      hem+=1.-smoothstep(.013,.014,edge.y);
      vec2 strands=st*vec2(624.,1116.);
      vec2 mesh=cos(6.283185*strands)*(1.-smoothstep(vec2(.16),vec2(.53),fwidth(strands)));
      float yarn=.016*(mesh.x+mesh.y);
      float scatter=.035*abs(dot(N,normalize(vec3(-.51,.14,.81))));
      float footlight=exp(-y*1.14)*(.23+.77*pow(abs(cos(a*8.)),16.));
      float through=exp(-1.34*abs(fract(a*2.546479+.5)-.5)*6.2);
      c=vec3(.75,.754,.73)+vec3(.237,.247,.258)*through+scatter;
      c+=vec3(.137,.193,.265)*footlight;
      c*=.93+.066*smoothstep(.0,.44,y);
      alpha=1.-exp(-(density+.094*hem+yarn));
    #endif
    gl_FragColor=vec4(shoulder(c),alpha);
    #include <colorspace_fragment>
  }
`;function Nh(e,t){let n=new yo({uniforms:{atlas:{value:e},t},side:1,depthWrite:!1,vertexShader:jh,fragmentShader:`
      uniform sampler2D atlas;
      uniform float t;
      varying vec3 p;
      void main(){
        vec3 ray=normalize(p-cameraPosition);
        vec2 uv=vec2(atan(ray.x,ray.z)/6.2831853,asin(ray.y)/3.1415927)+.5;
        vec3 sky=texture2D(atlas,uv+vec2(t*.0007,0.)).rgb;
        float top=smoothstep(.22,.56,ray.y);
        float key=max(0.,dot(normalize(vec3(-.31,1.,.121)),ray));
        sky*=mix(vec3(1.086,1.067,1.042),vec3(1.42,1.35,1.28),top);
        sky+=vec3(.469,.557,.706)*pow(key,8.8)+vec3(2.75,2.39,1.92)*pow(key,102.);
        gl_FragColor=vec4(sky,1.);
        #include <colorspace_fragment>
      }`}),r=new X(new so(92,48,32),n);return r.renderOrder=4,r}function Ph(e,t){let n=[];for(let t=1;t<16;t++){if(hm(t))continue;let r=new ro(1,1,e?68:122,e?18:32),{uv:i,position:a}=r.attributes,o=Ah*t/16;for(let e=0;e<a.count;e++){let n=i.getX(e),r=i.getY(e),s=n*39.4+2.11*Math.sin(12.51*n+.72*t)+.62*Math.sin(6.23*n+r*2+t),c=((1-r)*.28+.71)*(.165*Math.sin(s)+.027*Math.sin(s*2+.56)+.014*Math.cos(s*3+n*4))+.13*Math.exp(-r*r*215)+.109*Math.sin(n*6+r*4.5+t),l=nf-.55-c,u=o+((n-.5)*(5.38+.35*(1-r))+.177*Math.sin(r*4+t))/nf;a.setXYZ(e,Math.sin(u)*l,.006+r*(tf-.009),Math.cos(u)*l)}let s=r.index.array;for(let e=0;e<s.length;e+=3)[s[e],s[e+2]]=[s[e+2],s[e]];r.computeVertexNormals(),n.push(r)}return t.vertexShader=t.vertexShader.replace(`void main()`,`uniform float t; void main()`).replace(`st=uv;`,`
    st=uv;
    float weight=pow(max(0.,1.-uv.y),2.);
    p.xz+=weight*normalize(p.xz)*(.095*sin(p.x*.8+1.22*t+p.z*.42)+.096*sin(p.y+t*.72));`),t.transparent=!0,t.depthWrite=!1,t.forceSinglePass=!0,new X(lp(n),t)}function Fh(e){let t=document.createElement(`canvas`);t.width=640,t.height=220;let n=t.getContext(`2d`);n.fillStyle=`#4d4136`,n.font=`52px Georgia, serif`,n.fillText(String(e+1).padStart(2,`0`),12,64),n.font=`400 34px system-ui`,n.fillText(of[e].work.title.en,12,126),n.font=`400 25px system-ui`,n.fillText(of[e].work.title.ja,12,176);let r=new Mi(t);return r.colorSpace=Pe,r.anisotropy=4,new X(new ro(.634,.218),new Jr({map:r,transparent:!0,depthWrite:!1}))}function Ih(e,t,n){let r=new Nn,i={value:0},a=bh(r,e,i,n),o=Oh(e,n),s=xf(o.surface.geometry,i,n);o.skylight.value=s.light,r.add(s.dust);let c=vm(n),l=wh(i,n,s.light),u=[Tm(r,e,n,c.texture,s.light)],d=new ps(0xffdfb5,1.34),f=new Y(-8.7,19.8,3.6);r.add(d.target),d.position.copy(f),d.castShadow=!0,d.shadow.mapSize.setScalar(n?768:1536),Object.assign(d.shadow.camera,{left:-8,right:8,bottom:-8,top:8,far:42}),d.shadow.bias=-34e-5,d.shadow.radius=3.4,d.shadow.normalBias=.015,d.shadow.autoUpdate=!1,d.shadow.needsUpdate=!0,r.add(l.surface,o.group,Nh(t,i),d,new Qo(0xc8dcff,0xfff3df,.699));function p(t){return new yo({uniforms:{t:i,pile:{value:e},stoneMap:{value:Pp(`concrete`)},oakMap:{value:Pp(`oak`)}},defines:{[t]:1},side:2,vertexShader:jh,fragmentShader:Mh})}let m=p(`WOOD`),h=new io(5.46,nf+.1,256).rotateX(Math.PI/2).translate(0,tf,0),g=[];for(let e=-4;e<4;e++){let t=(e+.5)*pf,n=2*Math.sqrt(5.54**2-t*t);g.push(new Ii(.086,.136,n).translate(t,df-.108,0).rotateY(-mf))}let _=new Ri(5.458,5.458,.185,192,1,!0);_.scale(.992,1,.992).translate(0,df-.093,0),g.push(_,new io(5.413,5.49,192).rotateX(Math.PI/2).translate(0,df-.185,0)),r.add(new X(lp(g),m));let v=new Ri(5.44,5.46,1.71,192,1,!0).translate(0,tf+.855,0);r.add(new X(h,p(`CEILING`)),new X(v,p(`OCULUS`)),Ph(n,p(`GAUZE`)));let y=[],b=Ah/16,x=(e,t,n,r,i)=>{let a=t-e;a>0&&y.push(new Ri(gm.radius,gm.radius,a,10,1,!0,n+r,i-r).translate(0,(e+t)*.5,0))};for(let e=0;e<16;e++){let t=e*b;if(hm(e)){x(5.04,tf+.04,t,-b/2,b/2);continue}let n=gm.width/(2*gm.radius);x(-.03,tf+.04,t,-b/2,-n),x(-.03,tf+.04,t,n,b/2),x(-.03,gm.low,t,-n,n),x(gm.high,tf+.04,t,-n,n);let r=(gm.high+gm.low)*.5,i=.72;for(let e of[-1,1])y.push(new Ii(.087,gm.high-gm.low,i).translate(e*(gm.width*.5+.042),r,gm.radius+i*.5-.012).rotateY(t));for(let e of[gm.low-.038,gm.high+.038])y.push(new Ii(gm.width+.16,.08,i).translate(0,e,gm.radius+i*.5-.012).rotateY(t))}r.add(new X(lp(y),p(`SHADE`)));let S=of.map((t,a)=>{let o=new wn;o.position.set(t.centre.x,0,t.centre.z),o.rotation.y=t.yaw,r.add(o);let{width:l,height:d}=t.work,f=new X(new hp(t.width-.094,t.height-.014,.29,3,.12),p(`BACK`));f.position.set(0,.5*t.height,-.204),u.push(Tm(o,e,n,c.texture,s.light,a));let h=new X(new hp(l+.046,d+.046,.088,2,.011),m);h.position.set(0,t.centre.y,.106);let g=Ch(t.work,i);g.position.set(0,t.centre.y,.152);let _=Fh(a);return _.position.set(l/2+.44,1.32,.136),o.add(f,h,g,_),g}),C=new wn;C.position.z=Q.entry;let w=new X(new Ii(7.94,tf-Gf,.32),p(`REVEAL`));w.position.set(0,(tf+Gf)/2,.161),C.add(w);for(let e of[-1,1]){let t=new X(new Ii(.078,Gf,.21),m);t.position.set(e*(Q.half+.039),Gf/2,-.045);let n=new X(new Ii(2.45,Gf,.32),p(`REVEAL`));n.position.set(e*(Q.half+1.26),Gf/2,.161),C.add(n,t)}let T=Am(C,[`Passage`,`回廊`],3.24,.608,`#4a3d32`);T.rotation.y=Math.PI,T.position.set(0,Gf+.51,-.003),r.add(C);let E=Hf(Gf,n,!0);r.add(E.plane);let D=new Map(a.portals);S.forEach((e,t)=>D.set(e,{section:`art`,index:t})),D.set(E.plane,`hall`);let O=new X(new Li($d,64).rotateX(-Math.PI/2),new Jr);D.set(O,`water`),D.set(o.surface,`water`);let k=[...D.keys()];r.updateMatrixWorld(!0);let A=[],j=new Jn(new Y(-$d,0,-$d),new Y($d,.01,$d)),M=new xi,N=new Yt;return{scene:r,pick:S,gate:E,volume:s,textile:o.group,movingSurface:o.surface,hit(e){return A.length=0,e.intersectObjects(k,!1,A),A.length?D.get(A[0].object)??null:null},prepare(e,t,n,p){i.value=n,c.bake(e,t),a.prepare(t,n),t.position.lengthSq()>256&&(d.target.position.set(Math.round(t.position.x),1.47,Math.round(t.position.z)),d.position.copy(d.target.position).add(f),d.shadow.needsUpdate=!0),M.setFromProjectionMatrix(N.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let m=M.intersectsBox(j);if(o.group.visible=s.inView(t)||m,o.surface.visible=o.group.visible,o.group.visible&&(o.update(n,p,t),s.prepare(e,t)),m){let n=o.nap.visible;o.nap.visible=!1;for(let e of u)e.mirror(!0);l.reflect(e,r,t),o.nap.visible=n;for(let e of u)e.mirror(!1)}for(let e of u)e.update(t)}}}var Lh={type:`change`},Rh={type:`start`},zh={type:`end`},Bh=new qr,Vh=new Br,Hh=Math.cos(70*q.DEG2RAD),Uh=new Y,Wh=2*Math.PI,Gh={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kh=1e-6,qh=class extends Ls{constructor(n,r=null){super(n,r),this.state=Gh.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:e.ROTATE,MIDDLE:e.DOLLY,RIGHT:e.PAN},this.touches={ONE:t.ROTATE,TWO:t.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new Tt,this._lastTargetPosition=new Y,this._quat=new Tt().setFromUnitVectors(n.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Is,this._sphericalDelta=new Is,this._scale=1,this._panOffset=new Y,this._rotateStart=new J,this._rotateEnd=new J,this._rotateDelta=new J,this._panStart=new J,this._panEnd=new J,this._panDelta=new J,this._dollyStart=new J,this._dollyEnd=new J,this._dollyDelta=new J,this._dollyDirection=new Y,this._mouse=new J,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Yh.bind(this),this._onPointerDown=Jh.bind(this),this._onPointerUp=Xh.bind(this),this._onContextMenu=rg.bind(this),this._onMouseWheel=$h.bind(this),this._onKeyDown=eg.bind(this),this._onTouchStart=tg.bind(this),this._onTouchMove=ng.bind(this),this._onMouseDown=Zh.bind(this),this._onMouseMove=Qh.bind(this),this._interceptControlDown=ig.bind(this),this._interceptControlUp=ag.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=Gh.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Lh),this.update(),this.state=Gh.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Uh.copy(t).sub(this.target),Uh.applyQuaternion(this._quat),this._spherical.setFromVector3(Uh),this.autoRotate&&this.state===Gh.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Wh:n>Math.PI&&(n-=Wh),r<-Math.PI?r+=Wh:r>Math.PI&&(r-=Wh),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(Uh.setFromSpherical(this._spherical),Uh.applyQuaternion(this._quatInverse),t.copy(this.target).add(Uh),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=Uh.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new Y(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new Y(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=Uh.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(Bh.origin.copy(this.object.position),Bh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bh.direction))<Hh?this.object.lookAt(this.target):(Vh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bh.intersectPlane(Vh,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>Kh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kh||this._lastTargetPosition.distanceToSquared(this.target)>Kh?(this.dispatchEvent(Lh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?Wh/60/60*this.autoRotateSpeed:Wh/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Uh.setFromMatrixColumn(t,0),Uh.multiplyScalar(-e),this._panOffset.add(Uh)}_panUp(e,t){this.screenSpacePanning===!0?Uh.setFromMatrixColumn(t,1):(Uh.setFromMatrixColumn(t,0),Uh.crossVectors(this.object.up,Uh)),Uh.multiplyScalar(e),this._panOffset.add(Uh)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Uh.copy(r).sub(this.target);let i=Uh.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Wh*this._rotateDelta.x/t.clientHeight),this._rotateUp(Wh*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Wh*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Wh*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Wh*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Wh*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Wh*this._rotateDelta.x/t.clientHeight),this._rotateUp(Wh*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new J,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Jh(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function Yh(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function Xh(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(zh),this.state=Gh.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function Zh(t){let n;switch(t.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=Gh.DOLLY;break;case e.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=Gh.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=Gh.ROTATE}break;case e.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=Gh.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=Gh.PAN}break;default:this.state=Gh.NONE}this.state!==Gh.NONE&&this.dispatchEvent(Rh)}function Qh(e){switch(this.state){case Gh.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Gh.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Gh.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function $h(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===Gh.NONE&&(e.preventDefault(),this.dispatchEvent(Rh),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(zh))}function eg(e){this.enabled!==!1&&this._handleKeyDown(e)}function tg(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case t.ROTATE:if(this.enableRotate===!1){this.state=Gh.NONE;break}this._handleTouchStartRotate(e),this.state=Gh.TOUCH_ROTATE;break;case t.PAN:if(this.enablePan===!1){this.state=Gh.NONE;break}this._handleTouchStartPan(e),this.state=Gh.TOUCH_PAN;break;default:this.state=Gh.NONE}break;case 2:switch(this.touches.TWO){case t.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Gh.TOUCH_DOLLY_PAN;break;case t.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Gh.TOUCH_DOLLY_ROTATE;break;default:this.state=Gh.NONE}break;default:this.state=Gh.NONE}this.state!==Gh.NONE&&this.dispatchEvent(Rh)}function ng(e){switch(this._trackPointer(e),this.state){case Gh.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Gh.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Gh.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Gh.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Gh.NONE}}function rg(e){this.enabled!==!1&&e.preventDefault()}function ig(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function ag(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function og(e,t,n){let r=!1,i=!1,a=!1,o=0,s=0,c=-1/0,l=()=>document.pointerLockElement===e;function u(t){a!==t&&(a=t,o=s=0,document.body.toggleAttribute(`data-mouselook`,t),e.style.cursor=t?`none`:``,t||(c=performance.now()),n())}function d(){r=!1,i=!1,l()&&document.exitPointerLock(),u(!1)}function f(){r&&!l()&&(r=!1,i=!0,u(!0))}function p(){if(!(a||r)){r=!0;try{if(!e.requestPointerLock){f();return}e.requestPointerLock()?.catch(f)}catch{f()}}}return document.addEventListener(`pointerlockchange`,()=>{l()&&!r&&!a?document.exitPointerLock():(r=!1,i=!1,u(l()))}),document.addEventListener(`pointerlockerror`,f),document.addEventListener(`mousemove`,e=>{if(a){if(i){let t=(e,t)=>Math.max(0,1-(t-e)/32)**2-Math.max(0,1-e/32)**2;o=t(e.clientX,innerWidth),s=t(e.clientY,innerHeight)}Math.abs(e.movementX)<innerWidth*.9&&Math.abs(e.movementY)<innerHeight*.9&&t(e.movementX,e.movementY)}}),document.addEventListener(`mouseleave`,()=>{o=s=0}),window.addEventListener(`blur`,d),document.addEventListener(`visibilitychange`,()=>{document.hidden&&d()}),{capture:p,release:d,get active(){return a},get fallback(){return i},update(e){i&&(o||s)&&t(620*e*o,446*e*s)},escape(){return!a&&!r&&performance.now()-c>280?!1:(d(),!0)}}}var sg=q.clamp;function cg(e){return e===`hall`||e===`gallery`||e===`terrace`}function lg(e,t,n,r,i){let a=r*Math.sin(n)+i*Math.cos(n),o=-r*Math.cos(n)+i*Math.sin(n),s=t.x,c=t.z;if(t.x+=a,t.z+=o,e===`hall`){let r=s>1.47;if((r?c:t.z)>4.6&&(r?c:t.z)<5.85&&t.x>1.46){let n=q.smoothstep(t.x,4,5.6);t.z=sg(t.z,4.61+n*.17,5.84-n*.23),t.x>6.47&&(e=`terrace`)}else Math.abs((r?c:t.z)-Q.z)<.77&&t.x>1.46?(t.z=sg(t.z,Q.z-.68,Q.z+.68),a>0&&t.x>=Q.plane-.055&&(Rf(t,t),e=`gallery`,n-=Math.PI/2)):(t.x=sg(t.x,-1.46,1.46),t.z=sg(t.z,-4.6,7.35))}else if(e===`gallery`){if(eh(t,s,c))return{room:e,yaw:n};if(t.z>ef.outer-.16&&Math.abs(c>ef.outer?s:t.x)<1.07){t.x=sg(t.x,-1.03,1.03);let r=1.03-.4*q.smoothstep(t.z,14,15.53);t.x=sg(t.x,-r,r),o>0&&t.z>=Q.entry-.055&&(Bf(t,t),e=`hall`,n+=Math.PI/2)}else lf(t)}else if(t.z>=4.78&&t.z<=5.61&&t.x<=6.47&&a<0)e=`hall`;else{let e=sg(Math.hypot(t.x,t.z),8.19,9.34),n=sg(Math.atan2(t.x,t.z),.42,1.49);t.set(Math.sin(n)*e,t.y,Math.cos(n)*e)}return{room:e,yaw:n}}var ug=Y,dg=Tt,fg=new Yt,pg=new ug(0,1,0);function mg(e,t){let n=t===`gallery`?Rf:Bf;return{eye:n(e.eye),target:n(e.target),fov:e.fov}}function hg(e,t,n){let r=[],i=new ug,a=new dg,o=new dg,s=n,c=40,l=1,u=0,d;function f(){let f=r[0];u=0,s=n,i.copy(e.position),l=i.distanceTo(t),a.copy(e.quaternion),c=e.fov,d=f.room===n?f.pose:mg(f.pose,n),o.setFromRotationMatrix(fg.lookAt(d.eye,d.target,pg))}function p(p){for(;r.length;){let m=r[0],h=Math.min(p,m.seconds-u);u+=h,p-=h;let g=m.seconds?q.smoothstep(u/m.seconds,0,1):1;m.followAisle?uf(i,d.eye,g,e.position):e.position.lerpVectors(i,d.eye,g),e.quaternion.slerpQuaternions(a,o,g);let _=q.lerp(l,d.eye.distanceTo(d.target),g);if(t.set(0,0,-_).applyQuaternion(e.quaternion).add(e.position),e.fov=q.lerp(c,d.fov,g),m.room!==s&&(s===`gallery`?Q.entry-e.position.z:Q.plane-e.position.x)<=e.near+.004){let r=m.room===`gallery`?Rf:Bf;r(e.position,e.position),r(t,t),e.lookAt(t),n=m.room}if(e.updateProjectionMatrix(),g<1||(n=m.room,r.shift(),r.length&&f(),!p))return}}return{get space(){return n},get active(){return r.length>0},clear(){r.length=0},to(e,t,n=`pavilion`,i=!1){r.push({pose:e,seconds:t,room:n,followAisle:i}),r.length===1&&f()},jump(i,a=`pavilion`){r.length=0,e.position.copy(i.eye),t.copy(i.target),e.fov=i.fov,e.updateProjectionMatrix(),e.lookAt(t),n=a},update:p}}var gg=[`orb`,`fold`,`door`,`hall`,`terrace`,`gallery`],_g={en:[`Orb`,`Terry`,`Entrance`,`Passage`,`Lookout`,`Gallery`],ja:[`球体`,`パイル`,`入口`,`回廊`,`展望台`,`展示室`]},vg={drop:`M12 2C9 7 5 10 5 14a7 7 0 0014 0c0-4-4-7-7-12ZM9 15q.4 2 2 2.5`,list:`M8 6H21M8 12H21M8 18H21M3 6H4M3 12H4M3 18H4`,left:`M15 5l-7 7 7 7`,right:`M9 5l7 7-7 7`,enter:`M4 12h16m-7-7 7 7-7 7`,leave:`M20 12H4m7-7-7 7 7 7`,close:`M6 6l12 12M18 6 6 18`,zoom:`M16 16l5 5M5 5a7.6 7.6 0 1 0 .1-.1M7 10.3h6.6M10.3 7v6.6`,smaller:`M16 16l5 5M5 5a7.6 7.6 0 1 0 .1-.1M7 10.3h6.6`,works:`M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z`,origin:`M20 11a8 8 0 1 1-2.45-4.71L20 9m0-5v5h-5`,pause:`M9 6v12m6-12v12`,play:`M7 5v14l11-7z`,pages:`M12 6c-3-2-6-2-10-1v13q6-1.5 10 1 4-2.5 10-1V5q-6-1.5-10 1v13`};function yg(e){let t=`http://www.w3.org/2000/svg`,n=document.createElementNS(t,`svg`),r=document.createElementNS(t,`path`);return n.setAttribute(`viewBox`,`0 0 24 24`),n.setAttribute(`aria-hidden`,`true`),r.setAttribute(`d`,vg[e]),n.append(r),n}function bg(e,t,n,r){let i=document.createElement(e);return i.className=t,r&&(i.textContent=r),n.appendChild(i),i}function xg(e,t){document.getElementById(`fps`)?.remove(),document.title=`Imabari Towel Japan · Digital Art Gallery`;let n=e.get(`lang`),r=n===`en`||n===`ja`?n:navigator.language.startsWith(`ja`)?`ja`:`en`,i=(e,t)=>r===`en`?e:t,a=e.get(`ui`)!==`0`,o=document.createElement(`div`);o.className=`imabari-guide`,a&&document.body.append(o);let s=bg(`nav`,`orb-views`,o),c=bg(`aside`,`work-label`,o);c.id=`imabari-story`,c.hidden=!0;let l=bg(`button`,`destination`,o);l.hidden=!0,l.type=`button`;let u=bg(`div`,`places`,o);u.hidden=!0;let d=bg(`div`,`sight`,o),f=bg(`span`,`look-hint`,d),p=bg(`span`,`aimed`,d),m=bg(`div`,`look-prompt`,o),h=bg(`div`,`water-dial`,o);h.hidden=!0;let g=bg(`span`,`water-time`,h),_=bg(`span`,`water-phase`,h),v=bg(`small`,`water-example`,h),y=null,b,x=!1,S=bg(`span`,`visually-hidden`,o);S.setAttribute(`role`,`status`);function C(e,t,n,r,i,a=!0){let o=bg(`button`,t,e);return o.type=`button`,o.setAttribute(`aria-label`,n),o.title=n,i&&o.append(yg(i)),a&&bg(`span`,``,o,n),o.onclick=r,o}let w,T,E;function D(e,n){gg.forEach((i,a)=>{C(e,`place-`+i,_g[r][a],()=>t.visit(i)).setAttribute(`aria-pressed`,String(n===i))})}function O(e){u.hidden=!e,e&&u.querySelector(`.catalogue-items button,.place-list button`)?.focus({preventScroll:!0}),E?.setAttribute(`aria-expanded`,String(e))}document.addEventListener(`pointerdown`,e=>{!u.hidden&&e.target instanceof Node&&!u.contains(e.target)&&!s.contains(e.target)&&O(!1)}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&!u.hidden&&(O(!1),E?.focus(),e.stopImmediatePropagation())});function k(e){let{section:n,basin:a}=w,o=Bm[n],s=a?im:o[e];c.replaceChildren();let l=bg(`div`,`label-heading`,c),u=e=>String(e).padStart(2,`0`);bg(`span`,`edition`,l,a?i(`Water study`,`吸水実験`):Pm[n][r]+`   `+u(e+1)+` / `+u(o.length));let d=C(l,`lang`,i(`日本語`,`EN`),()=>{r=r===`ja`?`en`:`ja`,T=void 0,M(w)});d.lang=r===`ja`?`en`:`ja`,C(l,`close-notes`,i(`Close story`,`閉じる`),t.story,`close`,!1);let f=bg(`div`,`label-copy`,c);f.tabIndex=0;let p=bg(`h1`,``,f,s.title[r]);if(p.id=`label-title`,c.setAttribute(`aria-labelledby`,p.id),a)bg(`small`,`medium`,f,i(`Illustrative animation`,`イメージ映像`));else if(n===`art`){let t=Qd[e].media;bg(`small`,`medium`,f,`credit`in t?t.credit:i(`Digital study in motion`,`デジタル作品習作`))}else n===`makers`?(bg(`h3`,``,f,Rm[e].product[r]),bg(`small`,`medium`,f,Rm[e].photo?.credit??i(`Illustrative textile study`,`展示用のイメージ`))):bg(`small`,`medium`,f,zm[e].year+(e===0?i(` · Weaving study`,` ・ パイルの模型`):``));bg(`p`,``,f,s.description[r]),bg(`hr`,``,f),bg(`h2`,``,f,s.subject[r]),bg(`p`,``,f,s.story[r]);function m(e,t){let n=bg(`a`,``,f,t+` ↗`);n.href=e,n.target=`_blank`,n.rel=`noreferrer`}if(!a&&n===`history`&&zm[e].id===`london`&&C(f,`try-water`,i(`Try the water study`,`吸水実験を見る`),t.water,`drop`),a)m(s.source,i(`Association standard`,`認定基準`)),m(`https://www.imabaritowel.jp/lab`,i(`Imabari Towel LAB`,`今治タオルLAB`));else{m(s.source,i(`Source`,`出典`)+` · `+new URL(s.source).hostname.replace(/^www[.]/,``));let t=o[e].reference;t&&m(t,i(`Further reading`,`参考資料`)),n===`makers`&&m(Fm,i(`Exhibition catalogue`,`展示商品一覧`))}}function A(e){if(!a||!w.basin)return;let t=e.phase;if(b?.elapsed!==e.elapsed&&(g.textContent=e.elapsed.toFixed(2)+` s`),!b||b.phase!==t||h.lang!==r){let e={ready:i(`One square centimetre`,`1センチ角の布`),falling:i(`Falling`,`落下`),absorbing:i(`Absorbing water`,`吸水中`),sinking:i(`Sinking begins`,`沈み始め`),settled:i(`Time to first sink`,`沈み始めるまで`)};_.textContent=e[t],h.lang=r;let n=s.querySelector(`button.release`),a=t===`ready`?i(`Release cloth`,`布を落とす`):i(`Replay`,`もう一度`);n&&(n.textContent=a,n.setAttribute(`aria-label`,a),n.setAttribute(`title`,a)),(t===`sinking`||t===`absorbing`)&&(S.textContent=e[t]+` `+g.textContent)}b=e}function j(e){u.classList.add(`catalogue`);let n=bg(`div`,`catalogue-heading`,u);bg(`span`,``,n,e===`history`?i(`Brand history`,`今治タオルの歴史`):Pm[e][r]);let a=C(n,`lang`,i(`日本語`,`EN`),()=>{r=r===`ja`?`en`:`ja`,T=void 0,M(w),O(!0)});a.lang=r===`ja`?`en`:`ja`,C(n,`dismiss-list`,i(`Close`,`閉じる`),()=>O(!1),`close`,!1);let o=bg(`div`,`catalogue-items`,u);Bm[e].forEach((n,i)=>{let a=C(o,`item-`+n.id,n.title[r],()=>t.select(i)),s=bg(`small`,``,a,e===`history`?zm[i].year:String(i+1).padStart(2,`0`));a.prepend(s),e===`makers`&&bg(`em`,``,a,Rm[i].product[r]),a.append(yg(`right`))})}function M(e){let n=w;w=e;let{view:l,section:d,basin:f,index:p,reading:g,paused:y,zoom:T,travelling:A}=e,M=Bm[d];if(!a)return;if(n&&(n.view!==l||n.section!==d||n.basin!==f||n.index!==p||n.reading!==g||document.documentElement.lang!==r)){let e=new URL(location.href);e.searchParams.set(`cam`,f?`water`:l),!f&&l===`gallery`&&d!==`art`?e.searchParams.set(`wing`,d):e.searchParams.delete(`wing`),p>=0?e.searchParams.set(`work`,M[p].id):e.searchParams.delete(`work`),g?e.searchParams.set(`story`,`1`):e.searchParams.delete(`story`),o.lang!==r&&e.searchParams.set(`lang`,r),history.replaceState(history.state,``,e)}let N=document.activeElement,P=N?.matches(`:focus-visible`),F=N instanceof HTMLButtonElement&&o.contains(N)?N.className:``;if(o.dataset.room=l===`gallery`&&!f?d:l,m.textContent=i(`Click to look around  ·  WASD to move  ·  Esc for cursor`,`クリックで視点操作　WASDで移動　Escで解除`),m.hidden=x||A||f||p>=0||![`gallery`,`hall`,`terrace`].includes(l),o.lang=r,document.documentElement.lang=r,s.replaceChildren(),u.replaceChildren(),E=void 0,u.hidden=!0,u.classList.remove(`catalogue`),h.hidden=!f||g,v.textContent=i(`Illustration  ·  5 second limit`,`イメージ  ・  基準は5秒以内`),s.setAttribute(`aria-label`,i(`Gallery controls`,`ギャラリーの操作`)),s.dataset.mode=g?`reading`:f?`water`:p>=0?`work`:l===`gallery`?`gallery`:`journey`,s.dataset.moving=String(A),c.hidden=!g,g?(n?.index!==p||n?.section!==d||n.basin!==f||n.reading!==g||c.dataset.lang!==r)&&(k(p),c.dataset.lang=r):c.replaceChildren(),f)g||C(s,`overview`,i(`Back to room`,`展示室に戻る`),t.back,`close`,!1),C(s,`release`,i(`Release cloth`,`布を落とす`),t.release).setAttribute(`aria-describedby`,`study-phase`),_.id=`study-phase`,C(s,`notes`,g?i(`Close story`,`解説を閉じる`):i(`About the test`,`吸水性の検査`),t.story,`pages`).setAttribute(`aria-expanded`,String(g)),b=void 0;else if(p>=0){let e=M[p].title[r];g||C(s,`overview`,i(`Back to room`,`展示室に戻る`),t.back,`close`,!1),C(s,`prev`,i(`Previous`,`前へ`),()=>t.step(-1),`left`,!1);let a=C(s,`notes`,g?i(`Close story`,`解説を閉じる`):i(`Read story`,`解説を読む`),t.story);a.prepend(document.createTextNode(e)),a.setAttribute(`aria-label`,e+` · `+a.title),a.setAttribute(`aria-controls`,c.id),a.setAttribute(`aria-expanded`,String(g)),C(s,`next`,i(`Next`,`次へ`),()=>t.step(1),`right`,!1),g||C(s,`magnify`,T>1?i(`Zoom out`,`縮小`):i(`Zoom in`,`拡大`),t.magnify,T>1?`smaller`:`zoom`,!1),n?.index!==p&&(S.textContent=e)}else if(l===`gallery`){let e=d===`art`;C(s,`leave`,e?i(`Passage`,`回廊`):i(`Art gallery`,`作品展示室`),()=>e?t.visit(`hall`):t.room(`art`),`leave`,!1);for(let e of Vm){let n=e===d,a=C(s,n?`browse`:`to-`+e,Pm[e][r],()=>n?t.select(0):t.room(e));a.setAttribute(`aria-pressed`,String(n)),n&&(a.title=i(`View first exhibit`,`最初の展示を見る`))}E=C(s,`catalog`,i(`List of exhibits`,`展示一覧`),()=>O(!!u.hidden),`list`,!1),E.setAttribute(`aria-expanded`,`false`),j(d),C(s,`to-water`,i(`Five seconds`,`五秒のあいだ`),t.water,`drop`,!1)}else E=C(s,`choose`,i(`Places`,`移動`),()=>O(!!u.hidden),`works`),E.setAttribute(`aria-expanded`,`false`),D(u,l),D(bg(`div`,`place-list`,s),l);if(C(s,`toggle`,y?i(`Play motion`,`再生`):i(`Pause motion`,`一時停止`),t.pause,y?`play`:`pause`,!1),F&&P){let e=o.querySelector(`button.${F}`);e?.offsetWidth?e.focus({preventScroll:!0}):s.querySelector(`button`)?.focus({preventScroll:!0})}}return{show:M,updateTimer:A,captured(e,t){a&&(e&&(x=!0),m.hidden=!0,y=null,p.hidden=!0,f.textContent=t?i(`Move to an edge to turn  ·  Esc for cursor`,`画面の端で旋回　Escで解除`):i(`WASD to move  ·  Click to interact  ·  Esc for cursor`,`WASDで移動　クリックで選択　Escで解除`))},aim(e){if(!a||y===e)return;if(y=e,p.hidden=e===null,e===null){p.textContent=``;return}let t=typeof e==`object`?Bm[e.section][e.index].title[r]:e===`water`?im.title[r]:e===`art`||e===`makers`||e===`history`?Pm[e][r]:_g[r][gg.indexOf(e)];p.textContent=`E   `+t},frame(e){return!a||!e?{x:1,y:1}:innerWidth>=812||innerWidth>=591&&innerWidth>=innerHeight?{x:1-Math.min(434,innerWidth*.371)/innerWidth,y:1}:{x:1,y:.48}},landmark(e,n,r){if(a&&(l.hidden=!r||e.z>=1||e.z<0||Math.abs(e.x)>.85||Math.abs(e.y)>.72,!l.hidden)){if(n!==T){l.replaceChildren();let e=n?i(`Passage`,`回廊`):i(`Gallery`,`展示室`);l.setAttribute(`aria-label`,n?i(`Return to the passage`,`回廊へ戻る`):i(`Enter gallery`,`展示室に入る`)),l.append(document.createTextNode(e),yg(`enter`)),l.onclick=()=>t.visit(n?`hall`:`gallery`),T=n}l.style.left=(e.x+1)*50+`%`,l.style.top=(1-e.y)*50+(Math.abs(e.x)<.23?14:0)+`%`}},hideMarker(){l.hidden=!0}}}var Sg=q.clamp,Cg=Y,wg={orb:{eye:new Cg(9,4.4,39),target:new Cg(.6,0,0),fov:40},fold:{eye:new Cg(-6.66,1.27,14.41),target:new Cg(-4.1,1.05,10.47),fov:40},door:{eye:new Cg(-1.52,-.41,19.56),target:new Cg(-1.39,-.48,6),fov:37},terrace:xp(yp.bearing),hall:{eye:new Cg(.06,-.86,5.55),target:new Cg(0,-.37,-5.3),fov:65}},Tg=matchMedia(`(prefers-reduced-motion: reduce)`).matches,Eg=new Cg(2.04,-.75,Q.z),Dg=new Cg(0,1.46,Q.entry),Og={eye:new Cg(.19,-.86,Q.z),target:new Cg(6,-.49,Q.z),fov:66},kg={eye:new Cg(.19,-.86,Q.z),target:new Cg(-5,-.67,Q.z),fov:66},Ag={eye:new Cg(6.39,-.88,yp.pathZ),target:new Cg(12.5,-.87,7.31),fov:67},jg={eye:new Cg(.06,-.86,yp.pathZ),target:new Cg(6,-.87,yp.pathZ),fov:66};function Mg(e,t,n,r,i,a){let o=new qh(e,t);o.enablePan=!1,o.enableDamping=!0,o.minDistance=21,o.maxDistance=125,o.minPolarAngle=.72,o.maxPolarAngle=1.68,o.autoRotateSpeed=.24;let s=o.target,c=hg(e,s,`pavilion`),l=n.get(`cam`),u=l===`makers`||l===`history`?l:n.get(`wing`),d=u===`makers`||u===`history`?u:`art`,f=l===`water`,p=l===`water`||l===`makers`||l===`history`?`gallery`:l===`portal`?`hall`:gg.includes(l)?l:`orb`;p!==`gallery`&&(d=`art`);let m=Tg||n.has(`time`),h=p===`gallery`&&!f?Bm[d].findIndex(e=>e.id===n.get(`work`)):-1,g=(h>=0||f)&&n.get(`story`)===`1`,_=null,v=0,y=0,b=0,x,S=!1,C=1,w=new Set,T=new J,E=new J,D=new J,O=new Ns,k={...Mf},A=!1,j=!1,M=yp.bearing,N=0,P=0,F=0,I=wg.hall.eye.z,L=0,R=0,ee=0,te=!1,ne=new Cg,re=new Cg,ie=new Cg,z=xg(n,{visit:pe,select:ye,step:be,back:V,story:De,room:fe,water:Ce,release:we,pause(){m=!m,se()},magnify(){Oe(C>1.05?1:1.75)}}),B=og(t,(e,t)=>{c.active||f||h>=0||!cg(p)||(L+=e*.00212,R=Sg(R-t*.00212,-1.47,1.47))},()=>{w.clear(),A=!1,B.active&&(te=!0,re.copy(e.position),ne.subVectors(s,re).normalize(),L=Math.atan2(ne.x,-ne.z),R=Math.asin(ne.y),document.activeElement instanceof HTMLElement&&document.activeElement.blur()),z.captured(B.active,B.fallback)}),ae=t=>t===`art`?sf(e.aspect):th(t,e.aspect),oe=t=>{if(t===`gallery`)return h<0?ae(d):_e();let n=wg[t];if(t===`orb`)return{...n,target:e.aspect<.85?new Cg(1.8,0,0):n.target,eye:n.eye.clone().multiplyScalar(Math.max(1,1.17/e.aspect))};if(t===`terrace`)return xp(yp.bearing,0,e.aspect<.85);if(t===`hall`)return{...n,fov:e.aspect<.85?76:n.fov};if(t===`fold`&&e.aspect<1.25){let t=Math.min(1,e.aspect/.46),n=q.radToDeg(2*Math.atan(Math.tan(q.degToRad(25))/t));return{eye:new Cg(-2.64,1.4,15.95),target:new Cg(-4.38,1,10.97),fov:n}}return t===`door`?{...n,eye:new Cg(-1.52,-.41,Math.max(19.56,8+10.12/e.aspect))}:n};function se(){z.show({view:p,section:d,basin:f,index:h,reading:g,paused:m,zoom:C,travelling:c.active||!!x})}function ce(){o.enabled=p===`orb`,te=B.active,re.copy(e.position),F=re.x,I=re.z,ne.subVectors(s,re).normalize(),L=Math.atan2(ne.x,-ne.z),R=Math.asin(ne.y),N=p===`hall`?L:0,se()}function le(){A=!1,w.clear(),c.clear(),C=1,o.enabled&&(o.autoRotate=!1,o.enableDamping=!1,o.update(),o.enableDamping=!0),o.enabled=!1}function ue(e,t,n=!1){c.to(e,t,`gallery`,n)}function de(t,n){let r=$m(e.position),i=$m(t.eye);if(r===i)ue(t,n,!r);else{if(r){let t=ih(r,!1);if(e.position.distanceTo(t.eye)>11){let n=th(r,e.aspect);n.target.copy(t.eye),ue(n,Sg(.64+n.eye.distanceTo(e.position)*.105,1.08,2.48))}ue(t,1.43)}if(i){let n=ih(i,!0);ue(n,1.42,!0),t.eye.distanceTo(n.eye)>11&&ue(th(i,e.aspect),1.56),ue(t,1.56)}else ue(t,1.64,!0)}}function fe(e){if(p!==`gallery`||c.space!==`gallery`||f){pe(`gallery`,e);return}le(),d=e,h=-1,g=!1;let t=ae(d);Tg?(c.jump(t,`gallery`),ce()):(de(t,1.52),se())}function pe(t,n=`art`){f&&(x=void 0,b=0,Te()),d=t===`gallery`?n:`art`,cg(t)||B.release();let r=p,i=c.active;if(le(),h=-1,g=!1,M=yp.bearing,N=0,p=t,Tg){c.jump(oe(t),t===`gallery`?`gallery`:`pavilion`),ce();return}let a=c.space===`gallery`,o=!a&&(r===`terrace`&&!i||e.position.x>4.1&&e.position.z>2&&e.position.z<7.5),s=a||o||!a&&Math.abs(e.position.x)<3.8&&e.position.z<7.9&&e.position.z>-6.8,l=t===`hall`||t===`terrace`||t===`gallery`,u=e.position;if(a&&t!==`gallery`){let e=new Cg(0,ef.eye,12.65);(u.z<14||$m(u))&&de({eye:e,target:new Cg(0,1.61,19),fov:64},Sg(.84+u.distanceTo(e)*.084,1,2.63)),c.to(kg,1.84,`pavilion`)}else if(o)c.to({...Ag,target:new Cg(.1,-.82,yp.pathZ)},.98),c.to({...jg,target:new Cg(-2.2,-.76,3.22)},1.28);else if(!a&&!s&&t!==`orb`&&u.z<17.8&&u.length()>17){let e=Math.atan2(u.x,u.z),t=Math.ceil(Math.abs(e)/1.12);for(let n=1;n<=t;n++){let r=e*(1-n/t);c.to({...wg.orb,eye:new Cg(Math.sin(r)*36,4.4,Math.cos(r)*36)},.74)}}s!==l&&r!==`door`&&t!==`door`&&c.to(wg.door,1.18),t===`terrace`&&(c.to(jg,1.07),c.to(Ag,1.32)),t===`gallery`?(a||(s||c.to(oe(`hall`),1.26),(!s||o||u.x<.45||Math.abs(u.z-Q.z)>.63)&&c.to(Og,s&&!o?Sg(.67+u.distanceTo(Og.eye)*.104,.56,1.59):1.65)),a?de(ae(d),1.26):(ue(sf(e.aspect),2.18),d!==`art`&&(ue(ih(d,!0),1.45,!0),ue(ae(d),1.56)))):c.to(oe(t),1.22),se()}let me={eye:new Cg,target:new Cg,fov:60},he=0,ge=0;function _e(){let{x:t,y:n}=z.frame(g),r=e.aspect*t/n;if(f){let e=sm(r,v,y);return e.fov=q.radToDeg(2*Math.atan(Math.tan(q.degToRad(e.fov*.5))/n)),e}return d===`art`?cf(h,r,C*n):rh(d,h,r,C*n)}function ve(t){t.eye.copy(e.position),t.target.copy(s),t.fov=e.fov}function ye(t){if(p!==`gallery`||f||c.space!==`gallery`||t<0||t>=Bm[d].length)return;if(B.release(),h<0){if(c.active){let e=ae(d);me.eye.copy(e.eye),me.target.copy(e.target),me.fov=e.fov}else ve(me)}le(),h=t;let n=_e();Tg?c.jump(n,`gallery`):de(n,Sg(.7+e.position.distanceTo(n.eye)*.067,.79,1.92)),se()}function be(e){let t=Bm[d].length;ye(h<0?e>0?0:t-1:(h+e+t)%t)}let xe={...ae(d),section:d,index:-1,reading:!1,paused:m};function Se(e){x||(Tg?e():(x={at:0,switchScene:e},se()))}function Ce(){f||x||(B.release(),p===`gallery`&&c.space===`gallery`&&!c.active?(ve(xe),Object.assign(xe,{section:d,index:h,reading:g,paused:m})):Object.assign(xe,sf(e.aspect),{section:`art`,index:-1,reading:!1,paused:m}),le(),Se(()=>{f=!0,p=`gallery`,g=!1,h=-1,_=null,v=y=0,c.jump(_e(),`gallery`),se()}))}function we(){f&&(_=0,m=!1,g?De():se())}function Te(){le(),f=!1,_=null,{section:d,index:h,reading:g,paused:m}=xe,c.jump(h<0?xe:_e(),`gallery`),ce()}function Ee(){let e=_e();c.clear(),Tg?c.jump(e,`gallery`):ue(e,.39,!f&&d===`art`),se()}function De(){h<0&&!f||(g=!g,C=1,Ee())}function Oe(e){h<0||g||(C=Sg(e,1,2.8),Ee())}function V(){g?De():f?Se(Te):h>=0?(h=-1,le(),Tg?(c.jump(me,`gallery`),ce()):(de(me,1.35),se())):p===`gallery`&&d!==`art`?fe(`art`):p===`gallery`||p===`terrace`?pe(`hall`):p!==`orb`&&pe(`orb`)}function ke(){let t=p===`gallery`?`gallery`:`pavilion`;if(h>=0||f){let e=ae(d);S||(me.eye.copy(e.eye),me.target.copy(e.target)),me.fov=e.fov,c.jump(_e(),t)}else S&&p===`gallery`&&c.space===`gallery`&&!c.active?(e.fov=ae(d).fov,e.updateProjectionMatrix()):c.jump(oe(p),t);ce()}l===`portal`?(c.jump({eye:new Cg(.96,-.86,Q.z),target:Og.target,fov:68}),ce()):ke(),S=!0,addEventListener(`resize`,ke),addEventListener(`keydown`,e=>{e.altKey||e.ctrlKey||e.metaKey||e.repeat||x||(e.key===`Escape`?B.escape()||V():(e.key===`Enter`||e.key===` `)&&e.target instanceof HTMLElement&&e.target.closest(`button,a`)||(e.key>=`1`&&e.key<=String(gg.length)?pe(gg[Number(e.key)-1]):e.key===`7`?Ce():e.key===`8`||e.key===`9`?fe(e.key===`8`?`makers`:`history`):e.key===` `?(e.preventDefault(),m=!m,se()):f?((e.key===`Enter`||e.code===`KeyE`)&&we(),e.code===`KeyI`&&De()):h>=0?(e.key===`ArrowRight`&&be(1),e.key===`ArrowLeft`&&be(-1),(e.key===`Enter`||e.key===`i`)&&De(),(e.key===`+`||e.key===`=`)&&Oe(C+.25),e.key===`-`&&Oe(C-.25)):(e.code===`KeyE`||e.key===`Enter`)&&B.active?Pe():e.key===`Enter`?p===`hall`?pe(`gallery`):p===`gallery`?be(1):p===`door`&&pe(`hall`):w.add(e.code)))}),addEventListener(`keyup`,e=>w.delete(e.code)),addEventListener(`blur`,()=>{w.clear(),A=!1});function Ae(t,n){if(!cg(p))return;let r=lg(p,re,L,t,n);L=r.yaw;let i=r.room===`gallery`?$m(re)??`art`:`art`,a=i!==d;d=i,r.room===p?a&&se():(p=r.room,e.position.copy(re),ne.set(Math.sin(L)*Math.cos(R),Math.sin(R),-Math.cos(L)*Math.cos(R)),s.copy(re).addScaledVector(ne,6),c.jump({eye:re,target:s,fov:e.fov},p===`gallery`?`gallery`:`pavilion`),se())}function je(e){if((te||p===`gallery`)&&cg(p)){let t=Math.ceil(Math.abs(e)/.12);for(let n=0;n<t;n++)Ae(e/t,0)}else if(p===`terrace`&&(M=Sg(M+e*.078,yp.start,yp.end)),p===`hall`){if(N>1.12&&Math.abs(I-Q.z)<1.19&&e>0){pe(`gallery`);return}I=Sg(I-e,-4.6,7.35)}}t.addEventListener(`wheel`,e=>{f||x||(h>=0?Oe(C*Math.exp(-e.deltaY*.002)):c.active||je(Sg(e.deltaY*.009,-2.1,2.1)))},{passive:!0});let H=new Br(new Cg(0,1,0),0),Me=new Cg,U=(t,n)=>{D.set(t/innerWidth*2-1,1-n/innerHeight*2),e.updateMatrixWorld(),O.setFromCamera(D,e)};function Ne(){if(c.active||h>=0||f||x)return null;U(innerWidth/2,innerHeight/2);let e=O.ray;if(p===`gallery`)return a().hit(O);if(p===`hall`&&e.direction.x>.04){if(e.at(Math.max(0,(2.71-e.origin.x)/e.direction.x),Me),Me.y<-2.35||Me.y>2.56)return null;if(Math.abs(Me.z-Q.z)<1.34)return`gallery`;if(Me.z>4.29&&Me.z<6.01)return`terrace`}return p===`terrace`&&e.direction.x<-.15&&(e.at((2.35-e.origin.x)/e.direction.x,Me),Me.z>4.05&&Me.z<6.14)?`hall`:null}function Pe(e=Ne()){e&&!x&&(typeof e==`object`?e.section===d?ye(e.index):fe(e.section):e===`water`?Ce():e===`art`||e===`makers`||e===`history`?fe(e):pe(e))}function Fe(t){if(f){g?De():we();return}if(h>=0){g?De():Oe(C>1.05?1:1.75);return}U(E.x,E.y);let n=O.ray;if(p===`gallery`){let e=a().hit(O);if(e){Pe(e);return}}if(t&&cg(p))B.capture();else if(p===`door`)pe(`hall`);else if(p===`hall`){if(n.direction.x>.05){if(n.at((2.1-n.origin.x)/n.direction.x,Me),Math.abs(Me.z-Q.z)<1.67){pe(`gallery`);return}if(Me.z>4.02&&Me.z<6.25){pe(`terrace`);return}}n.intersectPlane(new Br(H.normal,2.32),Me)&&Math.abs(Me.x)<1.62&&(F=Sg(Me.x,-1.46,1.46),I=Sg(Me.z,-4.6,7.35))}else if(p===`gallery`&&n.intersectPlane(H,Me)){if(Math.hypot(Me.x,Me.z)<4.05)return;let t=Me.clone().setY(ef.eye);if(d===`art`)lf(t);else if($m(t)!==d){fe(`art`);return}else eh(t,re.x,re.z);let n={eye:t,target:s.clone().sub(e.position).add(t),fov:e.fov};Tg?(c.jump(n,`gallery`),ce()):de(n,Sg(t.distanceTo(re)*.2,.36,2))}}t.addEventListener(`mousedown`,e=>{B.active&&e.button===0&&Pe()}),t.addEventListener(`pointerdown`,e=>{B.active||e.button!==0||!e.isPrimary||c.active||x||p===`orb`||(t.setPointerCapture(e.pointerId),A=!0,j=!1,T.set(e.clientX,e.clientY),E.copy(T),P=p===`gallery`?L:N,ee=R)}),t.addEventListener(`pointermove`,e=>{if(!e.isPrimary||B.active)return;if(!A){let n=p===`door`||h>=0||f;!c.active&&p===`gallery`&&h<0&&!f&&(U(e.clientX,e.clientY),n=!!a().hit(O)),t.style.cursor=n?`pointer`:cg(p)?`crosshair`:p===`orb`?`grab`:``;return}let n=e.clientX-T.x,r=e.clientY-T.y;Math.hypot(n,r)>7&&(j=!0),p===`hall`&&(I=Sg(I+(e.clientY-E.y)*.014,-4.6,7.35),N=Sg(P-n/innerWidth*2.4,-1.56,1.62)),p===`terrace`&&(M=Sg(M-(e.clientY-E.y)*.0016,yp.start,yp.end),N=Sg(P+n/innerWidth*1.86,-.85,.86)),f?(v-=(e.clientX-E.x)*.006,y=Sg(y+(e.clientY-E.y)*.003,-.26,.642),c.jump(_e(),`gallery`)):p===`gallery`&&h<0&&(L=P-n/innerWidth*2.44,R=Sg(ee+r/innerHeight*1.48,-1.13,1.32)),E.set(e.clientX,e.clientY)}),t.addEventListener(`pointerup`,e=>{e.isPrimary&&A&&(A=!1,E.set(e.clientX,e.clientY),!j&&!c.active?Fe(e.pointerType===`mouse`):h>=0&&!g&&Math.abs(e.clientX-T.x)>62&&be(e.clientX>T.x?-1:1))}),t.addEventListener(`lostpointercapture`,()=>A=!1);let Ie=(e,t)=>Number(w.has(e)||!!t&&w.has(t));function Le(t){let n=Tg?1:1-Math.exp(-t*10),r=Ie(`KeyW`,`ArrowUp`)-Ie(`KeyS`,`ArrowDown`),i=Ie(`KeyD`,`ArrowRight`)-Ie(`KeyA`,`ArrowLeft`);if(te&&cg(p)&&h<0){B.update(t),L+=(Ie(`ArrowRight`)-Ie(`ArrowLeft`))*t*1.41;let n=Ie(`KeyD`)-Ie(`KeyA`),i=(Ie(`ShiftLeft`,`ShiftRight`)?4.7:2.66)*t/Math.max(1,Math.hypot(r,n));(r||n)&&Ae(r*i,n*i),e.position.copy(re),s.set(Math.sin(L)*Math.cos(R),Math.sin(R),-Math.cos(L)*Math.cos(R)).multiplyScalar(6).add(re),e.lookAt(s),B.active&&z.aim(Ne())}else if(p===`orb`)o.autoRotate=!m,o.update(t);else if(p===`terrace`){M=Sg(M+r*t*.22,yp.start,yp.end),N=Sg(N-i*t*.68,-.85,.86);let a=xp(M,N,e.aspect<.85);e.position.lerp(a.eye,n),s.lerp(a.target,n),e.lookAt(s)}else if(p===`hall`){if(Math.abs(I-Q.z)<1.09&&(i>0&&F>1.02||r>0&&N>1.01)){pe(`gallery`);return}if(i>0&&F>1.11&&I>4.54&&I<5.87){pe(`terrace`);return}I=Sg(I-r*t*1.91,-4.6,7.35),F=Sg(F+i*t*1.48,-1.46,1.46),e.position.x+=(F-e.position.x)*n,e.position.z+=(I-e.position.z)*n;let a=q.smoothstep(-e.position.z,2.1,4.6)*Math.max(0,Math.cos(N));s.set(e.position.x+Math.sin(N)*6,-.59-1.86*a,e.position.z-Math.cos(N)*6),e.lookAt(s)}else if(p===`gallery`&&h<0){L+=(Ie(`ArrowRight`)-Ie(`ArrowLeft`))*t*1.19;let i=Ie(`KeyD`)-Ie(`KeyA`),a=t*2.68/Math.max(1,Math.hypot(i,r));if((r||i)&&(Ae(r*a,i*a),p!==`gallery`)){te=!0;return}e.position.lerp(re,n),ne.set(Math.sin(L)*Math.cos(R),Math.sin(R),-Math.cos(L)*Math.cos(R)),s.copy(e.position).addScaledVector(ne,6),e.lookAt(s)}}function Re(t){if(x){let e=x.at;x.at+=t/.82,e<.5&&x.at>=.5&&x.switchScene(),b=q.smoothstep(1-Math.abs(x.at*2-1),.07,.89),x.at>=1&&(x=void 0,b=0,ce())}else c.active?(c.update(t),c.active||ce()):f||Le(t);if(f&&(_!==null&&!m&&(_=Math.min(_+t,nm+em)),z.updateTimer(rm(_))),g||he||ge){let n=z.frame(g),r=Tg?1:1-Math.exp(-t*14);he+=(1-n.x-he)*r,ge+=(1-n.y-ge)*r,Math.abs(he)+Math.abs(ge)<2e-4?(he=ge=0,e.clearViewOffset()):e.setViewOffset(innerWidth,innerHeight,innerWidth*he*.5,innerHeight*ge*.5,innerWidth,innerHeight)}if(!B.active&&!c.active&&!f&&!x&&d===`art`&&(p===`hall`||p===`gallery`&&h<0)){e.updateMatrixWorld();let t=p===`gallery`;ie.copy(t?Dg:Eg).project(e);let n=!t||e.position.z>5.5;z.landmark(ie,t,n)}else z.hideMarker();let n=0;if(A&&(p===`fold`||p===`door`||p===`hall`)){U(E.x,E.y);let e=O.intersectObjects(p===`hall`?i:[r],!1)[0];if(e){let r=k.pressure<.01?1:1-Math.exp(-t*16);k.x+=(e.point.x-k.x)*r,k.y+=(e.point.y-k.y)*r,k.z+=(e.point.z-k.z)*r,n=p===`hall`?.17:.65}}!A&&p===`hall`&&Math.abs(e.position.x)<1.75&&!c.active&&Math.abs(e.position.x)>1.02&&(k.x=Math.sign(e.position.x)*2.02,k.y=e.position.y-.25,k.z=e.position.z,n=.15*q.smoothstep(Math.abs(e.position.x),1.02,1.44)),k.pressure+=(n-k.pressure)*(1-Math.exp(-t*(n?9:4))),k.pressure<1e-4&&(k.pressure=0)}return{update:Re,touch:k,releaseLook:B.release,get basin(){return f},get wash(){return b},get sample(){return rm(_)},get space(){return c.space},get inPassage(){return Math.abs(e.position.x)<3.75&&Math.abs(e.position.z-Q.z)<3.38},get paused(){return m},get focus(){return p===`fold`&&!c.active?e.aspect<1.25?5.25:3.92:0}}}var Ng=new Y(-.86,.68,.46).normalize();function Pg(e=96){let t=Jd(503),n=new Float32Array(e**3);for(let r=0;r<5;r++){let i=6<<r,a=Float32Array.from({length:i**3},()=>(t()-.5)*.53**r),o=t=>Math.floor(t*i/e),s=t=>{let n=t*i/e-o(t);return n*n*(3-2*n)};for(let t=0;t<e;t++){let r=o(t)*i*i,c=(o(t)+1)%i*i*i,l=s(t);for(let u=0;u<e;u++){let d=o(u)*i,f=(o(u)+1)%i*i,p=s(u);for(let m=0;m<e;m++){let h=o(m),g=(h+1)%i,_=s(m),v=e=>a[e+h]*(1-_)+a[e+g]*_;n[(t*e+u)*e+m]+=(v(r+d)*(1-p)+v(r+f)*p)*(1-l)+(v(c+d)*(1-p)+v(c+f)*p)*l}}}}return Uint8Array.from(n,e=>q.clamp(128+e*198,0,255))}var Fg=`
varying vec2 screen;
void main(){ screen = uv; gl_Position = vec4(position.xy, 0., 1.); }
`,Ig=`
precision highp sampler3D;
uniform sampler3D field;
uniform mat4 viewToWorld;
uniform vec3 eye, sun;
uniform float clock;
varying vec2 screen;
#ifdef PANORAMA
vec4 veil;
#else
layout(location = 1) out vec4 veil;
#endif

float density(vec3 p) {
  vec3 q = (p - vec3(clock * 0.54, 0., clock * 0.08)) * vec3(.016,.018,.016);
  float f = texture(field, q).r + .43 * (texture(field, q.yzx * 3.83 + clock * .0009).r - .5);
  float bank = .68 - smoothstep(16.,65.,length(p.xz)) * .16;
  float wisp = smoothstep(7.,14.,length(p.xz)) * (1.-smoothstep(22.,35.,length(p.xz)));
  float altitude = abs(p.y + 15. - 4.*wisp) * .054;
  return max(0., f - altitude + .44 - bank);
}
void main() {
  #ifdef PANORAMA
    float az = (screen.x-.5)*6.2831853;
    float el = (screen.y-.5)*3.1415927;
    vec3 ray = vec3(sin(az)*cos(el),sin(el),cos(az)*cos(el));
  #else
    vec3 ray = normalize((viewToWorld * vec4(screen * 2. - 1., 1., 1.)).xyz);
  #endif
  float facing = clamp(dot(sun,ray),0.,1.);
  vec3 sky = mix(vec3(.785,.85,.93),vec3(.088,.259,.507),smoothstep(-.19,.355,ray.y+.05));
  sky += vec3(1.,.88,.71)*(.25*pow(facing,5.) + 1.6*pow(facing,64.));
  vec3 cirrus = vec3(ray.xz,ray.y*2.8) * 1.35;
  float ice = texture(field,cirrus+clock*.0007).r + .28 * texture(field,cirrus*3.).r;
  sky = mix(sky,vec3(.92,.948,.98),.39*smoothstep(.64,1.26,ice));
  vec3 light = vec3(0.);
  float trans = 1.;
  float jitter = .5 + .36 * (fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5);
  float t = 1. + jitter;
  veil = vec4(0.);
  // Front-to-back transmittance. Split at the near side of the pavilion so the
  // leading wisps can cover its base without a depth edge at cloud resolution.
  float front = max(0.,length(eye)-5.);
  for (int i=0; i<STEPS; i++) {
    float ds = (1. + t * .031) * STEP_SCALE;
    vec3 p = eye + ray * t;
    if ((p.y > 15. && ray.y > 0.) || p.y < -35. || trans < .012 || t > 175.) break;
    float d = density(p);
    if (d > .001) {
      float tau = density(p+sun*1.5)*1.5 + density(p+sun*4.5)*3. + density(p+sun*9.)*5.;
      float direct = exp(-tau*1.27);
      float shade = smoothstep(8.,12., length(p + sun * max(0.,-dot(p,sun))));
      direct *= .42+.58*shade;
      vec3 scatter = mix(vec3(.126,.20,.33),vec3(.365,.46,.61),smoothstep(-24.,-3.,p.y));
      scatter += vec3(1.,.912,.78) * (.54+.40*pow(facing,6.)) * direct;
      scatter = mix(scatter, sky, smoothstep(30.,180.,t)*.82);
      float alpha = 1. - exp(-d*ds*.78);
      light += scatter * (alpha*trans);
      trans *= 1. - alpha;
      veil = mix(veil,vec4(light,1.-trans),1.-smoothstep(front-2.,front+1.,t));
    }
    t += ds;
  }
  gl_FragColor = vec4(light + trans * sky, 1.);
}
`,Lg=bf+`
uniform sampler2D sky, veilMap, subject, depthMap;
uniform vec2 pixel;
uniform float focus,wash;
uniform bool room;
${td}
uniform float scale;
varying vec2 screen;
void main(){
  vec4 model = texture2D(subject,screen);
  float z = texture2D(depthMap,screen).r;
  vec2 streak = vec2(0.);
  if(scale>0. && model.a>.01){
    vec4 prev = clipToPrevious * vec4(vec3(screen,z)*2.-1.,1.);
    streak=velocity(screen,prev)*scale;
    float pixels=length(streak/pixel);
    streak *= min(1.,6./max(.001,pixels))*smoothstep(.28,.81,pixels);
  }
  // Thin-lens defocus at the textile close-up. Split the footprint over
  // the near and far folds while leaving the fibres in the focal plane crisp.
  if(focus>0.) {

    float inverseDepth = mix(20.,.004,z);
    float blur = clamp(abs(focus*inverseDepth-1.)*4.15,.52,3.85);
    vec2 disk = vec2(.87,.49);
    for(int i=0;i<16;i++){
      disk = mat2(-.737,.676,-.676,-.737)*disk;
      model += texture2D(subject,screen + streak*((float(i)-7.5)/16.) + pixel*disk*blur*sqrt((float(i)+.5)/16.));
    }
    model /= 17.;
  } else if(dot(streak,streak)>0.){
    for(int i=1;i<=3;i++){
      vec2 offset = streak*(float(i)/7.);
      model += texture2D(subject,screen+offset)+texture2D(subject,screen-offset);
    }
    model /= 7.;
  }
  vec4 nearCloud = room ? vec4(0.) : texture2D(veilMap,screen);
  vec3 c = texture2D(sky,screen).rgb * (1.-model.a) + nearCloud.rgb * model.a + model.rgb * (1.-nearCloud.a);
  c=scatter(c,screen,z);
  gl_FragColor = vec4(mix(c,vec3(.896,.929,.942),wash),1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb += (fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5) / 255.;
}
`;function Rg(e,t,r,i){let a=t?64:96,o=new Jt(Pg(a),a,a,a);o.format=k,o.minFilter=o.magFilter=c,o.wrapS=o.wrapT=o.wrapR=n,o.needsUpdate=!0;let s=new Kt(1,1,{count:2,depthBuffer:!1}),l=new Kt(1,1,{samples:t?0:4,colorSpace:Pe});l.depthTexture=new Ni(1,1);let d=nd(r,l.depthTexture),f={value:0},p={value:0},m={value:!1},h={value:null},g={value:!1},_=new J,v=new Yt,y=new Y,b={value:0},x=new ro(2,2),S=new X(x,new yo({vertexShader:Fg,fragmentShader:Ig,depthTest:!1,depthWrite:!1,defines:{STEPS:t?33:62,STEP_SCALE:t?`2.0`:`1.0`},uniforms:{field:{value:o},sun:{value:Ng},clock:b,viewToWorld:{value:v},eye:{value:y}}})),C=new X(x,new yo({vertexShader:Fg,fragmentShader:Lg,depthTest:!1,depthWrite:!1,uniforms:{...d.uniforms,pixel:{value:_},depthMap:{value:l.depthTexture},focus:f,room:m,wash:p,air:h,hasAir:g,sky:{value:s.textures[0]},veilMap:{value:s.textures[1]},subject:{value:l.texture}}})),w=kd(x,Fg,i),T=ld(x,Fg,l.depthTexture,d.uniforms),E,D=0;return S.frustumCulled=C.frustumCulled=!1,{trackGallery:d.trackGallery,sampleCamera(e){return E=e,T.sample(e,i.aa)},reset(){d.reset(),T.reset()},resize(n,r){w.resize(n,r,e.domElement.width>n||e.domElement.height>r),T.resize(n,r),l.setSize(n,r),d.resize(n,r),_.set(1/n,1/r);let i=t?.42:.64;s.setSize(Math.ceil(n*i),Math.ceil(r*i))},panorama(){let r=t?1024:1792,i=new Kt(r,r/2,{depthBuffer:!1,wrapS:n,generateMipmaps:!0,minFilter:u}),a=new yo({vertexShader:Fg,fragmentShader:Ig,defines:{...S.material.defines,PANORAMA:1},uniforms:{field:{value:o},sun:{value:Ng},clock:{value:3},eye:{value:new Y(0,-1,0)}}}),s=e.getRenderTarget(),c=new X(x,a);return c.frustumCulled=!1,e.setRenderTarget(i),e.render(c,new ds),e.setRenderTarget(s),a.dispose(),i.texture},render(t,n,r,a,o=0,c=!1,u=0,_){p.value=u,m.value=c,f.value=o,n.updateMatrixWorld(),y.copy(n.position),v.extractRotation(n.matrixWorld).multiply(n.projectionMatrixInverse),b.value=r,c||(e.setRenderTarget(s),e.render(S,n)),e.setRenderTarget(l),e.render(t,n),h.value=_?.integrate(e,n,l)??null,g.value=!!h.value;let x=d.render(e,E,a,t,c,i.enabled?pd(i.shutter):0,i.aa===`temporal`);e.setRenderTarget(T.frame),e.render(C,n);let O=T.resolve(e,n,x&&u===0&&D===0);D=u,w.finish(e,O,n,r)}}}var zg=new URLSearchParams(location.search),Bg=zg.get(`tier`)===`low`||!zg.has(`tier`)&&matchMedia(`(pointer: coarse)`).matches,Vg=new Xu({alpha:!0,powerPreference:`high-performance`});Vg.shadowMap.enabled=!0,Vg.shadowMap.type=1,document.body.appendChild(Vg.domElement);var Hg=new Nn,Ug=new us(40,innerWidth/innerHeight,.05,250),Wg=Ed(zg,Bg),Gg=0,Kg=()=>{Gg=Wg.aa===`temporal`?ad.length:2},qg=()=>{s_.reset(),Kg()},Jg=new J,Yg=()=>{Kg(),Ug.aspect=innerWidth/innerHeight,Ug.updateProjectionMatrix();let e=Zu(new J(innerWidth,innerHeight).multiplyScalar(devicePixelRatio),Bg,2);Vg.setSize(e.x,e.y,!1);let{x:t,y:n}=Qu(Vg,Bg,Jg);Vg.domElement.style.cssText=`width:100%;height:100%;display:block;touch-action:none`,s_.resize(t,n)},Xg=new ps(0xfff0da,1.91);Xg.position.copy(Ng).multiplyScalar(36),Xg.castShadow=!0,Xg.shadow.mapSize.setScalar(Bg?1024:2048),Object.assign(Xg.shadow.camera,{left:-16,right:16,top:16,bottom:-16,far:65}),Xg.shadow.normalBias=.032,Xg.shadow.bias=-3e-4,Xg.shadow.radius=4,Hg.add(Xg,new Qo(0xe1edff,0xcad6e5,1.56));var Zg=ep(),Qg=Pf(`wrap`,Bg),$g=Wd(Qg.geometry),e_=new wn;Hg.add(e_);var t_=ap(Zg,`wrap`,Bg,$g)(Hg,Qg.geometry,e_),n_=Kd(Qg.geometry,$g);Hg.add(n_.mesh);var r_=cp(Qg.geometry,Bg,Zg,{kind:`wrap`,pattern:$g});Hg.add(r_.mesh),r_.lining&&e_.add(r_.lining);var i_=Ff(Qg.geometry),a_=ap(Zg,`binding`,Bg)(Hg,i_.geometry),o_=$p(Hg,Zg,Bg,q.clamp(Number(zg.get(`light`)??1)||0,0,1.5)),s_=Rg(Vg,Bg,[t_,a_,n_.mesh,...o_.curtains],Wg);Yg(),addEventListener(`resize`,Yg);var c_,l_,u_,d_=()=>l_??=s_.panorama();o_.updateReflection(Qg.geometry,d_(),Ng);function f_(){return c_||(c_=Ih(Zg,d_(),Bg),s_.trackGallery(c_.movingSurface,c_.scene)),c_}var p_=Mg(Ug,Vg.domElement,zg,t_,o_.curtains,f_),m_=q.clamp(Number(zg.get(`wind`)??1)||0,0,2);Md(zg,Bg,Wg,p_.releaseLook,qg,()=>Jg.x+` × `+Jg.y);var h_=new Yt,g_=new Yt,__={...Mf};Ko.onLoad=qg,Vg.domElement.addEventListener(`webglcontextrestored`,qg);var v_=fd();document.addEventListener(`visibilitychange`,()=>{v_.reset(),qg()});var y_=Number(zg.get(`time`)),b_=Number.isFinite(y_)?y_:0;Vg.setAnimationLoop(e=>{if(document.hidden)return;let t=v_.tick(e);if(t===null)return;p_.update(t),p_.paused||(b_+=t);let n=m_*(.77+.44*(.5+.5*Math.sin(.49*b_+.42*Math.sin(b_*.28)))**4);Ug.updateMatrixWorld();let{x:r,y:i,z:a,pressure:o}=p_.touch,s=o>0?Math.abs(o-__.pressure)>1e-4||Math.hypot(r-__.x,i-__.y,a-__.z)>1e-4:__.pressure>0;if(!p_.paused||s||p_.wash>0||!Ug.matrixWorld.equals(h_)||!Ug.projectionMatrix.equals(g_))Object.assign(__,p_.touch),h_.copy(Ug.matrixWorld),g_.copy(Ug.projectionMatrix),Kg();else if(Gg>0)Gg--;else return;let c=s_.sampleCamera(Ug);if(p_.basin){let e=u_??=mm(Zg,d_(),Bg);e.prepare(Vg,c,b_,p_.sample),s_.render(e.scene,c,b_,t,5.13,!0,p_.wash);return}if(p_.space===`gallery`){let e=f_();e.gate.render(Vg,c,e=>(o_.update(b_,n,Mf,e),Hg)),e.prepare(Vg,c,b_,n),s_.render(e.scene,c,b_,t,0,!0,p_.wash,e.volume);return}Qg.update(b_,n,p_.touch),i_.update(),o_.updateReflection(Qg.geometry,d_(),Ng),n_.update(b_,n);let l=c.position.length(),u=l<12.7&&Math.hypot(c.position.x,c.position.z)>6&&c.position.y<5;u||l<39&&l>9?r_.update(c,u?10:20):r_.mesh.visible=!1,e_.visible=u&&r_.mesh.visible,l<9.7&&(r_.mesh.visible=!1),o_.update(b_,n,p_.touch,c),p_.inPassage&&o_.gate.render(Vg,c,e=>{let t=f_();return t.prepare(Vg,e,b_,n),t}),s_.render(Hg,c,b_,t,p_.focus,!1,p_.wash)});