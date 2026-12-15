var e={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},n=`attached`,r=1e3,i=1001,a=1002,o=1003,s=1004,c=1005,l=1006,u=1007,d=1008,f=1009,p=1010,m=1011,h=1012,g=1013,_=1014,v=1015,y=1016,b=1017,x=1018,S=1020,C=35902,w=35899,T=1021,E=1022,D=1023,O=1026,k=1027,A=1028,j=1029,M=1030,N=1031,P=1033,ee=33776,F=33777,I=33778,L=33779,te=35840,ne=35841,re=35842,ie=35843,ae=36196,R=37492,z=37496,oe=37488,se=37489,ce=37490,le=37491,ue=37808,de=37809,fe=37810,pe=37811,me=37812,he=37813,ge=37814,_e=37815,ve=37816,ye=37817,be=37818,xe=37819,Se=37820,Ce=37821,we=36492,Te=36494,Ee=36495,De=36283,Oe=36284,ke=36285,B=36286,Ae=2300,je=2301,Me=2302,V=2303,Ne=2400,H=2401,Pe=2402,Fe=2500,Ie=3200,Le=`srgb`,Re=`srgb-linear`,ze=`linear`,Be=`srgb`,Ve=7680,He=35044,Ue=35048,We=2e3;function Ge(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ke(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function U(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function qe(){let e=U(`canvas`);return e.style.display=`block`,e}var Je={};function Ye(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Xe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=Xe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=Xe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ze(...e){let t=e.join(` `);t in Je||(Je[t]=!0,W(...e))}function Qe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var $e={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nt=1234567,rt=Math.PI/180,it=180/Math.PI;function at(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tt[e&255]+tt[e>>8&255]+tt[e>>16&255]+tt[e>>24&255]+`-`+tt[t&255]+tt[t>>8&255]+`-`+tt[t>>16&15|64]+tt[t>>24&255]+`-`+tt[n&63|128]+tt[n>>8&255]+`-`+tt[n>>16&255]+tt[n>>24&255]+tt[r&255]+tt[r>>8&255]+tt[r>>16&255]+tt[r>>24&255]).toLowerCase()}function ot(e,t,n){return Math.max(t,Math.min(n,e))}function st(e,t){return(e%t+t)%t}function ct(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function lt(e,t,n){return e===t?0:(n-e)/(t-e)}function ut(e,t,n){return(1-n)*e+n*t}function dt(e,t,n,r){return ut(e,t,1-Math.exp(-n*r))}function ft(e,t=1){return t-Math.abs(st(e,t*2)-t)}function pt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function mt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function ht(e,t){return e+Math.floor(Math.random()*(t-e+1))}function gt(e,t){return e+Math.random()*(t-e)}function _t(e){return e*(.5-Math.random())}function vt(e){e!==void 0&&(nt=e);let t=nt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yt(e){return e*rt}function bt(e){return e*it}function xt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function St(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Ct(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function wt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Tt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Et(e,t){if(t.constructor===Float32Array)return e;let n=Tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Dt(e,t){if(t.constructor===Float32Array)return e;let n=Tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var K={DEG2RAD:rt,RAD2DEG:it,generateUUID:at,clamp:ot,euclideanModulo:st,mapLinear:ct,inverseLerp:lt,lerp:ut,damp:dt,pingpong:ft,smoothstep:pt,smootherstep:mt,randInt:ht,randFloat:gt,randFloatSpread:_t,seededRandom:vt,degToRad:yt,radToDeg:bt,isPowerOfTwo:xt,ceilPowerOfTwo:St,floorPowerOfTwo:Ct,setQuaternionFromProperEuler:wt,normalize:Dt,denormalize:Et},q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(At.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(At.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kt.copy(this).projectOnVector(e),this.sub(kt)}reflect(e){return this.sub(kt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kt=new J,At=new Ot,jt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ze(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Mt.makeScale(e,t)),this}rotate(e){return Ze(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Mt.makeRotation(-e)),this}translate(e,t){return Ze(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Mt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mt=new jt,Nt=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pt=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ft(){let e={enabled:!0,workingColorSpace:Re,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Lt(e.r),e.g=Lt(e.g),e.b=Lt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Rt(e.r),e.g=Rt(e.g),e.b=Rt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ze:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Re]:{primaries:t,whitePoint:r,transfer:ze,toXYZ:Nt,fromXYZ:Pt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:Nt,fromXYZ:Pt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),e}var It=Ft();function Lt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Rt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var zt,Bt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zt===void 0&&(zt=U(`canvas`)),zt.width=e.width,zt.height=e.height;let t=zt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=zt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=U(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Lt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Lt(t[e]/255)*255):t[e]=Lt(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Vt=0,Ht=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vt++}),this.uuid=at(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ut(r[t].image)):e.push(Ut(r[t]))}else e=Ut(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ut(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Bt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var Wt=0,Gt=new J,Kt=class e extends et{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=i,a=i,o=l,s=d,c=D,u=f,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wt++}),this.uuid=at(),this.name=``,this.source=new Ht(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=c,this.internalFormat=null,this.type=u,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gt).x}get height(){return this.source.getSize(Gt).y}get depth(){return this.source.getSize(Gt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case r:e.x-=Math.floor(e.x);break;case i:e.x=e.x<0?0:1;break;case a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case r:e.y-=Math.floor(e.y);break;case i:e.y=e.y<0?0:1;break;case a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null,Kt.DEFAULT_MAPPING=300,Kt.DEFAULT_ANISOTROPY=1;var qt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jt=class extends et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:l,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Kt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:l,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ht(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Yt=class extends Jt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xt=class extends Kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Zt=class extends Kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Y=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Qt.setFromMatrixColumn(e,0).length(),i=1/Qt.setFromMatrixColumn(e,1).length(),a=1/Qt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(en,e,tn)}lookAt(e,t,n){let r=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),nn.crossVectors(n,an),nn.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),nn.crossVectors(n,an)),nn.normalize(),rn.crossVectors(an,nn),r[0]=nn.x,r[4]=rn.x,r[8]=an.x,r[1]=nn.y,r[5]=rn.y,r[9]=an.y,r[2]=nn.z,r[6]=rn.z,r[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Qt.set(r[0],r[1],r[2]).length(),o=Qt.set(r[4],r[5],r[6]).length(),s=Qt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),$t.copy(this);let c=1/a,l=1/o,u=1/s;return $t.elements[0]*=c,$t.elements[1]*=c,$t.elements[2]*=c,$t.elements[4]*=l,$t.elements[5]*=l,$t.elements[6]*=l,$t.elements[8]*=u,$t.elements[9]*=u,$t.elements[10]*=u,t.setFromRotationMatrix($t),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qt=new J,$t=new Y,en=new J(0,0,0),tn=new J(1,1,1),nn=new J,rn=new J,an=new J,on=new Y,sn=new Ot,cn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ot(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ot(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return on.makeRotationFromQuaternion(e),this.setFromRotationMatrix(on,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sn.setFromEuler(this),this.setFromQuaternion(sn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER=`XYZ`;var ln=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},un=0,dn=new J,fn=new Ot,pn=new Y,mn=new J,hn=new J,gn=new J,_n=new Ot,vn=new J(1,0,0),yn=new J(0,1,0),bn=new J(0,0,1),xn={type:`added`},Sn={type:`removed`},Cn={type:`childadded`,child:null},wn={type:`childremoved`,child:null},Tn=class e extends et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:un++}),this.uuid=at(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new cn,r=new Ot,i=new J(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Y},normalMatrix:{value:new jt}}),this.matrix=new Y,this.matrixWorld=new Y,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ln,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.multiply(fn),this}rotateOnWorldAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.premultiply(fn),this}rotateX(e){return this.rotateOnAxis(vn,e)}rotateY(e){return this.rotateOnAxis(yn,e)}rotateZ(e){return this.rotateOnAxis(bn,e)}translateOnAxis(e,t){return dn.copy(e).applyQuaternion(this.quaternion),this.position.add(dn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vn,e)}translateY(e){return this.translateOnAxis(yn,e)}translateZ(e){return this.translateOnAxis(bn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mn.copy(e):mn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(hn,mn,this.up):pn.lookAt(mn,hn,this.up),this.quaternion.setFromRotationMatrix(pn),r&&(pn.extractRotation(r.matrixWorld),fn.setFromRotationMatrix(pn),this.quaternion.premultiply(fn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(G(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sn),wn.child=e,this.dispatchEvent(wn),wn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,e,gn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,_n,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Tn.DEFAULT_UP=new J(0,1,0),Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=class extends Tn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Dn={type:`move`},On=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},An={h:0,s:0,l:0},jn={h:0,s:0,l:0};function Mn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Nn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Le){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=It.workingColorSpace){if(e=st(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Mn(i,r,e+1/3),this.g=Mn(i,r,e),this.b=Mn(i,r,e-1/3)}return It.colorSpaceToWorking(this,r),this}setStyle(e,t=Le){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Le){let n=kn[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Lt(e.r),this.g=Lt(e.g),this.b=Lt(e.b),this}copyLinearToSRGB(e){return this.r=Rt(e.r),this.g=Rt(e.g),this.b=Rt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Le){return It.workingToColorSpace(Pn.copy(this),e),Math.round(ot(Pn.r*255,0,255))*65536+Math.round(ot(Pn.g*255,0,255))*256+Math.round(ot(Pn.b*255,0,255))}getHexString(e=Le){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,r=Pn.g,i=Pn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Le){It.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,r=Pn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(jn);let n=ut(An.h,jn.h,t),r=ut(An.s,jn.s,t),i=ut(An.l,jn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Nn;Nn.NAMES=kn;var Fn=class extends Tn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new J,Ln=new J,Rn=new J,zn=new J,Bn=new J,Vn=new J,Hn=new J,Un=new J,Wn=new J,Gn=new J,Kn=new qt,qn=new qt,Jn=new qt,Yn=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),In.subVectors(e,t),r.cross(In);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){In.subVectors(r,t),Ln.subVectors(n,t),Rn.subVectors(e,t);let a=In.dot(In),o=In.dot(Ln),s=In.dot(Rn),c=Ln.dot(Ln),l=Ln.dot(Rn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zn)!==null&&zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,zn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,zn.x),s.addScaledVector(a,zn.y),s.addScaledVector(o,zn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Kn.setScalar(0),qn.setScalar(0),Jn.setScalar(0),Kn.fromBufferAttribute(e,t),qn.fromBufferAttribute(e,n),Jn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Kn,i.x),a.addScaledVector(qn,i.y),a.addScaledVector(Jn,i.z),a}static isFrontFacing(e,t,n,r){return In.subVectors(n,t),Ln.subVectors(e,t),In.cross(Ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),In.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Bn.subVectors(r,n),Vn.subVectors(i,n),Un.subVectors(e,n);let s=Bn.dot(Un),c=Vn.dot(Un);if(s<=0&&c<=0)return t.copy(n);Wn.subVectors(e,r);let l=Bn.dot(Wn),u=Vn.dot(Wn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Bn,a);Gn.subVectors(e,i);let f=Bn.dot(Gn),p=Vn.dot(Gn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Vn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Hn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Hn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Bn,a).addScaledVector(Vn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Qn):Qn.fromBufferAttribute(r,t),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),$n.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),$n.copy(e.boundingBox)),$n.applyMatrix4(e.matrixWorld),this.union($n)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),sr.subVectors(this.max,or),er.subVectors(e.a,or),tr.subVectors(e.b,or),nr.subVectors(e.c,or),rr.subVectors(tr,er),ir.subVectors(nr,tr),ar.subVectors(er,nr);let t=[0,-rr.z,rr.y,0,-ir.z,ir.y,0,-ar.z,ar.y,rr.z,0,-rr.x,ir.z,0,-ir.x,ar.z,0,-ar.x,-rr.y,rr.x,0,-ir.y,ir.x,0,-ar.y,ar.x,0];return!ur(t,er,tr,nr,sr)||(t=[1,0,0,0,1,0,0,0,1],!ur(t,er,tr,nr,sr))?!1:(cr.crossVectors(rr,ir),t=[cr.x,cr.y,cr.z],ur(t,er,tr,nr,sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new J,new J,new J,new J,new J,new J,new J,new J],Qn=new J,$n=new Xn,er=new J,tr=new J,nr=new J,rr=new J,ir=new J,ar=new J,or=new J,sr=new J,cr=new J,lr=new J;function ur(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){lr.fromArray(e,a);let o=i.x*Math.abs(lr.x)+i.y*Math.abs(lr.y)+i.z*Math.abs(lr.z),s=t.dot(lr),c=n.dot(lr),l=r.dot(lr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var dr=fr();function fr(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function pr(e){Math.abs(e)>65504&&W(`DataUtils.toHalfFloat(): Value out of range.`),e=ot(e,-65504,65504),dr.floatView[0]=e;let t=dr.uint32View[0],n=t>>23&511;return dr.baseTable[n]+((t&8388607)>>dr.shiftTable[n])}function mr(e){let t=e>>10;return dr.uint32View[0]=dr.mantissaTable[dr.offsetTable[t]+(e&1023)]+dr.exponentTable[t],dr.floatView[0]}var hr=class{static toHalfFloat(e){return pr(e)}static fromHalfFloat(e){return mr(e)}},gr=new J,_r=new q,vr=0,yr=class extends et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=He,this.updateRanges=[],this.gpuType=v,this.version=0,this._normalizationScale=e===void 0?void 0:Tt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXY(t,_r.x,_r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix4(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyNormalMatrix(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.transformDirection(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.array):Math.round(e*t)}},br=class extends yr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xr=class extends yr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Sr=class extends yr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cr=new Xn,wr=new J,Tr=new J,Er=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Cr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(Tr)),this.expandByPoint(wr.copy(e.center).sub(Tr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dr=0,Or=new Y,kr=new Tn,Ar=new J,jr=new Xn,Mr=new Xn,Nr=new J,Pr=class e extends et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dr++}),this.uuid=at(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ge(e)?xr:br)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new jt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Or.makeRotationFromQuaternion(e),this.applyMatrix4(Or),this}rotateX(e){return Or.makeRotationX(e),this.applyMatrix4(Or),this}rotateY(e){return Or.makeRotationY(e),this.applyMatrix4(Or),this}rotateZ(e){return Or.makeRotationZ(e),this.applyMatrix4(Or),this}translate(e,t,n){return Or.makeTranslation(e,t,n),this.applyMatrix4(Or),this}scale(e,t,n){return Or.makeScale(e,t,n),this.applyMatrix4(Or),this}lookAt(e){return kr.lookAt(e),kr.updateMatrix(),this.applyMatrix4(kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Sr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];jr.setFromBufferAttribute(n),this.morphTargetsRelative?(Nr.addVectors(this.boundingBox.min,jr.min),this.boundingBox.expandByPoint(Nr),Nr.addVectors(this.boundingBox.max,jr.max),this.boundingBox.expandByPoint(Nr)):(this.boundingBox.expandByPoint(jr.min),this.boundingBox.expandByPoint(jr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(jr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Mr.setFromBufferAttribute(n),this.morphTargetsRelative?(Nr.addVectors(jr.min,Mr.min),jr.expandByPoint(Nr),Nr.addVectors(jr.max,Mr.max),jr.expandByPoint(Nr)):(jr.expandByPoint(Mr.min),jr.expandByPoint(Mr.max))}jr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Nr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Nr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Nr.fromBufferAttribute(a,t),o&&(Ar.fromBufferAttribute(e,t),Nr.add(Ar)),r=Math.max(r,n.distanceToSquared(Nr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new yr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new yr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nr.fromBufferAttribute(e,t),Nr.normalize(),e.setXYZ(t,Nr.x,Nr.y,Nr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new yr(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=He,this.updateRanges=[],this.version=0,this.uuid=at()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ir(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ir(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ir(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=at()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Lr=new J,Rr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Tt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyMatrix4(e),this.setXYZ(t,Lr.x,Lr.y,Lr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyNormalMatrix(e),this.setXYZ(t,Lr.x,Lr.y,Lr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.transformDirection(e),this.setXYZ(t,Lr.x,Lr.y,Lr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ye(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new yr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ye(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.data.array):Math.round(e*t)}},zr=new J,Br=new J,Vr=new jt,Hr=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=zr.subVectors(n,t).cross(Br.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(zr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vr.getNormalMatrix(e),r=this.coplanarPoint(zr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ur=0,Wr=class extends et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ur++}),this.uuid=at(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ve,this.stencilZFail=Ve,this.stencilZPass=Ve,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Nn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Hr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new q().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Gr=new J,Kr=new J,qr=new J,Jr=new J,Yr=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gr.copy(this.origin).addScaledVector(this.direction,t),Gr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Kr.copy(e).add(t).multiplyScalar(.5),qr.copy(t).sub(e).normalize(),Jr.copy(this.origin).sub(Kr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(qr),o=Jr.dot(this.direction),s=-Jr.dot(qr),c=Jr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Kr).addScaledVector(qr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Gr.subVectors(e.center,this.origin);let n=Gr.dot(this.direction),r=Gr.dot(Gr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Gr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,I=T-P*D,L=E-ee*D,te=O-P*A,ne=k-ee*A,re=j-P*N,ie=M-ee*N,ae=re*ne-ie*te,R=I*ie-L*re,z=te*L-ne*I;if(r){if(ae<0||R<0||z<0)return null}else if((ae<0||R<0||z<0)&&(ae>0||R>0||z>0))return null;let oe=ae+R+z;if(oe===0)return null;let se=F*(ae*D+R*A+z*N);return(oe>0?se<0:se>0)?null:this.at(se/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xr=class extends Wr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Nn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zr=new Y,Qr=new Yr,$r=new Er,ei=new J,ti=new J,ni=new J,ri=new J,ii=new J,ai=new J,oi=new J,si=new J,X=class extends Tn{constructor(e=new Pr,t=new Xr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ai.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ii.fromBufferAttribute(s,e),a?ai.addScaledVector(ii,r):ai.addScaledVector(ii.sub(t),r))}t.add(ai)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(i),Qr.copy(e.ray).recast(e.near),$r.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere($r,ei)===null||Qr.origin.distanceToSquared(ei)>(e.far-e.near)**2)||(Zr.copy(i).invert(),Qr.copy(e.ray).applyMatrix4(Zr),(n.boundingBox===null||Qr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=li(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=li(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=li(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=li(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ci(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;si.copy(s),si.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(si);return l<n.near||l>n.far?null:{distance:l,point:si.clone(),object:e}}function li(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ti),e.getVertexPosition(c,ni),e.getVertexPosition(l,ri);let u=ci(e,t,n,r,ti,ni,ri,oi);if(u){let e=new J;Yn.getBarycoord(oi,ti,ni,ri,e),i&&(u.uv=Yn.getInterpolatedAttribute(i,s,c,l,e,new q)),a&&(u.uv1=Yn.getInterpolatedAttribute(a,s,c,l,e,new q)),o&&(u.normal=Yn.getInterpolatedAttribute(o,s,c,l,e,new J),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new J,materialIndex:0};Yn.getNormal(ti,ni,ri,t.normal),u.face=t,u.barycoord=e}return u}var ui=new qt,di=new qt,fi=new qt,pi=new qt,mi=new Y,hi=new J,gi=new Er,_i=new Y,vi=new Yr,yi=class extends X{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=n,this.bindMatrix=new Y,this.bindMatrixInverse=new Y,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,hi),this.boundingBox.expandByPoint(hi)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Er),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,hi),this.boundingSphere.expandByPoint(hi)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gi.copy(this.boundingSphere),gi.applyMatrix4(r),e.ray.intersectsSphere(gi)!==!1&&(_i.copy(r).invert(),vi.copy(e.ray).applyMatrix4(_i),(this.boundingBox===null||vi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,vi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new qt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():W(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;di.fromBufferAttribute(r.attributes.skinIndex,e),fi.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ui.copy(t),t.set(0,0,0,0)):(ui.set(t.x,t.y,t.z,1),t.set(0,0,0)),ui.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=fi.getComponent(e);if(r!==0){let i=di.getComponent(e);mi.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(pi.copy(ui).applyMatrix4(mi),r)}}return t.isVector4&&(t.w=ui.w),t.applyMatrix4(this.bindMatrixInverse)}},bi=class extends Tn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},xi=class extends Kt{constructor(e=null,t=1,n=1,r,i,a,s,c,l=o,u=o,d,f){super(null,a,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Si=new Y,Ci=new Y,wi=class e{constructor(e=[],t=[]){this.uuid=at(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){W(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new Y)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new Y;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Ci;Si.multiplyMatrices(i,t[r]),Si.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new xi(t,e,e,D,v);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(W(`Skeleton: No bone found with UUID:`,r),i=new bi),this.bones.push(i),this.boneInverses.push(new Y().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Ti=class extends yr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ei=new Y,Di=new Y,Oi=[],ki=new Xn,Ai=new Y,ji=new X,Mi=new Er,Ni=class extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ai)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ei),ki.copy(e.boundingBox).applyMatrix4(Ei),this.boundingBox.union(ki)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Er),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ei),Mi.copy(e.boundingSphere).applyMatrix4(Ei),this.boundingSphere.union(Mi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ji.geometry=this.geometry,ji.material=this.material,ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mi.copy(this.boundingSphere),Mi.applyMatrix4(n),e.ray.intersectsSphere(Mi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ei),Di.multiplyMatrices(n,Ei),ji.matrixWorld=Di,ji.raycast(e,Oi);for(let e=0,n=Oi.length;e<n;e++){let n=Oi[e];n.instanceId=i,n.object=this,t.push(n)}Oi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(r*this.count),r,this.count,A,v));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pi=new Er,Fi=new q(.5,.5),Ii=new J,Li=class{constructor(e=new Hr,t=new Hr,n=new Hr,r=new Hr,i=new Hr,a=new Hr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=We,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476+Fi.distanceTo(e.center),Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ii.x=r.normal.x>0?e.max.x:e.min.x,Ii.y=r.normal.y>0?e.max.y:e.min.y,Ii.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ii)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ri=new Y,zi=class e{constructor(){this.coordinateSystem=We,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ri.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Li),n[e].setFromProjectionMatrix(Ri,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Li),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Bi=class extends Wr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Nn(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vi=new J,Hi=new J,Ui=new Y,Wi=new Yr,Gi=new Er,Ki=new J,qi=new J,Ji=class extends Tn{constructor(e=new Pr,t=new Bi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Vi.fromBufferAttribute(t,e-1),Hi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Vi.distanceTo(Hi);e.setAttribute(`lineDistance`,new Sr(n,1))}else W(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gi.copy(n.boundingSphere),Gi.applyMatrix4(r),Gi.radius+=i,e.ray.intersectsSphere(Gi)===!1)return;Ui.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(Ui);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Yi(this,e,Wi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Yi(this,e,Wi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Yi(this,e,Wi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Yi(this,e,Wi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Yi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Vi.fromBufferAttribute(s,i),Hi.fromBufferAttribute(s,a),n.distanceSqToSegment(Vi,Hi,Ki,qi)>r)return;Ki.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ki);if(!(c<t.near||c>t.far))return{distance:c,point:qi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Xi=new J,Zi=new J,Qi=class extends Ji{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Xi.fromBufferAttribute(t,e),Zi.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Xi.distanceTo(Zi);e.setAttribute(`lineDistance`,new Sr(n,1))}else W(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},$i=class extends Ji{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ea=class extends Wr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Nn(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ta=new Y,na=new Yr,ra=new Er,ia=new J,aa=class extends Tn{constructor(e=new Pr,t=new ea){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),ra.radius+=i,e.ray.intersectsSphere(ra)===!1)return;ta.copy(r).invert(),na.copy(e.ray).applyMatrix4(ta);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ia.fromBufferAttribute(l,n),oa(ia,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ia.fromBufferAttribute(l,a),oa(ia,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function oa(e,t,n,r,i,a,o){let s=na.distanceSqToPoint(e);if(s<n){let n=new J;na.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var sa=class extends Kt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ca=class extends Kt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},la=class extends Kt{constructor(e,t,n=_,r,i,a,s=o,c=o,l,u=O,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ht(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ua=class extends la{constructor(e,t=_,n=301,r,i,a=o,s=o,c,l=O){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},da=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fa=class e extends Pr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Sr(c,3)),this.setAttribute(`normal`,new Sr(l,3)),this.setAttribute(`uv`,new Sr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pa=class e extends Pr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new J,l=new q;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Sr(a,3)),this.setAttribute(`normal`,new Sr(o,3)),this.setAttribute(`uv`,new Sr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ma=class e extends Pr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Sr(u,3)),this.setAttribute(`normal`,new Sr(d,3)),this.setAttribute(`uv`,new Sr(f,2));function _(){let a=new J,_=new J,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new q,m=new J,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ha=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new q:new J);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,r=[],i=[],a=[],o=new J,s=new Y;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new J)}i[0]=new J,a[0]=new J;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ot(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ot(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ga=class extends ha{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new q){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_a=class extends ga{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function va(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ya=new J,ba=new J,xa=new va,Sa=new va,Ca=new va,wa=class extends ha{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new J){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ba.subVectors(r[0],r[1]).add(r[0]),c=ba);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ya.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ya),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),xa.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Sa.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Ca.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(xa.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Sa.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Ca.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(xa.calc(s),Sa.calc(s),Ca.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ta(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Ea(e,t){let n=1-e;return n*n*t}function Da(e,t){return 2*(1-e)*e*t}function Oa(e,t){return e*e*t}function ka(e,t,n,r){return Ea(e,t)+Da(e,n)+Oa(e,r)}function Aa(e,t){let n=1-e;return n*n*n*t}function ja(e,t){let n=1-e;return 3*n*n*e*t}function Ma(e,t){return 3*(1-e)*e*e*t}function Na(e,t){return e*e*e*t}function Pa(e,t,n,r,i){return Aa(e,t)+ja(e,n)+Ma(e,r)+Na(e,i)}var Fa=class extends ha{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Pa(e,r.x,i.x,a.x,o.x),Pa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends ha{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Pa(e,r.x,i.x,a.x,o.x),Pa(e,r.y,i.y,a.y,o.y),Pa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},La=class extends ha{constructor(e=new q,t=new q){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends ha{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new J){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends ha{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ka(e,r.x,i.x,a.x),ka(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends ha{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ka(e,r.x,i.x,a.x),ka(e,r.y,i.y,a.y),ka(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends ha{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new q){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Ta(o,s.x,c.x,l.x,u.x),Ta(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this}},Ha=Object.freeze({__proto__:null,ArcCurve:_a,CatmullRomCurve3:wa,CubicBezierCurve:Fa,CubicBezierCurve3:Ia,EllipseCurve:ga,LineCurve:La,LineCurve3:Ra,QuadraticBezierCurve:za,QuadraticBezierCurve3:Ba,SplineCurve:Va}),Ua=class extends ha{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Ha[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Ha[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Wa=class extends Ua{constructor(e){super(),this.type=`Path`,this.currentPoint=new q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new La(this.currentPoint.clone(),new q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new za(this.currentPoint.clone(),new q(e,t),new q(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Fa(this.currentPoint.clone(),new q(e,t),new q(n,r),new q(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Va([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ga(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ga=class extends Wa{constructor(e){super(e),this.uuid=at(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Wa().fromJSON(n))}return this}};function Ka(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=qa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=eo(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ya(a,o,n,s,c,l,0),o}function qa(e,t,n,r,i){let a;if(i===To(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=So(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=So(i/r|0,e[i],e[i+1],a);return a&&mo(a,a.next)&&(Co(a),a=a.next),a}function Ja(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(mo(n,n.next)||po(n.prev,n,n.next)===0)){if(Co(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ya(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ao(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Za(e,r,i,a):Xa(e))t.push(c.i,e.i,l.i),Co(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Qa(Ja(e),t),Ya(e,t,n,r,i,a,2)):o===2&&$a(e,t,n,r,i,a):Ya(Ja(e),t,n,r,i,a,1);break}}}function Xa(e){let t=e.prev,n=e,r=e.next;if(po(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&uo(i,s,a,c,o,l,m.x,m.y)&&po(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Za(e,t,n,r){let i=e.prev,a=e,o=e.next;if(po(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=so(p,m,t,n,r),v=so(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&uo(s,u,c,d,l,f,y.x,y.y)&&po(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&uo(s,u,c,d,l,f,b.x,b.y)&&po(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&uo(s,u,c,d,l,f,y.x,y.y)&&po(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&uo(s,u,c,d,l,f,b.x,b.y)&&po(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Qa(e,t){let n=e;do{let r=n.prev,i=n.next.next;!mo(r,i)&&ho(r,n,n.next,i)&&yo(r,i)&&yo(i,r)&&(t.push(r.i,n.i,i.i),Co(n),Co(n.next),n=e=i),n=n.next}while(n!==e);return Ja(n)}function $a(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&fo(o,e)){let s=xo(o,e);o=Ja(o,o.next),s=Ja(s,s.next),Ya(o,t,n,r,i,a,0),Ya(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function eo(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=qa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(co(o))}i.sort(to);for(let e=0;e<i.length;e++)n=no(i[e],n);return n}function to(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function no(e,t){let n=ro(e,t);if(!n)return t;let r=xo(n,e);return Ja(r,r.next),Ja(n,n.next)}function ro(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(mo(e,n))return n;do{if(mo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&lo(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);yo(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&io(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function io(e,t){return po(e.prev,e,t.prev)<0&&po(t.next,e,e.next)<0}function ao(e,t,n,r){let i=e;do i.z===0&&(i.z=so(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,oo(i)}function oo(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function so(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function co(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function lo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function uo(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&lo(e,t,n,r,i,a,o,s)}function fo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!vo(e,t)&&(yo(e,t)&&yo(t,e)&&bo(e,t)&&(po(e.prev,e,t.prev)||po(e,t.prev,t))||mo(e,t)&&po(e.prev,e,e.next)>0&&po(t.prev,t,t.next)>0)}function po(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function mo(e,t){return e.x===t.x&&e.y===t.y}function ho(e,t,n,r){let i=_o(po(e,t,n)),a=_o(po(e,t,r)),o=_o(po(n,r,e)),s=_o(po(n,r,t));return!!(i!==a&&o!==s||i===0&&go(e,n,t)||a===0&&go(e,r,t)||o===0&&go(n,e,r)||s===0&&go(n,t,r))}function go(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function _o(e){return e>0?1:e<0?-1:0}function vo(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ho(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function yo(e,t){return po(e.prev,e,e.next)<0?po(e,t,e.next)>=0&&po(e,e.prev,t)>=0:po(e,t,e.prev)<0||po(e,e.next,t)<0}function bo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function xo(e,t){let n=wo(e.i,e.x,e.y),r=wo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function So(e,t,n,r){let i=wo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Co(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function wo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function To(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Eo=class{static triangulate(e,t,n=2){return Ka(e,t,n)}},Do=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Oo(e),ko(n,e);let a=e.length;t.forEach(Oo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ko(n,t[e]);let o=Eo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Oo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ko(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ao=class e extends Pr{constructor(e=new Ga([new q(.5,.5),new q(-.5,.5),new q(-.5,-.5),new q(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Sr(r,3)),this.setAttribute(`uv`,new Sr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?jo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new J,b=new J,x=new J}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Do.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Do.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||G(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new q(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new q(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=Do.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=Do.triangulateShape(e,t)}let F=ee.length,I=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],I):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],I):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}L(),te();function L(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=ee[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=ee[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=ee[e];ie(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=ee[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function te(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){R(e),R(t),R(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);z(o[0]),z(o[1]),z(o[2])}function ae(e,t,i,a){R(e),R(t),R(a),R(t),R(i),R(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);z(s[0]),z(s[1]),z(s[3]),z(s[1]),z(s[2]),z(s[3])}function R(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function z(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Mo(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ha[i.type]().fromJSON(i)),new e(r,t.options)}},jo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new q(a,o),new q(s,c),new q(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new q(o,1-c),new q(l,1-d),new q(f,1-m),new q(h,1-_)]:[new q(s,1-c),new q(u,1-d),new q(p,1-m),new q(g,1-_)]}};function Mo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var No=class e extends Pr{constructor(e=[new q(0,-.5),new q(.5,0),new q(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ot(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new J,d=new q,f=new J,p=new J,m=new J,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Sr(a,3)),this.setAttribute(`uv`,new Sr(o,2)),this.setAttribute(`normal`,new Sr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Po=class e extends Pr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Sr(p,3)),this.setAttribute(`normal`,new Sr(m,3)),this.setAttribute(`uv`,new Sr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Fo=class e extends Pr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new J,p=new q;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Sr(s,3)),this.setAttribute(`normal`,new Sr(c,3)),this.setAttribute(`uv`,new Sr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Io=class e extends Pr{constructor(e=new Ga([new q(0,.5),new q(-.5,-.5),new q(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Sr(r,3)),this.setAttribute(`normal`,new Sr(i,3)),this.setAttribute(`uv`,new Sr(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Do.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Do.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Do.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Lo(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Lo(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Ro=class e extends Pr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Sr(p,3)),this.setAttribute(`normal`,new Sr(m,3)),this.setAttribute(`uv`,new Sr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},zo=class e extends Pr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new J,f=new J,p=new J;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Sr(c,3)),this.setAttribute(`normal`,new Sr(l,3)),this.setAttribute(`uv`,new Sr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Bo=class e extends Pr{constructor(e=new Ba(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new J,s=new J,c=new q,l=new J,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Sr(u,3)),this.setAttribute(`normal`,new Sr(d,3)),this.setAttribute(`uv`,new Sr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Ha[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Vo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Uo(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Uo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ho(e){let t={};for(let n=0;n<e.length;n++){let r=Vo(e[n]);for(let e in r)t[e]=r[e]}return t}function Uo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Wo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Go(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:It.workingColorSpace}var Ko={clone:Vo,merge:Ho},qo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yo=class extends Wr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qo,this.fragmentShader=Jo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vo(e.uniforms),this.uniformsGroups=Wo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Nn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new qt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new jt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Y().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xo=class extends Yo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Zo=class extends Wr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Nn(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qo=class extends Zo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new q(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Nn(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nn(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nn(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ze(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ze(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},$o=class extends Wr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ie,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},es=class extends Wr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ts(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ns(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function rs(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function is(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function as(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var os=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ss=class extends os{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ne,endingEnd:Ne}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case H:i=e,o=2*t-n;break;case Pe:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case H:a=e,s=2*n-t;break;case Pe:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cs=class extends os{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ls=class extends os{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},us=class extends os{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ps(n,t,g,y,r);i[p]=ds(x,o,_,b,m)}return i}};function ds(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function fs(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ps(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ds(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=fs(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ms=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ts(t,this.TimeBufferType),this.values=ts(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ts(e.times,Array),values:ts(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ns(e.settings)&&(n.settings={inTangents:ts(e.settings.inTangents,Array),outTangents:ts(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ls(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ss(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new us(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ae:t=this.InterpolantFactoryMethodDiscrete;break;case je:t=this.InterpolantFactoryMethodLinear;break;case Me:t=this.InterpolantFactoryMethodSmooth;break;case V:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ae;case this.InterpolantFactoryMethodLinear:return je;case this.InterpolantFactoryMethodSmooth:return Me;case this.InterpolantFactoryMethodBezier:return V}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ns(this.settings)&&(hs(this.settings.inTangents,e),hs(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ns(this.settings)&&(gs(this.settings.inTangents,e),gs(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ke(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Me,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ns(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ms.prototype.ValueTypeName=``,ms.prototype.TimeBufferType=Float32Array,ms.prototype.ValueBufferType=Float32Array,ms.prototype.DefaultInterpolation=je;var _s=class extends ms{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName=`bool`,_s.prototype.ValueBufferType=Array,_s.prototype.DefaultInterpolation=Ae,_s.prototype.InterpolantFactoryMethodLinear=void 0,_s.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends ms{constructor(e,t,n,r){super(e,t,n,r)}};vs.prototype.ValueTypeName=`color`;var ys=class extends ms{constructor(e,t,n,r){super(e,t,n,r)}};ys.prototype.ValueTypeName=`number`;var bs=class extends os{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ot.slerpFlat(i,0,a,c-o,a,c,s);return i}},xs=class extends ms{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bs(this.times,this.values,this.getValueSize(),e)}};xs.prototype.ValueTypeName=`quaternion`,xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends ms{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName=`string`,Ss.prototype.ValueBufferType=Array,Ss.prototype.DefaultInterpolation=Ae,Ss.prototype.InterpolantFactoryMethodLinear=void 0,Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends ms{constructor(e,t,n,r){super(e,t,n,r)}};Cs.prototype.ValueTypeName=`vector`;var ws=class{constructor(e=``,t=-1,n=[],r=Fe){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=at(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Es(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(ms.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=rs(o);o=is(o,1,c),s=is(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new ys(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ts(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return ys;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Cs;case`color`:return vs;case`quaternion`:return xs;case`bool`:case`boolean`:return _s;case`string`:return Ss}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function Es(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=Ts(e.type);if(e.times===void 0){let t=[],n=[];as(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),ns(e.settings)&&(n.settings={inTangents:ts(e.settings.inTangents,Float32Array),outTangents:ts(e.settings.outTangents,Float32Array)}),n}var Ds={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Os(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Os(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Os(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ks=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},As=class{constructor(e){this.manager=e===void 0?ks:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};As.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var js={},Ms=class extends Error{constructor(e,t){super(e),this.response=t}},Ns=class extends As{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Ds.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(js[e]!==void 0){js[e].push({onLoad:t,onProgress:n,onError:r});return}js[e]=[],js[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&W(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=js[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Ms(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Ds.add(`file:${e}`,t);let n=js[e];delete js[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=js[e];if(n===void 0)throw this.manager.itemError(e),t;delete js[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ps=new WeakMap,Fs=class extends As{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ds.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Ps.get(a);e===void 0&&(e=[],Ps.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=U(`img`);function s(){l(),t&&t(this);let n=Ps.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Ps.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Ds.remove(`image:${e}`);let n=Ps.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Ps.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ds.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Is=class extends As{constructor(e){super(e)}load(e,t,n,r){let i=new Kt,a=new Fs(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Ls=class extends Tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Nn(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Rs=class extends Ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zs=new Y,Bs=new J,Vs=new J,Hs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.mapType=f,this.map=null,this.mapPass=null,this.matrix=new Y,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bs.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bs),Vs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vs),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){zs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zs,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(zs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Us=new J,Ws=new Ot,Gs=new J,Ks=class extends Tn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Y,this.projectionMatrix=new Y,this.projectionMatrixInverse=new Y,this.coordinateSystem=We,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Us,Ws,Gs),Gs.x===1&&Gs.y===1&&Gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Us,Ws,Gs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Us,Ws,Gs),Gs.x===1&&Gs.y===1&&Gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Us,Ws,Gs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qs=new J,Js=new q,Ys=new q,Xs=class extends Ks{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=it*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return it*2*Math.atan(Math.tan(rt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qs.x,qs.y).multiplyScalar(-e/qs.z),qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qs.x,qs.y).multiplyScalar(-e/qs.z)}getViewSize(e,t){return this.getViewBounds(e,Js,Ys),t.subVectors(Ys,Js)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zs=class extends Hs{constructor(){super(new Xs(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=it*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Qs=class extends Ls{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Zs}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},$s=class extends Hs{constructor(){super(new Xs(90,1,.5,500)),this.isPointLightShadow=!0}},ec=class extends Ls{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new $s}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},tc=class extends Ks{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nc=class extends Hs{constructor(){super(new tc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rc=class extends Ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new nc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ic=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ac=class extends Pr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},oc=new WeakMap,sc=class extends As{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&W(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&W(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ds.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{oc.has(a)===!0?(r&&r(oc.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Ds.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),oc.set(s,t),Ds.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Ds.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},cc=-90,lc=1,uc=class extends Tn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xs(cc,lc,e,t);r.layers=this.layers,this.add(r);let i=new Xs(cc,lc,e,t);i.layers=this.layers,this.add(i);let a=new Xs(cc,lc,e,t);a.layers=this.layers,this.add(a);let o=new Xs(cc,lc,e,t);o.layers=this.layers,this.add(o);let s=new Xs(cc,lc,e,t);s.layers=this.layers,this.add(s);let c=new Xs(cc,lc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},dc=class extends Xs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},fc=`\\[\\]\\.:\\/`,pc=RegExp(`[\\[\\]\\.:\\/]`,`g`),mc=`[^\\[\\]\\.:\\/]`,hc=`[^`+fc.replace(`\\.`,``)+`]`,gc=`((?:WC+[\\/:])*)`.replace(`WC`,mc),_c=`(WCOD+)?`.replace(`WCOD`,hc),vc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,mc),yc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,mc),bc=RegExp(`^`+gc+_c+vc+yc+`$`),xc=[`material`,`materials`,`bones`,`map`],Sc=class{constructor(e,t,n){let r=n||Cc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Cc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(pc,``)}static parseTrackName(e){let t=bc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Cc.Composite=Sc,Cc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Cc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Cc.prototype.GetterByBindingType=[Cc.prototype._getValue_direct,Cc.prototype._getValue_array,Cc.prototype._getValue_arrayElement,Cc.prototype._getValue_toArray],Cc.prototype.SetterByBindingTypeAndVersioning=[[Cc.prototype._setValue_direct,Cc.prototype._setValue_direct_setNeedsUpdate,Cc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cc.prototype._setValue_array,Cc.prototype._setValue_array_setNeedsUpdate,Cc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cc.prototype._setValue_arrayElement,Cc.prototype._setValue_arrayElement_setNeedsUpdate,Cc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cc.prototype._setValue_fromArray,Cc.prototype._setValue_fromArray_setNeedsUpdate,Cc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wc=class extends Fr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Tc=new Y,Ec=class{constructor(e,t,n=0,r=1/0){this.ray=new Yr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ln,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):G(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Tc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tc),this}intersectObject(e,t=!0,n=[]){return Oc(e,this,n,t),n.sort(Dc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Oc(e[r],this,n,t);return n.sort(Dc),n}};function Dc(e,t){return e.distance-t.distance}function Oc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Oc(r[e],t,n,!0)}}var kc=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=ot(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ot(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Ac=class extends et{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function jc(e,t,n,r){let i=Mc(r);switch(n){case T:return e*t;case A:case j:return e*t/i.components*i.byteLength;case M:case N:return e*t*2/i.components*i.byteLength;case E:return e*t*3/i.components*i.byteLength;case D:case P:return e*t*4/i.components*i.byteLength;case ee:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case I:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ne:case ie:return Math.max(e,16)*Math.max(t,8)/4;case te:case re:return Math.max(e,8)*Math.max(t,8)/2;case ae:case R:case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case z:case ce:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case we:case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16;case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ke:case B:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Mc(e){switch(e){case f:case p:return{byteLength:1,components:1};case h:case m:case y:return{byteLength:2,components:1};case b:case x:return{byteLength:2,components:4};case _:case g:case v:return{byteLength:4,components:1};case C:case w:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Nc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Pc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Fc={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Z={common:{diffuse:{value:new Nn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nn(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Nn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Nn(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Ic={basic:{uniforms:Ho([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:Fc.meshbasic_vert,fragmentShader:Fc.meshbasic_frag},lambert:{uniforms:Ho([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Nn(0)},envMapIntensity:{value:1}}]),vertexShader:Fc.meshlambert_vert,fragmentShader:Fc.meshlambert_frag},phong:{uniforms:Ho([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Nn(0)},specular:{value:new Nn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fc.meshphong_vert,fragmentShader:Fc.meshphong_frag},standard:{uniforms:Ho([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new Nn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fc.meshphysical_vert,fragmentShader:Fc.meshphysical_frag},toon:{uniforms:Ho([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new Nn(0)}}]),vertexShader:Fc.meshtoon_vert,fragmentShader:Fc.meshtoon_frag},matcap:{uniforms:Ho([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:Fc.meshmatcap_vert,fragmentShader:Fc.meshmatcap_frag},points:{uniforms:Ho([Z.points,Z.fog]),vertexShader:Fc.points_vert,fragmentShader:Fc.points_frag},dashed:{uniforms:Ho([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fc.linedashed_vert,fragmentShader:Fc.linedashed_frag},depth:{uniforms:Ho([Z.common,Z.displacementmap]),vertexShader:Fc.depth_vert,fragmentShader:Fc.depth_frag},normal:{uniforms:Ho([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:Fc.meshnormal_vert,fragmentShader:Fc.meshnormal_frag},sprite:{uniforms:Ho([Z.sprite,Z.fog]),vertexShader:Fc.sprite_vert,fragmentShader:Fc.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fc.background_vert,fragmentShader:Fc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Fc.backgroundCube_vert,fragmentShader:Fc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fc.cube_vert,fragmentShader:Fc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fc.equirect_vert,fragmentShader:Fc.equirect_frag},distance:{uniforms:Ho([Z.common,Z.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fc.distance_vert,fragmentShader:Fc.distance_frag},shadow:{uniforms:Ho([Z.lights,Z.fog,{color:{value:new Nn(0)},opacity:{value:1}}]),vertexShader:Fc.shadow_vert,fragmentShader:Fc.shadow_frag}};Ic.physical={uniforms:Ho([Ic.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Nn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Nn(0)},specularColor:{value:new Nn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Fc.meshphysical_vert,fragmentShader:Fc.meshphysical_frag};var Lc={r:0,b:0,g:0},Rc=new Y,zc=new jt;zc.set(-1,0,0,0,1,0,0,0,1);function Bc(e,t,n,r,i,a){let o=new Nn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new X(new fa(1,1,1),new Yo({name:`BackgroundCubeMaterial`,uniforms:Vo(Ic.backgroundCube.uniforms),vertexShader:Ic.backgroundCube.vertexShader,fragmentShader:Ic.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(zc),l.material.toneMapped=It.getTransfer(i.colorSpace)!==Be,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new X(new Po(2,2),new Yo({name:`BackgroundMaterial`,uniforms:Vo(Ic.background.uniforms),vertexShader:Ic.background.vertexShader,fragmentShader:Ic.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=It.getTransfer(i.colorSpace)!==Be,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Lc,Go(e)),n.buffers.color.setClear(Lc.r,Lc.g,Lc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Vc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Hc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Uc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(W(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Wc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Hr,s=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Gc=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new sa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fa(5,5,5),i=new Yo({name:`CubemapFromEquirect`,uniforms:Vo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new X(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=l),new uc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Kc=256,qc=3,Jc=20,Yc=256,Xc=16,Zc=3,Qc=new J,$c=new Nn,el=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new uc(1,10,null),this._boxMesh=new X(new fa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Qc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor($c));let h=new uc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ol(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kc,Ct(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Kc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=tl(e,!1,!1),n=Math.log2(e)-qc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=sl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ol()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rl(),this._integrationMaterial=il());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Xc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Zc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Yc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=al());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function tl(e,t,n){return new Gc(e,{minFilter:d,generateMipmaps:t,type:y,colorSpace:Re,depthBuffer:n})}function nl(e,t,n){return new Yo({name:e,uniforms:t,vertexShader:Fc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function rl(){return nl(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yc}u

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
	`)}function il(){return nl(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xc}},`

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
	`)}function al(){return nl(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jc}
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
	`)}function ol(){return nl(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function sl(){return nl(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cl(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Gc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new el(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new el(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function ll(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ze(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ul(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?xr:br)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function dl(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function fl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function pl(e,t,n){let r=new WeakMap,i=new qt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Xt(h,p,m,u);g.type=v,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new q(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function ml(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var hl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function gl(e,t,n,r,i,a){let o=new Yt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Pr;u.setAttribute(`position`,new Sr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Sr([0,2,0,0,2,0],2));let d=new Xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new X(u,d),p=new tc(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new Yt(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}),c=new Yt(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new la(t,n),a===!0&&(l.format=k,l.type=S)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},It.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=hl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var _l=new Kt,vl=new la(1,1),yl=new ua(1),bl=new Xt,xl=new Zt,Sl=new sa,Cl=[],wl=[],Tl=new Float32Array(16),El=new Float32Array(9),Dl=new Float32Array(4);function Ol(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Cl[i];if(a===void 0&&(a=new Float32Array(i),Cl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function kl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Al(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function jl(e,t){let n=wl[t];n===void 0&&(n=new Int32Array(t),wl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ml(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(kl(n,t))return;e.uniform2fv(this.addr,t),Al(n,t)}}function Pl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(kl(n,t))return;e.uniform3fv(this.addr,t),Al(n,t)}}function Fl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(kl(n,t))return;e.uniform4fv(this.addr,t),Al(n,t)}}function Il(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(kl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Al(n,t)}else{if(kl(n,r))return;Dl.set(r),e.uniformMatrix2fv(this.addr,!1,Dl),Al(n,r)}}function Ll(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(kl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Al(n,t)}else{if(kl(n,r))return;El.set(r),e.uniformMatrix3fv(this.addr,!1,El),Al(n,r)}}function Rl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(kl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Al(n,t)}else{if(kl(n,r))return;Tl.set(r),e.uniformMatrix4fv(this.addr,!1,Tl),Al(n,r)}}function zl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Bl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(kl(n,t))return;e.uniform2iv(this.addr,t),Al(n,t)}}function Vl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(kl(n,t))return;e.uniform3iv(this.addr,t),Al(n,t)}}function Hl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(kl(n,t))return;e.uniform4iv(this.addr,t),Al(n,t)}}function Ul(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Wl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(kl(n,t))return;e.uniform2uiv(this.addr,t),Al(n,t)}}function Gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(kl(n,t))return;e.uniform3uiv(this.addr,t),Al(n,t)}}function Kl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(kl(n,t))return;e.uniform4uiv(this.addr,t),Al(n,t)}}function ql(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Jl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?ql(vl):_l,n.setTexture2D(t||a,i)}function Yl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||xl,i)}function Xl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?ql(yl):Sl,n.setTextureCube(t||a,i)}function Zl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||bl,i)}function Ql(e){switch(e){case 5126:return Ml;case 35664:return Nl;case 35665:return Pl;case 35666:return Fl;case 35674:return Il;case 35675:return Ll;case 35676:return Rl;case 5124:case 35670:return zl;case 35667:case 35671:return Bl;case 35668:case 35672:return Vl;case 35669:case 35673:return Hl;case 5125:return Ul;case 36294:return Wl;case 36295:return Gl;case 36296:return Kl;case 35678:case 36198:case 36298:case 36306:case 35682:return Jl;case 35679:case 36299:case 36307:return Yl;case 35680:case 36300:case 36308:case 36293:return Xl;case 36289:case 36303:case 36311:case 36292:return Zl}}function $l(e,t){e.uniform1fv(this.addr,t)}function eu(e,t){let n=Ol(t,this.size,2);e.uniform2fv(this.addr,n)}function tu(e,t){let n=Ol(t,this.size,3);e.uniform3fv(this.addr,n)}function nu(e,t){let n=Ol(t,this.size,4);e.uniform4fv(this.addr,n)}function ru(e,t){let n=Ol(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function iu(e,t){let n=Ol(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function au(e,t){let n=Ol(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ou(e,t){e.uniform1iv(this.addr,t)}function su(e,t){e.uniform2iv(this.addr,t)}function cu(e,t){e.uniform3iv(this.addr,t)}function lu(e,t){e.uniform4iv(this.addr,t)}function uu(e,t){e.uniform1uiv(this.addr,t)}function du(e,t){e.uniform2uiv(this.addr,t)}function fu(e,t){e.uniform3uiv(this.addr,t)}function pu(e,t){e.uniform4uiv(this.addr,t)}function mu(e,t,n){let r=this.cache,i=t.length,a=jl(n,i);kl(r,a)||(e.uniform1iv(this.addr,a),Al(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?ql(vl):_l;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function hu(e,t,n){let r=this.cache,i=t.length,a=jl(n,i);kl(r,a)||(e.uniform1iv(this.addr,a),Al(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||xl,a[e])}function gu(e,t,n){let r=this.cache,i=t.length,a=jl(n,i);kl(r,a)||(e.uniform1iv(this.addr,a),Al(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?ql(yl):Sl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _u(e,t,n){let r=this.cache,i=t.length,a=jl(n,i);kl(r,a)||(e.uniform1iv(this.addr,a),Al(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||bl,a[e])}function vu(e){switch(e){case 5126:return $l;case 35664:return eu;case 35665:return tu;case 35666:return nu;case 35674:return ru;case 35675:return iu;case 35676:return au;case 5124:case 35670:return ou;case 35667:case 35671:return su;case 35668:case 35672:return cu;case 35669:case 35673:return lu;case 5125:return uu;case 36294:return du;case 36295:return fu;case 36296:return pu;case 35678:case 36198:case 36298:case 36306:case 35682:return mu;case 35679:case 36299:case 36307:return hu;case 35680:case 36300:case 36308:case 36293:return gu;case 36289:case 36303:case 36311:case 36292:return _u}}var yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ql(t.type)}},bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vu(t.type)}},xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Su=/(\w+)(\])?(\[|\.)?/g;function Cu(e,t){e.seq.push(t),e.map[t.id]=t}function wu(e,t,n){let r=e.name,i=r.length;for(Su.lastIndex=0;;){let a=Su.exec(r),o=Su.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Cu(n,l===void 0?new yu(s,e,t):new bu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new xu(s),Cu(n,e)),n=e}}}var Tu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);wu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Eu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Du=37297,Ou=0;function ku(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Au=new jt;function ju(e){It._getMatrix(Au,It.workingColorSpace,e);let t=`mat3( ${Au.elements.map(e=>e.toFixed(4))} )`;switch(It.getTransfer(e)){case ze:return[t,`LinearTransferOETF`];case Be:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Mu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ku(e.getShaderSource(t),r)}return i}function Nu(e,t){let n=ju(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Pu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Fu(e,t){let n=Pu[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Iu=new J;function Lu(){return It.getLuminanceCoefficients(Iu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Iu.x.toFixed(4)}, ${Iu.y.toFixed(4)}, ${Iu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ru(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Vu).join(`
`)}function zu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Bu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Vu(e){return e!==``}function Hu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Uu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gu(e){return e.replace(Wu,Ku)}function Ku(e,t){let n=Fc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Gu(n)}var qu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ju(e){return e.replace(qu,Yu)}function Yu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Xu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Zu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Qu(e){return Zu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var $u={302:`ENVMAP_MODE_REFRACTION`};function ed(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:$u[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var td={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function nd(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:td[e.combine]||`ENVMAP_BLENDING_NONE`}function rd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Qu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ed(n),d=nd(n),f=Ru(n),p=zu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Vu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Vu).join(`
`),g.length>0&&(g+=`
`)):(h=[Xu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Vu).join(`
`),g=[Xu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Fc.tonemapping_pars_fragment,n.toneMapping===0?``:Fu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Fc.colorspace_pars_fragment,Nu(`linearToOutputTexel`,n.outputColorSpace),Lu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Vu).join(`
`)),o=Gu(o),o=Hu(o,n),o=Uu(o,n),s=Gu(s),s=Hu(s,n),s=Uu(s,n),o=Ju(o),s=Ju(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Eu(i,i.VERTEX_SHADER,v),x=Eu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Mu(i,b,`vertex`),n=Mu(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Tu(i,m),w=Bu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Du)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ou++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var id=0,ad=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new od(e),t.set(e,n)),n}},od=class{constructor(e){this.id=id++,this.code=e,this.usedTimes=0}};function sd(e){return e===1030||e===37490||e===36285}function cd(e,t,n,r,i,a){let o=new ln,s=new ad,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ic[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,F=!!b,I=F&&b.isPMREMTexture===!0,L=!!i.aoMap,te=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,re=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,R=!!i.metalnessMap,z=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,ve=ce&&!!i.diffuseRoughnessMap,ye=de&&!!i.iridescenceMap,be=de&&!!i.iridescenceThicknessMap,xe=fe&&!!i.sheenColorMap,Se=fe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=pe&&!!i.transmissionMap,De=pe&&!!i.thicknessMap,Oe=!!i.gradientMap,ke=!!i.alphaMap,B=i.alphaTest>0,Ae=!!i.alphaHash,je=!!i.extensions,Me=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let V=I?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ne={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:F,envMapMode:F&&b.mapping,envMapPMREM:I,envMapMaxLod:I?V.length-1:null,envMapSize:I?V[0].width:null,aoMap:L,lightMap:te,bumpMap:ne,normalMap:re,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:re&&i.normalMapType===1,normalMapTangentSpace:re&&i.normalMapType===0,packedNormalMap:re&&i.normalMapType===0&&sd(i.normalMap.format),metalnessMap:R,roughnessMap:z,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:ve,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:fe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:pe,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:B,alphaHash:Ae,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:re&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:ae&&p(i.emissiveMap.channel),metalnessMapUv:R&&p(i.metalnessMap.channel),roughnessMapUv:z&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:De&&p(i.thicknessMap.channel),alphaMapUv:ke&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(re||oe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||ke),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&re===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&It.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&It.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ic[t];n=Ko.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new rd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function ld(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function ud(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fd(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||ud),r.length>1&&r.sort(t||dd),i.length>1&&i.sort(t||dd)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function pd(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new fd,e.set(t,[i])):n>=r.length?(i=new fd,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function md(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new Nn};break;case`SpotLight`:n={position:new J,direction:new J,color:new Nn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new Nn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new Nn,groundColor:new Nn};break;case`RectAreaLight`:n={color:new Nn,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function hd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var gd=0;function _d(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vd(e){let t=new md,n=hd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new J);let i=new J,a=new Y,o=new Y;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(_d);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=gd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function yd(e){let t=new vd(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function bd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new yd(e),t.set(n,[a])):r>=i.length?(a=new yd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var xd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sd=`uniform sampler2D shadow_pass;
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
}`,Cd=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],wd=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Td=new Y,Ed=new J,Dd=new J;function Od(e,t,n){let r=new Li,i=new q,a=new q,s=new qt,c=new $o,u=new es,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Yo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:xd,fragmentShader:Sd}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new Pr;g.setAttribute(`position`,new yr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new X(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){W(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Yt(i.x,i.y,{format:M,type:y,minFilter:l,magFilter:l,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new la(i.x,i.y,v),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=O,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o}else d.isPointLight?(p.map=new Gc(i.x),p.map.depthTexture=new ua(i.x,_)):(p.map=new Yt(i.x,i.y),p.map.depthTexture=new la(i.x,i.y,_)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=O,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ed.setFromMatrixPosition(d.matrixWorld),e.position.copy(Ed),Dd.copy(e.position),Dd.add(Cd[t]),e.up.copy(wd[t]),e.lookAt(Dd),e.updateMatrixWorld(),n.makeTranslation(-Ed.x,-Ed.y,-Ed.z),Td.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Td,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Yt(i.x,i.y,{format:M,type:y}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function kd(e,t){function n(){let t=!1,n=new qt,r=null,i=new qt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?R(e.DEPTH_TEST):z(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=$e[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?R(e.STENCIL_TEST):z(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Nn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(ee)[1]),N=P>=1);let F=null,I={},L=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new qt().fromArray(L),re=new qt().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),R(e.DEPTH_TEST),o.setFunc(3),pe(!1),me(1),R(e.CULL_FACE),de(0);function R(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function z(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function oe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function se(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ce(t){return h!==t&&(e.useProgram(t),h=t,!0)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(z(e.BLEND),g=!1);else if(g===!1&&(R(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(le[n],le[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function fe(t,n){t.side===2?z(e.CULL_FACE):R(e.CULL_FACE);let r=t.side===1;n&&(r=!r),pe(r),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?R(e.SAMPLE_ALPHA_TO_COVERAGE):z(e.SAMPLE_ALPHA_TO_COVERAGE)}function pe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function me(t){t===0?z(e.CULL_FACE):(R(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function he(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ge(t,n,r){t?(R(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):z(e.POLYGON_OFFSET_FILL)}function _e(t){t?R(e.SCISSOR_TEST):z(e.SCISSOR_TEST)}function ve(t){t===void 0&&(t=e.TEXTURE0+M-1),F!==t&&(e.activeTexture(t),F=t)}function ye(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+M-1:F);let i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)}function be(){let t=I[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function we(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function B(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Ae(t){return d[t]===void 0?e.getParameter(t):d[t]}function je(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Me(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))}function V(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))}function Ne(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function H(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,I={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Nn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:R,disable:z,bindFramebuffer:oe,drawBuffers:se,useProgram:ce,setBlending:de,setMaterial:fe,setFlipSided:pe,setCullFace:me,setLineWidth:he,setPolygonOffset:ge,setScissorTest:_e,activeTexture:ve,bindTexture:ye,unbindTexture:be,compressedTexImage2D:xe,compressedTexImage3D:Se,texImage2D:ke,texImage3D:B,pixelStorei:je,getParameter:Ae,updateUBOMapping:Ne,uniformBlockBinding:H,texStorage2D:De,texStorage3D:Oe,texSubImage2D:Ce,texSubImage3D:we,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ee,scissor:Me,viewport:V,reset:Pe}}function Ad(e,t,n,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new q,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):U(`canvas`)}function D(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ze:It.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function I(e){te(e.target)}function L(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,I),F(e),re(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ne(e){e.removeEventListener(`dispose`,L),F(e),ae(e)}function re(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ie(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ie(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ae(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&te(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let R=0;function z(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(t,r){let i=f.get(t);if(t.isVideoTexture&&we(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&i.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(i,t,r);return}}else t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,i.__webglTexture,e.TEXTURE0+r)}function se(t,r){let i=f.get(t);t.version>0&&i.__version!==t.version?ge(i,t,r):n.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+r)}let ce={[r]:e.REPEAT,[i]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},le={[o]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[c]:e.NEAREST_MIPMAP_LINEAR,[l]:e.LINEAR,[u]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&W(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,I),ee(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=z(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function he(t,r,i){let a=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(a=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(a=e.TEXTURE_3D);let o=fe(t,r),s=r.source;n.bindTexture(a,t.__webglTexture,e.TEXTURE0+i);let c=f.get(s);if(s.version!==c.__version||o===!0){if(n.activeTexture(e.TEXTURE0+i),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=It.getPrimaries(It.workingColorSpace),i=r.colorSpace===``?null:It.getPrimaries(r.colorSpace),a=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let t=D(r.image,!1,p.maxTextureSize);t=Te(r,t);let l=m.convert(r.format,r.colorSpace),u=m.convert(r.type),d=M(r.internalFormat,l,u,r.normalized,r.colorSpace,r.isVideoTexture);de(a,r);let f,h=r.mipmaps,g=r.isVideoTexture!==!0,_=c.__version===void 0||o===!0,v=s.dataReady,y=P(r,t);if(r.isDepthTexture)d=N(r.format===k,r.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,d,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,d,t.width,t.height,0,l,u,null));else if(r.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,d,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,l,u,f.data):n.texImage2D(e.TEXTURE_2D,t,d,f.width,f.height,0,l,u,f.data);r.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,d,t.width,t.height),v&&me(r,t,l,u)):n.texImage2D(e.TEXTURE_2D,0,d,t.width,t.height,0,l,u,t.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,d,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(f=h[i],r.format!==1023){if(l!==null){if(g){if(v){if(r.layerUpdates.size>0){let t=jc(f.width,f.height,r.format,r.type);for(let a of r.layerUpdates){let r=f.data.subarray(a*t/f.data.BYTES_PER_ELEMENT,(a+1)*t/f.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,f.width,f.height,1,l,r)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,f.width,f.height,t.depth,l,f.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,d,f.width,f.height,t.depth,0,f.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,f.width,f.height,t.depth,l,u,f.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,d,f.width,f.height,t.depth,0,l,u,f.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,d,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)f=h[t],r.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,l,u,f.data):n.texImage2D(e.TEXTURE_2D,t,d,f.width,f.height,0,l,u,f.data):l===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,l,f.data):n.compressedTexImage2D(e.TEXTURE_2D,t,d,f.width,f.height,0,f.data)}}else if(r.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,d,t.width,t.height,t.depth),v){if(r.layerUpdates.size>0){let i=jc(t.width,t.height,r.format,r.type);for(let a of r.layerUpdates){let r=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,l,u,r)}r.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,l,u,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,d,t.width,t.height,t.depth,0,l,u,t.data)}else if(r.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,d,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,l,u,t.data)):n.texImage3D(e.TEXTURE_3D,0,d,t.width,t.height,t.depth,0,l,u,t.data);else if(r.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,d,t.width,t.height);else{let r=t.width,i=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,d,r,i,0,l,u,null),r>>=1,i>>=1}}}else if(r.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(r),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Ee(h[0]);n.texStorage2D(e.TEXTURE_2D,y,d,t.width,t.height)}for(let t=0,r=h.length;t<r;t++)f=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,l,u,f):n.texImage2D(e.TEXTURE_2D,t,d,l,u,f);r.generateMipmaps=!1}else if(g){if(_){let r=Ee(t);n.texStorage2D(e.TEXTURE_2D,y,d,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,l,u,t)}else n.texImage2D(e.TEXTURE_2D,0,d,l,u,t);O(r)&&r.mipmapsAutoUpdate===!0&&A(a),c.__version=s.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function ge(t,r,i){if(r.image.length!==6)return;let a=fe(t,r),o=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+i);let s=f.get(o);if(o.version!==s.__version||a===!0){n.activeTexture(e.TEXTURE0+i);let t=It.getPrimaries(It.workingColorSpace),c=r.colorSpace===``?null:It.getPrimaries(r.colorSpace),l=r.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=r.isCompressedTexture||r.image[0].isCompressedTexture,d=r.image[0]&&r.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=D(r.image[e],!0,p.maxCubemapSize):f[e]=d?r.image[e].image:r.image[e],f[e]=Te(r,f[e]);let h=f[0],g=m.convert(r.format,r.colorSpace),_=m.convert(r.type),v=M(r.internalFormat,g,_,r.normalized,r.colorSpace),y=r.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=P(r,h);de(e.TEXTURE_CUBE_MAP,r);let C;if(r.isDepthTexture){if(v=N(r.format===k,r.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let i=0;i<C.length;i++){let a=C[i];r.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(C=r.mipmaps,y&&b){C.length>0&&S++;let t=Ee(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(r)&&r.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),s.__version=o.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function _e(t,r,i,a,o,s){let c=m.convert(i.format,i.colorSpace),l=m.convert(i.type),u=M(i.internalFormat,c,l,i.normalized,i.colorSpace),d=f.get(r),p=f.get(i);if(p.__renderTarget=r,!d.__hasExternalTextures){let t=Math.max(1,r.width>>s),i=Math.max(1,r.height>>s);o===e.TEXTURE_3D||o===e.TEXTURE_2D_ARRAY?n.texImage3D(o,s,u,t,i,r.depth,0,c,l,null):n.texImage2D(o,s,u,t,i,0,c,l,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,a,o,p.__webglTexture,0,Se(r)):(o===e.TEXTURE_2D||o>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&o<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,a,o,p.__webglTexture,s),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=M(a.internalFormat,o,s,a.normalized,a.colorSpace);Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,r,i){let a=r.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let o=f.get(r.depthTexture);o.__renderTarget=r;let s=a?r.depthTexture.image[0]:r.depthTexture.image;o.__webglTexture&&s.width===r.width&&s.height===r.height||(s.width=r.width,s.height=r.height,r.depthTexture.needsUpdate=!0),a?se(r.depthTexture,0):oe(r.depthTexture,0);let c=o.__webglTexture,l=Se(r),u=a?e.TEXTURE_CUBE_MAP_POSITIVE_X+i:e.TEXTURE_2D,d=r.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===1026)Ce(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else if(r.depthTexture.format===1027)Ce(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let r=f.get(t),i=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(i)for(let e=0;e<6;e++)ye(r.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(r.__webglFramebuffer[0],t,0):ye(r.__webglFramebuffer,t,0)}else if(i){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),ve(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),ve(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(p.maxSamples,e.samples)}function Ce(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(It.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=R;return e>=p.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),R+=1,e},this.resetTextureUnits=function(){R=0},this.getTextureUnits=function(){return R},this.setTextureUnits=function(e){R=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?he(i,t,r):(t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+r))},this.setTexture3D=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?he(i,t,r):n.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+r)},this.setTextureCube=se,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&_e(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&be(t)},this.setupRenderTarget=function(t){let r=t.texture,i=f.get(t),a=f.get(r);t.addEventListener(`dispose`,L),ee(t);let o=t.textures,s=t.isWebGLCubeRenderTarget===!0,c=o.length>1;if(c||(a.__webglTexture===void 0&&(a.__webglTexture=e.createTexture()),a.__version=r.version,h.memory.textures++),s){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)i.__webglFramebuffer[t][n]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(c)for(let t=0,n=o.length;t<n;t++){let n=f.get(o[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ce(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<o.length;n++){let r=o[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=m.convert(r.format,r.colorSpace),s=m.convert(r.type),c=M(r.internalFormat,a,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(i.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(s){n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),de(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps.length>0)for(let a=0;a<r.mipmaps.length;a++)_e(i.__webglFramebuffer[n][a],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,a);else _e(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(r)?A(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}else if(c){for(let r=0,a=o.length;r<a;r++){let a=o[r],s=f.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),de(c,a),_e(i.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+r,c,0),O(a)&&A(c)}n.unbindTexture()}else{let o=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(o=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(o,a.__webglTexture),de(o,r),r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)_e(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,o,n);else _e(i.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,o,0);O(r)?A(o):r.mipmaps.length>0&&e.texParameteri(o,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let r=0,i=t.length;r<i;r++){let i=t[r];if(O(i)&&i.mipmapsAutoUpdate===!0){let t=j(e),r=f.get(i).__webglTexture;n.bindTexture(t,r),A(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let r=t.textures,i=t.width,a=t.height,o=e.COLOR_BUFFER_BIT,s=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=f.get(t),l=r.length>1;if(l)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,c.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(o|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(o|=e.STENCIL_BUFFER_BIT)),l){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,c.__webglColorRenderbuffer[n]);let t=f.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,a,0,0,i,a,o,e.NEAREST),_===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(s),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),l)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,c.__webglColorRenderbuffer[t]);let i=f.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}C.clear(),b.clear()}}function jd(e,t){function n(n,r=``){let i,a=It.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Md=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nd=`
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

}`,Pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yo({vertexShader:Md,fragmentShader:Nd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new Po(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fd=class extends et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new Pd,v={},y=t.getContextAttributes(),b=null,x=null,C=[],w=[],T=new q,E=null,A=null,j=new Xs;j.viewport=new qt;let M=new Xs;M.viewport=new qt;let N=[j,M],P=new dc,ee=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getHandSpace()};function I(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function L(){r.removeEventListener(`select`,I),r.removeEventListener(`selectstart`,I),r.removeEventListener(`selectend`,I),r.removeEventListener(`squeeze`,I),r.removeEventListener(`squeezestart`,I),r.removeEventListener(`squeezeend`,I),r.removeEventListener(`end`,L),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ee=null,F=null,g.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,I),r.addEventListener(`selectstart`,I),r.addEventListener(`selectend`,I),r.addEventListener(`squeeze`,I),r.addEventListener(`squeezestart`,I),r.addEventListener(`squeezeend`,I),r.addEventListener(`end`,L),r.addEventListener(`inputsourceschange`,te),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?k:O,a=y.stencil?S:_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Yt(d.textureWidth,d.textureHeight,{format:D,type:f,depthTexture:new la(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Yt(p.framebufferWidth,p.framebufferHeight,{format:D,type:f,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),R.setContext(r),R.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,F=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ne(P,i);for(let e=0;e<a.length;e++)ne(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),re(e,P,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=it*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let ie=null;function ae(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=N[n];o===void 0&&(o=new Xs,o.layers.enable(n),o.viewport=new qt,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new da,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let R=new Nc;R.setAnimationLoop(ae),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},Id=new Y,Ld=new jt;Ld.set(-1,0,0,0,1,0,0,0,1);function Rd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Go(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Id.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ld),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function zd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Bd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vd=null;function Hd(){return Vd===null&&(Vd=new xi(Bd,16,16,M,y),Vd.name=`DFG_LUT`,Vd.minFilter=l,Vd.magFilter=l,Vd.wrapS=i,Vd.wrapT=i,Vd.generateMipmaps=!1,Vd.needsUpdate=!0),Vd}var Ud=class{constructor(e={}){let{canvas:t=qe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:m=f}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=a;let v=m,C=new Set([P,N,j]),w=new Set([f,_,h,S,b,x]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,A=[],M=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,I=!1,L=null,te=null,ne=null,re=null;this._outputColorSpace=Le;let ie=0,ae=0,R=null,z=-1,oe=null,se=new qt,ce=new qt,le=null,ue=new Nn(0),de=0,fe=t.width,pe=t.height,me=1,he=null,ge=null,_e=new qt(0,0,fe,pe),ve=new qt(0,0,fe,pe),ye=!1,be=new Li,xe=new zi,Se=!1,Ce=!1,we=new Y,Te=new J,Ee=new qt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function ke(){return R===null?me:1}let B=n;function Ae(e,n){return t.getContext(e,n)}let je,Me,V,Ne,H,Pe,Fe,Ie,Re,ze,Be,Ve,He,Ue,Ge,Ke,U,Je,Xe,Ze,$e,et,tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,it,!1),t.addEventListener(`webglcontextrestored`,at,!1),t.addEventListener(`webglcontextcreationerror`,ot,!1),B===null){let t=`webgl2`;if(B=Ae(t,e),B===null)throw Ae(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nt()}catch(e){throw t.removeEventListener(`webglcontextlost`,it,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),G(`WebGLRenderer: `+e.message),e}function nt(){je=new ll(B),je.init(),$e=new jd(B,je),Me=new Uc(B,je,e,$e),V=new kd(B,je),Me.reversedDepthBuffer&&p&&V.buffers.depth.setReversed(!0),te=B.createFramebuffer(),ne=B.createFramebuffer(),re=B.createFramebuffer(),Ne=new fl(B),H=new ld,Pe=new Ad(B,je,V,H,Me,$e,Ne),Fe=new cl(F),Ie=new Pc(B),et=new Vc(B,Ie),Re=new ul(B,Ie,Ne,et),ze=new ml(B,Re,Ie,et,Ne),Je=new pl(B,Me,Pe),Ge=new Wc(H),Be=new cd(F,Fe,je,Me,et,Ge),Ve=new Rd(F,H),He=new pd,Ue=new bd(je),U=new Bc(F,Fe,V,ze,g,s),Ke=new Od(F,ze,Me),tt=new zd(B,Ne,Me,V),Xe=new Hc(B,je,Ne),Ze=new dl(B,je,Ne),Ne.programs=Be.programs,F.capabilities=Me,F.extensions=je,F.properties=H,F.renderLists=He,F.shadowMap=Ke,F.state=V,F.info=Ne}v!==1009&&(ee=new gl(v,t.width,t.height,o,r,i));let rt=new Fd(F,B);this.xr=rt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=je.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=je.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){rt.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*me,pe*me).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(se)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),V.viewport(se.copy(_e).multiplyScalar(ke()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),V.scissor(ce.copy(ve).multiplyScalar(ke()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){V.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(R!==null){let t=R.texture.format;e=C.has(t)}if(e){let e=R.texture.type,t=w.has(e),n=U.getClearColor(),r=U.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,B.clearBufferuiv(B.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,B.clearBufferiv(B.COLOR,0,E))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,it,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),U.dispose(),He.dispose(),Ue.dispose(),Pe.dispose(),H.dispose(),Fe.dispose(),ze.dispose(),Re.dispose(),et.dispose(),tt.dispose(),Be.dispose(),rt.dispose(),rt.removeEventListener(`sessionstart`,pt),rt.removeEventListener(`sessionend`,mt),ht.stop()};function it(e){e.preventDefault(),Ye(`WebGLRenderer: Context Lost.`),I=!0}function at(){Ye(`WebGLRenderer: Context Restored.`),I=!1;let e=Ne.autoReset,t=Ke.enabled,n=Ke.autoUpdate,r=Ke.needsUpdate,i=Ke.type;nt(),Ne.autoReset=e,Ke.enabled=t,Ke.autoUpdate=n,Ke.needsUpdate=r,Ke.type=i}function ot(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function st(e){let t=e.target;t.removeEventListener(`dispose`,st),ct(t)}function ct(e){lt(e),H.remove(e)}function lt(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){Be.releaseProgram(e)}),e.isShaderMaterial&&Be.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=De);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Et(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;et.setup(i,r,s,n,c);let h,g=Xe;if(c!==null&&(h=Ie.get(c),g=Ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*ke()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ke()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(je.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ie.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ut(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),Se===!0&&Ge.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,St(e,t,r),e.side=0,e.needsUpdate=!0,St(e,t,r),e.side=2):St(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),k=Ue.get(n),k.init(t),M.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),L!==null&&L.updateLights(k.state.lightsArray),Ce=this.localClippingEnabled,Se=Ge.init(this.clippingPlanes,Ce),Se===!0&&Ge.setGlobalState(this.clippingPlanes,t),L!==null&&Ke.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ut(o,n,t,e),r.add(o)}else ut(i,n,t,e),r.add(i)}}),k=M.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}je.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dt=null;function ft(e){dt&&dt(e)}function pt(){ht.stop()}function mt(){ht.start()}let ht=new Nc;ht.setAnimationLoop(ft),typeof self<`u`&&ht.setContext(self),this.setAnimationLoop=function(e){dt=e,rt.setAnimationLoop(e),e===null?ht.stop():ht.start()},rt.addEventListener(`sessionstart`,pt),rt.addEventListener(`sessionend`,mt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(I===!0)return;L!==null&&L.renderStart(e,t);let n=rt.enabled===!0&&rt.isPresenting===!0,r=ee!==null&&(R===null||n)&&ee.begin(F,R);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(t),t=rt.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,R),k=Ue.get(e,M.length),k.init(t),k.state.textureUnits=Pe.getTextureUnits(),M.push(k),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(we,We,t.reversedDepth),Ce=this.localClippingEnabled,Se=Ge.init(this.clippingPlanes,Ce),O=He.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&gt(e,t,-1/0,F.sortObjects)}gt(e,t,0,F.sortObjects),O.finish(),L!==null&&L.updateLights(k.state.lightsArray),F.sortObjects===!0&&O.sort(he,ge),Oe=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Oe&&U.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Se===!0&&Ge.beginShadows();let i=k.state.shadowsArray;if(Ke.render(i,e,t),Se===!0&&Ge.endShadows(),(r&&ee.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vt(n,r,e,i[t]);Oe&&U.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_t(O,e,n,n.viewport)}}else r.length>0&&vt(n,r,e,t),Oe&&U.render(e),_t(O,e,t)}R!==null&&ae===0&&(Pe.updateMultisampleRenderTarget(R),Pe.updateRenderTargetMipmap(R)),r&&ee.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),et.resetDefaultState(),z=-1,oe=null,M.pop(),M.length>0?(k=M[M.length-1],Pe.setTextureUnits(k.state.textureUnits),Se===!0&&Ge.setGlobalState(F.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,L!==null&&L.renderEnd()};function gt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=ze.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gt(i[e],t,n,r)}function _t(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Se===!0&&Ge.setGlobalState(F.clippingPlanes,n),r&&V.viewport(se.copy(r)),i.length>0&&yt(i,t,n),a.length>0&&yt(a,t,n),o.length>0&&yt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function vt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=je.has(`EXT_color_buffer_half_float`)||je.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Yt(1,1,{generateMipmaps:!0,type:e?y:f,minFilter:d,samples:Math.max(4,Me.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||se;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),l=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(ue),de=F.getClearAlpha(),de<1&&F.setClearColor(0xffffff,.5),F.clear(),Oe&&U.render(n);let u=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Se===!0&&Ge.setGlobalState(F.clippingPlanes,r),yt(e,n,r),Pe.updateMultisampleRenderTarget(a),Pe.updateRenderTargetMipmap(a),je.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Pe.updateMultisampleRenderTarget(a),Pe.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,l),F.setClearColor(ue,de),p!==void 0&&(r.viewport=p),F.toneMapping=u}function yt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bt(o,t,n,s,l,c)}}function bt(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function xt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function St(e,t,n){t.isScene!==!0&&(t=De);let r=H.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Be.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Be.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Fe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,st),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=Be.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,F),d=Be.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ge.uniform),Tt(e,s),r.needsLights=K(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ct(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=St(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Tu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Et(e,t,n,r,i){t.isScene!==!0&&(t=De),Pe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=R===null?F.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:It.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Fe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),y=k.state.lights;if(Se===!0&&(Ce===!0||e!==oe)){let t=e===oe&&r.id===z;Ge.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ge.numPlanes||v.numIntersection!==Ge.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Ct(r,t,i,s,h):St(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(V.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==z&&(z=r.id,w=!0),C||oe!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(B,`projectionMatrix`,e.projectionMatrix),E.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(B,Te.setFromMatrixPosition(e.matrixWorld)),Me.logarithmicDepthBuffer&&E.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(B,`sunShadowMap`,y.state.sunShadowMap,Pe),y.state.directionalShadowMap.length>0&&E.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,Pe),y.state.spotShadowMap.length>0&&E.setValue(B,`spotShadowMap`,y.state.spotShadowMap,Pe),y.state.pointShadowMap.length>0&&E.setValue(B,`pointShadowMap`,y.state.pointShadowMap,Pe)),i.isSkinnedMesh){E.setOptional(B,i,`bindMatrix`),E.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(B,`boneTexture`,e.boneTexture,Pe))}i.isBatchedMesh&&(E.setOptional(B,i,`batchingTexture`),E.setValue(B,`batchingTexture`,i._matricesTexture,Pe),E.setOptional(B,i,`batchingIdTexture`),E.setValue(B,`batchingIdTexture`,i._indirectTexture,Pe),E.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(B,`batchingColorTexture`,i._colorsTexture,Pe));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Je.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Hd()),w){if(E.setValue(B,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&Dt(O,T),a&&r.fog===!0&&Ve.refreshFogUniforms(O,a),Ve.refreshMaterialUniforms(O,r,me,pe,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Tu.upload(B,wt(v),O,Pe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Tu.upload(B,wt(v),O,Pe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(B,`center`,i.center),E.setValue(B,`modelViewMatrix`,i.modelViewMatrix),E.setValue(B,`normalMatrix`,i.normalMatrix),E.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tt.update(n,S),tt.bind(n,S)}}return S}function Dt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function K(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){R=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,V.viewport(se),V.scissor(ce),V.setScissorTest(le),z=-1;return}if(o.__webglFramebuffer===void 0)Pe.setupRenderTarget(e);else if(o.__hasExternalTextures)Pe.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Pe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Pe.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else se.copy(_e).multiplyScalar(me).floor(),ce.copy(ve).multiplyScalar(me).floor(),le=ye;if(n!==0&&(r=te),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(se),V.scissor(ce),V.setScissorTest(le),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}z=-1};function q(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Me.textureFormatReadable(e.format),t.__typeReadable=Me.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=q(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,$e.convert(c),$e.convert(l),a)}finally{let e=R===null?null:H.get(R).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=q(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,$e.convert(l),$e.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=R===null?null:H.get(R).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Qe(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Pe.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=$e.convert(t.format),_=$e.convert(t.type),v;t.isData3DTexture?(Pe.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Pe.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(Pe.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,ne),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&Pe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Pe.setTextureCube(e,0):e.isData3DTexture?Pe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Pe.setTexture2DArray(e,0):Pe.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){ie=0,ae=0,R=null,V.reset(),et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return We}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};function Wd(e,t,n=1){let r=t?1280:1920,i=t?720:1080,a=Math.max(1,e.x),o=Math.max(1,e.y),s=Math.min(1,n*r/Math.max(a,o),n*i/Math.min(a,o));return e.set(Math.max(1,Math.round(a*s)),Math.max(1,Math.round(o*s)))}function Gd(e,t,n){return Wd(e.getDrawingBufferSize(n),t)}function Kd(e,t){let n=new Yt(1,1,{depthBuffer:!1}),r=new X(e,new Yo({uniforms:{grade:{value:n.texture}},vertexShader:t,depthTest:!1,depthWrite:!1,fragmentShader:`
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
    `}));return r.frustumCulled=!1,{frame:n,quad:r}}var{smoothstep:qd}=K,Jd=6.2;function Yd(){let e=0,t=1/0,n=!0;return(r,i,a=!1)=>{a&&(n=!1);let o=Number.isFinite(t)?Math.max(0,t-i):0;t=Math.min(t,i),e=Math.min(Jd,e+r+Math.min(1.03*r,.081*o));let s=qd(e,.59,.96)+.075*(1-qd(e,.96,1.21))*qd(e,.76,.96),c=n?1-qd(e,1.33,2.26):0,l=1-qd(e,1.45,3.06);return{seconds:e,scale:s,greeting:c,close:l}}}function Xd(){let e={value:0},t=new ac,n=new Po(1,1);t.setIndex(n.index),t.setAttribute(`position`,n.attributes.position),t.instanceCount=73;let r=new Ti(new Float32Array(292),4);r.setXYZW(0,-1,0,0,0);for(let e=1;e<=72;e++)r.setXYZW(e,e*2.39996,e*.393077%1,e*.68359%1,e*.24754%1);t.setAttribute(`seed`,r);let i=new Yo({transparent:!0,depthWrite:!1,uniforms:{time:e},vertexShader:`
      attribute vec4 seed;
      uniform float time;
      varying vec2 st;
      varying float intensity, hue;
      void main(){
        vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
        st=position.xy*2.;
        hue=seed.x<0. ? -1. : seed.w;
        if(seed.x<0.) {
          // A single pulse centred on the warm white of the halo.
          float pulse=exp(-pow(abs(time-.684)*6.6,2.));
          intensity=pulse;
          p.xy+=position.xy*(.86+1.09*pulse);
          p.z+=.26;
        } else {
          float age=time-.61-.12*seed.w;
          float k=clamp(age/(.61+seed.y*1.08),0.,1.);
          float spin=seed.x+1.7*(1.-smoothstep(.0,.69,time))+.51*k;
          vec2 axis=vec2(cos(spin),sin(spin));
          float spread=(1.-smoothstep(.0,.69,time))*(.34+.46*seed.y)
                        +(1.-pow(1.-k,3.))*(.42+.65*seed.z);
          p.xy+=axis*spread*vec2(1.,.76);
          p.y+=.33*k-.46*k*k;
          p.z+=(seed.w-.41)*spread*.62;
          float flash=sin(6.1*time+seed.x);
          intensity=smoothstep(.04,.52,time-.29*seed.y)*(1.-smoothstep(.22,1.,k));
          intensity*=.62+.38*flash*flash;
          float size=(.044+.208*pow(seed.y,3.))*intensity;
          float a=.29*sin(seed.x+time*2.2);
          p.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy*size;
        }
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 st;
      varying float intensity,hue;
      void main(){
        float r=length(st);
        vec2 a=abs(st);
        float crossLight=exp(-20.*a.x*a.y-2.1*r);
        float glow=exp(-r*r*5.);
        float alpha;
        vec3 c;
        if(hue<0.){
          alpha=intensity*(glow+1.7*crossLight);
          c=mix(vec3(1.,.64,.25),vec3(1.,.995,.94),smoothstep(.03,.44,glow));
        }else{
          float ray=1.-smoothstep(.13,.22,sqrt(a.x*a.y)+.2*r);
          alpha=intensity*(1.46*ray+.62*glow);
          vec3 tint=hue<.24 ? vec3(.35,.72,1.) : vec3(1.,.53,.086);
          c=mix(tint,vec3(1.,1.,.99),smoothstep(.02,.81,glow));
        }
        gl_FragColor=vec4(c,clamp(alpha,0.,1.)*(1.-smoothstep(.76,1.,r)));
        #include <colorspace_fragment>
      }`}),a=new X(t,i);return a.frustumCulled=!1,a.renderOrder=4,{mesh:a,update(t,n,r){e.value=t,a.position.copy(n),a.position.y+=r+.34},dispose(){a.removeFromParent(),t.dispose(),i.dispose()}}}function Zd(e,t){return t>0&&t<.1?Math.min(e/t,4):0}var Qd=`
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
`;function $d(e,t){let n=new Yt(1,1),r=new Y,i=new Y,a=new Fn,o={value:0},s={value:new Y},c=new Yo({side:2,uniforms:{previous:{value:r},depth:{value:t}},vertexShader:`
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
      }`});function l(e){let t=e.geometry,n=new yr(new Float32Array(t.attributes.position.count*3),3);n.setUsage(Ue),t.setAttribute(`lastPosition`,n);let r=new X(t,c);return r.matrixAutoUpdate=!1,a.add(r),{draw:r,mesh:e,last:n}}function u(e,n){let i=new Y,o=new X(e.geometry,new Yo({uniforms:{previousClip:{value:i},depth:{value:t}},vertexShader:`
        uniform mat4 previousClip;
        varying vec4 now,then;
        void main() {
          now=projectionMatrix*modelViewMatrix*vec4(position,1.);
          then=previousClip*vec4(position,1.);
          gl_Position=now;
        }
      `,fragmentShader:c.fragmentShader}));o.matrixAutoUpdate=!1,a.add(o);let s=!1;return t=>{let a=n.visible&&n.parent===t;o.visible=s&&a,a&&(i.multiplyMatrices(r,o.matrix),o.matrix.copy(e.matrixWorld)),s=a}}let d=[],f=e.map(l),p,m,h=!1,g=!1,_,v=new J,y=new Ot,b=0;return{uniforms:{motionMap:{value:n.texture},clipToPrevious:s,scale:o},reset(){h=!1,g=!1},resize(e,t){n.setSize(Math.ceil(e*.5),Math.ceil(t*.5)),h=!1},trackActor(e){e.traverse(t=>{t instanceof X&&!t.material.transparent&&d.push(u(t,e))})},trackGallery(e,t){m=t,p=l(e)},render(e,t,c,l,u,x,S){if(!x&&!S)return h=!1,g=!1,o.value=0,!1;i.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let C=t.projectionMatrix.elements[5],w=h&&_===l&&c>0&&t.position.distanceToSquared(v)<4&&Math.abs(t.quaternion.dot(y))>.989&&Math.abs(C/b-1)<.12;v.copy(t.position),y.copy(t.quaternion),b=C,o.value=w?Zd(x,c):0,s.value.copy(i).invert().premultiply(r);for(let{draw:e,mesh:t}of f)e.visible=!u,e.visible&&e.matrix.copy(t.matrixWorld);if(p){let e=p.mesh.visible&&m===l;p.draw.visible=e&&g,g=e,p.draw.visible&&p.draw.matrix.copy(p.mesh.matrixWorld)}for(let e of d)e(l);w&&(S||o.value>0)&&(e.setRenderTarget(n),e.render(a,t)),_=l,r.copy(i);for(let{mesh:e,last:t}of u?p&&g?[p]:[]:f)t.array.set(e.geometry.attributes.position.array),t.needsUpdate=!0;return h=!0,w}}}var ef=[`off`,`spatial`,`temporal`];function tf(e){return ef.find(t=>t===e.get(`aa`))??`temporal`}var nf=[[-3,1],[1,3],[3,-1],[-1,-3],[3,1],[-1,3],[-3,-1],[1,-3]].map(([e,t])=>new q(e/8,t/8));function rf(e,t,n,r,i){e.copy(t,!1);let a=e.projectionMatrix.elements;return a[8]+=2*n.x/r,a[9]+=2*n.y/i,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e}var af=Qd+`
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
`;function of(e,t){let n=e=>Math.exp(-1.93*(e+t)**2);e.set(n(-1),n(0),n(1)),e.divideScalar(e.x+e.y+e.z)}function sf(e,t,n,r){let i=()=>new Yt(1,1,{colorSpace:Le,depthBuffer:!1,generateMipmaps:!0,minFilter:d}),a=i(),o=[i(),i()],s=new q,c=new Xs,l=new J,u=new J,f={value:o[0].texture},p={value:0},m=new X(e,new Yo({vertexShader:t,fragmentShader:af,depthTest:!1,depthWrite:!1,uniforms:{...r,depthMap:{value:n},currentFrame:{value:a.texture},previousFrame:f,history:p,pixel:{value:s},weightsX:{value:l},weightsY:{value:u}}}));m.frustumCulled=!1;let h=0,g=0,_=0,v=`off`,y=()=>{_=h=0};return{frame:a,reset:y,resize(e,t){y(),s.set(1/e,1/t);for(let n of[a,...o])n.setSize(e,t)},sample(e,t){v!==t&&(v=t,y());let n=v===`temporal`?nf[h]:null;return v!==`off`&&(of(l,n?.x??0),of(u,n?.y??0)),n?(h=(h+1)%nf.length,rf(c,e,n,a.width,a.height)):e},resolve(e,t,n){if(v===`off`)return a.texture;n&&v===`temporal`||(_=0),p.value=_/(_+1),f.value=o[g].texture;let r=o[1-g];return e.setRenderTarget(r),e.render(m,t),_=Math.min(nf.length,_+1),g=1-g,r.texture}}}var cf=1e3/30,lf=.75;function uf(){let e,t=0;return{reset(){e=void 0},tick(n){if(e===void 0)return e=n,t=n+cf,0;if(n<t-lf)return null;let r=(n-e)/1e3;return e=n,t=n>=t+cf-lf?n+cf:t+cf,Math.min(.1,r)}}}function df(e){return e/10800}var ff=[`curve`,`curveR`,`curveG`,`curveB`],pf=[0,25,50,75,100];function mf(e){let t=t=>{let n=e.get(t)?.split(`,`);return n?.length!==pf.length||n.some(e=>!/^\d{1,3}$/.test(e)||+e>100)?pf:[+n[0],+n[1],+n[2],+n[3],+n[4]]};return{curve:t(`curve`),curveR:t(`curveR`),curveG:t(`curveG`),curveB:t(`curveB`)}}function hf(e){return e.every((e,t)=>e===pf[t])}function gf(e,t){for(let n of ff)hf(t[n])?e.delete(n):e.set(n,t[n].join(`,`))}function _f(e,t){let n=Math.max(0,Math.min(1,t))*4,r=Math.min(3,Math.floor(n)),i=n-r,a=e[r],o=e[r+1],s=o-a,c=e=>s*e<=0?0:2*s*e/(s+e),l=r===0?s:c(a-e[r-1]),u=r===3?s:c(e[r+2]-o);return(a+s*i*i*(3-2*i)+i*(1-i)*((1-i)*l-i*u))*.01}function vf(){let e=new Uint16Array(2048),t=new xi(e,512,1,D,y);t.minFilter=t.magFilter=l;let n={value:!1},r;return{uniforms:{toneMap:{value:t},useToneMap:n},update(i){if(r!==i&&(r=i,n.value=ff.some(e=>!hf(i[e])),n.value)){for(let t=0;t<512;t++){let n=_f(i.curve,t/511);for(let r=0;r<3;r++)e[4*t+r]=hr.toHalfFloat(_f(i[ff[r+1]],n))}t.needsUpdate=!0}}}}var yf={en:{channels:[`Master`,`Red`,`Green`,`Blue`],points:[`Blacks`,`Shadows`,`Midtones`,`Highlights`,`Whites`],looks:[`Linear`,`Soft`,`Contrast`,`Fade`]},ja:{channels:[`全体`,`赤`,`緑`,`青`],points:[`黒レベル`,`シャドウ`,`中間調`,`ハイライト`,`白レベル`],looks:[`リニア`,`ソフト`,`強調`,`フェード`]}},bf=[pf,[3,28,51,74,96],[0,19,50,81,100],[10,29,51,75,98]];function xf(e,t,n){e.innerHTML=`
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
    <div class="curve-presets"></div>`;let r=e.querySelector(`.curve-graph`),i=r.querySelector(`.curve-line`),a=e.querySelector(`label span`),o=e.querySelector(`input`),s=e.querySelector(`output`),c=`curve`,l=2,u=yf.en;function d(e){t.curves={...t.curves,[c]:e},t.enabled=!0,n()}function f(e){let n=[...t.curves[c]];n[l]=Math.max(0,Math.min(100,Math.round(e))),n[l]!==t.curves[c][l]&&d(n)}o.oninput=()=>f(o.valueAsNumber);function p(e,t){let n=document.createElement(`button`);return n.type=`button`,n.onclick=t,e.append(n),n}let m=ff.map(t=>p(e.querySelector(`.curve-channels`),()=>{c=t,b()})),h=bf.map(t=>p(e.querySelector(`.curve-presets`),()=>d(t))),g=pf.map((e,n)=>{let i=p(r,()=>_(n));return i.style.left=e+`%`,i.setAttribute(`role`,`slider`),i.setAttribute(`aria-orientation`,`vertical`),i.setAttribute(`aria-valuemin`,`0`),i.setAttribute(`aria-valuemax`,`100`),i.onfocus=()=>_(n),i.ondblclick=()=>{_(n),f(e)},i.onkeydown=r=>{let i=t.curves[c][n],a=r.shiftKey?5:1,o={ArrowDown:i-a,ArrowLeft:i-a,ArrowUp:i+a,ArrowRight:i+a,PageDown:i-10,PageUp:i+10,Home:0,End:100,Backspace:e,Delete:e};Object.hasOwn(o,r.key)&&(r.preventDefault(),r.stopPropagation(),_(n),f(o[r.key]))},i});function _(e){l=e,b()}let v,y=e=>{let t=r.getBoundingClientRect();return 100*(t.bottom-e.clientY)/t.height};r.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;let n=r.getBoundingClientRect(),i=g.indexOf(e.target);_(i===-1?Math.max(0,Math.min(4,Math.round(4*(e.clientX-n.left)/n.width))):i),g[l].focus({preventScroll:!0});let a=y(e);v={id:e.pointerId,offset:i===-1?0:t.curves[c][l]-a},g[l].setPointerCapture(e.pointerId),i===-1&&f(a)},r.onpointermove=e=>{v?.id===e.pointerId&&f(y(e)+v.offset)},r.onlostpointercapture=()=>{v=void 0};function b(){let n=t.curves[c];e.dataset.channel=c,m.forEach((e,n)=>{e.setAttribute(`aria-pressed`,String(ff[n]===c)),e.classList.toggle(`edited`,t.curves[ff[n]].some((e,t)=>e!==pf[t]))}),h.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(bf[t].every((e,t)=>e===n[t])))),g.forEach((e,t)=>{e.style.top=100-n[t]+`%`,e.setAttribute(`aria-valuenow`,String(n[t])),e.classList.toggle(`selected`,t===l)});let r=`M`;for(let e=0;e<=100;e++)r+=e+` `+(100-100*_f(n,e*.01)).toFixed(2)+` `;i.setAttribute(`d`,r),a.textContent=u.points[l],o.setAttribute(`aria-label`,u.points[l]),o.value=String(n[l]),o.style.setProperty(`--amount`,n[l]+`%`),s.value=pf[l]+` → `+n[l]+`%`}return{draw:b,language(){u=document.documentElement.lang===`ja`?yf.ja:yf.en,m.forEach((e,t)=>{e.textContent=u.channels[t]}),h.forEach((e,t)=>{e.textContent=u.looks[t]}),g.forEach((e,t)=>e.setAttribute(`aria-label`,u.points[t])),b()}}}var Sf={shutter:[0,360,5],exposure:[-1.5,1.5,.05],softness:[0,2,.05],diffusion:[0,60,1],grain:[0,40,1],fringe:[0,3,.05],vignette:[0,50,1]},Cf=Object.keys(Sf);function wf(e){let t=ff.some(t=>e.has(t))?mf(e):{curve:[0,30,55,75,100],curveR:pf,curveG:[0,20,47,75,100],curveB:[0,23,50,80,100]},n={shutter:180,exposure:0,softness:.15,diffusion:38,aa:tf(e),curves:t,grain:20,fringe:1.1,vignette:9,enabled:e.get(`look`)!==`off`};for(let t of Cf){let r=e.get(t);if(r?.trim()&&Number.isFinite(Number(r))){let[e,i]=Sf[t];n[t]=K.clamp(Number(r),e,i)}}return n}function Tf(e,t){let n=new URL(e);for(let e of Cf)n.searchParams.set(e,String(t[e]));return n.searchParams.set(`look`,t.enabled?`on`:`off`),n.searchParams.set(`aa`,t.aa),gf(n.searchParams,t.curves),ff.some(e=>n.searchParams.has(e))||n.searchParams.set(`curve`,pf.join(`,`)),n.searchParams.delete(`camera`),n.href}var Ef=`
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
`;function Df(e,t,n){let r=Kd(e,t),i=!1,a={value:null},o=vf(),s=new Yo({vertexShader:t,fragmentShader:Ef,depthTest:!1,depthWrite:!1,uniforms:{...o.uniforms,image:a,film:{value:!0},frameIndex:{value:0},...Object.fromEntries(Cf.map(e=>[e,{value:n[e]}]))}}),c=new X(e,s);return c.frustumCulled=!1,{resize(e,t,n){i=n,r.frame.setSize(n?e:1,n?t:1)},finish(e,t,l,u){a.value=t,s.uniforms.film.value=n.enabled,o.update(n.curves);for(let e of Cf)s.uniforms[e].value=n[e];s.uniforms.frameIndex.value=Math.round(u*30),e.setRenderTarget(i?r.frame:null),e.render(c,l),i&&(e.setRenderTarget(null),e.render(r.quad,l))}}}var Of={shutter:[`Shutter angle`,`シャッター開角度`],exposure:[`Exposure`,`露出`],softness:[`Lens softness`,`レンズの柔らかさ`],diffusion:[`Light diffusion`,`光の拡散`],grain:[`Film grain`,`粒子感`],fringe:[`Chromatic aberration`,`色収差`],vignette:[`Vignette`,`周辺減光`]};function kf(e,t){return e===`shutter`?t+`°`:e===`exposure`?(t>0?`+`:``)+t.toFixed(2)+` EV`:e===`fringe`||e===`softness`?t.toFixed(2)+` px`:t+`%`}function Af(e,t,n,r,i,a){if(e.get(`ui`)===`0`)return;let o=document.createElement(`aside`);o.className=`camera-panel`,document.body.appendChild(o),o.innerHTML=`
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
        <button class="controls-page" aria-controls="lens-controls"></button>
      </div>
      <div id="lens-optics" class="adjustments">
        <div class="sampling-label"><span id="aa-heading"></span><output></output></div>
        <div class="sampling-switch" role="group" aria-labelledby="aa-heading"></div>
      </div>
      <div id="lens-curves" hidden></div>
      <div id="lens-controls" hidden>
        <button role="switch" class="horizontal"></button>
        <button role="switch" class="vertical"></button>
        <p></p>
      </div>
      <footer><button class="camera-reset"></button><button class="camera-link"></button></footer>
    </section>`;let s=e=>o.querySelector(e),c=s(`.camera-open`),l=s(`#lens`),u=s(`.camera-close`),d=s(`.raw`),f=s(`.film`),p=s(`.camera-reset`),m=s(`.camera-link`),h=s(`.lens-page`),g=s(`.curves-page`),_=s(`.controls-page`),v=s(`#lens-optics`),y=s(`#lens-curves`),b=s(`#lens-controls`),x=xf(y,t,A),S=[`horizontal`,`vertical`];function C(e){s(`.`+e).setAttribute(`aria-checked`,String(n[e]<0))}for(let e of S)C(e),s(`.`+e).onclick=()=>{n.set(e,n[e]>0),C(e)};function w(e){for(let[t,n]of[[h,v],[g,y],[_,b]])t.setAttribute(`aria-pressed`,String(e===t)),n.hidden=e!==t;m.hidden=e===_}for(let e of[h,g,_])e.onclick=()=>w(e);let T=e.get(`camera`);w(T===`controls`?_:T===`curves`?g:h);let E=ef.map(e=>{let n=document.createElement(`button`);return n.type=`button`,n.dataset.aa=e,n.onclick=()=>{t.aa=e,A()},s(`.sampling-switch`).appendChild(n),n}),D=()=>{s(`.sampling-label output`).textContent=a()};D(),window.addEventListener(`resize`,D);let O=Cf.map(e=>{let n=document.createElement(`label`),r=document.createElement(`span`),i=document.createElement(`output`),a=document.createElement(`input`),[o,s,c]=Sf[e];return a.type=`range`,a.min=String(o),a.max=String(s),a.step=String(c),a.name=e,a.id=`lens-`+e,i.htmlFor.add(a.id),a.addEventListener(`input`,()=>{t.enabled=!0,t[e]=a.valueAsNumber,A()}),n.append(r,i,a),v.append(n),{key:e,title:r,result:i,slider:a}}),k=(e,t)=>document.documentElement.lang===`ja`?t:e;function A(){E.forEach((e,n)=>e.setAttribute(`aria-pressed`,String(t.aa===ef[n]))),d.setAttribute(`aria-pressed`,String(!t.enabled)),f.setAttribute(`aria-pressed`,String(t.enabled));for(let{key:e,slider:n,result:r}of O){r.value=kf(e,t[e]),n.value=String(t[e]),n.setAttribute(`aria-valuetext`,r.value);let[i,a]=Sf[e];n.style.setProperty(`--amount`,100*(t[e]-i)/(a-i)+`%`)}x.draw(),i()}function j(){c.title=k(`Camera settings · C`,`カメラ設定 · C`),c.setAttribute(`aria-label`,c.title),u.setAttribute(`aria-label`,k(`Close camera controls`,`カメラ設定を閉じる`)),h.textContent=k(`Lens`,`レンズ`),s(`#aa-heading`).textContent=k(`Anti-aliasing`,`アンチエイリアス`);let e=[k(`Base`,`標準`),k(`Spatial`,`空間`),k(`Temporal`,`時間`)],t=[k(`Original edge coverage`,`標準のエッジ処理`),k(`Smooth the current frame`,`現在のフレームだけを滑らかに`),k(`Combine motion-aligned samples across frames`,`動きに合わせて複数のフレームを合成`)];E.forEach((n,r)=>{n.textContent=e[r],n.title=t[r]}),g.textContent=k(`Tone curves`,`トーンカーブ`),_.textContent=k(`Controls`,`操作`),s(`.horizontal`).textContent=k(`Invert horizontal look`,`左右を反転`),s(`.vertical`).textContent=k(`Invert vertical look`,`上下を反転`),s(`#lens-controls p`).textContent=k(`Applies to mouse and touch in first and third person. Saved on this device.`,`一人称・三人称のマウスとタッチ操作に適用し、この端末に保存します。`),x.language(),s(`h2`).textContent=k(`Camera`,`カメラ`),d.textContent=k(`Original`,`オリジナル`),f.textContent=k(`Film`,`フィルム`),p.textContent=k(`Reset`,`リセット`),m.textContent=k(`Copy settings link`,`設定リンクをコピー`);for(let{key:e,title:t,slider:n}of O)t.textContent=k(...Of[e]),n.setAttribute(`aria-label`,t.textContent)}function M(e){e&&r(),c.hidden=e,l.hidden=!e,c.setAttribute(`aria-expanded`,String(e))}c.onclick=()=>{M(!0),u.focus({preventScroll:!0})},u.onclick=()=>{M(!1),c.focus({preventScroll:!0})},d.onclick=()=>{t.enabled=!1,A()},f.onclick=()=>{t.enabled=!0,A()},p.onclick=()=>{if(b.hidden)Object.assign(t,wf(new URLSearchParams)),A();else for(let e of S)n.set(e,!1),C(e)};let N=0;m.onclick=async()=>{let e=Tf(new URL(location.href),t);try{await navigator.clipboard.writeText(e),m.textContent=k(`Copied`,`コピーしました`)}catch{window.prompt(k(`Copy this link`,`このリンクをコピー`),e)}clearTimeout(N),N=window.setTimeout(j,1800)},document.addEventListener(`keydown`,e=>{e.ctrlKey||e.altKey||e.metaKey||document.querySelector(`.orb-views[data-mode="reading"]`)||document.body.hasAttribute(`data-mouselook`)&&e.code!==`KeyC`||(e.code===`KeyC`||!l.hidden&&e.key===`Escape`?(e.stopImmediatePropagation(),e.preventDefault(),e.repeat||M(e.code===`KeyC`&&(!!l.hidden||document.body.hasAttribute(`data-mouselook`)))):!l.hidden&&e.code===`KeyB`?(e.repeat||(t.enabled=!t.enabled,A()),e.stopImmediatePropagation()):e.target instanceof HTMLInputElement&&o.contains(e.target)&&(e.key.startsWith(`Arrow`)||[`Home`,`End`,`PageUp`,`PageDown`].includes(e.key))&&e.stopPropagation())},!0),new MutationObserver(j).observe(document.documentElement,{attributes:!0,attributeFilter:[`lang`]}),j(),A(),M(T===`1`||T===`curves`||T===`controls`)}var jf={thickness:.006,loopPitch:.003,pile:.006,yarn:.001,hemEdge:.01,selvedge:.006,bandStart:.03,bandEnd:.065},Mf=[`loopPitch`,`pile`,`yarn`],Nf=(e,t)=>{if(!Number.isFinite(t)||t<=0)throw Error(`towel ${e} must be a positive number, got ${t}`)};function Pf(e,t=1){Nf(`scale`,e),Nf(`loop size`,t);let n={};for(let r of Object.keys(jf)){let i=Mf.includes(r)?t:1;n[r]=jf[r]*e*i}return n}var Ff=Pf(46,.75),If=44*Ff.loopPitch,Lf=Ff.hemEdge,Rf=.434,zf=.552,Bf=zf*1.7;function Vf(e,t,n,r,i){let{widthSegments:a,heightSegments:o}=e.parameters,s=t*a,c=n*o,l=Math.min(a-1,Math.floor(s)),u=Math.min(o-1,Math.floor(c)),d=s-l,f=c-u,p=d+f>1,m=p?-1:1,h=(a+1)*u+l+(p?a+2:0),g=p?1-d:d,_=p?1-f:f,{position:v,normal:y}=e.attributes,b=(e,t)=>{for(let n=0;n<3;n++){let r=h*3+n;t.setComponent(n,e[r]*(1-g-_)+e[r+m*3]*g+e[r+m*3*(a+1)]*_)}};b(v.array,r),b(y.array,i),i.normalize()}function Hf(e){let t=new J,n=new J,r=new J,i=new J,a=(Lf-.046)/14;Vf(e,Rf,a,n,t),Vf(e,Rf+1e-4,a,i,t),Vf(e,Rf,a+1e-4,r,t),r.sub(n).multiplyScalar(1e4),i.sub(n).multiplyScalar(1e4);let o=zf/i.length(),s=-r.dot(i)/i.lengthSq();return{v0:a,du:o,dv:Bf/r.addScaledVector(i,s).length(),skew:s}}function Uf(e,t,n){let r=(n-e.v0)/e.dv,i=Math.abs((t-Rf-e.skew*(n-e.v0))/e.du),a=Math.max((i-.5)*zf,(r-1)*Bf,-r*Bf);return K.smoothstep(a,.014,.218)}function Wf(e,t){let n=new Po(1,1,12,58),{position:r,uv:i}=n.attributes,a=n.index;for(let e=0;e<a.count;e+=3){let t=a.getX(e);a.setX(e,a.getX(e+2)),a.setX(e+2,t)}let o=new J,s=new J,{v0:c,du:l,dv:u,skew:d}=t,f=(t,a)=>{for(let n=0;n<=58;n++){let f=Math.min(1,n/26,(58-n)/26),p=Math.PI*K.clamp((n-26)/6,0,1),m=f+.025*Math.sin(p);for(let h=0;h<=12;h++){let g=h/12,_=m*u;Vf(e,Rf+(g-.5)*l+_*d,c+_,o,s);let v=.01+Ff.pile*(.8*(1-(1-f)**3)+.29*f)+.014*Math.cos(p)+(.004+.018*f)*Math.sin(g*4.8+f*2)+f*f*a*(.033*Math.sin(2.4*t+g)+.02*Math.cos(t*4-f));o.addScaledVector(s,v);let y=n*13+h;r.setXYZ(y,o.x,o.y,o.z),i.setXY(y,g,f)}}r.needsUpdate=!0,n.computeVertexNormals()};f(0,0);let p=new X(n,Gf());return p.frustumCulled=!1,p.castShadow=p.receiveShadow=!0,{mesh:p,update:f}}function Gf(e=0){let t=new Zo({roughness:.85,side:2});return t.onBeforeCompile=t=>{t.uniforms.bounce={value:e},t.fragmentShader=`uniform float bounce;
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
    `)},t.defines={USE_UV:1},t.shadowSide=1,t}function Kf(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var qf=(e,t)=>(e%t+t)%t;function Jf(e,t){let n=new Float32Array(e.length);for(let r=0;r<t;r++)for(let i=0;i<t;i++){let a=0;for(let n=-1;n<=1;n++)for(let o=-1;o<=1;o++)a+=e[qf(r+n,t)*t+qf(i+o,t)];n[r*t+i]=a/9}return n}function Yf(e,t,n){let r=new Uint8Array(t*t*4),i=(n,r)=>e[qf(r,t)*t+qf(n,t)];for(let e=0;e<t;e++)for(let a=0;a<t;a++){let o=-(i(a+1,e)-i(a-1,e))*n,s=-(i(a,e+1)-i(a,e-1))*n,c=Math.hypot(o,s,1),l=(e*t+a)*4;r[l]=Math.round((o/c*.5+.5)*255),r[l+1]=Math.round((s/c*.5+.5)*255),r[l+2]=Math.round((1/c*.5+.5)*255),r[l+3]=255}return r}var Xf=[{id:`strait`,media:{study:`sea`},width:4.78,height:2.86,title:{en:`Across the Strait`,ja:`海峡の向こう`},description:{en:`The first light crosses the Seto Inland Sea. Look for a boat slipping through the narrow gap between islands.`,ja:`瀬戸内海に朝の光が差し込みます。島と島のあいだを進む、小さな船を探してみてください。`},subject:{en:`Water in Imabari`,ja:`今治の水`},story:{en:`Towels have been woven in Imabari, Ehime, for over 130 years. Some of the most important water in this coastal city lies out of sight. The soft groundwater of the Sojagawa River carries few impurities, making it well suited to bleaching and dyeing cotton.`,ja:`愛媛県今治市では、130年以上にわたりタオルが織られてきました。海に面したこの町でものづくりを支えるのは、目に見えない水。蒼社川の伏流水は不純物の少ない軟水で、綿の晒しや染めに適しています。`},source:`https://www.imabaritowel.jp/en`},{id:`untwist`,media:{study:`twist`},width:3.18,height:3.18,title:{en:`Loose Twist`,ja:`ほどける撚り`},description:{en:`A single white line turns back on itself. Each turn drifts a little further from the last, opening a space for air.`,ja:`一本の白い線が折り返され、ひと巡りごとに少しずつずれながら、空気の入る隙間をつくります。`},subject:{en:`Yoshii Towel`,ja:`吉井タオル`},story:{en:`A plain white towel from Yoshii helped persuade designer Kashiwa Sato to take on the Imabari Towel brand project. Its softness owes much to what happens before weaving. The cotton is bleached first, and the yarn is twisted more loosely than usual. A dobby loom handles that delicate yarn.`,ja:`佐藤可士和さんがブランドづくりを引き受けるきっかけとなったのが、吉井タオルの「今治生まれの白いタオル」。織る前に糸を晒し、撚りを甘くした糸をドビー織機で織り上げることで、柔らかな風合いが生まれます。`},source:`https://www.imabaritowel.jp/story/towel_story4411`},{id:`paper`,media:{study:`paper`},width:3.18,height:3.18,title:{en:`Paper Tide`,ja:`紙の潮目`},description:{en:`Narrow bands cross and recross. Follow a single strip as it alternates between catching the light and passing into shadow.`,ja:`細い帯が何度も交差します。光を受けては影に隠れる一本の帯を、目でたどってみてください。`},subject:{en:`Murakami Pile`,ja:`村上パイル`},story:{en:`At Murakami Pile, paper becomes a towel. Mino washi is cut into strips only two millimetres wide and twisted into yarn. Paper hardly stretches, so the weaver has to keep a particularly close watch on the tension of the long threads as they are prepared for the loom.`,ja:`村上パイルでは美濃和紙を使ったタオルを織っています。幅わずか2ミリに切った和紙を撚ってできる紙糸。ほとんど伸びないため、織る前にたて糸をそろえる「整経」では、張り具合の細やかな調整が欠かせません。`},source:`https://www.imabaritowel.jp/story/towel_story/story/towel_story9461`},{id:`air`,media:{study:`gauze`},width:4.78,height:2.86,title:{en:`Between Layers`,ja:`重なりのあいだ`},description:{en:`Four lengths of gauze drift across a red sun. A new pattern appears wherever two layers meet, then fades as they move apart.`,ja:`赤い太陽の前で四枚のガーゼが揺れます。二枚が重なるたびに模様が浮かび、離れるとまた消えていきます。`},subject:{en:`Imai Towel`,ja:`今井タオル`},story:{en:`Founded in Imabari in 1899, Imai Towel helped develop the towel blanket. On one of its four-layer gauzes, the mill keeps the points where the layers join to a minimum. Each layer can move a little on its own, giving the cloth a soft, fluid feel.`,ja:`1899年に今治で創業し、タオルケットを開発した今井タオル。四重ガーゼの製品には、層と層をつなぐ箇所をできる限り少なくしたものがあります。それぞれの層に動く余地が生まれ、しなやかで柔らかな肌触りになります。`},source:`https://www.imabaritowel.jp/imabari_life/popup/imabari_life/popup6674`}],Zf=3.65,Qf={inner:4.18,outer:13.69,eye:1.56,wall:.64},$f=8.85,ep=16.2,tp=J,np=[[-9.59,-.28,.99],[-5.46,-10.64,.33],[5.46,-10.64,-.33],[9.59,-.28,-.99]],rp=Xf.map((e,t)=>{let[n,r,i]=np[t],a=new tp(Math.sin(i),0,Math.cos(i)),o=new tp(a.z,0,-a.x);return{work:e,centre:new tp(n,2.06,r),yaw:i,normal:a,tangent:o,width:e.width+2.03,height:5.48}}),ip=e=>({eye:new tp(0,Qf.eye,e<.85?13.62:12.35),target:new tp(0,e<.85?2.44:2.62,0),fov:e<.85?74:Math.max(53,Math.min(73,2*Math.atan(1.065/e)*180/Math.PI))});function ap(e,t,n=1){let r=rp[e],i=Math.max(r.work.height*1.56,r.work.width*1.26/t),a=Math.min(5.12,i/(2*Math.tan(.36))),o=K.radToDeg(2*Math.atan(i/(2*a*n))),s=r.centre.clone().addScaledVector(r.normal,a),c=r.centre.clone();return c.y-=.037*i/n,s.y=c.y,{eye:s,target:c,fov:o}}function op(e){Math.hypot(e.x,e.z)<1e-6&&(e.z=Qf.inner);let t=Math.hypot(e.x,e.z),n=e.x/t,r=e.z/t,i=Qf.outer;for(let e of rp){let t=e.normal.x*n+e.normal.z*r;t<0&&(i=Math.min(i,(e.centre.dot(e.normal)+Qf.wall)/t))}let a=K.clamp(t,Qf.inner,i);return e.x=n*a,e.z=r*a,e}function sp(e,t,n,r=new J){let i=t.x-e.x,a=t.z-e.z,o=K.clamp(-(e.x*i+e.z*a)/Math.max(1e-4,i*i+a*a),0,1);if(r.lerpVectors(e,t,n),Math.hypot(e.x+o*i,e.z+o*a)<Qf.inner+.16){let i=Math.atan2(t.x*e.z-t.z*e.x,e.x*t.x+e.z*t.z),a=Math.atan2(e.x,e.z)+i*n,o=K.lerp(K.lerp(Math.hypot(e.x,e.z),Math.hypot(t.x,t.z),n),6.65,Math.sin(Math.PI*n));r.x=o*Math.sin(a),r.z=o*Math.cos(a)}if(r.z>Qf.outer&&(e.z>Qf.outer||t.z>Qf.outer)){let e=1.03-.4*K.smoothstep(r.z,14,15.53);return r.x=K.clamp(r.x,-e,e),r}return op(r)}var cp=$f+1.71,lp=new q(3.24/cp,-1.28/cp),up=1.46,dp=.319,fp=`
  float skylightBars(vec2 roofPoint,float softness){
    float across=dot(roofPoint,vec2(cos(${dp}),sin(${dp})));
    float bar=abs(fract(across/${up})-.5)*${up};
    return smoothstep(.038,.059+softness,bar);
  }
`,pp=`
  const float roof=${cp.toFixed(4)};
  const vec2 slope=vec2(${lp.x.toFixed(6)},${lp.y.toFixed(6)});
  vec2 atRoof(vec3 p){return p.xz+(p.y-roof)*slope;}
  vec2 lightUV(vec3 p){return atRoof(p)/12.+.5;}
`,mp=pp+`
  uniform sampler2D skylight;
  float illumination(vec3 p,float lod){
    vec3 s=textureLod(skylight,lightUV(p),lod).rgb;
    float shadow=s.b*smoothstep(.0,.52,roof*s.g/max(.001,s.b)-p.y);
    return s.r*(1.-.87*shadow);
  }
`;function hp(e,t,n){let r=n?192:384,i=new Yt(r,r,{generateMipmaps:!0,minFilter:d}),a=new Fn,o=pp+fp+`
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
    }`,s=new X(new Po(2,2),new Yo({uniforms:{t},fragmentShader:o,depthWrite:!1,depthTest:!1,vertexShader:pp+`
      varying vec3 p;
      void main(){
        vec2 xz=position.xy*6.+roof*slope;
        p=vec3(xz.x,0.,xz.y);gl_Position=vec4(position.xy,1.,1.);
      }`})),c=new X(e,new Yo({uniforms:{t},fragmentShader:o,side:2,vertexShader:pp+`
      varying vec3 p;
      void main(){
        p=position;
        gl_Position=vec4(atRoof(p)/6.,1.-2.*p.y/roof,1.);
      }`}));return s.frustumCulled=c.frustumCulled=!1,s.renderOrder=-1,a.add(s,c),{stage:a,target:i}}function gp(e,t,n){let r=Kf(12391),i=n?510:1280,a=new Float32Array(i*3);for(let e=0;e<i;e++){let t=5.61*Math.sqrt(r()),n=r()*2*Math.PI;a[e*3]=t*Math.sin(n),a[e*3+1]=r()*$f,a[e*3+2]=t*Math.cos(n)}let o=new Pr;o.setAttribute(`position`,new yr(a,3));let s=new aa(o,new Yo({uniforms:{skylight:{value:e},t},blending:2,depthWrite:!1,transparent:!0,vertexShader:mp+`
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
      }`}));return s.frustumCulled=!1,s.renderOrder=7,s}var _p=`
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
`;function vp(e,t,n){let r=hp(e,t,n),i=r.target.texture,a=gp(i,t,n),o=new J,s=new Y,c={value:null},l=new Yt(1,1,{depthBuffer:!1}),u=new X(new Po(2,2),new Yo({uniforms:{depth:c,t,skylight:{value:i},eye:{value:o},inverseClip:{value:s}},defines:{STEPS:n?18:38},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:mp+`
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
      }`}));u.frustumCulled=!1;let d=new Y,f=new Li,p=new Xn(new J(-5.46,0,-6.78),new J(8.76,cp,5.46));return{light:i,dust:a,inView(e){return f.setFromProjectionMatrix(d.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),a.visible=f.intersectsBox(p),a.visible},prepare(e,t){let n=e.getRenderTarget();e.setRenderTarget(r.target),e.render(r.stage,t),e.setRenderTarget(n)},integrate(e,t,r){if(!a.visible)return null;let i=n?.33:.46;l.setSize(Math.max(1,Math.round(i*r.width)),Math.max(1,Math.round(i*r.height))),c.value=r.depthTexture,s.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),o.copy(t.position);let d=e.getRenderTarget();return e.setRenderTarget(l),e.render(u,t),e.setRenderTarget(d),l.texture}}}var yp=`
vec3 sampleSky(sampler2D atlas, vec3 ray, float drift) {
  float longitude = dot(ray.xz,ray.xz) > 1e-12 ? atan(ray.x,ray.z) : 0.;
  vec2 uv = vec2(longitude/6.2831853 + drift, asin(clamp(ray.y,-1.,1.))/3.1415927) + .5;
  float angle = max(length(dFdx(ray)), length(dFdy(ray)));
  float texels = angle * float(textureSize(atlas,0).y) / 3.1415927;
  return textureLod(atlas,uv,log2(max(1.,texels))).rgb;
}
`,bp=mp+`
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
`,xp=.133,Sp=-2.35,Cp=.264,wp=Math.PI*2,{sin:Tp,cos:Ep,exp:Dp}=Math,Op=e=>Dp(-e*e),kp=e=>K.smoothstep(e,0,1),Ap={x:0,y:0,z:0,pressure:0};function jp(e,t,n,r,i,a,o,s=3.81){if(t===`curtain`){let t=13*(n-.5),o=t*5.1+1.8*Tp(t*2.3)+(r+.3)*Tp(t*2.8)+a*Tp(i*1.5-t)*(1-r)*.38,c=a*(1-r)*(.3+.245*Tp(t-i*1.3)),l=Cp+.105*Tp(o)+.037*Tp(2*o+.5)+c*.36+.17*Op(r/.054)*(1+.3*Ep(t*6));e.set(t,s*r,l)}else{let t=wp*(n-.5),o=Tp(t),s=Ep(t),c=kp((Ep(t-.21)-.46)/.53),l=Op(2*Tp((t-1.17)/2)/.48),u=-4.48+7.25*c+.78*Tp(4*t+.35)+.29*Ep(7*t)+.21*Tp(2*t)+1.82*l,d=(1-kp(r/.81))**2,f=9*o,p=.59+.28*Tp(.83*i-.31*f)+.13*Ep(i*1.57+t*2),m=Tp(.81*f-1.85*i+7*r+.6*Ep(3*t)),h=a*d*(.48+.34*o+.18*s),g=h*(p*(1.33+1.75*l)+m*.28),_=Math.asin(u/10)*(1-r)+Math.PI*.5*r,v=t*13+.88*Tp(5*t+5*r)+.84*Ep(3*t-r*4)+3.6*r+h*Tp(2*i-f*.42+r*8)*.62,y=.47*Ep(v)-.15*Ep(2*v+.28)+.18*Tp(21*t-r*7+1.25*Tp(6*t+4*r))+.05*Ep(37*t+7*r),b=(10.22+(1-kp(r/.89))*(.77+.29*(1-c)+.5*l)*(1.02+y*1.35)+d*l*2.45+g)*Ep(_),x=10*Tp(_)+.22+d*(.15*y+.32*g+.31*h*m);e.set(o*b+1.14*g,x,s*b)}if(o.pressure&&r<.8){let i=(e.x-o.x)**2+(e.y-o.y)**2+(e.z-o.z)**2,a=o.pressure*Dp(-i/1.85)*(1-kp(r/.8)),s=t===`wrap`?wp*(n-.5):0;e.x-=a*Tp(s),e.z-=a*Ep(s),e.y+=a*.18}if(t===`curtain`){let t=e.z-xp;e.z=xp+.5*(t+Math.hypot(t,.042))}return e}function Mp(e,t,n,r){let i=Math.hypot(t,n),a=1.51*i-.38*t+.13*n,o=kp((r-2.84-.64*a)/(1.14+.42*a));if(o===1)return;let s=i>1e-4?i/(t**6+n**6)**(1/6):1,c=t*s,l=n*s,u=1-kp((r-.95)/3.11),d=Tp(6.02*c-4.7*r+1.28*l),f=Tp(11.12*c-7.6*r+3.2*l),p=1.65*d+.39*f,m=Tp(3.21*l+3.7*r)*i*i,h=-(96+96*u**6)*u+c*17.56+1.59*l+m,g=14.48+2.38*u+p-1.43*c+1.83*l+1.24*m,_=l*12.71-3.21*c-6.8*u+.58*d;e.x+=(h-e.x)*(1-o),e.z+=(_-e.z)*(1-o),e.y+=(g-e.y)*(1-o);let v=9.38*9.38-e.x*e.x-e.z*e.z;v>0&&(e.y=Math.max(e.y,1.84+.81*Math.sqrt(v)))}function Np(e,t,n=0,r=1,i=3.81){let a=Math.max(3,Math.ceil((t?144:256)*(r-n))),o=e===`wrap`?t?48:80:36,s=new Po(1,1,a,o),{position:c,normal:l,uv:u}=s.attributes,d=new yr(new Float32Array(c.count),1);e===`curtain`&&s.setAttribute(`border`,d);let f=new J,p=(e,t)=>t*(a+1)+e;for(let t=0;t<=o;t++)for(let s=0;s<=a;s++){let c=n+(r-n)*s/a,l=t/o,f=(c-.5)*wp;e===`curtain`?(u.setXY(p(s,t),c*13,l*i),d.setX(p(s,t),Math.min(c-n,r-c)*13)):u.setXY(p(s,t),Tp(f)*(1-l)*14,Ep(f)*(1-l)*14)}let m=s.index;for(let e=0;e<m.count;e+=3){let t=m.getX(e);m.setX(e,m.getX(e+2)),m.setX(e+2,t)}let h=[],g=new Float32Array(a+1);if(e===`curtain`){let e=Math.min(Math.floor((a-1)/2),Math.ceil(.079*a/((r-n)*13))),t=Math.max(1,Math.round(((r-n)*13-.16)/.32)),i=p(0,o),s=0;for(let n=0;n<=t;n++){let r=e+Math.round((a-2*e)*n/t);if(h.push(i+r),n>0)for(let e=s+1;e<r;e++)g[e]=Math.sin(Math.PI*(e-s)/(r-s))**2;s=r}}let _=new Float32Array(a+1),v=(t,m,h,v)=>{let y=v&&`side`in v?v:void 0,b=v&&`flyby`in v?v.flyby:void 0,x=v&&`landing`in v?v.landing:void 0,S=b?Math.hypot(b.x,b.z):0,C=kp((S-6.43)/1.63)*(1-kp((S-16.7)/4.91));for(let s=0;s<=o;s++)for(let l=0;l<=a;l++){if(jp(f,e,n+(r-n)*l/a,s/o,t,m,h,i),e===`curtain`){if(y){let e=s/o,n=y.side,r=n<0?l/a:1-l/a,i=(1-e)*Tp(t*1.33+1.5*n+2*e)*m,c=.014+.105*(1-e)+.023*i,u=.92+.14*Tp(e*Math.PI*1.27)-.66*kp((e-.5)*2);f.x+=n*r*(c+y.open*u),f.z+=y.open*(.081*Tp(18*r+e*3+i)+.064),f.y+=y.open*.083*(1-e)*r*r}let e=1-K.smoothstep(d.getX(p(l,s)),0,.102);f.z-=.051*e*K.smoothstep(f.z,xp,.253);let n=kp(1-(1-s/o)*i/.67);f.z+=n*(Cp+.037*g[l]-f.z),f.y-=n*.014*g[l]}if(b&&C&&e===`wrap`){if(!s){let e=Math.hypot(b.x-f.x,b.z-f.z),t=1.21-f.y*.85;_[l]=Math.max(0,t)*C*(1-kp((e-3.9)/5.13))}f.y+=_[l]*(1-kp(s/o/.87))}if(x!==void 0&&e===`wrap`){let e=p(l,s);Mp(f,u.getX(e)/14,u.getY(e)/14,x)}c.setXYZ(p(l,s),f.x,f.y,f.z)}if(c.needsUpdate=!0,s.computeVertexNormals(),e!==`curtain`)for(let e=0;e<=o;e++){let t=p(0,e),n=p(a,e);f.set(l.getX(t)+l.getX(n),l.getY(t)+l.getY(n),l.getZ(t)+l.getZ(n)).normalize(),l.setXYZ(t,f.x,f.y,f.z),l.setXYZ(n,f.x,f.y,f.z)}};return v(0,1,Ap),s.boundingSphere=new Er(new J,19),{geometry:s,pins:h,update:v}}function Pp(e){let t=e.parameters.widthSegments,n=Ff.thickness*.5,r=new Po(1,1,t,10),{position:i,normal:a}=e.attributes,{position:o,uv:s}=r.attributes,c=new J,l=new J,u=new J,d=()=>{for(let e=0;e<=t;e++){c.fromBufferAttribute(i,e),l.fromBufferAttribute(a,e),u.fromBufferAttribute(i,e+t+1).sub(c).negate().normalize();for(let r=0;r<=10;r++){let i=Math.PI*r/10,a=n*Tp(i),d=n*(1-Ep(i)),f=e+r*(t+1);o.setXYZ(f,c.x-l.x*d+u.x*a,c.y-l.y*d+u.y*a,c.z-l.z*d+u.z*a),s.setXY(f,e/t*66,i*n)}}o.needsUpdate=!0,r.computeVertexNormals()};return r.boundingSphere=new Er(new J,19),d(),{geometry:r,update:d}}var Q={z:-2.68,half:1.44,track:2.71,plane:3.58,entry:15.6,overlap:.006};function Fp(e,t){let n=Math.hypot(Math.max(0,Q.track-e),t-Q.z);return 1-K.smoothstep(n,.87,3.32)}var Ip=new Ot().setFromAxisAngle(new J(0,1,0),Math.PI/2);function Lp(e,t=new J){return t.set(e.z-Q.z,e.y-Sp,Q.entry+Q.plane-e.x)}var Rp=Ip.clone().invert();function zp(e,t=new J){return t.set(Q.plane+Q.entry-e.z,e.y+Sp,e.x+Q.z)}function Bp(e,t){let n=t?new Hr(new J(-1,0,0),Q.plane):new Hr(new J(0,0,-1),Q.entry);if(-n.distanceToPoint(e.position)<=e.near)return!0;n.constant+=Q.overlap;let r=n.applyMatrix4(e.matrixWorldInverse),i=new qt(r.normal.x,r.normal.y,r.normal.z,r.constant),a=new qt(Math.sign(i.x),Math.sign(i.y),1,1).applyMatrix4(e.projectionMatrixInverse),o=i.dot(a);if(o<=1e-5)return!1;i.multiplyScalar(2/o);let s=e.projectionMatrix.elements;return s[2]=i.x,s[6]=i.y,s[10]=i.z+1,s[14]=i.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),!0}function Vp(e,t,n=!1){let r=new Xs,i=new Yt(1,1,{colorSpace:Le});n||(i.depthTexture=new la(1,1));let a={value:null},o={value:!1},s={air:a,hasAir:o,roomZ:{value:i.depthTexture},room:{value:i.texture},visibility:{value:0}},c=new X(new Po(Q.half*2,e),new Yo({uniforms:s,vertexShader:`
      varying vec4 clip;
      varying vec2 st;
      void main(){
        st=uv;
        clip=projectionMatrix*modelViewMatrix*vec4(position,1.);
        // A grazing ray can cross the opening before reaching the camera's
        // near plane. Clip only to the viewport and restore depth per pixel.
        gl_Position=vec4(clip.xy,0.,clip.w);
      }`,fragmentShader:_p+`
      uniform sampler2D room,roomZ;
      uniform float visibility;
      varying vec4 clip;
      varying vec2 st;
      void main(){
        gl_FragDepth=clamp(clip.z/clip.w*.5+.5,0.,1.);
        vec2 uv=clip.xy/clip.w*.5+.5;
        vec4 through=texture2D(room,uv);
        vec3 beyond=scatter(through.rgb,uv,texture2D(roomZ,uv).r)+(1.-through.a)*vec3(.82,.89,.95);
        float halo=1.-smoothstep(.0,.5,abs(st.x-.5));
        vec3 glow=mix(vec3(.74,.848,.96),vec3(1.,.998,.967),halo);
        gl_FragColor=vec4(mix(glow,beyond,visibility),1.);
      }`}));c.rotation.y=n?Math.PI:-Math.PI/2,n?c.position.set(0,e/2,Q.entry):c.position.set(Q.plane,Sp+e/2,Q.z);let l=new Xn().setFromObject(c),u=new Li,d=new Y,f=new q;return{plane:c,render(e,c,p,m=0){let h=n?Q.entry-c.position.z:Q.plane-c.position.x,g=Math.max(m,Fp(c.position.x,c.position.z)),_=K.smoothstep;if(s.visibility.value=n?1-_(Math.hypot(h,c.position.x),3.4,9.5):_(g,0,.51)*(.78+.22*Math.max(m,_(c.position.x,1.22,3.37))),h<=0||!s.visibility.value||(u.setFromProjectionMatrix(d.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),h>c.near&&!u.intersectsBox(l)))return;Gd(e,t,f);let v=t?.59:.86;if(i.setSize(Math.max(1,Math.round(f.x*v)),Math.max(1,Math.round(f.y*v))),(n?zp:Lp)(c.position,r.position),r.quaternion.multiplyQuaternions(n?Rp:Ip,c.quaternion),r.near=c.near,r.far=c.far,r.projectionMatrix.copy(c.projectionMatrix),r.projectionMatrixInverse.copy(c.projectionMatrixInverse),r.updateMatrixWorld(),!Bp(r,n))return;let y=p(r),b=e.getRenderTarget();e.setRenderTarget(i),e.render(y instanceof Fn?y:y.scene,r),a.value=y instanceof Fn?null:y.volume.integrate(e,r,i),o.value=!!a.value,e.setRenderTarget(b)}}}var Hp={half:2.22,height:5.12,front:6.22,back:-6.53,centres:[-2.68,0,2.68],halfOpening:.96,sill:.12,head:4.76,depth:.71,offset:-.265,slope:.806,spread:.084},Up={inner:1.66,lip:.055,beam:.166,track:.058,drop:.23,hanger:.185},Wp=Hp.height-Up.beam-Up.track-Up.hanger;function Gp(e,t,n,r,i,a){let o=n*a-r*i,s=t*(r-a),c=t*(i-n),l=Math.hypot(o,s,c);if(l<1e-10)return;let u=Math.atan2(l,t*t+n*i+r*a)/(2*Math.PI*l);e.x+=o*u,e.y+=s*u,e.z+=c*u}function Kp(e,t,n,r=new qt){let i=Hp,a=e+i.half;if(r.set(0,0,0,0),a<=0)return r;let o=a+i.depth,s=o/a,c=i.sill+Sp-t,l=i.head+Sp-t,u=Math.max(c,c*s),d=Math.min(l,l*s);if(u>=d)return r;for(let e of i.centres){let t=e-i.halfOpening-n,a=e+i.halfOpening-n,c=Math.max(t+i.offset,t*s),l=Math.min(a+i.offset,a*s);if(c>=l)continue;let f=.04+i.spread*o,p=o*i.offset/i.depth,m=o*i.slope,h=K.smoothstep;r.w+=(h(p,c-f,c+f)-h(p,l-f,l+f))*(h(m,u-f,u+f)-h(m,d-f,d+f)),Gp(r,-o,u,c,u,l),Gp(r,-o,u,l,d,l),Gp(r,-o,d,l,d,c),Gp(r,-o,d,c,u,c)}return r}var qp=new J(-Hp.half,Sp,Hp.back),Jp=new J(2*Hp.half,Hp.height,7.8-Hp.back);function Yp(e){let t=new Uint16Array(414720),n=new qt,r=0,i=hr.toHalfFloat;for(let e=0;e<144;e++)for(let a=0;a<20;a++)for(let o=0;o<36;o++)Kp(qp.x+Jp.x*o/35,qp.y+Jp.y*a/19,qp.z+Jp.z*e/143,n),t[r++]=i(n.x),t[r++]=i(n.y),t[r++]=i(n.z),t[r++]=i(n.w);let a=new Zt(t,36,20,144);a.type=y,a.format=D,a.magFilter=a.minFilter=l,a.needsUpdate=!0;let o=new xi(new Uint8Array(512),256,1,M);return o.minFilter=o.magFilter=l,o.needsUpdate=!0,{gateOpen:{value:0},drapeContact:{value:o},lightVolume:{value:a},lightOrigin:{value:qp},lightExtent:{value:Jp},lightPower:{value:e}}}var Xp=`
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
  vec3 beam = normalize(vec3(-1.,${Hp.slope},${Hp.offset/Hp.depth}));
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
`;function Zp(e){return new Yo({uniforms:{power:{value:e}},vertexShader:`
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
    `})}function Qp(e,t,n){let r=t.attributes.position,i=t.parameters.widthSegments,a=n*r.getX(0)-.28,o=n*r.getX(i)-.28,{width:s,data:c}=e.image,l=Math.max(0,Math.floor((Math.min(a,o)-Hp.back)/Jp.z*s)),u=Math.min(s,Math.ceil((Math.max(a,o)-Hp.back)/Jp.z*s));for(let e=l;e<u;e++){let t=K.clamp((Hp.back+Jp.z*(e+.5)/s-a)/(o-a),0,1)*i,l=Math.min(i-1,Math.floor(t)),u=K.lerp(r.getZ(l),r.getZ(l+1),t-l);c[2*e+ +(n===1)]=Math.round(255*K.clamp(u,0,1))}e.needsUpdate=!0}var $p=.021,em=1.43;function tm(){let e=Q.plane+Q.overlap-Hp.half,t=new Po(e,Q.half*2,18,34);t.rotateX(-Math.PI/2).translate(Hp.half+e/2,Sp,Q.z);let{position:n,uv:r}=t.attributes;for(let e=0;e<n.count;e++){let t=n.getX(e),i=n.getZ(e),a=.006*Math.sin(4*t+i)*Math.sin(i*3),o=.002*(1-K.smoothstep(t-Hp.half,0,.1));n.setY(e,Sp+$p+a*K.smoothstep(Q.plane-t,.1,.48)-o),r.setXY(e,t,i)}return t.computeVertexNormals(),t}var nm=`
  vec3 thresholdLight(vec3 room, vec2 q, vec3 normal, vec3 eye) {
    float across = abs(q.y);
    float edge = ${Q.half} - across;
    float weight = (1. - smoothstep(.0, 1.48, abs(q.x))) * smoothstep(-.52, .0, edge);
    if (weight <= 0.) return room;
    // Cool light spilling through the curtains broadens into the gallery.
    // Both rooms converge on the same light and soft jamb shadows at x=0.
    float spill = (1. - smoothstep(-1.22, 1.48, q.x)) *
      (1. - smoothstep(.06, 1.58 + .3 * q.x, across));
    float contact = 1. - .28 * exp(-9. * length(vec2(edge, max(q.x, 0.))));
    vec3 light = vec3(.46,.442,.43) + vec3(.298,.382,.474) * spill;
    light += .19 * dot(normal - vec3(0.,1.,0.), normalize(vec3(-.74,.8,.32)));
    light += vec3(.09,.1,.11) * pow(1. - clamp(abs(dot(normal, eye)),0.,1.),3.);
    return mix(room, light * contact, weight);
  }
`;function rm(){let e=Kf(2948),t=new Float32Array(262144);for(let n=0;n<2304;n++){let r=(n%48+1.5*e())*512/48,i=(Math.floor(n/48)+1.5*e())*512/48,a=e()*Math.PI*2,o=Math.cos(a),s=Math.sin(a),c=3+e()*3,l=3+e()*8,u=.6+.4*e();for(let e=0;e<40;e++){let n=e/39,a=(n-.5)*5.1,d=c*Math.sin(a)+2*n,f=l*Math.cos(a),p=Math.round(r+o*d-s*f),m=Math.round(i+s*d+o*f),h=u*(.46+.54*Math.sin(n*Math.PI));for(let e=-2;e<=2;e++)for(let n=-2;n<=2;n++){let r=(m+e+512)%512*512+(p+n+512)%512;t[r]=Math.max(t[r],h*(1-.103*(n*n+e*e)))}}}let n=Jf(t,512),i=Jf(n,512);for(let r=0;r<t.length;r++)i[r]=.49*i[r]+.31*n[r]+.2*t[r]+.115*(e()-.5);let a=Yf(i,512,1.75);for(let e=0;e<t.length;e++)a[4*e+3]=Math.max(0,Math.min(255,255*i[e]));let o=new xi(a,512,512);return o.wrapS=o.wrapT=r,o.magFilter=l,o.minFilter=d,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o}var im=`
${Xp}
#ifdef FLOOR
${nm}
vec3 runnerLight(vec3 room, vec3 p, vec3 n) {
  return thresholdLight(room, p.xz-vec2(${Q.plane},${Q.z}), n, normalize(cameraPosition-p));
}
#endif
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
`,am=`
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
`,om=`
varying vec3 clothPosition;
#ifdef HALL
${im}
#endif
#if defined(LINEN) || defined(WALL)
varying float borderWidth;
#endif
uniform float slice;
uniform float pitch;
uniform sampler2D pileMap;
#ifdef LINING
${am}
#endif
#ifdef WRAP
uniform vec4 tagPattern;
#endif
float line(float x, float w) {
  float aa = max(.002, fwidth(x));
  return 1.-smoothstep(w-aa,w+aa,abs(x));
}
`,sm=`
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
    float seam = ${Lf.toFixed(4)};
    float selvedge = d-seam;
    hem = 1.-smoothstep(-.012,.014,selvedge);
    // The thread runs around the edge, across a compressed strip of plain
    // weave. The doubled-back stitches sit either side of a pinched seam.
    float angle = atan(st.x,st.y);
    float along = angle*${14 .toFixed(1)};
    #ifndef LINING
    float h = d/${14 .toFixed(1)}-tagPattern.x;
    float offset = (angle/6.283185+.5-${Rf}-h*tagPattern.w)/tagPattern.y;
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
    float header = ${Wp.toFixed(4)}-up;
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
`;function cm(e,t,n,r,i){let a=t===`wrap`,o=a?If:t===`linen`?.46:t===`end`?.6:em,s=n?a?2:0:a?6:t===`wall`||t===`floor`?4:t===`linen`?2:0,c=[],l=a?-s-1:0;for(let n=l;n<=s;n++){let l=n<0?-1-n:n,u=l?l/s:0,d=(a?Ff.pile*.51:t===`linen`?.007:.021)*u,f=n<0?-Ff.thickness-d:d,p=new Zo({color:0xfbfafa,vertexColors:t===`linen`,roughness:.97,normalMap:e,normalScale:new q().setScalar(i?.33:.204),side:n<0?1:n===0&&!a?2:0,shadowSide:2});p.defines={...p.defines,[t.toUpperCase()]:1,...n<0?{LINING:1}:{},...i?{HALL:1}:{}},p.onBeforeCompile=n=>{Object.assign(n.uniforms,{slice:{value:u},pitch:{value:o},pileMap:{value:e}}),i&&Object.assign(n.uniforms,i),r&&(n.uniforms.tagPattern={value:new qt(r.v0,r.du,r.dv,r.skew)}),n.vertexShader=(t===`linen`||t===`wall`?`attribute float border; varying float borderWidth;
`:``)+`varying vec3 clothPosition; uniform float pitch;
`+n.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        #if defined(LINEN) || defined(WALL)
          borderWidth = border;
        #endif
        transformed += normal * ${f.toFixed(6)};
        clothPosition = (modelMatrix * vec4(transformed,1.)).xyz;
        vNormalMapUv = uv / pitch;
      `),n.fragmentShader=om+n.fragmentShader.replace(`#include <normal_fragment_begin>`,sm+`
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
          #if defined(HALL) && defined(FLOOR)
            outgoingLight = runnerLight(outgoingLight,p,n);
          #endif
          #include <opaque_fragment>
        `)},p.customProgramCacheKey=()=>t+n+`/`+s,c.push(p)}return(e,t,n=e)=>{let r;return c.forEach((i,o)=>{let s=new X(t,i);s.receiveShadow=!0;let c=l+o;s.castShadow=a&&c===0,c===0&&(r=s),(c<-1?n:e).add(s)}),r}}var lm=`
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
    anchor+=up*${Ff.thickness.toFixed(6)};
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
`,um=`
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
`;function dm(e,t,n,r){let i=r.kind===`wrap`,a=r.kind===`suspended`,o=r.kind===`gallery`,s=i?Ff:Pf(a?17:o?11.4:10,.75),c=i?20:a?t?6.8:10.5:t?2.75:3.85,{widthSegments:l,heightSegments:u}=e.parameters,d=l+1,f=u+1,p=new Float32Array(d*f*8),m=new xi(p,d,f*2,D,v),h=i?t?51e3:158e3:o?t?526:1628:Math.ceil(r.width*r.height*(a?t?780:3200:t?460:1770)),g=Kf(303),_=i?(Lf+.026)/14:r.kind===`wall`?.157/r.height:0,y=i?16:Math.ceil(r.width),b=i?8:Math.ceil(r.height),x=[],S=new Float32Array(h*8),C=0;for(let e=0;e<b;e++)for(let t=0;t<y;t++){let n=C,c=o?h:Math.floor(i?h*(1-(1-e/b)**2+((1-e/b)**2-(1-(e+1)/b)**2)*(t+1)/y):h*(e*y+t+1)/(y*b)),d=Math.max(e/b,_),f=Math.min((e+1)/b,i?.987:1);for(;C<c;C++){let e=(t+g())/y,n=d+(f-d)*g(),o=g()<.21,c=Math.sin(e*157+Math.sin(86*n))*.19,p=a?K.smoothstep(Math.min(e,1-e,n,1-n),.019,.032)*K.smoothstep(Math.abs(Math.min(n,1-n)-.077),.012,.017)*K.smoothstep(Math.max(Math.abs(e-.832)-.027,1-n-.079),0,.011):i?Uf(r.pattern,e,n):r.kind===`wall`?K.smoothstep(Math.min(e,1-e)*r.width,.048,.09)*K.smoothstep((1-n)*r.height,.111,.147):1,m=s.pile*(.53+g()*.47)*(o?1.23:1)*p,h=s.yarn*p*(o?.082:.525)*(.72+g()*.5);S.set([e*l,n*u,g()*Math.PI*2,m,g()-.5+c,g()-.5,h,g()*6.2831853],C*8)}x.push({x0:t*l/y,y0:e*u/b,data:o?S:S.subarray(n*8,C*8),active:!1})}let w=o?Math.min(y*b,Math.ceil(2*c+4)**2):1,T=new wc(new Float32Array(S.length*w),8);T.setUsage(Ue);let E=new ac,O=new Po(2,1,1,t?5:o?6:8).translate(0,.5,0);E.setAttribute(`position`,O.attributes.position),E.setAttribute(`normal`,O.attributes.normal),E.setIndex(O.index),E.setAttribute(`root`,new Rr(T,4,0)),E.setAttribute(`curl`,new Rr(T,4,4)),E.instanceCount=0;let k=new Zo({color:0xfbfafa,roughness:.98,side:2});o?(k.defines={GALLERY_LOOPS:1},k.customProgramCacheKey=()=>r.light.glsl):a?k.defines={SUSPENDED:1}:i||(k.defines={[r.kind.toUpperCase()]:1,HALL:1}),k.onBeforeCompile=e=>{o?Object.assign(e.uniforms,r.light.uniforms):!i&&!a&&Object.assign(e.uniforms,r.lighting),a&&(e.uniforms.skylight=r.skylight),e.uniforms.range={value:c},e.uniforms.cage={value:m},e.uniforms.tufts={value:n};let t=`centroid varying vec4 thread; centroid varying vec3 flank; centroid varying vec3 yarnPoint; varying float threadDistance;
`;e.vertexShader=t+`attribute vec4 root, curl; uniform sampler2D cage;uniform float range;
`+e.vertexShader.replace(`#include <beginnormal_vertex>`,lm).replace(`#include <begin_vertex>`,`vec3 transformed = p;`),e.fragmentShader=t+(i?am:a?bp:o?r.light.glsl:im)+`uniform sampler2D tufts;
`+e.fragmentShader.replace(`#include <normal_fragment_maps>`,um).replace(`#include <opaque_fragment>`,`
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
          #ifdef FLOOR
            outgoingLight = runnerLight(outgoingLight,yarnPoint,n);
          #endif
        #else
          outgoingLight = mix(outgoingLight,vec3(.855,.884,.93),.10);
        #endif
        outgoingLight *= 1. + soft*(.15*(thread.y-.61) + .02*ply - .085*edge + .082*bristle);
        outgoingLight += vec3(.147,.14,.133)*rim;
        #include <opaque_fragment>
      `)};let A=new X(E,k);A.frustumCulled=!1,A.receiveShadow=i;let j=i?new X(E,k.clone()):null;j&&(j.material.defines={LINING:1},j.material.onBeforeCompile=k.onBeforeCompile,j.frustumCulled=!1);let M=new Li,N=new Xn,P=new J,ee=new Y;function F(t,n=c){A.updateWorldMatrix(!0,!1),M.setFromProjectionMatrix(ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let a=!1;for(let r of x){if(!r.bounds){N.makeEmpty();for(let t=Math.floor(r.y0);t<=Math.min(u,Math.ceil(r.y0+u/b));t++)for(let n=Math.floor(r.x0);n<=Math.min(l,Math.ceil(r.x0+l/y));n++)N.expandByPoint(P.fromBufferAttribute(e.attributes.position,t*d+n));N.expandByScalar(i?Ff.thickness+Ff.pile*1.6:.11),i||N.applyMatrix4(A.matrixWorld),o&&(r.bounds=N.clone())}let s=r.bounds??N,c=s.distanceToPoint(t.position)<n&&M.intersectsBox(s);c!==r.active&&(a=!0),r.active=c}if(a){let e=0;for(let t of x)if(t.active){if(T.array.set(t.data,e),o)for(let n=e;n<e+t.data.length;n+=8)T.array[n]+=t.x0,T.array[n+1]+=t.y0;e+=t.data.length}E.instanceCount=e/8,e&&(T.clearUpdateRanges(),T.addUpdateRange(0,e),T.needsUpdate=!0)}if(A.visible=E.instanceCount>0,!(!A.visible||(o||r.kind===`floor`)&&m.version)){for(let[t,n]of[[0,e.attributes.position],[d*f*4,e.attributes.normal]])for(let e=0;e<n.count;e++){let r=t+e*4;p[r]=n.getX(e),p[r+1]=n.getY(e),p[r+2]=n.getZ(e)}m.needsUpdate=!0}}return{mesh:A,update:F,lining:j}}function fm(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Pr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=pm(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=pm(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function pm(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new yr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function mm(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,gm(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>gm(e,c,l));return h.setIndex(u),h}function hm(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function gm(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var _m=new J;function vm(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;_m.copy(t),_m[r]=0,_m.normalize();let l=.5*o/(o+s),u=1-_m.angleTo(e)/c;return Math.sign(_m[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ym=class e extends fa{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new J,c=new J,l=new J(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new J,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=vm(m,c,`z`,`y`,i,n),f[a+1]=1-vm(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-vm(m,c,`z`,`y`,i,n),f[a+1]=1-vm(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-vm(m,c,`x`,`z`,i,e),f[a+1]=vm(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-vm(m,c,`x`,`z`,i,e),f[a+1]=1-vm(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-vm(m,c,`x`,`y`,i,e),f[a+1]=1-vm(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=vm(m,c,`x`,`y`,i,e),f[a+1]=1-vm(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function bm(e,t,n,r,i){let a=n-Math.sign(n)*Cp,o=(r+i)*.5,s=i-r,c=Sp+Wp+Up.hanger;e(t,a,c+Up.track-.008,o,.093,.016,s);for(let n of[-1,1])e(t,a+n*.034,c+.022,o,.019,.044,s),e(t,a+n*.017,c+.005,o,.015,.01,s),e(t,a,c+.014,o+n*(s*.5-.012),.06,.028,.024)}function xm(e,t,n){let r=new Ni(fm(e.map(e=>e.index?e.toNonIndexed():e)),t,n);return r.instanceMatrix.setUsage(Ue),r}function Sm(e,t){let n=t.reduce((e,t)=>e+t.pins.length,0),r=Up.hanger,i=new ym(.071,.026,.041,1,.004).translate(0,r+.023,0),a=new ma(.008,.008,.074,10).translate(0,r-.026,0),o=new ma(.016,.012,.02,12).translate(0,r-.05,0),s=(e,t)=>new J(e,t,0),c=new Bo(new wa([s(-.036,.068),s(-.038,.09),s(0,r-.058),s(.038,.09),s(.036,.068),s(.027,.067),s(0,.067),s(-.027,.067)],!0),24,.006,7,!0),l=new Zo({color:9728331,roughness:.294,metalness:.51});l.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec3 reflected=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      vec3 source=vec3(.26,.21,.14)+vec3(.905,.856,.756)*pow(abs(reflected.x),5.);
      outgoingLight+=source*(.078+.38*pow(1.-abs(dot(normal,normalize(vViewPosition))),4.));
      #include <opaque_fragment>
    `)};let u=xm([i,a,o,c],l,n),d=new Zo({color:0xf0e7d7,roughness:.92}),f=new Ga;f.moveTo(-.01,-.033),f.lineTo(-.01,.067),f.absarc(0,.067,.01,Math.PI,0,!0),f.lineTo(.01,-.033),f.lineTo(.0065,-.033),f.lineTo(.0065,.067),f.absarc(0,.067,.0065,0,Math.PI,!1),f.lineTo(-.0065,-.033),f.closePath();let p=new Ao(f,{depth:.047,curveSegments:6,bevelEnabled:!1}).translate(0,0,-.0235).rotateY(-Math.PI/2);d.onBeforeCompile=e=>{e.vertexShader=`varying vec3 tab;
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
    `)};let m=xm([p],d,n);e.add(u,m);let h=new Y,g;function _(e){if(g===e)return;let n=0;for(let{geometry:e,pins:r,group:i,gather:a}of t){if(g!==void 0&&!a){n+=r.length;continue}i.updateMatrix();let t=e.attributes.position;for(let e of r)h.makeTranslation(t.getX(e),t.getY(e),t.getZ(e)).premultiply(i.matrix),u.setMatrixAt(n,h),m.setMatrixAt(n,h),n++}u.instanceMatrix.needsUpdate=m.instanceMatrix.needsUpdate=!0,g=e}return _(-1),_}var Cm={firstBay:2,pathZ:5.21,radius:8.6,start:.69,end:1.28,bearing:1.04};function wm(e,t,n,r){let i=.36,a=1.18,o=(t,r)=>{let o=new No(t.map(([e,t])=>new q(e,t+Sp)),96,i,a);if(r===n){let e=o.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)*5.51,e.getY(t)*.452)}let s=new X(o,r);s.receiveShadow=!0,e.add(s)};o([[9.78,0],[9.78,.104],[9.75,.134],[9.59,.134],[9.54,.106],[9.54,0]],r),o([[9.684,.131],[9.684,.878]],t);let s=new Zo({color:8942169,roughness:.37});o([[9.702,.844],[9.702,.9],[9.666,.9],[9.666,.844],[9.702,.844]],s),o([[9.723,.886],[9.723,.916],[9.712,.932],[9.656,.932],[9.645,.916],[9.645,.886],[9.723,.886]],n);let c=new Ni(new fa(.014,.756,.021),s,6),l=new Y;for(let e=0;e<c.count;e++){let t=i+e*a/(c.count-1);l.makeRotationY(t).setPosition(9.68*Math.sin(t),Sp+.5,9.68*Math.cos(t)),c.setMatrixAt(e,l)}e.add(c)}function Tm(e,t=0,n=!1){let r=new J(Math.sin(e)*Cm.radius,-.91,Math.cos(e)*Cm.radius),i=e-(n?.155:.235)+t;return{eye:r,target:r.clone().add(new J(10*Math.sin(i),n?.54:0,10*Math.cos(i))),fov:n?76:66}}var Em={height:3.8,radius:7.9,panels:24,door:Math.asin(1.88/7.9)};function Dm(){let e=new URL(new URL(`entrance-light-Xyb1Xatv.png`,import.meta.url).href,``+import.meta.url),t=new Is().load(e.href);return t.generateMipmaps=!0,t.minFilter=d,t.anisotropy=4,{entranceMap:{value:t}}}var Om=`
  uniform sampler2D entranceMap;
  const float baseY=${Sp};
  const float oakY=${(Sp+Em.height).toFixed(3)};
  const float jambAngle=${Em.door};
  const float bayAngle=${(Math.PI*2-2*Em.door)/Em.panels};
  const float paneRadius=${Em.radius};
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
    const float roof=${(Sp+Hp.height).toFixed(4)};
    const float beamY=roof-${Up.beam};
    if(p.y < beamY-.09) return diffuse;
    float side=abs(p.x);
    float bay=clamp(floor((4.02-p.z)/2.68+.5),0.,3.);
    float dz=p.z-(4.02-2.68*bay);
    float face=abs(side-${Up.inner});
    if(n.y>-.92){
      float depth=roof-p.y;
      float contact=min(depth,face<.001?max(0.,abs(dz)-.0875):face);
      if(side>${Up.inner}+.05) contact=depth;
      return diffuse*(.57+.43*smoothstep(-.012,.128,contact));
    }
    vec2 xy;
    if(abs(p.y-roof)<.001){
      xy=vec2(768.,1256.)+p.zx*vec2(88.,56.);
    }else if(abs(p.y-beamY)<.001){
      if(side<${Up.inner}){
        xy=vec2(1380.+38.*bay+dz*144.,1256.+56.*p.x);
      }else if(p.x>${Hp.half}){
        xy=vec2(93.,1256.)+(p.xz-vec2(2.9,-2.68))*vec2(92.,108.);
      }else{
        xy=vec2(768.+88.*p.z,1470.+70.*(p.x-sign(p.x)*${Up.inner}));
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
`,km=`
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
`,Am=`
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
      float seat=arc>.0 && (bay<${Cm.firstBay}. || bay>${Cm.firstBay+1}.)?casing:length(vec2(casing,post));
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
`;function jm(){let e=new Uint16Array(1024),t=new xi(e,256,1,D,y);t.wrapS=r,t.magFilter=t.minFilter=l;let n=hr.toHalfFloat;return{texture:t,update(r){let i=r.parameters.widthSegments,{position:a,normal:o}=r.attributes;for(let t=0;t<256;t++){let r=t*i/256,s=Math.floor(r),c=s+1,l=r-s,u=K.lerp(a.getX(s),a.getX(c),l),d=K.lerp(a.getZ(s),a.getZ(c),l),f=2*Math.PI*(t/256-.5),p=Math.atan2(u*Math.cos(f)-d*Math.sin(f),d*Math.cos(f)+u*Math.sin(f));e[4*t]=n(K.lerp(a.getY(s),a.getY(c),l)),e[4*t+1]=n(Math.hypot(u,d)),e[4*t+2]=n(.5+.35*o.getX(s)-.15*o.getZ(s)),e[4*t+3]=n(p/(2*Math.PI))}t.needsUpdate=!0}}}var Mm=`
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
      float face=abs(p.x)<${Hp.half-Cp}?sign(d.x):side;
      t=(face*${Hp.half-Cp}-p.x)/d.x;q=p+t*d;
      float end=face<0.?${Hp.front}:4.02;
      if(t>.0 && t<farT && q.z<end && q.z>${Hp.back} && q.y>baseY && q.y<oakY){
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
`;function Nm(e){let t=jm(),n={value:null},r={value:new J};return{material:new Yo({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:2,uniforms:{...e,skyline:n,sun:r,hemLine:{value:t.texture}},vertexShader:`
      varying vec3 pos;
      void main(){
        pos=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
      }
    `,fragmentShader:Om+Mm}),update(e,i,a){t.update(e),n.value=i,r.value.copy(a)}}}var Pm=new Map,Fm=e=>Math.min(1,Math.max(0,e)),Im=e=>e*e*(3-2*e);function Lm(e,t,n=t){let r=Float32Array.from({length:t*n},()=>e()-.5);return(e,i)=>{let a=e*t,o=i*n,s=Math.floor(a),c=Math.floor(o),l=Im(a-s),u=Im(o-c),d=(s%t+t)%t,f=(d+1)%t,p=(c%n+n)%n,m=(p+1)%n;return(1-u)*((1-l)*r[p*t+d]+l*r[p*t+f])+u*((1-l)*r[m*t+d]+l*r[m*t+f])}}function Rm(e){let t=Pm.get(e);if(t)return t;let n=e===`oak`,i=Kf(n?329405:333836),a=Lm(i,n?3:5,n?9:5),o=Lm(i,n?4:17,n?24:17),s=Lm(i,n?17:49,n?103:49),c=Lm(i,n?69:143,n?218:143),u=new Float32Array(262144),f=new Float32Array(262144);for(let e=0;e<262144;e++){let t=e%512/512,r=Math.floor(e/512)/512,l=a(t,r),d=o(t,r),p=s(t,r),m=c(t,r),h=i()-.5;if(n){let n=r+.013*l+.0042*d,i=(.5+.5*Math.sin(2*Math.PI*(n*39+d*.38)))**5,a=s(t,n)*.32+c(t,n)*.196;f[e]=.52+.24*l+.19*d+a-.156*i+.051*h,u[e]=.21*a+.019*h-.036*i+.03*l}else f[e]=.51+.138*l+.124*d+.115*p+.117*m+.114*h,u[e]=.06*l+.05*p+.086*m+.06*h}if(!n)for(let e=0;e<1900;e++){let e=i()*512,t=i()*512,n=.71+i()**6*3.81;for(let r=Math.floor(t-n);r<t+n;r++)for(let i=Math.floor(e-n);i<e+n;i++){let a=Fm(1-((i-e)**2+(r-t)**2)/(n*n)),o=(r+512)%512*512+(i+512)%512;u[o]-=.36*a,f[o]-=.27*a}}let p=Yf(u,512,n?2.6:1.87);for(let e=0;e<u.length;e++)p[4*e+2]=Math.round(255*Fm(f[e])),p[4*e+3]=Math.round(255*Fm((n?.496:.778)-.31*(f[e]-.5)+.169*(i()-.5)));let m=new xi(p,512,512);return m.name=e,m.wrapS=m.wrapT=r,m.generateMipmaps=!0,m.anisotropy=4,m.minFilter=d,m.magFilter=l,m.needsUpdate=!0,Pm.set(e,m),m}var zm=`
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
`;function Bm(e,t,n,r,i,a,o){let{position:s,normal:c,uv:l}=e.attributes,u=i>=Math.max(a,o)?0:a>=o?1:2,d=t*.137+n*.493+r*.581;for(let e=0;e<s.count;e++){let t=Math.abs(c.getX(e)),n=Math.abs(c.getY(e)),r=Math.abs(c.getZ(e)),i=t>=Math.max(n,r)?0:n>=r?1:2,a=i===u?(u+1)%3:u,o=3-i-a;l.setXY(e,s.getComponent(e,a)*.48+d,s.getComponent(e,o)*1.92-d)}}function Vm(e,t,n=``){e.uniforms.finish={value:Rm(t?`oak`:`concrete`)},e.vertexShader=`varying vec3 galleryPos;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 galleryPos=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=zm+`uniform sampler2D finish; varying vec3 galleryPos;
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
      `)}function Hm(e,t){let n=e===`metal`,r=e===`timber`,i=new Zo({color:t,metalness:n?.68:0,roughness:n?.317:r?.568:.816});return i.defines={USE_UV:1,[e.toUpperCase()]:1},i.onBeforeCompile=e=>{Vm(e,r),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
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
      `)},i}var{sin:Um,cos:Wm,PI:Gm}=Math,Km=.021,qm=.016,Jm=.116;function Ym(e,t,n,r){let i=[],a=t*.5-Km-qm,o=r?8:16;function s(e,t,n){let r=i.at(-1),a=r?r.distance+Math.hypot(t-r.z,e-r.y):0;i.push({y:e,z:t,angle:n,distance:a})}for(let e=0;e<3;e++){let t=e===1?-1:1,n=e*Gm,r=qm+e*Km*2;for(let i=0;i<=o;i++){if(e&&!i)continue;let c=e===0?.034*(1-i/o):e===2?.02*i/o:0;s(r,t*(a*(1-2*i/o)+(e===0?-c:c)),n)}if(e===2)break;for(let e=1;e<=o/2;e++){let i=e*2*Gm/o;s(r+Km*(1-Wm(i)),-t*(a+Km*Um(i)),n+t*i)}}let c=[],l=e/2-qm;for(let e of[1,-1]){for(let t=0;t<o;t++){let n=e*l*(2*t/o-1);c.push({x:n,offset:e*qm,across:n})}for(let t=0;t<6;t++){let n=t*Gm/6;c.push({x:e*(l+qm*Um(n)),offset:e*qm*Wm(n),across:e*(l+n*qm)})}}let u=[],d=[],f=[],p=[],m=[],h=c.length;for(let e=0;e<i.length;e++){let{y:t,z:r,angle:a,distance:o}=i[e];for(let s=0;s<h;s++){let{x:g,offset:_,across:v}=c[s],y=g/l,b=t/Jm,x=.004*Um(y*4+r*3+n)*Um(b*Gm)+.0035*Wm(r*9+n+2*y),S=(.007*Wm(2*y)-.005*y*y)*Um(b*Gm);u.push(g+.006*Um(r*4+n)+.006*Wm(a*.5)*y,t+_*Wm(a)+x+S,r+_*Um(a)+.009*Um(y*4+n)+.009*Wm(y*2.35+b*4.2)),d.push(v,o),m.push(Math.max(0,l-Math.abs(g)));let C=Math.abs(Um(a)),w=K.smoothstep(t+_*Wm(a),0,.024),T=Math.min(1,Math.abs(y)**8),E=(.71+.29*C+.06*T)*(.74+.26*w),D=b>.96&&_>0?.99:E;if(f.push(D,D,D),e+1<i.length){let t=e*h+s,n=e*h+(s+1)%h;p.push(t,n,t+h,n,n+h,t+h)}}}for(let e of[0,i.length-1]){let t=e*h,n=u.length/3,r=i[e];u.push(0,r.y,r.z),d.push(0,r.distance),f.push(.67,.67,.67),m.push(0);for(let r=0;r<h;r++){let i=t+r,a=t+(r+1)%h;e?p.push(n,i,a):p.push(n,a,i)}}let g=new Pr;return g.setAttribute(`position`,new Sr(u,3)),g.setAttribute(`uv`,new Sr(d,2)),g.setAttribute(`color`,new Sr(f,3)),g.setAttribute(`border`,new Sr(m,1)),g.setIndex(p),g.computeVertexNormals(),g}var Xm={x:-.79,z:-5.84,width:1.46,depth:.773,shelves:[.205,.572,.947]};function Zm(e){let t=[],n=[];Xm.shelves.forEach((r,i)=>{let a=i===Xm.shelves.length-1?4:2;for(let o=0;o<a;o++){let s=i*5.35+o*1.71+.6,c=1.09-.052*o+.028*Wm(s),l=.632-.025*o,u=Ym(c,l,s,e),d=e=>e.rotateY(.092*Wm(s)).translate(Xm.x+.026*Um(s*2.1),Sp+r+.026+o*.11800000000000001,Xm.z+.015+.029*Um(s));if(t.push(d(u)),o===a-1){let e=new Po(.032,.0544,6,12),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e)+c*.323,r=t.getY(e)/.046,i=l*.5-Km-qm,a=n/(c*.5-qm),o=i+.009*Um(a*4+s)+.009*Wm(a*2.35+2.76);t.setXYZ(e,n,.079+.046*Um(r),o+.053*Wm(r))}e.computeVertexNormals(),n.push(d(e))}}});let r=fm(t),i=fm(n);return[...t,...n].forEach(e=>e.dispose()),{batch:r,labels:i}}var Qm=new URL(`imabari-towel-logo-CcyGdsZG.png`,import.meta.url).href,$m=Math.PI*2,eh=Em.height,th=Sp+eh,nh=Em.radius;function rh(e,t,n,r=1){let i=Yp(r),a=Dm(),o=Hp,s=Sp+o.height,c=new Zo({color:0xb18c6a,roughness:.493}),l=new Zo({color:5523513,roughness:.407,metalness:.53}),u=new Zo({color:0xf3e9de,roughness:.9}),d=new Xr({color:0xffedca});d.name=`strip`;let f=new En,p=new En;e.add(f,p);for(let e of[c,l,u])e.defines={USE_UV:1,[e===c?`TIMBER`:e===l?`METAL`:`PLASTER`]:1},e.onBeforeCompile=t=>{Vm(t,e===c,km),Object.assign(t.uniforms,i,a),t.fragmentShader=Xp+Om+t.fragmentShader.replace(`#include <opaque_fragment>`,`
        vec3 world = galleryPos;
        float r = length(world.xz);
        float hall = (1.-smoothstep(2.28,2.54,abs(world.x)))*(1.-smoothstep(6.18,6.64,abs(world.z)));
        vec3 n = inverseTransformDirection(normal,viewMatrix);
        vec3 ambient = inPassage(world,n,1.);
        ambient += vec3(.12,.095,.063)*smoothstep(2.,2.9,world.y);
        ambient=overheadLight(world,n,ambient,lightPower);
        if(world.z < -5.3 && world.y < -1.3) {
          vec2 delta = world.xz-vec2(${Xm.x},${Xm.z});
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
        ${Am}
        #include <opaque_fragment>
      `)};let m=new Map;function h(e,t,n,r,i,a,o,s=0){m.has(e)||m.set(e,[]);let c=e===l&&a===eh?mm(new ym(i,a,o,1,.004)):r<-5.35&&n<-1.25?mm(new ym(i,a,o,2,.008)):new fa(i,a,o);e!==u&&Bm(c,t,n,r,i,a,o),m.get(e).push(c.rotateY(s).translate(t,n,r))}function g(e){for(let[t,n]of m){let r=new X(fm(n),t);r.receiveShadow=!0,r.castShadow=e===f,e.add(r),n.forEach(e=>e.dispose())}m.clear()}let _=(e,t,n,r)=>{let i=new X(new ma(e,e,n,144),r);return i.position.y=t,i.receiveShadow=!0,f.add(i),i},v=new Zo({color:0xe1e9e9,roughness:.32});v.onBeforeCompile=e=>{e.vertexShader=`varying vec3 surface;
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
    `)};let y=Sp-.29,b=Math.acos(y/10),x=new X(new Ro(10,192,80,0,$m,b,Math.PI-b),v);x.receiveShadow=!0,f.add(x),_(9.84,Sp-.11,.22,u),_(9.78,Sp-.27,.11,l);let S=new Ga;S.absarc(0,0,9.18,0,$m,!1);let C=new Wa;C.moveTo(-o.half,o.front),C.lineTo(o.half,o.front),C.lineTo(o.half,4.02),C.lineTo(Q.plane+.06,4.02),C.lineTo(Q.plane+.06,o.back),C.lineTo(-o.half-o.depth-.18,o.back),C.lineTo(-o.half-o.depth-.18,4.02),C.lineTo(-o.half,4.02),C.closePath(),S.holes.push(C);let w=new X(new Io(S,72).rotateX(Math.PI/2),c);Bm(w.geometry,0,th,0,18.36,.1,18.36),w.position.y=th,w.castShadow=!0,f.add(w);for(let[e,t,n,r]of[[9.18,.13,.26,c],[9.23,.305,.09,l]]){let i=new X(new ma(e,e,n,144,1,!0),r),a=i.geometry.attributes.uv;for(let e=0;e<a.count;e++)a.setXY(e,a.getX(e)*27,a.getY(e)*n*1.92);i.position.y=th+t,f.add(i)}let T=new X(new Ro(9.24,144,40,0,$m,0,Math.PI/2),v);T.scale.y=.81,T.position.y=th+.32,T.receiveShadow=!0,f.add(T);let E=new X(new Fo(8.593,8.667,192).rotateX(Math.PI/2),l);E.position.y=th-.003,f.add(E);let D=new X(new zo(8.63,.018,8,192),d);D.rotation.x=Math.PI/2,D.position.y=th,f.add(D);let O=Em.door,k=Em.panels;for(let e=0;e<=k;e++){let t=O+($m-2*O)*e/k;h(l,nh*Math.sin(t),Sp+eh*.5,nh*Math.cos(t),.055,eh,.14,t)}let A=Nm(a),j=A.material,M=($m-2*O)/k;for(let[e,t]of[[0,Cm.firstBay],[Cm.firstBay+1,k-Cm.firstBay-1]]){let n=new ma(nh,nh,eh,t*6,1,!0,O+M*e,M*t);f.add(new X(n.translate(0,Sp+eh/2,0),j));for(let n of[!1,!0]){let r=[[.05,0],[.05,.034],[.049,.04],[.045,.044],[.039,.046],[.012,.046],[.009,.051],[-.009,.051],[-.012,.046],[-.039,.046],[-.045,.044],[-.049,.04],[-.05,.034],[-.05,0]];n&&r.reverse();let i=new No(r.map(([e,t])=>new q(nh+e,n?th-t:Sp+t)),t*6,O+M*e,M*t);m.get(l).push(i)}}wm(f,j,c,u);for(let e of[-1,1]){h(c,e*4.07,Sp+eh/2,4.1,3.86,eh,.16);for(let t=0;t<29;t++)h(l,e*(2.18+t*.135),Sp+eh/2,4.21,.044,eh,.1);h(u,e*5.22,Sp+eh/2,.72,.18,eh,6.81)}g(f);let N=e=>cm(t,e,n,void 0,i),P=N(`wall`),ee=[];function F(e,r,a,o,s){let c=dm(r,n,t,{kind:a,width:o,height:s,lighting:i});e.add(c.mesh),ee.push(c)}function I(e,t,r,i=0){let a=r-t;i||h(u,e*(o.half+.044),Sp+o.height/2,.5*(t+r),.086,o.height,a);let s=.5+e*(t+.28)/13,c=.5+e*(r+.28)/13,l=Np(`curtain`,n,Math.min(s,c),Math.max(s,c),Wp),d=new En;d.position.set(i?Q.track:e*o.half,Sp,-.28),d.rotation.y=-e*Math.PI/2,p.add(d);let f=P(d,l.geometry);return F(d,l.geometry,`wall`,a,Wp),{...l,side:e,base:f,group:d,gather:i}}let L=Vp(Wp,n);p.add(L.plane);let te=Q.z-Q.half,ne=Q.z+Q.half,re=[I(1,o.back,te+.042),I(1,ne-.042,4.02),I(1,te,Q.z,-1),I(1,Q.z,ne,1)],ie=Q.plane-o.half,ae=new Xr({color:0xf0efec});for(let e of[-1,1])h(ae,o.half+.5*ie,Sp+o.height/2,Q.z+e*(Q.half+.034),ie,o.height,.068);bm(h,l,Q.track,te,ne),h(u,o.half+.5*ie,s-.5*Up.beam,Q.z,ie,Up.beam,2*Q.half),h(c,(Q.plane+Q.track)*.5,Sp+Wp+(Up.hanger+Up.track)*.5,Q.z,Q.plane-Q.track,Up.hanger+Up.track,2*Q.half);let R=o.back,z=Zp(r);z.name=`screen`;let oe=new Xr({color:0xfff8ed});oe.color.multiplyScalar(.31+.61*r);let se=o.head-o.sill,ce=Sp+(o.head+o.sill)/2;for(let e of o.centres){re.push(I(-1,R,e-o.halfOpening+.041)),R=e+o.halfOpening-.041;let t=new X(new Po(2*o.halfOpening,se),z);t.rotation.y=Math.PI/2,t.position.set(-o.half-o.depth,ce,e+o.offset),p.add(t);for(let t of[-1,1]){let n=e+t*o.halfOpening;h(c,-o.half+.016,Sp+o.head/2,n+t*.035,.092,o.head,.074),h(oe,-o.half-o.depth*.5,ce,n+o.offset*.5+t*.036,Math.hypot(o.depth,o.offset),se,.078,Math.atan2(o.offset,o.depth))}h(oe,-o.half-o.depth*.5,Sp+.5*o.sill,e+o.offset*.5,o.depth+.14,o.sill,2*o.halfOpening+Math.abs(o.offset)+.15),h(oe,-o.half-o.depth*.5,s-.5*(o.height-o.head),e+o.offset*.5,o.depth+.14,o.height-o.head,2*o.halfOpening+Math.abs(o.offset)+.15),h(c,-o.half+.028,Sp+o.sill,e,.095,.038,2*o.halfOpening+.08)}re.push(I(-1,R,o.front));let le=Sm(p,re);bm(h,l,-o.half,o.back,o.front),bm(h,l,o.half,o.back,te+.042),bm(h,l,o.half,ne-.042,4.02),h(u,0,s+.08,-.25,6.28,.16,13.05),h(u,0,(s+th)/2,o.front+.045,4.76,s-th+.02,.085),h(u,3.63,(s+th)/2+.005,5.126,2.82,s-th,2.19),h(c,2.31,th-.043,5.126,.18,.086,2.19),h(l,4.14,th-.005,4.41,3.66,.012,.054),h(d,4.14,th-.012,4.41,3.64,.012,.024);let ue=o.front-o.back,de=(o.front+o.back)*.5;for(let e of[-1,1]){let t=Up.inner+Up.lip;h(u,e*(Up.inner+.5*Up.lip),s-.5*Up.drop,de,Up.lip,Up.drop,ue),h(u,e*(o.half+t)/2,s-.5*Up.beam,de,o.half-t,Up.beam,ue),h(c,e*(Up.inner+.5*Up.lip),s-Up.drop+.016,de,Up.lip+.007,.029,ue)}for(let e=0;e<4;e++){let t=4.02-2.68*e;h(c,0,s-Up.beam/2,t,2*Up.inner,Up.beam,.175)}let fe=new Po(2*o.half+.035,14.68,72,160);fe.rotateX(-Math.PI/2).translate(0,Sp+.012,.46);let pe=fe.attributes.position;for(let e=0;e<pe.count;e++){let t=pe.getX(e),n=pe.getZ(e);pe.setY(e,Sp+$p+.006*Math.sin(4*t+n)*Math.sin(n*3)+.045*Math.exp(-((Math.abs(t)-2.17)**2)/.018)*(t<0?1:K.smoothstep(Math.abs(n-Q.z),1.24,1.56)*(1-K.smoothstep(n,3.92,4.28)))),fe.attributes.uv.setXY(e,t,n)}fe.computeVertexNormals();let me=N(`floor`);me(p,fe);let he=tm();me(p,he),F(p,fe,`floor`,fe.parameters.width,fe.parameters.height),F(p,he,`floor`,he.parameters.width,he.parameters.height);let ge=new Po(2*o.half+.06,o.height).translate(0,Sp+o.height/2,o.back);ge.attributes.uv.array.set([0,o.height,2*o.half,o.height,0,0,2*o.half,0]),N(`end`)(p,ge);let _e=new Is().load(Qm);_e.colorSpace=Le,_e.anisotropy=4;let ve=new Xr({map:_e,transparent:!0,depthWrite:!1}),ye=new X(new Po(1.1,1.365),ve);ye.position.set(.655,Sp+2.26,-6.49),ye.renderOrder=2,p.add(ye);let be=Xm.shelves.at(-1);for(let e of[-1,1])for(let t of[-1,1])h(l,Xm.x+e*(Xm.width/2-.04),Sp+be/2,Xm.z+t*(Xm.depth/2-.043),.042,be,.042);for(let e of Xm.shelves)h(c,Xm.x,Sp+e,Xm.z,Xm.width,.043,Xm.depth),h(l,Xm.x,Sp+e-.033,Xm.z,Xm.width-.065,.026,Xm.depth-.065);let xe=Zm(n);return N(`linen`)(p,xe.batch),p.add(new X(xe.labels,Gf())),g(p),{gate:L,lighting:i,updateReflection:A.update,curtains:re.map(e=>e.base),update(e,t,n,r,a=0){let s=Math.max(a,Fp(r.position.x,r.position.z));i.gateOpen.value=s;for(let{side:r,update:a,geometry:c,gather:l}of re)a(e,t,n.pressure?{x:r*(n.z+.28),y:n.y-Sp,z:(l?Q.track:o.half)-r*n.x,pressure:n.pressure}:Ap,l?{side:l,open:s}:void 0),l||Qp(i.drapeContact.value,c,r);le(s);for(let e of ee)r.position.length()<12?e.update(r):e.mesh.visible=!1}}}var ih=.42,ah=3.6,oh=6.45;function sh(e){let t=e===null?-.42:Math.min(oh,Math.max(0,e)-ih),n=Math.max(0,Math.min(1,t/ih+1)),r=Math.max(0,Math.min(ah,t));return{phase:e===null?`ready`:t<0?`falling`:t<3.6?`absorbing`:t<6.45?`sinking`:`settled`,time:t,elapsed:r,falling:n,wet:r/ah,descent:Math.max(0,t-ah)}}var ch={title:{en:`Five seconds`,ja:`五秒のあいだ`},description:{en:`Watch the edges of the square darken as the cotton takes in water. The clock starts at contact and stops when the cloth begins to sink. The 3.6 seconds shown here are an illustration.`,ja:`綿が水を含むにつれ、布の縁が少しずつ濃くなります。水面に触れてから沈み始めるまでの時間を見てください。ここでの3.6秒は演出上の一例です。`},subject:{en:`The absorbency test`,ja:`吸水性の検査`},story:{en:`In the sinking test, a one-centimetre square of towel is set on water. To meet the Imabari standard, it must begin to sink within five seconds. The test is performed both before washing and after three washes.`,ja:`吸水性を調べる沈降法では、1センチ角のタオル片を水面に浮かべます。今治タオルの基準では、未洗濯の状態と3回洗濯した後の両方で、5秒以内に沈み始めることが求められます。`},source:`https://itia.or.jp/quality.html`},lh=2*Math.PI,uh=1.86;function dh(e,t=0,n=0){let r=new J(0,.115,0),i=.766+n;return{eye:new J(Math.sin(t)*Math.cos(i),Math.sin(i),Math.cos(t)*Math.cos(i)).multiplyScalar(5.13).add(r),target:r,fov:K.radToDeg(2*Math.atan(Math.max(.374,.46/e)))}}function fh(e){let t=Kf(8574),n=e?23:31,r=e?9:13,i=e?4:6,a=[],o=[],s=[],c=new J,l=new J,u=new J,d=new J,f=new J,p=new J;for(let e=0;e<n;e++)for(let m=0;m<n;m++){let h=((e+.5+.81*(t()-.5))/n-.5)*.976,g=((m+.5+.81*(t()-.5))/n-.5)*.976,_=.041+.035*t(),v=t()*lh,y=Math.cos(v),b=Math.sin(v),x=(t()-.5)*.053,S=(t()-.5)*.041,C=(.307+.187*t())/n,w=(.241+.23*t())/n,T=(e,t)=>{let n=Math.sin(e*Math.PI),r=Math.cos(e*Math.PI);return t.set(h+y*r*C+n*x+.005*n*r,.018+_*n,g+b*r*C+n*S-.007*n*r)};l.set(-b,0,y);for(let e=0;e<=r;e++){let t=e/r;T(t,d),T(t+.001,c).sub(T(t-.001,p)).normalize(),u.crossVectors(c,l).normalize(),l.crossVectors(u,c).normalize();for(let n=0;n<i;n++){let c=n*lh/i;f.copy(u).multiplyScalar(Math.cos(c)).addScaledVector(l,Math.sin(c));let p=w*(.963+.068*Math.cos(c*3+9*t)),m=a.length/3;if(a.push(d.x+p*f.x,d.y+p*f.y,d.z+p*f.z),o.push(f.x,f.y,f.z),e<r){let e=n===i-1?m-n:m+1;s.push(m,m+i,e,e,m+i,e+i)}}}}let m=new Pr;m.setAttribute(`position`,new Sr(a,3)),m.setAttribute(`normal`,new Sr(o,3)),m.setIndex(s);let h=new ym(1,.054,1,3,.019);h.deleteAttribute(`uv`);let g=fm([mm(h),m]);return g.boundingSphere=new Er(new J,1.6),g}var ph=`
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
`,mh=`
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
`,hh=`
  varying vec3 p,n;
  varying vec4 clip;
  void main(){
    p=position;n=normal;
    gl_Position=clip=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
`,gh=`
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
`,_h=yp+`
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
    vec3 glass=sampleSky(atlas,ray,0.);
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
`;function vh(e,t,n){let r=new Fn;r.background=new Nn(0xf4f3ef);let i=new q,a=new Yt(1,1),o={t:{value:0},time:{value:0},clock:{value:0},wet:{value:0},fall:{value:0},sinking:{value:0},descent:{value:0},pile:{value:e},below:{value:a.texture},atlas:{value:t}},s=new X(fh(n),new Yo({uniforms:o,side:2,vertexShader:ph,fragmentShader:mh}));s.layers.enable(1);let c=new X(new No([[uh,-.989],[uh,.025],[1.875,.062],[1.905,.079],[1.926,.087],[2.185,.087],[2.219,.073],[2.241,.031],[2.242,-.132],[2.25,-.133],[64,-.133]].map(([e,t])=>new q(e,t)),n?144:288),new Yo({uniforms:o,vertexShader:hh,fragmentShader:gh,side:2})),l=new X(new pa(1.861,192).rotateX(-Math.PI*.5),new Yo({uniforms:o,vertexShader:hh,fragmentShader:_h}));return r.add(c,l,s),{scene:r,prepare(e,t,s,c){if(o.t.value=s,o.time.value=c.time,o.clock.value=c.elapsed/5,o.fall.value=c.falling,o.wet.value=c.wet,o.descent.value=c.descent,o.sinking.value=K.smoothstep(c.descent,0,2.46),!c.descent)return;Gd(e,n,i);let l=n?.68:1;a.setSize(Math.ceil(l*i.x),Math.ceil(l*i.y));let u=e.getRenderTarget(),d=t.layers.mask,f=r.background;t.layers.set(1),r.background=null,e.setRenderTarget(a),e.render(r,t),e.setRenderTarget(u),t.layers.mask=d,r.background=f}}}var yh=e=>e===0||e===2||e===14,bh={radius:ep+.08,width:5.88,low:.07,high:8.76},xh=`
  uniform sampler2D indirect;
  const float split=${(rp.length/(rp.length+1)).toFixed(6)};
  const float count=${rp.length}.;
  vec2 floorCoord(vec2 xz){
    vec2 p=xz/${(ep*2+1).toFixed(2)}+.5;
    return vec2(p.x,p.y*split);
  }
  vec2 wallCoord(float i,vec2 st){
    return vec2((i+st.x)/count,mix(split,1.,st.y));
  }
  vec3 energy(vec2 uv){
    vec3 c=texture2D(indirect,uv).rgb;
    return c*c;
  }
`;function Sh(e){let t=rp.length,n=e?40:72,r=t*n,i=r+n,a=new Yt(r,i,{depthBuffer:!1}),o=new Yt(r,i,{depthBuffer:!1}),s=Array.from({length:16},(e,t)=>{let n=Math.PI*2*t/16,r=yh(t),i=r?t===0?1.12:.52:1,a=r?3.42*4.15:bh.width*(bh.high-bh.low);return new qt(Math.sin(n),Math.cos(n),r?2.14:(bh.low+bh.high)/2,a*i)}),c={indirect:{value:null},bounce:{value:!1},planes:{value:rp.map(e=>new qt(e.centre.x,e.centre.z,e.normal.x,e.normal.z))},extents:{value:rp.map(e=>new q(e.width,e.height))},openings:{value:s}},l=new X(new Po(2,2),new Yo({uniforms:c,depthTest:!1,depthWrite:!1,defines:{N:t,SLOTS:16},vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:xh+pp+`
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
          vec2 q=(st/vec2(1.,split)-.5)*${(ep*2+1).toFixed(2)};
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
              vec3 q=axis*${bh.radius.toFixed(3)}+up*slot.z*(.59+.82*float(j));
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
              vec3 albedo=length(q)<${Zf}?vec3(.049,.182,.216):vec3(.877,.853,.814);
              vec3 radiance=energy(floorCoord(q))+vec3(1.042,.989,.845);
              light+=albedo*radiance*form(d,n,up,2.68);
            }
          }
        }
        gl_FragColor=vec4(sqrt(light),1.);
      }`}));l.frustumCulled=!1;let u=!1;return{texture:o.texture,bake(e,t){if(u)return;let n=e.getRenderTarget();c.bounce.value=!1,c.indirect.value=null,e.setRenderTarget(a),e.render(l,t),c.bounce.value=!0,c.indirect.value=a.texture,e.setRenderTarget(o),e.render(l,t),e.setRenderTarget(n),a.dispose(),l.geometry.dispose(),l.material.dispose(),u=!0}}}function Ch(e,t){let n=rp[e],r=n.width,i=n.height,a=new Po(r,i,t?76:132,t?32:64),{uv:o,position:s}=a.attributes;for(let t=0;t<s.count;t++){let n=o.getX(t),a=o.getY(t),c=(n-.5)*(r+.429),l=a*(i+.134),u=.5*r-Math.abs(c),d=K.clamp((.155-u)/.158,0,Math.PI*.5),f=K.clamp((l-i+.099)/.134,0,Math.PI*.5),p=Math.sign(c)*(Math.min(.5*r-.155,Math.abs(c))+.158*Math.sin(d)),m=Math.min(l,i-.099)+.134*Math.sin(f),h=.133*Math.exp(-l*3.52)+.048*Math.exp(-(((l-.14)*13)**2)),g=Math.exp(-(((l-.232)*17)**2)),_=c*8.2+1.78*Math.sin(4*c+e+l*.184)+Math.sin(l*.75+e)*.48,v=.83*Math.sin(_)+.17*Math.cos(2*_-.3),y=1-K.smoothstep(Math.min(u,.78*l,i-l),.12,1.13),b=.004+.02*v+y*(.047*v+.013*Math.sin(27*c+.46*l))+h*(1+v*.49)-.023*g-.158*(1-Math.cos(d))-.134*(1-Math.cos(f))-Math.max(0,-.091-u)-Math.max(0,l-i-.111);s.setXYZ(t,p,m,b),o.setXY(t,c,l)}return a.computeVertexNormals(),a}var wh=Zf+.134;function Th(e){let t=ep*2,n=(e?3:5)*Math.ceil(t),r=new Po(t,t,n,n).rotateX(-Math.PI/2),{position:i,uv:a}=r.attributes,o=new J;for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getZ(e),r=Math.hypot(t,n)-wh,s=K.smoothstep(r,.05,.22),c=.007*Math.sin(t*2.9+Math.sin(3.6*n))*Math.sin(n*3.32+t*.83)+.007*Math.cos(5.1*n+t);for(let e of rp){let r=t-e.centre.x,i=n-e.centre.z,a=Math.max(0,Math.abs(r*e.tangent.x+i*e.tangent.z)-e.width*.5),o=r*e.normal.x+i*e.normal.z;c+=.074*Math.exp(-26*(a*a+o*o))}let l=Math.max(Math.abs(n-Q.entry),Math.abs(t)-Q.half);c*=K.smoothstep(l,.34,1.12),i.setY(e,K.lerp(.012,$p+c,s)),zp(o.set(t,0,n),o),a.setXY(e,o.x,o.z)}return r.computeVertexNormals(),r}var Eh=`
  vec3 cottonWhite(vec3 light,vec3 normal,vec3 eye){
    // A broad, fuzzy backscatter lobe and a gentle roll-off into sun.
    float rim=pow(1.-abs(dot(eye,normal)),3.);
    light*=vec3(.988,.974,.963);
    light+=vec3(.074,.087,.105)*rim;
    return min(light,vec3(.671))+.329*(1.-exp(-max(vec3(0.),light-.671)/.329));
  }
`,Dh=xh+mp+nm+Eh+`
  uniform vec4 walls[${rp.length}];
  uniform float widths[${rp.length}];
  float welt(vec3 p){return length(p.xz)-${wh.toFixed(4)};}
  vec3 roomCotton(vec3 p,vec3 n){
    float d=welt(p);
    if(d<0. || d>${(ep-wh).toFixed(4)})discard;
    #ifdef GALLERY_LOOPS
      if(d<.142)discard;
    #endif
    float shadow=1.;
    for(int i=0;i<${rp.length};i++){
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
    vec3 eye=normalize(cameraPosition-p);
    vec2 q=vec2(${Q.entry}-p.z,p.x);
    return thresholdLight(cottonWhite(light*shadow,n,eye),q,vec3(-n.z,n.y,n.x),vec3(-eye.z,eye.y,eye.x));
  }
`,Oh=xh+Eh+`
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
`;function kh(e,t,n,r,i,a){let o=a===void 0,s=o?Th(n):Ch(a,n),c=rp[a??0],l={glsl:o?Dh:Oh,uniforms:{indirect:{value:r},...o?{skylight:{value:i},walls:{value:rp.map(e=>new qt(e.centre.x,e.centre.z,e.normal.x,e.normal.z))},widths:{value:rp.map(e=>e.width*.5)}}:{chart:{value:a},mounting:{value:new qt(c.centre.x,c.centre.z,c.normal.x,c.normal.z)},picture:{value:new q(c.work.width,c.work.height)},panelSize:{value:new q(c.width,c.height)}}}},u=o?n?0:2:n?1:3,d=new En;e.add(d);let f=l.glsl+zm+`
    varying vec2 textile;
    varying vec3 p,n;
    uniform sampler2D loops;
    uniform float layer;
    void main(){
      vec2 uv=textile/${o?em:1.49};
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
    }`;for(let e=0;e<=u;e++){let n=new Yo({uniforms:{...l.uniforms,loops:{value:t},layer:{value:u?e/u:0}},vertexShader:`
    varying vec2 textile;
    varying vec3 p,n;
    uniform float layer;
    void main(){
      textile=uv;
      n=mat3(modelMatrix)*normal;
      p=(modelMatrix*vec4(position+normal*.026*layer,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:f});d.add(new X(s,n))}let{width:p,height:m}=s.parameters,h=dm(s,n,t,{kind:`gallery`,light:l,width:p,height:m});d.add(h.mesh);let g=new Xn;s.computeBoundingBox();let _=s.boundingBox;function v(e){g.copy(_).applyMatrix4(d.matrixWorld);let t=g.distanceToPoint(e.position)<7.5;for(let e=1;e<=u;e++)d.children[e].visible=t;t?h.update(e):h.mesh.visible=!1}function y(e){if(o)d.visible=!e;else if(e)for(let e=1;e<d.children.length;e++)d.children[e].visible=!1}return{group:d,update:v,mirror:y}}var Ah=new J(0,1,0),jh=new Ot;function Mh(e){let t=new Map;function n(e,n){t.has(e)||t.set(e,[]),t.get(e).push(n.index?n.toNonIndexed():n)}function r(e,t,r,i,a,o,s,c=0){let l=c?new ym(a,o,s,2,c):new fa(a,o,s);Bm(l,t,r,i,a,o,s),n(e,l.translate(t,r,i))}function i(e,t,r,i,a=12){let o=new J().fromArray(t),s=new J().fromArray(r),c=s.clone().sub(o),l=new ma(i,i,c.length(),a),u=l.attributes.uv;for(let e=0;e<u.count;e++)u.setXY(e,u.getY(e)*c.length()*.59,u.getX(e)*i*9.4);jh.setFromUnitVectors(Ah,c.normalize());let d=o.lerp(s,.5);n(e,l.applyQuaternion(jh).translate(d.x,d.y,d.z))}function a(){for(let[n,r]of t){let t=new X(fm(r),n);t.receiveShadow=!0,e.add(t);for(let e of r)e.dispose()}t.clear()}return{box:r,rod:i,add:n,flush:a}}function Nh(){return{oak:Hm(`timber`,0xb4885b),ash:Hm(`timber`,0xe1b785),bronze:Hm(`metal`,0x99683b),gold:Hm(`metal`,0xf2c984),ink:Hm(`slate`,3754329),basalt:Hm(`slate`,3425366),linen:new Zo({color:0xfffaf2}),ivory:Hm(`plaster`,0xe8dfcb),white:new Xr({color:0xfffcf2})}}function Ph(e,t,n,r,i=`#433d34`,a=768){let o=document.createElement(`canvas`);o.width=a,o.height=Math.round(a*r/n);let s=o.getContext(`2d`);s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=i;let c=o.height/t.length;t.forEach((e,t)=>{let n=t===0?`400`:`500`,r=t===0?`Georgia, "Yu Mincho", serif`:`system-ui, sans-serif`,i=c*(t===0?.84:.5);s.font=n+` `+i+`px `+r,i*=Math.min(1,a*.965/Math.max(1,s.measureText(e).width)),s.font=n+` `+i+`px `+r,s.fillText(e,a/2,c*(t+.51))});let l=new ca(o);l.anisotropy=4,l.colorSpace=Le;let u=new X(new Po(n,r),new Xr({map:l,transparent:!0,depthWrite:!1}));return u.renderOrder=6,e.add(u),u}function Fh(e,t,n,r,i,a,o){let s=new X(new Po(i,a),o);return s.position.set(t,n,r),e.add(s),s}var Ih=new Xr({side:2});function Lh(e,t,n,r,i,a){let o=Fh(e,t,n,r,i,a,Ih);return o.visible=!1,o}var $=(e,t)=>({en:e,ja:t}),Rh={art:$(`Art`,`作品`),makers:$(`Makers`,`メーカー`),history:$(`History`,`歴史`)},zh=`https://www.imabaritowel.jp/digital-art-gallery/`,Bh=`https://imabari-towel.jp/shop/`,Vh=`https://www.imabaritowel.jp/`,Hh=[{id:`kusubashi`,title:$(`Kusubashi Monori`,`楠橋紋織`),product:$(`DOUBLE STAR colour magic · Nuance Colour`,`DOUBLE STAR colour magic ニュアンスカラー`),description:$(`Kusubashi opened in Imabari in 1931 with six looms. For many years the mill wove towels that bore other companies’ names. DOUBLE STAR is a series of its own.`,`1931年、今治で6台の織機から始まった楠橋紋織。長く他社ブランドのタオルを手がけてきた同社が、自らの名で届けるシリーズがDOUBLE STARです。`),subject:$(`Before the first pick`,`試し織り`),story:$(`The air in the mill affects how far a thread will stretch. Even with a familiar yarn, the weavers make a trial piece before setting the loom for the day.`,`工場の湿度によって、糸の伸び方も変わります。使い慣れた糸でも、織り始める前に試し織りをして、その日の織機の設定を決めます。`),source:`https://www.kusubashi.jp/pages/concept-double-star`,reference:`https://www.kusubashi.jp/pages/company`,palette:[0xa2b9be,7574168],pattern:`band`},{id:`oriza`,title:$(`Kobo Oriza`,`工房織座`),product:$(`MOFA`,`MOFA モフア 肌着のタオル`),description:$(`In the hills outside central Imabari, weaver Masatoshi Takeda founded Kobo Oriza in 2005. The workshop has restored and adapted old shuttle looms, including two made in 1915.`,`今治の山あいで、織り職人の武田正利さんが2005年に創業した工房織座。工房には1915年製の2台をはじめ、復元と改造を重ねたシャトル織機が並びます。`),subject:$(`A yarn borrowed from clothing`,`肌着の糸をパイルに`),story:$(`Consider what you wear against your skin all day. For MOFA the workshop chose a yarn normally used in underwear and put it in the loops that touch the body.`,`一日中、肌に触れるもの。それは肌着です。MOFAでは肌着のための糸を、体に直接触れる部分であるパイルに使っています。`),source:`https://oriza.jp/product/20080`,reference:`https://oriza.jp/company/`,palette:[0xf8f6f0,0xd9c4b2],pattern:`plain`},{id:`uewaki`,title:$(`Uewaki`,`上脇`),product:$(`Nami · Wave`,`波`),description:$(`Uewaki brings the curling lines of a wave in a Japanese woodblock print into the surface of a towel. Its blues range from pale water to deep indigo.`,`浮世絵の波のうねりをタオルの表面に描いた上脇。水色から紺色まで、さまざまな青が波の表情を伝えます。`),subject:$(`Drawing at the loom`,`織機で描く`),story:$(`A Jacquard loom can lift selected warp threads for each pass across the cloth. The image takes shape as the threads cross. Trace a single crest to see where the colours exchange places.`,`ジャカード織機は、よこ糸を通すたびに、どのたて糸を上げるかを選べます。糸の交差で生まれる模様。ひとつの波頭をたどり、色が入れ替わる様子をご覧ください。`),source:Bh+`g/g1422535/`,palette:[2376299,0xe5edea],pattern:`wave`},{id:`ohiso`,title:$(`Ohiso Towel`,`大磯タオル`),product:$(`Puchi-puchi`,`プチプチ`),description:$(`At the foot of Mount Ishizuchi in Saijo, Ehime, Ohiso makes towels for other brands and under the Imabari mark. A sheet of bubble wrap inspired this handkerchief.`,`愛媛県西条市、石鎚山のふもとでブランドタオルや今治タオルを作る大磯タオル。このハンカチの出発点は、一枚の気泡緩衝材でした。`),subject:$(`One bubble at a time`,`ひと粒ずつ`),story:$(`The artist coloured the little air pockets individually with markers. Ohiso translated the colours and the uneven, raised surface into cloth.`,`横道泉美さんがマーカーで気泡をひとつずつ塗った原画。大磯タオルはその色合いと、指に触れる粒の立体感を布の上に表しました。`),source:Bh+`g/g1422067/`,reference:`https://ohisotowel.co.jp/`,palette:[0xf1ded6,0xcd8370],shape:`square`,pattern:`bubbles`},{id:`onaru`,title:$(`Onaru Towel`,`大成タオル`),product:$(`Épatant`,`エパトン`),description:$(`Onaru chose Sea Island cotton for Épatant. The unusually long, fine fibres give the white cloth a quiet lustre.`,`大成タオルが「エパトン」に選んだのは海島綿。長くて細い繊維が、白い布にほのかな光沢を与えます。`),subject:$(`A long fibre`,`繊維の長さ`),story:$(`Along a given length of yarn, longer fibres mean fewer loose ends. The surface stays smooth as it turns from light into shade.`,`同じ長さの糸でも、長い繊維を使うと表に出る繊維の端が少なくなります。光から影に移るところにも、なめらかな表情が現れます。`),source:`https://shop.onarutowel.com/products/海島綿タオル`,palette:[0xfffdf7,0xdad9d4],pattern:`plain`},{id:`johnan`,title:$(`Johnan Orimono`,`城南織物`),product:$(`MOU CUBE ORGANIC`,`モウキューブ オーガニック`),description:$(`Johnan Orimono began in 1914. Its everyday textiles range from a handkerchief that slips into a pocket to a towel blanket that covers a bed.`,`1914年創業の城南織物。ポケットに収まるハンカチからベッドを覆うタオルケットまで、日々の暮らしのための布を織っています。`),subject:$(`Spaces between squares`,`四角のすき間`),story:$(`Mou Cube uses organic cotton. Its relief divides the surface into small raised areas, leaving channels where air can move.`,`オーガニックコットンで織り上げたモウキューブ。布の表面に凹凸をつけ、盛り上がりの間に空気の通り道を残しています。`),source:Bh+`c/c4026/`,reference:`https://www.johnan-orimono.com/`,palette:[0xb2bdb6,9019286],pattern:`checks`},{id:`tanaka`,title:$(`Tanaka Industries`,`田中産業`),product:$(`Otta`,`Otta オッタ`),description:$(`Tanaka Industries has made towels in Imabari since 1932. Otta starts with the dimensions of a pocket.`,`1932年から今治でタオルを作り続ける田中産業。Ottaはポケットに入れて使うことを考えたハンカチです。`),subject:$(`A fold down the middle`,`真ん中の折り目`),story:$(`A narrow line marks the fold across this half-size handkerchief. It slips into a pocket with just two layers of pile against each other.`,`ハーフサイズのハンカチの中央には細い折り目が入っています。ここで二つ折りにすると、パイルが重なるのは二枚分。ポケットにすっきり収まります。`),source:`https://imabari-towel.jp/information/blog/t田中産業/`,reference:`https://www.goldpearl.co.jp/company/`,palette:[0xe3bb53,4545382],pattern:`checks`,shape:`half`},{id:`fujitaka`,title:$(`Fujitaka`,`藤高`),product:$(`Five-colour weave · Farmhouse in Buchberg`,`五彩織りタオル クリムト「農家の家」`),description:$(`Fujitaka translated a landscape by Gustav Klimt into a woven towel. Here a study of five interlacing colours stands in for the original piece.`,`クリムトの風景画をタオルに織り上げた藤高。ここでは製品の代わりに、五色の糸の交わりを描く習作を展示しています。`),subject:$(`Five threads, many colours`,`五色の糸で`),story:$(`Five yarn colours are enough to suggest many more. Up close, the individual marks separate. Step back and the eye blends them into a field of colour.`,`五彩織りに使う糸は五色。近くではひとつずつ見分けられる色が、離れて眺めると目の中で混ざり、豊かな色の面をつくります。`),source:`https://fujitaka.co.jp/craftsmanship/`,palette:[8095846,0xcba353],pattern:`five`},{id:`masaoka`,title:$(`Masaoka Towel`,`正岡タオル`),product:$(`Sugoi Towel`,`すごいタオル`),description:$(`Masaoka has woven towels for hotels for generations. The mill opened in 1921. Sugoi began with a challenge familiar to anyone packing a bath towel. Can something so full feel light?`,`1921年創業の正岡タオルは、長くホテル向けのタオルを手がけてきました。たっぷりした厚みを保ちながら、軽くできないか。「すごいタオル」の挑戦です。`),subject:$(`Air inside the yarn`,`糸の中の空気`),story:$(`The mill formed long loops from a yarn with a hollow core. Air fills the centre of each thread, giving the pile height without all the weight of solid cotton.`,`中心が空洞になった糸で長いループを織ります。糸の中に空気を抱き込むことで、ふくらみのあるパイルを軽く仕上げることができます。`),source:Vh+`story/towel_story/story/towel_story5045`,palette:[0xfefcfb,0xede9df],pattern:`band`},{id:`maruyama`,title:$(`Maruyama Towel`,`丸山タオル`),product:$(`World’s Best Towel`,`世界一のタオル`),description:$(`Maruyama uses an extra-long cotton called Ultimate Pima for this series. “World’s Best Towel” is the name the maker gave the collection.`,`丸山タオルの「世界一のタオル」は、繊維が長いアルティメイトピマを使ったシリーズです。`),subject:$(`Letting cotton open`,`綿をひらく`),story:$(`In the Pure Cotton version, untwisted pile lets the fibres spread apart. The weaver relies on the strength of the cotton as the yarn travels through the loom.`,`ピュアコットンのタイプには、繊維がふんわりと広がる無撚糸を使用。綿そのものの強さを生かして糸が切れないように織り上げます。`),source:`https://maruyamatowel.co.jp/originaltowel/world/`,palette:[0xfdfaf4,0xe2d4c7],pattern:`plain`},{id:`murakami`,title:$(`Murakami Pile`,`村上パイル`),product:$(`Melange`,`メランジ`),description:$(`The grey of Melange comes from four colours of yarn. At arm’s length the eye reads a single soft tone.`,`「メランジ」のグレーをつくるのは四色の糸。少し離れて見ると、柔らかなひとつの色に見えます。`),subject:$(`Experiments with yarn`,`糸をめぐる試み`),story:$(`Elsewhere in the mill, Murakami has explored a very different fibre. Strips of Mino washi just two millimetres wide can be twisted to make paper yarn.`,`村上パイルは、素材の異なる糸にも挑戦しています。別の製品では、美濃和紙を幅わずか2ミリに切り、撚りをかけて紙糸にしています。`),source:Bh+`c/c4050_srd/`,reference:Vh+`story/towel_story/story/towel_story9461`,palette:[0xadaba7,7831431],pattern:`fleck`},{id:`watanabe`,title:$(`Watanabe Pile`,`渡辺パイル織物`),product:$(`BUNCH OF FLOWERS`,`BUNCH OF FLOWERS`),description:$(`Watanabe Pile worked with illustrator norahi on this series. The blue bath towel in the exhibition is about 140 centimetres long, enough space to draw at the scale of a body.`,`渡辺パイル織物とイラストレーターのnorahiさんが手がけたシリーズ。展示品の青いバスタオルは長さ約140センチ。体を包む大きな画面です。`),subject:$(`Choosing a cotton`,`綿を選ぶ`),story:$(`Watanabe begins by imagining the feel of the finished cloth. The mill compares cottons from different growing regions before selecting a fibre for the yarn.`,`渡辺パイル織物は、仕上がった布の手ざわりを思い描くところから始めます。世界各地で育った綿の特徴を見比べて、糸の原料を選びます。`),source:`https://www.watanabe-pile.co.jp/`,reference:`https://timelesscomfort.com/collections/watanabepile_towel/products/watanabe-pile-bunch-of-flowers-face-towel`,palette:[6788789,0xede0bf],pattern:`flowers`},{id:`yoshii`,title:$(`Yoshii Towel`,`吉井タオル`),product:$(`White Towel Born in Imabari`,`今治生まれの白いタオル`),description:$(`A plain white towel from Yoshii helped convince designer Kashiwa Sato to take on the Imabari Towel brand project.`,`佐藤可士和さんが今治タオルのブランドづくりを引き受けるきっかけとなったのが、吉井タオルの「今治生まれの白いタオル」です。`),subject:$(`Before weaving`,`先晒し`),story:$(`The mill removes oils and waxes from the yarn before weaving. It then feeds loosely twisted yarn through a dobby loom, allowing the cotton to open out into the pile.`,`織る前の糸から油分やろう質を取り除く「先晒し」。撚りの甘い糸をドビー織機で織り上げ、綿のふくらみをパイルに生かします。`),source:Vh+`story/towel_story4411`,palette:[0xfffdf8,0xe8e6df],pattern:`plain`}],Uh=[{id:`loom`,year:`1894`,title:$(`The first looms`,`今治タオルのはじまり`),description:$(`In 1894, the weaver Heisuke Abe turned to towels as demand for plain white cotton cloth fell in Imabari. By 1921 the region was second only to Osaka in towel production.`,`1894年、白木綿の不振を打開するため、阿部平助が今治でタオルを織り始めました。1921年には生産高で大阪に次ぐ全国第2位の産地に成長します。`),subject:$(`Where the loops come from`,`パイルができるまで`),story:$(`Follow the threads through this enlarged weaving study. One set stays taut to form the ground cloth. A second set is fed in with extra length. As the cross threads are packed together, the slack rises into loops.`,`拡大した織りの模型で、糸をたどってください。地たて糸は張ったまま、パイルたて糸は少し長めに送り出します。よこ糸をまとめて打ち込むと、余った長さが輪になります。`),source:`https://www.city.imabari.ehime.jp/sangyou/jibasan/`,reference:`https://www2.cs.arizona.edu/patterns/weaving/monographs/ics513.pdf#page=26`},{id:`project`,year:`2006`,title:$(`A white towel`,`一枚の白いタオル`),description:$(`In 2006, Imabari’s towel makers began a shared brand project with creative director Kashiwa Sato. They chose an everyday white towel to introduce their craft.`,`2006年、今治のタオルメーカーはクリエイティブディレクターの佐藤可士和さんとともにブランド再生に取り組み始めました。産地を伝えるために選んだのは、日常で使う白いタオルでした。`),subject:$(`A shared mark`,`産地のしるし`),story:$(`Mills with their own names and techniques could now make a shared promise. Products that pass the association’s inspections can carry the red, blue and white mark.`,`それぞれに名前も技術も異なるメーカーが、ひとつの約束を掲げました。組合が定める検査に合格した商品には、赤・青・白の認定マークをつけることができます。`),source:Vh+`news/news719`,reference:`https://itia.or.jp/quality.html`},{id:`london`,year:`2014`,title:$(`Water in the hand`,`手のひらの水`),description:$(`At 100% Design in London, visitors held out a hand. Someone poured water from a Japanese ladle, then offered a white towel. The demonstration lasted only a moment.`,`ロンドンの「100% Design」で、来場者が差し出した手にひしゃくで水をかけ、白いタオルを渡しました。ほんの一瞬の実演です。`),subject:$(`A test you can feel`,`触れてわかること`),story:$(`Try pressing a dry towel gently to wet skin. The way the water leaves your hand is a clue to a property the association measures in the laboratory.`,`濡れた手に乾いたタオルをそっと押し当てる。手のひらから水が移るときに感じる吸水性は、組合の検査室で測っている品質のひとつです。`),source:Vh+`en`,reference:Vh+`lab`},{id:`mark`,year:`今治`,title:$(`Sun, sea and cloud`,`太陽、海、雲`),description:$(`Look closely at the little ribbon sewn into the towel. Red evokes the sun. Blue recalls the sea and the sources of fresh water. White suggests the clouds above them.`,`タオルに縫い込まれた小さな織りネーム。赤は太陽、青は海と水源、白はその上に広がる雲。今治の風景が織り込まれています。`),subject:$(`Inside the mark`,`マークが伝えるもの`),story:$(`The colours also carry a message about the people who work here. The brand connects red with energy, blue with trust in the region’s craft and white with gentleness.`,`色には、ものづくりへの思いも込められています。赤は活力、青は産地の技術への信頼、白は優しさを表します。`),source:Vh+`en`}],Wh={art:Xf,makers:Hh,history:Uh},Gh=[`art`,`makers`,`history`],Kh=[`makers`,`history`],qh=Math.SQRT1_2,Jh=e=>e===`makers`?-1:1,Yh=e=>-Jh(e)*Math.PI*.75;function Xh(e,t,n=0,r=1.56,i=new J){let a=Jh(e);return i.set((a*t-n)*qh,r,(t+a*n)*qh)}function Zh(e,t){return(Jh(e)*t.z-t.x)*qh}function Qh(e,t){return(Jh(e)*t.x+t.z)*qh}var $h=1.39,eg={start:Math.sqrt(Qf.outer**2-$h**2),front:15.36,width:3.64,halfWalk:$h,end:21.2},tg=3.2,ng={makers:{bays:6,step:tg,half:4.15,walk:2.15,end:eg.end+6*tg+2.93},history:{bays:3,step:4.58,half:4.36,walk:2.23,end:eg.end+13.74+2.95}};function rg(e){let t=e.x<0?`makers`:`history`,n=Qh(t,e),r=n>eg.end?ng[t].half:eg.halfWalk;return n>eg.start&&Math.abs(Zh(t,e))<=r+1e-6?t:null}function ig(e,t,n){let r=t<0?`makers`:`history`,i=Jh(r),a=(i*n-t)*qh,o=(i*t+n)*qh,s=Qh(r,e),c=Zh(r,e);if(s<=eg.start||o<=eg.start&&Math.abs(c)>eg.halfWalk)return!1;let l=ng[r];o>eg.end&&Math.abs(a)>eg.halfWalk&&Math.abs(c)>eg.halfWalk&&(s=Math.max(s,eg.end+.02));let u=s>eg.end?l.walk:eg.halfWalk;return Xh(r,Math.min(l.end-1.97,s),K.clamp(c,-u,u),e.y,e),!0}function ag(e,t){return{eye:Xh(e,eg.end-.76),target:Xh(e,eg.end+8,0,1.94),fov:t<.85?82:65}}function og(e,t){let n=ng[e],r=t===n.bays*(e===`makers`?2:1),i=e===`makers`?Math.floor(t/2):t,a=r?n.end-.86:eg.end+1.36+(i+.5)*n.step,o=r?0:e===`history`?-3.43:(t%2?1:-1)*3.29;return{x:o,s:a,angle:r?0:-Math.sign(o)*(Math.PI*.5-(e===`makers`?.128:0)),far:r}}function sg(e,t,n,r=1){let{x:i,s:a,angle:o}=og(e,t),s=e===`makers`?1.433:1.548,c=e===`makers`?3.14:3.92,l=e===`makers`?Math.max(4.34,2.92/n):Math.max(4.72,4.56/n),u=Xh(e,a,i,s);return{eye:Xh(e,a-c*Math.cos(o),i+c*Math.sin(o),s+.139),target:u,fov:K.radToDeg(2*Math.atan(l/(2*c*r)))}}function cg(e,t){let n=eg.start-.96;return{eye:Xh(e,n),target:Xh(e,t?n+9:n-9,0,t?1.87:2.16),fov:66}}function lg(e,t,n){let r=e.shape===`half`,i=e.shape===`square`,a=i?1.54:r?.92:1.24,o=i?1.49:r?1.71:1.82,s=new Po(a,1,n?25:53,n?38:68),{uv:c,position:l}=s.attributes;for(let e=0;e<l.count;e++){let n=c.getX(e)-.5,r=(1-c.getY(e))*2-1,i=r>0?1:-1,s=K.smoothstep(Math.abs(r),.158,1),u=1-Math.cos(Math.max(0,Math.abs(r)-.158)/.842*Math.PI*.5),d=Math.min(1,Math.abs(r)/.158)*Math.PI*.5,f=o*(i>0?1:.84)*(.51*s+.49*u),p=15.7*n+.4*Math.sin(t+2.9*s)+t,m=.047*Math.sin(p)+.023*Math.sin(2.14*p),h=n*n*4,g=i*(.065*Math.sin(d)+s*(.097+.07*h+m)),_=2.78+.065*Math.cos(d)-f+s*(.077*h+.017*Math.sin(p));l.setXYZ(e,n*a*(1-.086*s)+.055*s*Math.sin(t+1),_,g),c.setXY(e,n+.5,(d*.065+f)/(o+Math.PI*.0325))}return s.computeVertexNormals(),s}var ug=`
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
`,dg=zm+`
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
`;function fg(e,t,n,r,i,a){let o=Hh[t],s=Mh(e),{box:c,rod:l}=s;c(i.ink,0,.1,.085,2.22,.2,.916),c(i.ivory,0,.357,.085,2.43,.45,1.03,.018),c(i.oak,0,.61,.085,2.465,.071,1.072,.015);for(let e of[-1,1]){let t=e*.998;l(i.bronze,[t,.64,0],[t,2.79,0],.022),l(i.gold,[t,.645,0],[t,.69,0],.043)}l(i.oak,[-1.105,2.78,0],[1.105,2.78,0],.053,20);for(let e of[-1,1])l(i.gold,[e*1.045,2.78,0],[e*1.117,2.78,0],.055,20);if(s.flush(),Ph(e,[o.title.en,o.title.ja+`    /    `+o.product.en],1.932,.288).position.set(0,.372,.603),o.photo){let{src:t,aspect:n}=o.photo,r=new Is().load(t);r.colorSpace=Le;let i=Math.min(1.99,1.9/n);Fh(e,0,2.71-i*.5,.06,i*n,i,new Xr({map:r}));return}function u(i,a,s=!1){let c=new X(i,new Yo({side:2,vertexColors:s,defines:{[o.pattern.toUpperCase()]:1,...s?{FOLDED:1}:{}},vertexShader:ug,fragmentShader:dg,uniforms:{t:r,tile:{value:n},depth:{value:a},phase:{value:t},width:{value:.84},cotton:{value:new Nn(o.palette[0])},accent:{value:new Nn(o.palette[1])}}}));return e.add(c),c}let d=lg(o,t,a);u(d,0);let f=[];for(let e of a?[.016]:[.008,.016,.024])f.push(u(d,e));let p=u(Ym(.844,.436,.58+t,a),1.45,!0);p.position.set(-.565,.653,.284),p.rotation.y=.082;let m=p.clone();m.position.y+=Jm,m.position.x+=.021,m.scale.set(.932,1,.935),m.rotation.y=-.016,e.add(m);let h=Fh(e,-.558,.646,.29,1.18,.679,new Yo({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 s;void main(){s=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 s;void main(){vec2 d=max(vec2(0.),abs(s-.5)-vec2(.306,.24));gl_FragColor=vec4(.056,.023,.009,.56*exp(-dot(d,d)*174.));}`}));return h.rotation.x=-Math.PI/2,f}function pg(e){let t=e*.72,n=Math.floor(t),r=t-n,i=K.smoothstep(r,0,.63),a=K.smoothstep(r,.61,.81)*(1-K.smoothstep(r,.83,1)),o=n%3==2,s=Math.floor(n/3)+(o?K.smoothstep(r,.68,.86):0);return{x:(n%2?1:-1)*(i*2-1),beat:a*(o?1:.46),takeUp:s,open:Math.sin((t+.18)*Math.PI)}}function mg(e,t,n,r){let i=Mh(e),a=new Zo({color:0xfffbf2,roughness:1,normalMap:t,normalScale:new q(.4,.4)});a.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight += diffuseColor.rgb * vec3(.196,.198,.204);
#include <opaque_fragment>`)};let o=Hm(`metal`,0xc8ced1),s=new Zo({color:3696007});for(let e of[-1,1]){let t=1.318*e;i.box(n.ink,t,1.89,.014,.158,2.296,.63,.035),i.box(n.oak,t,2.146,.343,.097,1.874,.064,.018),i.box(n.bronze,t,.812,.046,.336,.148,.82,.027);for(let e of[1.109,1.69,2.59,2.933])i.rod(n.gold,[t,e,.367],[t,e,.413],.071,18),i.rod(o,[t,e,.411],[t,e,.429],.029,6);for(let e=0;e<8;e++){let r=e*Math.PI*.25,a=[.321*Math.cos(r),.321*Math.sin(r)];i.rod(n.gold,[t,1.469,.232],[t+a[0],1.469+a[1],.232],.015,6)}i.add(n.bronze,new zo(.321,.037,9,44).translate(t,1.469,.232))}i.rod(n.oak,[-1.43,3.018,0],[1.43,3.018,0],.071,18);for(let[e,t,r]of[[2.797,-.186,.147],[2.499,.193,.095],[1.092,.187,.197]]){i.rod(n.bronze,[-1.26,e,t],[1.26,e,t],r+.01,24),i.rod(a,[-1.02,e,t],[1.02,e,t],r+.018,36);for(let a=0;a<37;a++){let o=-.985+a*.0544;i.rod(a%6?n.linen:s,[o,e,t],[o+.009,e,t],r+.021,36)}}let c=r?35:57;for(let e=0;e<c;e++){let t=(e/(c-1)-.5)*1.998;i.rod(e%6?n.linen:s,[t,2.79,-.04],[t,1.71,.328],.006,5)}i.box(n.oak,0,1.637,.193,2.632,.069,.496),i.box(n.gold,0,1.61,.432,2.632,.029,.026),i.box(a,0,1.349,.348,2.075,.55,.053,.019),i.flush();let l=new En,u=new En;e.add(l,u);let d=Mh(l);d.box(n.oak,0,1.837,.39,.54,.107,.11,.041),d.rod(n.gold,[-.165,1.837,.454],[.165,1.837,.454],.04),d.rod(s,[-.121,1.837,.454],[.121,1.837,.454],.044),d.flush();let f=Mh(u);f.box(n.bronze,0,2.125,.279,2.427,.072,.101,.009),f.box(n.gold,0,1.958,.284,2.394,.026,.063);for(let e=0;e<c;e++){let t=(e/(c-1)-.5)*2.057;f.rod(o,[t,1.962,.283],[t,2.116,.283],.005,5)}f.flush();let p=new Ni(new zo(.032,.011,5,9,Math.PI),a,168),m=new Y,h=new Ot().setFromAxisAngle(new J(1,0,0),Math.PI*.5),g=new J,_=new J;p.frustumCulled=!1,e.add(p);let v=new Ni(new ma(.011,.011,1,6),a,c);v.frustumCulled=!1,e.add(v);let y=new J(0,1,0),b=new J,x=new Ot;return e=>{let t=pg(e);l.position.x=t.x*1.163,u.position.y=-.302*t.beat;for(let e=0;e<c;e++){let n=(e/(c-1)-.5)*1.998,r=.189+.09*t.open*(e%2?1:-1);g.set(n,2.092,(r+.357)*.5),b.set(0,.822,r-.357),_.set(1,b.length(),1),x.setFromUnitVectors(y,b.normalize()),v.setMatrixAt(e,m.compose(g,x,_))}v.instanceMatrix.needsUpdate=!0;let n=t.takeUp%1;for(let e=0;e<7;e++)for(let t=0;t<24;t++){let r=e*24+t;g.set(-.978+.085*t,1.588-.071*(e+n),.378),_.set(1,(e===0?.22+.78*K.smoothstep(n,0,.78):1)*1.93,1),p.setMatrixAt(r,m.compose(g,h,_))}p.instanceMatrix.needsUpdate=!0}}function hg(e,t,n,r){let i=[];for(let e=0;e<9;e++){let t=Ym(1.44-e*.031,.79-e*.015,e*1.6,r);t.rotateY(.106*Math.cos(1.831*e)).translate(.044*Math.cos(e*2.07),Jm*e,0),i.push(t)}let a=fm(i);a.scale(1.43,1.58,1.14),a.translate(0,.768,0);let o=new Zo({vertexColors:!0,color:0xfffcf5,normalMap:t,roughness:.96,side:2});o.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
vNormalMapUv*=2.31;`),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      outgoingLight+=.207*diffuseColor.rgb;
      #include <opaque_fragment>
    `)};let s=new X(a,o);e.add(s);let c=Mh(e);c.rod(n.gold,[-1.4,2.978,0],[1.4,2.978,0],.03);for(let e of[-1.35,1.35])c.rod(n.bronze,[e,.75,0],[e,2.97,0],.022);c.rod(n.white,[-1.1,2.967,.019],[1.1,2.967,.019],.035),c.flush()}function gg(e,t,n){let r=new En,i=Mh(r),a=new No([[0,-.16],[.245,-.16],[.26,-.14],[.26,.155],[.24,.155],[.24,-.123],[0,-.123]].map(([e,t])=>new q(e,t)),48);i.add(n.ash,a);for(let e of[-.102,.112])i.add(n.gold,new zo(.26,.012,8,54).rotateX(Math.PI/2).translate(0,e,0));i.box(n.ash,.956,-.018,0,1.52,.089,.071,.02),i.rod(n.bronze,[.319,-.015,0],[.415,-.015,0],.07),i.flush(),e.add(r);let o=new En;e.add(o),o.scale.set(.836,1,.621),o.position.z=.029;let s=Mh(o);s.add(n.ink,new No([[.32,.75],[.73,.88],[.856,1.154],[.82,1.154],[.7,.954],[.1,.89]].map(([e,t])=>new q(e,t)),64)),s.add(n.gold,new zo(.842,.016,8,72).rotateX(Math.PI/2).translate(0,1.15,0)),s.flush();let c=new X(new pa(.804,72).rotateX(-Math.PI/2),new Yo({uniforms:{t},vertexShader:`varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform float t;void main(){
      float r=length(p);
      float wave=sin(38.*r-5.*t)*exp(-r*2.);
      vec3 c=mix(vec3(.052,.17,.252),vec3(.614,.795,.88),.46+wave*.34-p.y*.5);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));c.position.y=1.107,o.add(c);let l=new X(new Ro(.046,20,14),new Zo({color:0x9fc6d8,roughness:.09}));return e.add(l),e=>{r.position.set(.19,2.023+.044*Math.sin(e),0),r.rotation.z=1.173+.095*Math.cos(e);let t=e*.74%1,n=r.rotation.z,i=r.position.x-.255*Math.cos(n)-.155*Math.sin(n),a=r.position.y-.255*Math.sin(n)+.155*Math.cos(n);l.position.set(i,K.lerp(a,1.11,t*t),.016),l.scale.setScalar(Math.min(.95,5*t,7-7*t)),l.scale.y*=1.26+t}}function _g(e,t){let n=Mh(e);n.rod(t.gold,[-1.58,3.19,0],[1.58,3.19,0],.052);for(let e of[-1.49,1.49])n.rod(t.ash,[e,.692,0],[e,3.26,0],.039);n.flush();let r=new Po(1.276,2.17,29,30),i=new X(r,Gf(.366));i.position.set(0,2.097,.051),e.add(i);let a=r.attributes.position,o=r.attributes.uv;return e=>{for(let t=0;t<a.count;t++){let n=o.getX(t),r=1-o.getY(t);a.setZ(t,.02+r*(.041*Math.sin(n*9.4+r+e*.59)+.123*Math.sin(r+e*.91)))}a.needsUpdate=!0,r.computeVertexNormals()}}function vg(e,t,n,r,i,a){let o=Mh(e);o.box(i.ink,0,.351,.061,3.23,.702,1.08,.03),o.box(i.gold,0,.692,.061,3.31,.018,1.104),o.box(i.oak,0,.73,.063,3.35,.061,1.13,.018),o.flush();let s=Uh[t];switch(Ph(e,[s.title.en,s.title.ja],2.36,.328,`#f5e8cd`).position.set(0,.398,.606),s.id){case`loom`:return mg(e,n,i,a);case`project`:hg(e,n,i,a);return;case`london`:return gg(e,r,i);case`mark`:return _g(e,i)}}var yg=`
  varying vec3 p,vEye;
  varying vec2 st;
  void main(){
    p=position;st=uv;
    vEye=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix)-p;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`;function bg(e){let t=ng[e];return new Yo({vertexShader:yg,fragmentShader:zm+`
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
    }`,defines:{[e.toUpperCase()]:1},uniforms:{stoneMap:{value:Rm(`concrete`)},first:{value:eg.end+1.36},end:{value:t.end},stepSize:{value:t.step}}})}function xg(e,t,n){let r=Mh(t),{box:i,rod:a}=r,o=eg.width/2,s=eg.front,c=e===`history`?n.basalt:n.oak,l=4.21;for(let e of[-1,1]){i(n.ivory,e*2.65,2.52,-s,1.65,5.04,.582,.031),i(c,e*(o+.046),l/2,-s+.005,.112,l,.71,.012),i(n.gold,e*(o+.124),l/2,-s+.302,.017,l,.019);let t=eg.end-s,r=e*1.864;i(n.ash,r,.974,-s-t*.5,.094,.067,t,.022),i(n.bronze,r,.922,-s-t*.5,.043,.047,t);let u=e=>[r,3.76-5.64*e*(1-e),-s-t*e];for(let e=0;e<28;e++){let i=e/28;a(n.bronze,u(i),u((e+1)/28),.013,8),e%2==0&&a(n.gold,[r,.945,-s-t*i],u(i),.006,6),e%4==0&&a(n.bronze,[r,.018,-s-t*i],[r,.971,-s-t*i],.016,8)}}i(n.ivory,0,4.649,-s,6.94,.88,.582,.018),i(c,0,l,-s,3.873,.13,.71,.012),i(n.white,0,4.15,-s+.012,3.634,.021,.047);for(let e=0;e<23;e++){let t=(eg.end-16.04)/23;i(e%4==0?n.ash:n.oak,0,-.074,-16.04-t*(e+.5),3.84,.16,t-.004,.006)}i(n.bronze,0,-.192,-18.62,3.65,.174,5.2),r.flush(),Ph(t,[e===`history`?`Brand history`:`Towel makers`,e===`history`?`今治タオルの歴史`:`タオルメーカー`],4.29,.726,`#fff1d7`).position.set(0,4.683,-s+.294);let u=Lh(t,0,2.56,-s+.316,6.83,5.12),d=Lh(t,0,2.16,-s-.318,3.66,4.31),f=Ph(t,[`Art gallery`,Rh.art.ja],3.46,.621,`#fff1d7`);return f.rotation.y=Math.PI,f.position.set(0,4.67,-s-.294),{entrance:u,reverse:d}}function Sg(e,t,n){let{half:r,step:i,bays:a,end:o}=ng[e],s=o-eg.end,c=-(eg.end+o)/2,l=e===`history`,u=l?5.41:5.04,d=l?n.basalt:n.oak,f=Mh(t),{box:p}=f;p(n.ivory,0,-.184,c,r*2,.351,s);let m=new Po(2*r,s).rotateX(-Math.PI/2).translate(0,0,c);t.add(new X(m,bg(e)));for(let e of[-1,1]){let t=r*e;p(d,t,u*.5,-eg.end,.25,u,.28),p(d,t,u-.13,c,.274,.29,s),p(d,t*.618,u,c,r*.809,.173,s),p(n.white,t*.215,u+.25,c,r*.098,.19,s),p(n.ivory,e*2.98,u*.5,-eg.end,2.15,u,.18),p(d,e*1.916,u*.5,-eg.end,.146,u,.31),p(d,t,u*.5,-o,.326,u,.28),p(d,t,1.003,c,.142,.087,s),p(n.gold,t,.944,c,.044,.033,s);for(let o=0;o<=a;o++){let a=-eg.end-1.36-i*o;if(p(d,t,u*.5,a,.18,u,.169),e<0||!l)for(let t=-2;t<=2;t++)p(n.ash,e*(r-.065),2.24,a+t*.117,.104,4.48,.049);e===1&&p(d,0,u-.147,a,r*2,.264,.146)}}p(d,0,u-.19,-eg.end,2*r,.39,.34),p(d,0,u-.19,-o,2*r,.39,.34),p(l?n.basalt:n.ivory,0,2.12,-o,r*1.297,4.24,.156),l&&(p(n.basalt,-r,2.265,c,.17,4.53,s),p(n.gold,-r+.112,4.48,c,.064,.023,s)),f.flush()}function Cg(e){return new Yo({defines:{[e.toUpperCase()]:1},vertexShader:yg,uniforms:{stoneMap:{value:Rm(`concrete`)}},fragmentShader:`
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
      }`})}function wg(e,t,n,r){let i=Nh(),a=new Map,o=Kh.map(o=>{let s=new En;s.rotation.y=Yh(o),e.add(s);let{entrance:c,reverse:l}=xg(o,s,i);a.set(c,o),a.set(l,`art`),Sg(o,s,i);let u=Cg(o),d=new Yo({transparent:!0,depthWrite:!1,vertexShader:yg,uniforms:{foot:{value:o===`makers`?new q(.361,.248):new q(.371,.299)}},fragmentShader:`varying vec2 st;uniform vec2 foot;void main(){
        float d=length(max(abs(st-.5)-foot,vec2(0.)));
        float amount=.55*exp(-55.*d)+.31*exp(-19.*d);
        gl_FragColor=vec4(.004,.002,.001,amount);
      }`});return{root:s,details:Wh[o].map((e,c)=>{let{x:l,s:f,angle:p}=og(o,c),m=new En;m.position.set(l,0,-f),m.rotation.y=p,s.add(m);let h=o===`makers`,g=h?2.64:4.15;Fh(m,0,2.058,-.571,g,4.116,u);let _=Fh(m,0,.0025,.077,h?3.06:4.34,1.81,d);_.rotation.x=-Math.PI/2,Ph(m,[h?String(c+1).padStart(2,`0`):Uh[c].year],1.63,h?.263:.392,h?`#211b13`:`#f8e8c8`,384).position.set(0,h?3.481:3.642,-.564);let v=Lh(m,0,1.999,.618,g,4.05);a.set(v,{section:o,index:c});let y=Xh(o,f,l),b=[],x;return h?b=fg(m,c,t,n,i,r)??[]:x=vg(m,c,t,n,i,r),m.traverse(e=>{e instanceof X&&e.visible&&!e.material.transparent&&!b.includes(e)&&(e.castShadow=!0,e.receiveShadow=!0)}),{point:y,group:m,layers:b,animate:x}}),centre:Xh(o,eg.end+8)}}),s=new Y,c=new Li,l=new Er;return{portals:a,prepare(e,t){c.setFromProjectionMatrix(s.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let{root:n,centre:i,details:a}of o)if(n.visible=c.intersectsSphere(l.set(i,16.7)),n.visible)for(let{point:n,group:i,layers:o,animate:s}of a){if(i.visible=c.intersectsSphere(l.set(n,3.86)),!i.visible)continue;let a=e.position.distanceToSquared(n)<(r?26:64);for(let e of o)e.visible=a;s?.(t)}}}}function Tg(e,t){let n=e/2,r=t/2,i=(e,t)=>[new q(-e,-t),new q(e,-t),new q(e,t),new q(-e,t)],a=.003,o=new Ga(i(n+.02,r+.02));return o.holes.push(new Wa(i(n,r).reverse())),new Ao(o,{depth:.09-2*a,bevelThickness:a,bevelSize:a,bevelSegments:2}).translate(0,0,-.087)}var Eg=`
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
`,Dg={sea:`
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
`};function Og(e,t){let n=new Po(e.width,e.height);if(`src`in e.media){let t=new Is().load(e.media.src);return t.anisotropy=4,t.colorSpace=Le,new X(n,new Xr({map:t}))}return new X(n,new Yo({uniforms:{t,aspect:{value:e.width/e.height}},vertexShader:`
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:Eg+Dg[e.media.study]+`
      void main(){
        vec3 c=printColour(st);
        float tooth=grain(floor(st*vec2(aspect,1.)*1350.))-.5;
        c+=.049*tooth*(1.-smoothstep(.00075,.003,fwidth(st.y)));
        c*=.976+.015*ink(st.y*632.,.48);
        gl_FragColor=sRGBTransferEOTF(vec4(clamp(c,0.,1.),1.));
        #include <colorspace_fragment>
      }`}))}var kg=K.clamp;function Ag(e){return e===`hall`||e===`gallery`||e===`terrace`}function jg(e,t){return e.distanceToSquared(t)<=9}function Mg(e,t,n,r,i){let a=r*Math.sin(n)+i*Math.cos(n),o=-r*Math.cos(n)+i*Math.sin(n),s=t.x,c=t.z;if(t.x+=a,t.z+=o,e===`hall`){let r=s>1.47;if((r?c:t.z)>4.6&&(r?c:t.z)<5.85&&t.x>1.46){let n=K.smoothstep(t.x,4,5.6);t.z=kg(t.z,4.61+n*.17,5.84-n*.23),t.x>6.47&&(e=`terrace`)}else Math.abs((r?c:t.z)-Q.z)<.77&&t.x>1.46?(t.z=kg(t.z,Q.z-.68,Q.z+.68),a>0&&t.x>=Q.plane-.055&&(Lp(t,t),e=`gallery`,n-=Math.PI/2)):(t.x=kg(t.x,-1.46,1.46),t.z=kg(t.z,-4.6,7.35))}else if(e===`gallery`){if(ig(t,s,c))return{room:e,yaw:n};if(t.z>Qf.outer-.16&&Math.abs(c>Qf.outer?s:t.x)<1.07){t.x=kg(t.x,-1.03,1.03);let r=1.03-.4*K.smoothstep(t.z,14,15.53);t.x=kg(t.x,-r,r),o>0&&t.z>=Q.entry-.055&&(zp(t,t),e=`hall`,n+=Math.PI/2)}else op(t)}else if(t.z>=4.78&&t.z<=5.61&&t.x<=6.47&&a<0)e=`hall`;else{let e=kg(Math.hypot(t.x,t.z),8.19,9.34),n=kg(Math.atan2(t.x,t.z),.42,1.49);t.set(Math.sin(n)*e,t.y,Math.cos(n)*e)}return{room:e,yaw:n}}function Ng(e,t,n){let r=new Xs,i=new q,a=new Yt(1,1,{minFilter:d,generateMipmaps:!0}),o=new Yo({uniforms:{t:e,skylight:{value:n},reflection:{value:a.texture}},vertexShader:`
      varying vec3 world;
      varying vec4 clip;
      void main(){
        world=position;
        gl_Position=clip=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:mp+zm+`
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
        float lip=r-${Zf};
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
    `}),s=new X(new pa(Zf+.154,192).rotateX(-Math.PI/2),o);function c(e,n,o){Gd(e,t,i);let c=t?.31:.49;a.setSize(Math.max(1,Math.round(i.x*c)),Math.max(1,Math.round(i.y*c)));let l=o.quaternion;r.quaternion.set(-l.x,l.y,-l.z,l.w),r.position.copy(o.position),r.position.y*=-1,r.projectionMatrix.copy(o.projectionMatrix),r.projectionMatrix.elements[9]*=-1,r.projectionMatrixInverse.copy(r.projectionMatrix).invert();let u=e.getRenderTarget();s.visible=!1,e.setRenderTarget(a),e.render(n,r),e.setRenderTarget(u),s.visible=!0}return{surface:s,reflect:c}}var{sin:Pg,cos:Fg}=Math;function Ig(e,t,n,r,i){let a=t-n,o=(t+n)*.5,s=Pg(Math.PI*o),c=i*(Pg(1.61*r+o*4.3-a*1.62)*.36+Pg(.76*r-2.1*o+a)*.64)*s,l=2.72*(o-.5)+.68*Pg(5.7*o+r*.4)+.33*c,u=8.7*a+2.2*Pg(5.4*o+.5*a)+1.8*c,d=s*(.254*Pg(u)+.076*Pg(2*u-.5)+.064*Pg(21*a+5*o+c)),f=Pg(6.283*o)*(.76+.14*Fg(r*.47)),p=a*(2.89-.15*c),m=d+.57*c+s*.31*Pg(9.2*o+a*3),h=p*Fg(l)-m*Pg(l)+f,g=p*Pg(l)+m*Fg(l),_=.186*r+.29,v=.08+.109*(1+Fg(1.08*r))+.055*Pg(.76*r)+6.76*o+s*(a*(.53+.23*c)+.12*Pg(u)+.22*c);return e.set(h*Fg(_)-g*Pg(_),v,g*Fg(_)+h*Pg(_))}function Lg(e,t){let n=new En,r=new Po(1,1,t?56:92,t?56:92),{uv:i,position:a}=r.attributes;a.setUsage(Ue),r.boundingSphere=new Er(new J(0,3.5,0),4.6);let o=t?1:3,s={value:null},c=dm(r,t,e,{kind:`suspended`,width:4.62,height:4.62,skylight:s});n.add(c.mesh);let l=Rg(r,s);n.add(l.mesh);for(let t of[-1,1])for(let i=0;i<=o;i++){let a=new Yo({side:t>0?0:1,uniforms:{skylight:s,tile:{value:e},layer:{value:i/o},face:{value:t}},vertexShader:`
        varying vec3 p,n;
        varying vec2 st;
        uniform float layer,face;
        void main(){
          st=uv;n=normal;
          float d=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
          p=position+face*n*(.014+layer*.043*smoothstep(.018,.028,d));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        }
      `,fragmentShader:bp+zm+`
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
      `});n.add(new X(r,a))}let u=new Po(1,1,8,12),d=new X(u,Gf(.366));d.frustumCulled=!1,n.add(d);let f=new J,p=new J;function m(e,t,n){for(let n=0;n<a.count;n++)Ig(f,i.getX(n),i.getY(n),e,t),a.setXYZ(n,f.x,f.y,f.z);a.needsUpdate=!0,r.computeVertexNormals(),l.update(),c.update(n);let{uv:o,position:s}=u.attributes;for(let e=0;e<s.count;e++){let t=.832+(o.getX(e)-.5)*.032,n=.009+o.getY(e)*.0544;Vf(r,t,1-n,f,p),f.addScaledVector(p,.039+.014*Pg(o.getY(e)*Math.PI)),s.setXYZ(e,f.x,f.y,f.z)}s.needsUpdate=!0,u.computeVertexNormals()}let h=new X(r,new Xr({side:2}));return{group:n,nap:c.mesh,surface:h,skylight:s,update:m}}function Rg(e,t){let n=e.parameters.widthSegments,r=4*n,i=new Po(1,1,r,6),a=i.attributes.position,{position:o,normal:s}=e.attributes,c=new X(i,new Yo({side:2,uniforms:{skylight:t},vertexShader:`
      varying vec3 p,n;
      void main(){
        p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:bp+`
      varying vec3 p,n;
      void main(){
        gl_FragColor=vec4(.902*cottonSky(p,normalize(n)),1.);
        #include <colorspace_fragment>
      }`}));c.frustumCulled=!1;let l=new J,u=new J,d=new J;function f(e){let t=e%n;switch(Math.floor(e/n)){case 0:return t;case 1:return n+(n+1)*t;case 2:return(n+1)*(n+1)-1-t;default:return(n-t)*(n+1)}}function p(){for(let e=0;e<=r;e++){let t=f(e%r);l.fromBufferAttribute(o,t),u.fromBufferAttribute(s,t),d.fromBufferAttribute(o,f((e+1)%r)).sub(l).normalize(),d.crossVectors(u,d);for(let t=0;t<=6;t++){let n=Math.PI*t/6,i=.014*Fg(n),o=.014*Pg(n);a.setXYZ(e+t*(r+1),l.x+u.x*i+d.x*o,l.y+u.y*i+d.y*o,l.z+u.z*i+d.z*o)}}a.needsUpdate=!0,i.computeVertexNormals()}return{mesh:c,update:p}}var zg=Math.PI*2,Bg=`
  varying vec3 p,n;
  varying vec2 st;
  void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    n=mat3(modelMatrix)*normal;
    st=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }
`,Vg=zm+fp+pp+`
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
`;function Hg(e,t){let n=new Yo({uniforms:{atlas:{value:e},t},side:1,depthWrite:!1,vertexShader:Bg,fragmentShader:yp+`
      uniform sampler2D atlas;
      uniform float t;
      varying vec3 p;
      void main(){
        vec3 ray=normalize(p-cameraPosition);
        vec3 sky=sampleSky(atlas,ray,t*.0007);
        float top=smoothstep(.22,.56,ray.y);
        float key=max(0.,dot(normalize(vec3(-.31,1.,.121)),ray));
        sky*=mix(vec3(1.086,1.067,1.042),vec3(1.42,1.35,1.28),top);
        sky+=vec3(.469,.557,.706)*pow(key,8.8)+vec3(2.75,2.39,1.92)*pow(key,102.);
        gl_FragColor=vec4(sky,1.);
        #include <colorspace_fragment>
      }`}),r=new X(new Ro(92,48,32),n);return r.renderOrder=4,r}function Ug(e,t){let n=[];for(let t=1;t<16;t++){if(yh(t))continue;let r=new Po(1,1,e?68:122,e?18:32),{uv:i,position:a}=r.attributes,o=zg*t/16;for(let e=0;e<a.count;e++){let n=i.getX(e),r=i.getY(e),s=n*39.4+2.11*Math.sin(12.51*n+.72*t)+.62*Math.sin(6.23*n+r*2+t),c=((1-r)*.28+.71)*(.165*Math.sin(s)+.027*Math.sin(s*2+.56)+.014*Math.cos(s*3+n*4))+.13*Math.exp(-r*r*215)+.109*Math.sin(n*6+r*4.5+t),l=ep-.55-c,u=o+((n-.5)*(5.38+.35*(1-r))+.177*Math.sin(r*4+t))/ep;a.setXYZ(e,Math.sin(u)*l,.006+r*($f-.009),Math.cos(u)*l)}let s=r.index.array;for(let e=0;e<s.length;e+=3)[s[e],s[e+2]]=[s[e+2],s[e]];r.computeVertexNormals(),n.push(r)}return t.vertexShader=t.vertexShader.replace(`void main()`,`uniform float t; void main()`).replace(`st=uv;`,`
    st=uv;
    float weight=pow(max(0.,1.-uv.y),2.);
    p.xz+=weight*normalize(p.xz)*(.095*sin(p.x*.8+1.22*t+p.z*.42)+.096*sin(p.y+t*.72));`),t.transparent=!0,t.depthWrite=!1,t.forceSinglePass=!0,new X(fm(n),t)}function Wg(e){let t=document.createElement(`canvas`);t.width=640,t.height=220;let n=t.getContext(`2d`);n.fillStyle=`#4d4136`,n.font=`52px Georgia, serif`,n.fillText(String(e+1).padStart(2,`0`),12,64),n.font=`400 34px system-ui`,n.fillText(rp[e].work.title.en,12,126),n.font=`400 25px system-ui`,n.fillText(rp[e].work.title.ja,12,176);let r=new ca(t);return r.colorSpace=Le,r.anisotropy=4,new X(new Po(.634,.218),new Xr({map:r,transparent:!0,depthWrite:!1}))}function Gg(e,t,n){let r=new Fn,i={value:0},a=wg(r,e,i,n),o=Lg(e,n),s=vp(o.surface.geometry,i,n);o.skylight.value=s.light,r.add(s.dust);let c=Sh(n),l=Ng(i,n,s.light),u=[kh(r,e,n,c.texture,s.light)],d=new rc(0xffdfb5,1.34),f=new J(-8.7,19.8,3.6);r.add(d.target),d.position.copy(f),d.castShadow=!0,d.shadow.mapSize.setScalar(n?768:1536),Object.assign(d.shadow.camera,{left:-8,right:8,bottom:-8,top:8,far:42}),d.shadow.bias=-34e-5,d.shadow.radius=3.4,d.shadow.normalBias=.015,d.shadow.autoUpdate=!1,d.shadow.needsUpdate=!0;let p=Hg(t,i);r.add(l.surface,o.group,p,d,new Rs(0xc8dcff,0xfff3df,.699));function m(t){return new Yo({uniforms:{t:i,pile:{value:e},stoneMap:{value:Rm(`concrete`)},oakMap:{value:Rm(`oak`)}},defines:{[t]:1},side:2,vertexShader:Bg,fragmentShader:Vg})}let h=m(`WOOD`),g=new Fo(5.46,ep+.1,256).rotateX(Math.PI/2).translate(0,$f,0),_=[];for(let e=-4;e<4;e++){let t=(e+.5)*up,n=2*Math.sqrt(5.54**2-t*t);_.push(new fa(.086,.136,n).translate(t,cp-.108,0).rotateY(-dp))}let v=new ma(5.458,5.458,.185,192,1,!0);v.scale(.992,1,.992).translate(0,cp-.093,0),_.push(v,new Fo(5.413,5.49,192).rotateX(Math.PI/2).translate(0,cp-.185,0)),r.add(new X(fm(_),h));let y=new ma(5.44,5.46,1.71,192,1,!0).translate(0,$f+.855,0);r.add(new X(g,m(`CEILING`)),new X(y,m(`OCULUS`)),Ug(n,m(`GAUZE`)));let b=[],x=zg/16,S=(e,t,n,r,i)=>{let a=t-e;a>0&&b.push(new ma(bh.radius,bh.radius,a,10,1,!0,n+r,i-r).translate(0,(e+t)*.5,0))};for(let e=0;e<16;e++){let t=e*x;if(yh(e)){S(5.04,$f+.04,t,-x/2,x/2);continue}let n=bh.width/(2*bh.radius);S(-.03,$f+.04,t,-x/2,-n),S(-.03,$f+.04,t,n,x/2),S(-.03,bh.low,t,-n,n),S(bh.high,$f+.04,t,-n,n);let r=(bh.high+bh.low)*.5,i=.72;for(let e of[-1,1])b.push(new fa(.087,bh.high-bh.low,i).translate(e*(bh.width*.5+.042),r,bh.radius+i*.5-.012).rotateY(t));for(let e of[bh.low-.038,bh.high+.038])b.push(new fa(bh.width+.16,.08,i).translate(0,e,bh.radius+i*.5-.012).rotateY(t))}r.add(new X(fm(b),m(`SHADE`)));let C=rp.map((t,a)=>{let o=new En;o.position.set(t.centre.x,0,t.centre.z),o.rotation.y=t.yaw,r.add(o);let{width:l,height:d}=t.work,f=new X(new ym(t.width-.094,t.height-.014,.29,3,.12),m(`BACK`));f.position.set(0,.5*t.height,-.204),u.push(kh(o,e,n,c.texture,s.light,a));let p=new X(Tg(l,d),h),g=Og(t.work,i);g.position.set(0,t.centre.y,.152),p.position.copy(g.position);let _=Wg(a);return _.position.set(l/2+.44,1.32,.136),o.add(f,p,g,_),g}),w=new En;w.position.z=Q.entry;let T=new X(new fa(7.94,$f-Wp,.32),m(`REVEAL`));T.position.set(0,($f+Wp)/2,.161),w.add(T);for(let e of[-1,1]){let t=new X(new fa(.078,Wp,.21),h);t.position.set(e*(Q.half+.039),Wp/2,-.045);let n=new X(new fa(2.45,Wp,.32),m(`REVEAL`));n.position.set(e*(Q.half+1.26),Wp/2,.161),w.add(n,t)}let E=Ph(w,[`Passage`,`回廊`],3.24,.608,`#4a3d32`);E.rotation.y=Math.PI,E.position.set(0,Wp+.51,-.003),r.add(w);let D=Vp(Wp,n,!0);r.add(D.plane);let O=new Map(a.portals);C.forEach((e,t)=>O.set(e,{section:`art`,index:t})),O.set(D.plane,`hall`);let k=new X(new pa(Zf,64).rotateX(-Math.PI/2),new Xr);O.set(k,`water`),O.set(o.surface,`water`);let A=[...O.keys()];r.updateMatrixWorld(!0);let j=[],M=new Xn(new J(-Zf,0,-Zf),new J(Zf,.01,Zf)),N=new Li,P=new Y;return{scene:r,pick:C,gate:D,volume:s,textile:o.group,movingSurface:o.surface,hit(e,t){j.length=0,e.intersectObjects(A,!1,j);let n=j[0];return!n||t&&!jg(t,n.point)?null:O.get(n.object)??null},prepare(e,t,n,m){p.position.copy(t.position),i.value=n,c.bake(e,t),a.prepare(t,n),t.position.lengthSq()>256&&(d.target.position.set(Math.round(t.position.x),1.47,Math.round(t.position.z)),d.position.copy(d.target.position).add(f),d.shadow.needsUpdate=!0),N.setFromProjectionMatrix(P.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let h=N.intersectsBox(M);if(o.group.visible=s.inView(t)||h,o.surface.visible=o.group.visible,o.group.visible&&(o.update(n,m,t),s.prepare(e,t)),h){let n=o.nap.visible;o.nap.visible=!1;for(let e of u)e.mirror(!0);l.reflect(e,r,t),o.nap.visible=n;for(let e of u)e.mirror(!1)}for(let e of u)e.update(t)}}}var Kg={type:`change`},qg={type:`start`},Jg={type:`end`},Yg=new Yr,Xg=new Hr,Zg=Math.cos(70*K.DEG2RAD),Qg=new J,$g=2*Math.PI,e_={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},t_=1e-6,n_=class extends Ac{constructor(n,r=null){super(n,r),this.state=e_.NONE,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:e.ROTATE,MIDDLE:e.DOLLY,RIGHT:e.PAN},this.touches={ONE:t.ROTATE,TWO:t.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new Ot,this._lastTargetPosition=new J,this._quat=new Ot().setFromUnitVectors(n.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new kc,this._sphericalDelta=new kc,this._scale=1,this._panOffset=new J,this._rotateStart=new q,this._rotateEnd=new q,this._rotateDelta=new q,this._panStart=new q,this._panEnd=new q,this._panDelta=new q,this._dollyStart=new q,this._dollyEnd=new q,this._dollyDelta=new q,this._dollyDirection=new J,this._mouse=new q,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=i_.bind(this),this._onPointerDown=r_.bind(this),this._onPointerUp=a_.bind(this),this._onContextMenu=f_.bind(this),this._onMouseWheel=c_.bind(this),this._onKeyDown=l_.bind(this),this._onTouchStart=u_.bind(this),this._onTouchMove=d_.bind(this),this._onMouseDown=o_.bind(this),this._onMouseMove=s_.bind(this),this._interceptControlDown=p_.bind(this),this._interceptControlUp=m_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=e_.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Kg),this.update(),this.state=e_.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Qg.copy(t).sub(this.target),Qg.applyQuaternion(this._quat),this._spherical.setFromVector3(Qg),this.autoRotate&&this.state===e_.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=$g:n>Math.PI&&(n-=$g),r<-Math.PI?r+=$g:r>Math.PI&&(r-=$g),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(Qg.setFromSpherical(this._spherical),Qg.applyQuaternion(this._quatInverse),t.copy(this.target).add(Qg),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=Qg.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new J(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new J(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=Qg.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(Yg.origin.copy(this.object.position),Yg.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yg.direction))<Zg?this.object.lookAt(this.target):(Xg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yg.intersectPlane(Xg,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>t_||8*(1-this._lastQuaternion.dot(this.object.quaternion))>t_||this._lastTargetPosition.distanceToSquared(this.target)>t_?(this.dispatchEvent(Kg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?$g/60/60*this.autoRotateSpeed:$g/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Qg.setFromMatrixColumn(t,0),Qg.multiplyScalar(-e),this._panOffset.add(Qg)}_panUp(e,t){this.screenSpacePanning===!0?Qg.setFromMatrixColumn(t,1):(Qg.setFromMatrixColumn(t,0),Qg.crossVectors(this.object.up,Qg)),Qg.multiplyScalar(e),this._panOffset.add(Qg)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Qg.copy(r).sub(this.target);let i=Qg.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($g*this._rotateDelta.x/t.clientHeight),this._rotateUp($g*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($g*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$g*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($g*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$g*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($g*this._rotateDelta.x/t.clientHeight),this._rotateUp($g*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new q,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function r_(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function i_(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function a_(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Jg),this.state=e_.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function o_(t){let n;switch(t.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=e_.DOLLY;break;case e.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=e_.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=e_.ROTATE}break;case e.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=e_.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=e_.PAN}break;default:this.state=e_.NONE}this.state!==e_.NONE&&this.dispatchEvent(qg)}function s_(e){switch(this.state){case e_.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case e_.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case e_.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function c_(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===e_.NONE&&(e.preventDefault(),this.dispatchEvent(qg),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Jg))}function l_(e){this.enabled!==!1&&this._handleKeyDown(e)}function u_(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case t.ROTATE:if(this.enableRotate===!1){this.state=e_.NONE;break}this._handleTouchStartRotate(e),this.state=e_.TOUCH_ROTATE;break;case t.PAN:if(this.enablePan===!1){this.state=e_.NONE;break}this._handleTouchStartPan(e),this.state=e_.TOUCH_PAN;break;default:this.state=e_.NONE}break;case 2:switch(this.touches.TWO){case t.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=e_.TOUCH_DOLLY_PAN;break;case t.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=e_.TOUCH_DOLLY_ROTATE;break;default:this.state=e_.NONE}break;default:this.state=e_.NONE}this.state!==e_.NONE&&this.dispatchEvent(qg)}function d_(e){switch(this._trackPointer(e),this.state){case e_.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case e_.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case e_.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case e_.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=e_.NONE}}function f_(e){this.enabled!==!1&&e.preventDefault()}function p_(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function m_(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var{clamp:h_,smoothstep:g_}=K,__=9.84,v_=19.1,y_=Math.PI*2/16,b_=new J;function x_(e){return Math.abs(e.x)<3.94&&e.z>10&&e.z<Q.entry+.18}function S_(e,t){let n=Math.hypot(t.x,t.z);if(e===`pavilion`)return n<=__;if(n<16.2)return!0;let r=t.x<0?`makers`:`history`,i=Qh(r,t),a=ng[r];return i>=eg.start&&i<=a.end&&Math.abs(Zh(r,t))<=(i>eg.end?a.half:eg.width/2)}function C_(e,t){let n=Math.hypot(t.x,t.z);if(e===`pavilion`){let e=Math.atan2(t.x,t.z),r=g_(e,.16,.32)*(1-g_(e,1.57,1.71));return g_(n,8.4,9.48)*Math.max(1.05*r,.88*g_(n,9,12))}let r=t.x<0?`makers`:`history`,i=Qh(r,t),a=Math.abs(Zh(r,t)),o=g_(i,14.23,15.55)*(1-g_(i,eg.end-.25,eg.end+.32))*(1-g_(a,2.23,3.05)),s=g_(i,eg.end-.41,eg.end)*(1-g_(i,ng[r].end,ng[r].end+.5))*(1-g_(a,2.92,4.1));return Math.max(o*1.15*g_(a,.49,1.61),.84*g_(n,14.95,17.7)*(1-o)*(1-s))}function w_(e,t,n,r=!1){let i=Math.hypot(t.x,t.z),a=r?1:g_(i,8.65,21);if(e===`gallery`){let e=t.x<0?`makers`:`history`,n=Math.max(Math.abs(Zh(e,t))-ng[e].half,Qh(e,t)-ng[e].end);a=g_(Math.min(i-ep,n),0,9)}return K.lerp(n?3.55:1.96,n?13:7.15,a)}function T_(e,t,n){e.x+=t,e.z+=n;let r=Math.hypot(e.x,e.z);if(r<Em.radius+.24){if(e.z>6.64&&Math.abs(e.x)<1.66)return e.x=h_(e.x,-1.46,1.46),e.z<7.35?`hall`:`terrace`;if(e.x>5.91&&e.z>4.62&&e.z<5.77)return e.z=h_(e.z,4.78,5.61),e.x<6.47?`hall`:`terrace`}let i=Em.radius+.24;return r<i&&(e.x*=i/r,e.z*=i/r),`terrace`}function E_(e,t,n,r){let i=Math.hypot(e,t);if(i<2.21+n)return!1;if(i<15.7&&r<5.55)for(let r of rp){let i=e-r.centre.x,a=t-r.centre.z;if(Math.abs(i*r.tangent.x+a*r.tangent.z)<r.width/2+n&&Math.abs(i*r.normal.x+a*r.normal.z+.09)<.27+n)return!1}if(Math.abs(e)<4+n&&t>Q.entry-.17-n&&t<Q.entry+.36+n&&Math.abs(e)>Q.half-.14-n)return!1;if(i>bh.radius-n&&i<bh.radius+.72+n){let r=Math.atan2(e,t),i=Math.round(r/y_);if(!yh((i+16)%16)&&Math.abs(r-i*y_)*bh.radius>bh.width*.5-n)return!1}if(i>eg.front-.5){b_.set(e,0,t);let r=e<0?`makers`:`history`,i=Qh(r,b_),a=Math.abs(Zh(r,b_)),o=ng[r];if(Math.abs(i-eg.front)<.36+n&&a>eg.width*.5-.03-n&&a<3.48+n)return!1;if(i>eg.end-n&&i<o.end+n&&a<o.half+n)return i<eg.end+.27?a<eg.width/2-.12-n:a<o.walk+.54-n&&i<o.end-1.29-n}return!0}function D_(e,t,n,r){let i=e.x+t,a=e.z+n;if(Math.abs(e.x)<1.14&&e.z<=Q.entry+.06&&a>13.65){let t=1.03-.4*g_(a,14,15.53);if(n>0&&(e.z>14.2||Math.abs(i)<1.04)&&(i=h_(i,-t,t)),n>0&&a>=Q.entry-.055)return e.set(i,e.y,a),zp(e,e),!0}return e.z>=Q.entry+.67&&Math.abs(i)<4.31&&n<0&&(a=Math.max(a,Q.entry+.67)),E_(i,e.z,.31,r)&&(e.x=i),E_(e.x,a,.31,r)&&(e.z=a),!1}function O_(e,t,n,r,i,a,o=!1){if(o&&e===`terrace`)return t.x+=r*Math.sin(n)+i*Math.cos(n),t.z+=-r*Math.cos(n)+i*Math.sin(n),{room:e,yaw:n};let s=Math.max(1,Math.ceil(Math.hypot(r,i)/.085));for(let o=0;o<s;o++){let o=(r*Math.sin(n)+i*Math.cos(n))/s,c=(-r*Math.cos(n)+i*Math.sin(n))/s;e===`hall`&&t.z+c>7.35&&(e=`terrace`),e===`terrace`?e=T_(t,o,c):e===`gallery`?D_(t,o,c,a)&&(e=`hall`,n+=Math.PI/2):{room:e,yaw:n}=Mg(e,t,n,r/s,i/s)}return{room:e,yaw:n}}var k_=.46,{clamp:A_,lerp:j_,smoothstep:M_}=K,N_=new J(0,1,0),P_=Math.PI/2,F_=new J,I_=1.76,L_=.78;function R_(e,t,n,r){if(e===`pavilion`){let e=Hp.front-n,i=Math.max(Hp.half-t,4.02-n),a=Math.hypot(t,n);return j_(j_(Em.height-.1,Wp,M_(Math.min(e,i),.16,.16+r*.52)),j_(3.7-M_(Math.abs(Math.atan2(t,n)-.3),.52,.83),v_,M_(a,13.4,21)),M_(a,9.18,10.8))}let i=Math.max(Q.entry-.17-n,Math.abs(t)-3.83,n-Q.entry-.59),a=(Math.abs(t)+n)*Math.SQRT1_2,o=Math.max(eg.front-.39-a,Math.abs(Math.abs(t)-n)*Math.SQRT1_2-4.43,a-43.6),s=j_(Wp,$f,M_(i,.03,.03+r)),c=j_(4.13,$f,M_(o,.03,.03+r));return Math.min(s,c)}function z_(e,t,n,r,i){let a=R_(e,n,r,i);if(e===`gallery`&&!x_(t))return a;let o=e===`gallery`?Q.plane+Q.entry-r:n,s=e===`gallery`?n:r-Q.z,c=Math.max(Math.abs(o-(Q.track-.4))-.44,Math.abs(s)-.85,0);return Math.min(a,3.32+1.33*c*c)}function B_(e,t){return z_(e,t,t.x,t.z,3.05)-1.14}function V_(e,t){if(Math.abs(e)<I_&&t>-5.07)return!0;if(e>0&&e<=Q.plane){let n=j_(L_,1.12,M_(e,Q.track,Q.plane-.14));if(Math.abs(t-Q.z)<n)return!0}let n=Math.hypot(e,t),r=Math.atan2(e,t);if(Math.abs(n-Em.radius)<.11){let e=(2*Math.PI-2*Em.door)/Em.panels,t=Em.door+(Cm.firstBay+.5)*e;return Math.abs(r-t)<e*.5-.02}return n>Em.radius||e>=1.75&&t>4.47&&t<6.02}function H_(e,t,n,r,i){return r>3.5&&r>R_(e,t,n,.16)-.16?!1:e===`pavilion`?t>Q.plane&&Math.abs(n-Q.z)<1.12||V_(t,n):i&&n>Q.entry&&Math.abs(t)<4?Math.abs(t)<1.16&&V_(Q.entry+Q.plane-n,t+Q.z):!i&&n>Q.entry-.17&&n<Q.entry+.34&&Math.abs(t)<1.44?!1:E_(t,n,.12,r)}function U_(e,t,n,r,i,a=0){let o=x_(t),s=e===`gallery`,c=s?Q.plane+Q.entry-t.z:t.x,l=s?r:-n;if((s?o:t.x<4.1&&Math.abs(t.z-Q.z)<Q.half)&&c>I_&&l*i>c-I_){let e=(c-I_)/l,a=s?t.x+e*n:t.z-Q.z+e*r,o=M_(Math.abs(a),.36000000000000004,L_);i=j_(i,e,o*M_(c,I_,Q.track))}let u=Math.ceil(i/.075);for(let s=1;s<=u;s++){let c=i*s/u;if(H_(e,t.x+n*c,t.z+r*c,a,o))continue;let l=i*(s-1)/u;for(let i=0;i<7;i++){let i=(l+c)*.5;H_(e,t.x+n*i,t.z+r*i,a,o)?l=i:c=i}return l}return i}var W_=(e,t,n,r)=>Math.abs(t-e)<1e-4?t:t+(e-t)*Math.exp(-n*r),G_=e=>Math.atan2(Math.sin(e),Math.cos(e));function K_(e,t){let n=t===`gallery`?2:0,r=t===`gallery`?Q.entry-e.position.z:Q.plane-e.position.x,i=e.matrixWorld.elements,a=e.projectionMatrix.elements,o=-i[8+n],s=Math.abs(i[n]/a[0])+Math.abs(i[4+n]/a[5]),c=Math.abs(o)-s;if(c<=0)return r<0;let l=e.near*o+Math.sign(o)*(e.near*s+.004);if(Math.abs(r)<Math.abs(l)){let n=t===`gallery`?e.position.x:e.position.z-Q.z,i=e.position.y-(t===`gallery`?0:Sp),o=Math.min(Q.half-Math.abs(n),i,Wp-i);if(Math.abs(r)/c*Math.hypot(1,1/a[0],1/a[5])>=o)return r<0}return r<l}function q_(e){let t=e.clone(),n=new J,r=new J,i={heading:0,speed:0,bank:0,gaze:0,lift:0},a,o=`pavilion`,s=0,c=0,l=!1,u=0,d=2.86,f=d,p=1/0,m=0,h=!1,g=0,_=!1,v=new J;function y(y,b,x,{enabled:S,reduced:C,greet:w,meeting:T,opening:E}){t.copy(y,!1),o=b;let D=T??y.position,O=b===`pavilion`?Sp:0,k=S,A=Math.hypot(D.x,D.z);l=b===`pavilion`&&!T&&s>0&&(l&&A<20||A>=20&&i.lift>=13&&s>=13);let j=l?v_-1.14:B_(b,D),M=l?13:C_(b,D),N=a===void 0,P=+!!k,ee=h;if(_=!1,m=N||C?P:W_(m,P,7,x),T&&(m=A_((18.5-y.position.z)/(18.5-D.z),0,1)),!k&&(m<.01||b===`pavilion`&&D.length()>11.4)&&(m=0),g=0,h=!1,m>0){y.getWorldDirection(F_);let e=Math.atan2(F_.x,-F_.z),o=Math.asin(A_(F_.y,-1,1)),S=-Math.sin(e),A=Math.cos(e);if(N||!ee&&k)n.copy(D),i.heading=u=G_((w?0:Math.PI)-e),i.speed=i.bank=i.gaze=0,i.lift=A_(s,M,j),c=0,p=1/0;else if(b!==a){(b===`gallery`?Lp:zp)(n,n);let e=b===`gallery`?P_:-P_;u+=e,i.heading+=e}let P=D.x-n.x,F=D.z-n.z,I=x>0?Math.hypot(P,F)/x:0;I>.016&&(u=Math.atan2(P,F));let L=G_(u+(E?.greeting??0)*3.03-i.heading),te=G_(Math.PI-e-i.heading),ne=C?0:A_(te,-.46,.46)*(1-M_(Math.abs(te),1.4,2.7)),re=C?0:A_(I/2.8,0,1),ie=A_(s,M,j);if(_=Math.abs(L)+Math.abs(i.gaze-ne)+Math.abs(i.speed-re)+Math.abs(i.bank)+Math.abs(i.lift-ie)+Math.abs(c)>5e-4,i.heading=G_(C?u:W_(i.heading,i.heading+L,11,x)),i.speed=C?0:W_(i.speed,re,re>i.speed?8:5,x),i.bank=C?0:W_(i.bank,A_(L*1.4,-1,1)*re,7,x),i.gaze=C?0:W_(i.gaze,ne,6,x),C||Math.abs(i.lift-ie)+Math.abs(c)<5e-4)i.lift=ie,c=0;else{let e=A_(i.lift-ie,-.94,.94),t=6.4,n=Math.exp(-6.4*x),r=c+t*e,a=i.lift-e+(e+r*x)*n;c=a>j?0:(c-t*r*x)*n,i.lift=A_(a,M,j)}r.set(D.x,O,D.z),f=C?d:W_(f,d,10,x);let ae=y.aspect<.85,R=ae?72:62,z=M_(f,1.06,2.5),oe=Math.atan(j_(.117,ae?.355:.386,z)*Math.tan(K.degToRad(R*.5))),se=.32564+i.lift,ce=b===`pavilion`?M_(Math.hypot(D.x,D.z),15,36):0,le=.052+.26*M_(i.lift,.25,6.8)+.07*ce,ue=A_(oe+le-o,-1.17,1.39),de=(l?v_:R_(b,D.x,D.z,.16))-.18,fe=Math.min(f*(1-.304*(E?.close??0)),(de-se)/Math.max(.001,Math.sin(ue))),pe=fe*Math.cos(ue),me=A_(se+fe*Math.sin(ue),.24,de),he=l?pe:U_(b,D,S,A,pe,se);p=C?he:Math.min(he,W_(p,he,8,x));let ge=1-M_(p/Math.cos(ue),.25,1.28),_e=M_(m,0,1),ve=D.x+S*p,ye=D.z+A*p,be=l?de:z_(b,D,ve,ye,1.12)-.18,xe=A_(j_(me,Math.min(de,Math.max(me,1.14+i.lift)),ge),l?13:.24,be),Se=oe-Math.atan2(xe-se,Math.max(.025,p)),Ce=j_(ue>0?Se:o-le,Se-.155,ge);t.position.x+=S*p*_e,t.position.y=j_(y.position.y,O+xe,_e),t.position.z+=A*p*_e,t.rotation.set(j_(o,Ce,_e),-e,0,`YXZ`),t.fov=j_(y.fov,R+15*ge,_e),t.updateProjectionMatrix(),h=!!T||_e>(k?.17:.25),b===`pavilion`?v.copy(D):zp(D,v),(!l&&b===`pavilion`&&D.x<4.1||b===`gallery`&&x_(D))&&(g=Fp(v.x,v.z))}else p=1/0;l&&!k&&(t.position.y=O+i.lift+.34),_||=ee!==h,a=b,n.copy(D),t.updateMatrixWorld();let F=b===`gallery`?x_(D)&&Math.abs(t.position.x)<1.3:!l&&D.x<4.1&&Math.abs(t.position.z-Q.z)<1.3;if(F&&K_(t,b)&&(o=b===`gallery`?`pavilion`:`gallery`),e.copy(t,!1),o!==b&&((o===`gallery`?Lp:zp)(t.position,e.position),e.rotateOnWorldAxis(N_,o===`gallery`?P_:-P_)),F){let t=o===`gallery`?`z`:`x`,n=o===`gallery`?Q.entry:Q.plane;Math.abs(e.position[t]-n)<.001&&(e.position[t]=n-.001),e.updateMatrixWorld()}}return{lens:t,pose:i,ground:r,update:y,get above(){return l},land(){s=0,l=!1},arrive(){s=1.12},changeHeight(e){let t=1.12,n=l?v_-1.14:B_(a??`pavilion`,r),i=Math.min(s,n)/t;s=A_((e>0?Math.floor(i+1e-5)+1:Math.ceil(i-1e-5)-1)*t,l&&Math.hypot(r.x,r.z)<20?13:0,n)},dolly(e){d=A_(d*Math.exp(e*.0012),1.06,4.25)},get space(){return o},get room(){return a},get visible(){return h},get changed(){return _},get open(){return g}}}function J_(){let e=`imabari.look.`;function t(t){try{return localStorage.getItem(e+t)===`1`?-1:1}catch{return 1}}let n={horizontal:t(`horizontal`),vertical:t(`vertical`)};return{get horizontal(){return n.horizontal},get vertical(){return n.vertical},set(t,r){n[t]=r?-1:1;try{localStorage.setItem(e+t,r?`1`:`0`)}catch{}}}}function Y_(e,t,n){let r=!1,i=!1,a=!1,o=0,s=0,c=-1/0,l=()=>document.pointerLockElement===e;function u(t){a!==t&&(a=t,o=s=0,document.body.toggleAttribute(`data-mouselook`,t),e.style.cursor=t?`none`:``,t||(c=performance.now()),n())}function d(){r=!1,i=!1,l()&&document.exitPointerLock(),u(!1)}function f(){r&&!l()&&(r=!1,i=!0,u(!0))}function p(){if(!(a||r)){r=!0;try{if(!e.requestPointerLock){f();return}e.requestPointerLock()?.catch(f)}catch{f()}}}return document.addEventListener(`pointerlockchange`,()=>{l()&&!r&&!a?document.exitPointerLock():(r=!1,i=!1,u(l()))}),document.addEventListener(`pointerlockerror`,f),document.addEventListener(`mousemove`,e=>{if(a){if(i){let t=(e,t)=>Math.max(0,1-(t-e)/32)**2-Math.max(0,1-e/32)**2;o=t(e.clientX,innerWidth),s=t(e.clientY,innerHeight)}Math.abs(e.movementX)<innerWidth*.9&&Math.abs(e.movementY)<innerHeight*.9&&t(e.movementX,e.movementY)}}),document.addEventListener(`mouseleave`,()=>{o=s=0}),window.addEventListener(`blur`,d),document.addEventListener(`visibilitychange`,()=>{document.hidden&&d()}),{capture:p,release:d,get active(){return a},get fallback(){return i},update(e){i&&(o||s)&&t(620*e*o,446*e*s)},escape(){return!a&&!r&&performance.now()-c>280?!1:(d(),!0)}}}var X_=J,Z_=Ot,Q_=new Y,$_=new X_(0,1,0);function e1(e,t){let n=t===`gallery`?Lp:zp;return{eye:n(e.eye),target:n(e.target),fov:e.fov}}function t1(e,t,n){let r=[],i=new X_,a=new Z_,o=new Z_,s=n,c=40,l=1,u=0,d;function f(){let f=r[0];u=0,s=n,i.copy(e.position),l=i.distanceTo(t),a.copy(e.quaternion),c=e.fov,d=f.room===n?f.pose:e1(f.pose,n),o.setFromRotationMatrix(Q_.lookAt(d.eye,d.target,$_))}function p(p){for(;r.length;){let m=r[0],h=Math.min(p,m.seconds-u);u+=h,p-=h;let g=m.seconds?K.smoothstep(u/m.seconds,0,1):1;m.followAisle?sp(i,d.eye,g,e.position):e.position.lerpVectors(i,d.eye,g),e.quaternion.slerpQuaternions(a,o,g);let _=K.lerp(l,d.eye.distanceTo(d.target),g);if(t.set(0,0,-_).applyQuaternion(e.quaternion).add(e.position),e.fov=K.lerp(c,d.fov,g),m.room!==s&&(s===`gallery`?Q.entry-e.position.z:Q.plane-e.position.x)<=e.near+.004){let r=m.room===`gallery`?Lp:zp;r(e.position,e.position),r(t,t),e.lookAt(t),n=m.room}if(e.updateProjectionMatrix(),g<1||(n=m.room,r.shift(),r.length&&f(),!p))return}}return{get space(){return n},get active(){return r.length>0},clear(){r.length=0},to(e,t,n=`pavilion`,i=!1){r.push({pose:e,seconds:t,room:n,followAisle:i}),r.length===1&&f()},jump(i,a=`pavilion`){r.length=0,e.position.copy(i.eye),t.copy(i.target),e.fov=i.fov,e.updateProjectionMatrix(),e.lookAt(t),n=a},update:p}}var n1=[`orb`,`fold`,`door`,`hall`,`terrace`,`gallery`],r1={en:[`Orb`,`Terry`,`Entrance`,`Passage`,`Lookout`,`Gallery`],ja:[`球体`,`パイル`,`入口`,`回廊`,`展望台`,`展示室`]},i1={bear:`M5 8a3.4 3.4 0 1 1 4.8-3.3q2.2-.5 4.4 0A3.4 3.4 0 1 1 19 8C25 22-1 22 5 8ZM9 10v1m6-1v1m-4 2h2l-1 .7z`,lift:`M12 20V4m-6 6 6-6 6 6`,descend:`M12 4v16m-6-6 6 6 6-6`,drop:`M12 2C9 7 5 10 5 14a7 7 0 0014 0c0-4-4-7-7-12ZM9 15q.4 2 2 2.5`,list:`M8 6H21M8 12H21M8 18H21M3 6H4M3 12H4M3 18H4`,left:`M15 5l-7 7 7 7`,right:`M9 5l7 7-7 7`,enter:`M4 12h16m-7-7 7 7-7 7`,leave:`M20 12H4m7-7-7 7 7 7`,close:`M6 6l12 12M18 6 6 18`,zoom:`M16 16l5 5M5 5a7.6 7.6 0 1 0 .1-.1M7 10.3h6.6M10.3 7v6.6`,smaller:`M16 16l5 5M5 5a7.6 7.6 0 1 0 .1-.1M7 10.3h6.6`,works:`M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z`,origin:`M20 11a8 8 0 1 1-2.45-4.71L20 9m0-5v5h-5`,pause:`M9 6v12m6-12v12`,play:`M7 5v14l11-7z`,pages:`M12 6c-3-2-6-2-10-1v13q6-1.5 10 1 4-2.5 10-1V5q-6-1.5-10 1v13`};function a1(e){let t=`http://www.w3.org/2000/svg`,n=document.createElementNS(t,`svg`),r=document.createElementNS(t,`path`);return n.setAttribute(`viewBox`,`0 0 24 24`),n.setAttribute(`aria-hidden`,`true`),r.setAttribute(`d`,i1[e]),n.append(r),n}function o1(e,t,n,r){let i=document.createElement(e);return i.className=t,r&&(i.textContent=r),n.appendChild(i),i}function s1(e,t){document.getElementById(`fps`)?.remove(),document.title=`Imabari Towel Japan · Digital Art Gallery`;let n=e.get(`lang`),r=n===`en`||n===`ja`?n:navigator.language.startsWith(`ja`)?`ja`:`en`,i=(e,t)=>r===`en`?e:t,a=e.get(`ui`)!==`0`,o=document.createElement(`div`);o.className=`imabari-guide`,a&&document.body.append(o);let s=o1(`nav`,`orb-views`,o),c=o1(`aside`,`work-label`,o);c.id=`imabari-story`,c.hidden=!0;let l=o1(`button`,`destination`,o);l.hidden=!0,l.type=`button`;let u=o1(`div`,`places`,o);u.hidden=!0;let d=o1(`div`,`sight`,o),f=o1(`span`,`look-hint`,d),p=o1(`span`,`aimed`,d),m=o1(`span`,`paused-hint`,d);m.setAttribute(`role`,`status`);let h=o1(`div`,`look-prompt`,o),g=o1(`div`,`water-dial`,o);g.hidden=!0;let _=o1(`span`,`water-time`,g),v=o1(`span`,`water-phase`,g),y=o1(`small`,`water-example`,g),b=null,x,S=!1,C=o1(`span`,`visually-hidden`,o);C.setAttribute(`role`,`status`);function w(e,t,n,r,i,a=!0){let o=o1(`button`,t,e);return o.type=`button`,o.setAttribute(`aria-label`,n),o.title=n,i&&o.append(a1(i)),a&&o1(`span`,``,o,n),o.onclick=r,o}let T=o1(`div`,`language-switch`,o);T.setAttribute(`role`,`group`);let E=w(T,`language-en`,`EN`,()=>ee(`en`));E.lang=`en`,E.title=`English`,E.setAttribute(`aria-label`,E.title);let D=w(T,`language-ja`,`日本語`,()=>ee(`ja`));D.lang=`ja`;let O=o1(`div`,`perspective`,o),k=w(O,`bear-view`,``,t.viewpoint,`bear`,!1);k.setAttribute(`aria-keyshortcuts`,`V`);let A=w(O,`bear-lift`,``,()=>t.lift(1),`lift`,!1),j=w(O,`bear-lift`,``,()=>t.lift(-1),`descend`,!1);A.setAttribute(`aria-keyshortcuts`,`F`),j.setAttribute(`aria-keyshortcuts`,`Q`);let M,N,P;function ee(e){if(e===r)return;let t=!u.hidden;r=e,N=void 0,ie(M),t&&L(!0)}function F(e){let t=r===`en`?`ja`:`en`;w(e,`lang`,i(`日本語`,`EN`),()=>ee(t)).lang=t}function I(e,n){n1.forEach((i,a)=>{w(e,`place-`+i,r1[r][a],()=>t.visit(i)).setAttribute(`aria-pressed`,String(n===i))})}function L(e){u.hidden=!e,e&&u.querySelector(`.catalogue-items button,.place-list button`)?.focus({preventScroll:!0}),P?.setAttribute(`aria-expanded`,String(e))}document.addEventListener(`pointerdown`,e=>{!u.hidden&&e.target instanceof Node&&!u.contains(e.target)&&!s.contains(e.target)&&!T.contains(e.target)&&L(!1)}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&!u.hidden&&(L(!1),P?.focus(),e.stopImmediatePropagation())});function te(e){let{section:n,basin:a}=M,o=Wh[n],s=a?ch:o[e];c.replaceChildren();let l=o1(`div`,`label-heading`,c),u=e=>String(e).padStart(2,`0`);o1(`span`,`edition`,l,a?i(`Water study`,`吸水実験`):Rh[n][r]+`   `+u(e+1)+` / `+u(o.length)),F(l),w(l,`close-notes`,i(`Close story`,`閉じる`),t.story,`close`,!1);let d=o1(`div`,`label-copy`,c);d.tabIndex=0;let f=o1(`h1`,``,d,s.title[r]);if(f.id=`label-title`,c.setAttribute(`aria-labelledby`,f.id),a)o1(`small`,`medium`,d,i(`Illustrative animation`,`イメージ映像`));else if(n===`art`){let t=Xf[e].media;o1(`small`,`medium`,d,`credit`in t?t.credit:i(`Digital study in motion`,`デジタル作品習作`))}else n===`makers`?(o1(`h3`,``,d,Hh[e].product[r]),o1(`small`,`medium`,d,Hh[e].photo?.credit??i(`Illustrative textile study`,`展示用のイメージ`))):o1(`small`,`medium`,d,Uh[e].year+(e===0?i(` · Weaving study`,` ・ パイルの模型`):``));o1(`p`,``,d,s.description[r]),o1(`hr`,``,d),o1(`h2`,``,d,s.subject[r]),o1(`p`,``,d,s.story[r]);function p(e,t){let n=o1(`a`,``,d,t+` ↗`);n.href=e,n.target=`_blank`,n.rel=`noreferrer`}if(!a&&n===`history`&&Uh[e].id===`london`&&w(d,`try-water`,i(`Try the water study`,`吸水実験を見る`),t.water,`drop`),a)p(s.source,i(`Association standard`,`認定基準`)),p(`https://www.imabaritowel.jp/lab`,i(`Imabari Towel LAB`,`今治タオルLAB`));else{p(s.source,i(`Source`,`出典`)+` · `+new URL(s.source).hostname.replace(/^www[.]/,``));let t=o[e].reference;t&&p(t,i(`Further reading`,`参考資料`)),n===`makers`&&p(zh,i(`Exhibition catalogue`,`展示商品一覧`))}}function ne(e){if(!a||!M.basin)return;let t=e.phase;if(x?.elapsed!==e.elapsed&&(_.textContent=e.elapsed.toFixed(2)+` s`),!x||x.phase!==t||g.lang!==r){let e={ready:i(`One square centimetre`,`1センチ角の布`),falling:i(`Falling`,`落下`),absorbing:i(`Absorbing water`,`吸水中`),sinking:i(`Sinking begins`,`沈み始め`),settled:i(`Time to first sink`,`沈み始めるまで`)};v.textContent=e[t],g.lang=r;let n=s.querySelector(`button.release`),a=t===`ready`?i(`Release cloth`,`布を落とす`):i(`Replay`,`もう一度`);n&&(n.textContent=a,n.setAttribute(`aria-label`,a),n.setAttribute(`title`,a)),(t===`sinking`||t===`absorbing`)&&(C.textContent=e[t]+` `+_.textContent)}x=e}function re(e){u.classList.add(`catalogue`);let n=o1(`div`,`catalogue-heading`,u);o1(`span`,``,n,e===`history`?i(`Brand history`,`今治タオルの歴史`):Rh[e][r]),F(n),w(n,`dismiss-list`,i(`Close`,`閉じる`),()=>L(!1),`close`,!1);let a=o1(`div`,`catalogue-items`,u);Wh[e].forEach((n,i)=>{let o=w(a,`item-`+n.id,n.title[r],()=>t.select(i)),s=o1(`small`,``,o,e===`history`?Uh[i].year:String(i+1).padStart(2,`0`));o.prepend(s),e===`makers`&&o1(`em`,``,o,Hh[i].product[r]),o.append(a1(`right`))})}function ie(e){let n=M;M=e;let{view:l,section:d,basin:f,index:p,reading:_,paused:b,zoom:N,travelling:ee,bear:F}=e,ne=Wh[d];if(!a)return;if(n&&(n.view!==l||n.section!==d||n.basin!==f||n.bear!==F||n.sky!==e.sky||n.index!==p||n.reading!==_||document.documentElement.lang!==r)){let t=new URL(location.href);F?t.searchParams.delete(`view`):t.searchParams.set(`view`,`first`),t.searchParams.set(`cam`,f?`water`:e.sky&&l===`terrace`?`sky`:l),!f&&l===`gallery`&&d!==`art`?t.searchParams.set(`wing`,d):t.searchParams.delete(`wing`),p>=0?t.searchParams.set(`work`,ne[p].id):t.searchParams.delete(`work`),_?t.searchParams.set(`story`,`1`):t.searchParams.delete(`story`),o.lang!==r&&t.searchParams.set(`lang`,r),history.replaceState(history.state,``,t)}let ie=document.activeElement,ae=ie?.matches(`:focus-visible`),R=ie instanceof HTMLButtonElement&&o.contains(ie)?ie.className:``;if(o.dataset.room=l===`gallery`&&!f?d:l,O.hidden=f||p>=0||![`gallery`,`hall`,`terrace`].includes(l),m.hidden=!b,m.textContent=b?i(`Motion paused · P to resume`,`一時停止中　Pで再生`):``,k.disabled=ee,k.title=F?i(`First person (V)`,`一人称視点（V）`):i(`Bear view (V)`,`クマ視点（V）`),k.setAttribute(`aria-label`,i(`Third person`,`三人称視点`)),k.setAttribute(`aria-pressed`,String(F)),A.hidden=j.hidden=!F||ee,A.title=i(`Fly one level higher (F)`,`一段上昇（F）`),j.title=i(`Fly one level lower (Q)`,`一段下降（Q）`),j.setAttribute(`aria-label`,j.title),A.setAttribute(`aria-label`,A.title),h.textContent=e.sky&&F?i(`WASD to fly  ·  Click to look around  ·  F to rise  ·  Q to descend`,`WASDで飛ぶ　クリックで視点操作　Fで上昇　Qで下降`):F?i(`Click to look around  ·  WASD to move  ·  Tap F to rise · Q to descend  ·  V for first person`,`クリックで視点操作　WASDで移動　Fで上昇　Qで下降　Vで視点切替`):i(`Click to look around  ·  WASD to move  ·  Esc for cursor`,`クリックで視点操作　WASDで移動　Escで解除`),h.hidden=S||ee||f||p>=0||![`gallery`,`hall`,`terrace`].includes(l),T.hidden=_,T.setAttribute(`aria-label`,i(`Language`,`言語`)),E.setAttribute(`aria-pressed`,String(r===`en`)),D.setAttribute(`aria-pressed`,String(r===`ja`)),o.lang=r,document.documentElement.lang!==r&&(document.documentElement.lang=r),s.replaceChildren(),u.replaceChildren(),P=void 0,u.hidden=!0,u.classList.remove(`catalogue`),g.hidden=!f||_,y.textContent=i(`Illustration  ·  5 second limit`,`イメージ  ・  基準は5秒以内`),s.setAttribute(`aria-label`,i(`Gallery controls`,`ギャラリーの操作`)),s.dataset.mode=_?`reading`:f?`water`:p>=0?`work`:l===`gallery`?`gallery`:`journey`,s.dataset.moving=String(ee),c.hidden=!_,_?(n?.index!==p||n?.section!==d||n.basin!==f||n.reading!==_||c.dataset.lang!==r)&&(te(p),c.dataset.lang=r):c.replaceChildren(),f)_||w(s,`overview`,i(`Back to room`,`展示室に戻る`),t.back,`close`,!1),w(s,`release`,i(`Release cloth`,`布を落とす`),t.release).setAttribute(`aria-describedby`,`study-phase`),v.id=`study-phase`,w(s,`notes`,_?i(`Close story`,`解説を閉じる`):i(`About the test`,`吸水性の検査`),t.story,`pages`).setAttribute(`aria-expanded`,String(_)),x=void 0;else if(p>=0){let e=ne[p].title[r];_||w(s,`overview`,i(`Back to room`,`展示室に戻る`),t.back,`close`,!1),w(s,`prev`,i(`Previous`,`前へ`),()=>t.step(-1),`left`,!1);let a=w(s,`notes`,_?i(`Close story`,`解説を閉じる`):i(`Read story`,`解説を読む`),t.story);a.prepend(document.createTextNode(e)),a.setAttribute(`aria-label`,e+` · `+a.title),a.setAttribute(`aria-controls`,c.id),a.setAttribute(`aria-expanded`,String(_)),w(s,`next`,i(`Next`,`次へ`),()=>t.step(1),`right`,!1),_||w(s,`magnify`,N>1?i(`Zoom out`,`縮小`):i(`Zoom in`,`拡大`),t.magnify,N>1?`smaller`:`zoom`,!1),n?.index!==p&&(C.textContent=e)}else if(e.sky){let e=l===`gallery`;P=w(s,`choose-sky`,i(`Places`,`移動`),()=>L(!!u.hidden),`works`,!1),P.setAttribute(`aria-expanded`,`false`),I(u,l),w(s,`fly-home`,e?i(`Return to gallery`,`展示室に戻る`):i(`Fly to entrance`,`入口へ飛ぶ`),()=>t.visit(e?`gallery`:`hall`),`enter`).setAttribute(`aria-keyshortcuts`,`Enter`)}else if(l===`gallery`){let e=d===`art`;w(s,`leave`,e?i(`Passage`,`回廊`):i(`Art gallery`,`作品展示室`),()=>e?t.visit(`hall`):t.room(`art`),`leave`,!1);for(let e of Gh){let n=e===d,a=w(s,n?`browse`:`to-`+e,Rh[e][r],()=>n?t.select(0):t.room(e));a.setAttribute(`aria-pressed`,String(n)),n&&(a.title=i(`View first exhibit`,`最初の展示を見る`))}P=w(s,`catalog`,i(`List of exhibits`,`展示一覧`),()=>L(!!u.hidden),`list`,!1),P.setAttribute(`aria-expanded`,`false`),re(d),w(s,`to-water`,i(`Five seconds`,`五秒のあいだ`),t.water,`drop`,!1)}else P=w(s,`choose`,i(`Places`,`移動`),()=>L(!!u.hidden),`works`),P.setAttribute(`aria-expanded`,`false`),I(u,l),I(o1(`div`,`place-list`,s),l);let z=w(s,`toggle`,b?i(`Play motion`,`再生`):i(`Pause motion`,`一時停止`),t.pause,b?`play`:`pause`,!1);if(z.setAttribute(`aria-keyshortcuts`,`P`),z.title+=` (P)`,R&&ae){let e=o.querySelector(`button.${R}`);e?.offsetWidth?e.focus({preventScroll:!0}):s.querySelector(`button`)?.focus({preventScroll:!0})}}return{show:ie,updateTimer:ne,revealing(e){a&&o.hasAttribute(`data-arriving`)!==e&&o.toggleAttribute(`data-arriving`,e)},captured(e,t){a&&(e&&(S=!0),h.hidden=!0,b=null,p.hidden=!0,f.textContent=t?i(`Move to an edge to turn  ·  Esc for cursor`,`画面の端で旋回　Escで解除`):M.bear?i(`WASD to move  ·  Tap F to rise · Q to descend  ·  V for first person  ·  Esc for cursor`,`WASDで移動　Fで上昇　Qで下降　Vで視点切替　Escで解除`):i(`WASD to move  ·  Click to interact  ·  Esc for cursor`,`WASDで移動　クリックで選択　Escで解除`))},aim(e){if(!a||b===e)return;if(b=e,p.hidden=e===null,e===null){p.textContent=``;return}let t=typeof e==`object`?Wh[e.section][e.index].title[r]:e===`water`?ch.title[r]:e===`art`||e===`makers`||e===`history`?Rh[e][r]:r1[r][n1.indexOf(e)];p.textContent=`E   `+t},frame(e){return!a||!e?{x:1,y:1}:innerWidth>=812||innerWidth>=591&&innerWidth>=innerHeight?{x:1-Math.min(434,innerWidth*.371)/innerWidth,y:1}:{x:1,y:.48}},landmark(e,n,r){if(!a||(l.hidden=!r||e.z>=1||e.z<0||Math.abs(e.x)>.85||Math.abs(e.y)>.72,l.hidden))return;if(n!==N){l.replaceChildren();let e=n?i(`Passage`,`回廊`):i(`Gallery`,`展示室`);l.setAttribute(`aria-label`,n?i(`Return to the passage`,`回廊へ戻る`):i(`Enter gallery`,`展示室に入る`)),l.append(document.createTextNode(e),a1(`enter`)),l.onclick=()=>t.visit(n?`hall`:`gallery`),N=n}l.style.left=(e.x+1)*50+`%`;let o=Math.abs(e.x)*innerWidth<innerHeight*.54+110,s=(1-e.y)*50;l.style.top=(M.bear&&o?Math.min(34,s):s+(Math.abs(e.x)<.23?14:0))+`%`},hideMarker(){l.hidden=!0}}}var c1=K.clamp,l1=J,u1={orb:{eye:new l1(9,4.4,39),target:new l1(.6,0,0),fov:40},fold:{eye:new l1(-6.66,1.27,14.41),target:new l1(-4.1,1.05,10.47),fov:40},door:{eye:new l1(-1.52,-.41,19.56),target:new l1(-1.39,-.48,6),fov:37},terrace:Tm(Cm.bearing),hall:{eye:new l1(.06,-.86,5.55),target:new l1(0,-.37,-5.3),fov:65}},d1=matchMedia(`(prefers-reduced-motion: reduce)`).matches,f1=new l1(2.04,-.75,Q.z),p1=new l1(0,1.46,Q.entry),m1={eye:new l1(.19,-.86,Q.z),target:new l1(6,-.49,Q.z),fov:66},h1={eye:new l1(.19,-.86,Q.z),target:new l1(-5,-.67,Q.z),fov:66},g1={eye:new l1(6.39,-.88,Cm.pathZ),target:new l1(12.5,-.87,7.31),fov:67},_1={eye:new l1(.06,-.86,Cm.pathZ),target:new l1(6,-.87,Cm.pathZ),fov:66};function v1(e,t,n,r,i,a){let o=e.clone(),s=q_(e),c=J_(),l=n.get(`view`)!==`first`,u,d=new n_(o,t);d.enablePan=!1,d.enableDamping=!0,d.minDistance=21,d.maxDistance=125,d.minPolarAngle=.72,d.maxPolarAngle=1.68,d.autoRotateSpeed=.24;let f=d.target,p=t1(o,f,`pavilion`),m=n.get(`cam`),h=(n.get(`cam`)===`sky`||!m&&l)&&!n.has(`time`),g=Yd(),_=h&&l&&!d1?g(0,1/0):void 0,v=m===`makers`||m===`history`?m:n.get(`wing`),y=v===`makers`||v===`history`?v:`art`,b=m===`water`,x=h?`terrace`:m===`water`||m===`makers`||m===`history`?`gallery`:m===`portal`?`hall`:n1.includes(m)?m:`orb`;x!==`gallery`&&(y=`art`);let S=d1||n.has(`time`),C=x===`gallery`&&!b?Wh[y].findIndex(e=>e.id===n.get(`work`)):-1,w=(C>=0||b)&&n.get(`story`)===`1`,T=null,E=0,D=0,O=0,k,A=!1,j=1,M=new Set,N=new q,P=new q,ee=new q,F=new Ec,I={...Ap},L=!1,te=!1,ne=Cm.bearing,re=0,ie=0,ae=0,R=u1.hall.eye.z,z=0,oe=0,se=0,ce=!1,le=new l1,ue=new l1,de=new l1,fe=s1(n,{visit:Oe,viewpoint:Se,lift:xe,select:V,step:Ne,back:Ve,story:ze,room:De,water:Fe,release:Ie,pause:_e,magnify(){Be(j>1.05?1:1.75)}});function pe(){ce=!0,ue.copy(o.position),le.subVectors(f,ue).normalize(),z=Math.atan2(le.x,-le.z),oe=Math.asin(le.y)}let me=Y_(t,(e,t)=>{p.active||b||C>=0||!Ag(x)||(z+=c.horizontal*e*.00212,oe=c1(oe-c.vertical*t*.00212,-1.47,1.47))},()=>{M.clear(),L=!1,me.active&&(pe(),document.activeElement instanceof HTMLElement&&document.activeElement.blur()),fe.captured(me.active,me.fallback)}),he=e=>{if(e!==`art`)return ag(e,o.aspect);let t=ip(o.aspect);return l&&(t.eye.z=11.97),t},ge=e=>{if(e===`gallery`)return C<0?he(y):je();let t=u1[e];if(e===`orb`)return{...t,target:o.aspect<.85?new l1(1.8,0,0):t.target,eye:t.eye.clone().multiplyScalar(Math.max(1,1.17/o.aspect))};if(e===`terrace`)return Tm(Cm.bearing,l?o.aspect<.85?-1.08:-1.01:0,o.aspect<.85);if(e===`hall`)return{...t,fov:o.aspect<.85?76:t.fov};if(e===`fold`&&o.aspect<1.25){let e=Math.min(1,o.aspect/.46),t=K.radToDeg(2*Math.atan(Math.tan(K.degToRad(25))/e));return{eye:new l1(-2.64,1.4,15.95),target:new l1(-4.38,1,10.97),fov:t}}return e===`door`?{...t,eye:new l1(-1.52,-.41,Math.max(19.56,8+10.12/o.aspect))}:t};function _e(){S=!S,ye()}function ve(){if(!be())return!1;if(x===`gallery`)return!S_(`gallery`,ue);let e=Math.atan2(ue.x,ue.z);return x===`terrace`&&(s.above||!S_(`pavilion`,ue)||e<.36||e>1.54)}function ye(){fe.show({view:x,section:y,basin:b,index:C,reading:w,paused:S,zoom:j,bear:l,sky:ve(),travelling:p.active||!!k})}function be(){return Ag(x)&&!b&&C<0}function xe(e){l&&be()&&!p.active&&!k&&s.changeHeight(e)}function Se(){!be()||p.active||k||(_=void 0,l=!l,Ce(),ce=!0)}function Ce(){d.enabled=x===`orb`,ue.copy(o.position),ce=me.active||l&&be()||ve(),ae=ue.x,R=ue.z,le.subVectors(f,ue).normalize(),z=Math.atan2(le.x,-le.z),oe=Math.asin(le.y),re=x===`hall`?z:0,ye()}function we(e=!1){e||(_=void 0),u=void 0,L=!1,M.clear(),p.clear(),j=1,d.enabled&&(d.autoRotate=!1,d.enableDamping=!1,d.update(),d.enableDamping=!0),d.enabled=!1}function Te(e,t,n=!1){p.to(e,t,`gallery`,n)}function Ee(e,t){let n=rg(o.position),r=rg(e.eye);if(n===r)Te(e,t,!n);else{if(n){let e=cg(n,!1);if(o.position.distanceTo(e.eye)>11){let t=ag(n,o.aspect);t.target.copy(e.eye),Te(t,c1(.64+t.eye.distanceTo(o.position)*.105,1.08,2.48))}Te(e,1.43)}if(r){let t=cg(r,!0);Te(t,1.42,!0),e.eye.distanceTo(t.eye)>11&&Te(ag(r,o.aspect),1.56),Te(e,1.56)}else Te(e,1.64,!0)}}function De(e){if(k)return;if(x!==`gallery`||p.space!==`gallery`||b||ve()){Oe(`gallery`,e);return}we(),y=e,C=-1,w=!1;let t=he(y);d1?(p.jump(t,`gallery`),Ce()):(Ee(t,1.52),ye())}function Oe(e,t=`art`){if(k)return;let n=ve(),r=o.position,i=p.space===`gallery`,a=Ag(e),c=n&&!i&&a&&!s.above&&r.z>=7.3&&r.z<100&&Math.abs(r.x)<Math.max(1.54,(r.z-11)*.68);if(n&&!c){p.clear(),M.clear(),a||me.release(),Pe(()=>{we(),x=e,s.land(),y=x===`gallery`?t:`art`,p.jump(ge(e),x===`gallery`?`gallery`:`pavilion`),Ce()});return}b&&(k=void 0,O=0,Le()),y=e===`gallery`?t:`art`,a||me.release(),(!a||n)&&s.land();let d=x,f=p.active;if(we(c),C=-1,w=!1,ne=Cm.bearing,re=0,x=e,d1){p.jump(ge(e),e===`gallery`?`gallery`:`pavilion`),Ce();return}let m=!c&&!i&&(d===`terrace`&&!f||o.position.x>4.1&&o.position.z>2&&o.position.z<7.5),h=c||i||m||!i&&Math.abs(o.position.x)<3.8&&o.position.z<7.9&&o.position.z>-6.8;if(l&&a&&!h&&(u=e===`terrace`?_1.eye:u1.hall.eye),c){if(r.z>17&&p.to({eye:new l1(.05,-.86,14.2),target:new l1(0,-.74,5.7),fov:65},c1((r.z-14.2)*.072,.9,4.6)),p.to(ge(`hall`),c1((Math.min(r.z,17)-5.55)*.24,.71,2.22)),e===`hall`){ye();return}}else if(i&&e!==`gallery`){let e=new l1(0,Qf.eye,12.65);(r.z<14||rg(r))&&Ee({eye:e,target:new l1(0,1.61,19),fov:64},c1(.84+r.distanceTo(e)*.084,1,2.63)),p.to(h1,1.84,`pavilion`)}else if(m)p.to({...g1,target:new l1(.1,-.82,Cm.pathZ)},.98),p.to({..._1,target:new l1(-2.2,-.76,3.22)},1.28);else if(!i&&!h&&e!==`orb`&&r.z<17.8&&r.length()>17){let e=Math.atan2(r.x,r.z),t=Math.ceil(Math.abs(e)/1.12);for(let n=1;n<=t;n++){let r=e*(1-n/t);p.to({...u1.orb,eye:new l1(Math.sin(r)*36,4.4,Math.cos(r)*36)},.74)}}h!==a&&d!==`door`&&e!==`door`&&p.to(u1.door,1.18),e===`terrace`&&(p.to(_1,1.07),p.to(g1,1.32)),e===`gallery`?(i||(h||p.to(ge(`hall`),1.26),(!h||m||r.x<.45||Math.abs(r.z-Q.z)>.63)&&p.to(m1,h&&!m?c1(.67+r.distanceTo(m1.eye)*.104,.56,1.59):1.65)),i?Ee(he(y),1.26):(Te(he(`art`),2.18),y!==`art`&&(Te(cg(y,!0),1.45,!0),Te(he(y),1.56)))):p.to(ge(e),1.22),ye()}let ke={eye:new l1,target:new l1,fov:60},B=0,Ae=0;function je(){let{x:e,y:t}=fe.frame(w),n=o.aspect*e/t;if(b){let e=dh(n,E,D);return e.fov=K.radToDeg(2*Math.atan(Math.tan(K.degToRad(e.fov*.5))/t)),e}return y===`art`?ap(C,n,j*t):sg(y,C,n,j*t)}function Me(e){e.eye.copy(o.position),e.target.copy(f),e.fov=o.fov}function V(e){if(k||x!==`gallery`||b||p.space!==`gallery`||e<0||e>=Wh[y].length)return;let t=ve();if(me.release(),C<0){if(p.active){let e=he(y);ke.eye.copy(e.eye),ke.target.copy(e.target),ke.fov=e.fov}else Me(ke)}we(),C=e;let n=je();t?Pe(()=>p.jump(n,`gallery`)):d1?p.jump(n,`gallery`):Ee(n,c1(.7+o.position.distanceTo(n.eye)*.067,.79,1.92)),ye()}function Ne(e){let t=Wh[y].length;V(C<0?e>0?0:t-1:(C+e+t)%t)}let H={...he(y),section:y,index:-1,reading:!1,paused:S};function Pe(e){k||(d1?e():(k={at:0,switchScene:e},ye()))}function Fe(){b||k||(me.release(),x===`gallery`&&p.space===`gallery`&&!p.active?(Me(H),Object.assign(H,{section:y,index:C,reading:w,paused:S})):Object.assign(H,ip(o.aspect),{section:`art`,index:-1,reading:!1,paused:S}),we(),Pe(()=>{b=!0,x=`gallery`,w=!1,C=-1,T=null,E=D=0,p.jump(je(),`gallery`),ye()}))}function Ie(){b&&(T=0,S=!1,w?ze():ye())}function Le(){we(),b=!1,T=null,{section:y,index:C,reading:w,paused:S}=H,p.jump(C<0?H:je(),`gallery`),Ce()}function Re(){let e=je();p.clear(),d1?p.jump(e,`gallery`):Te(e,.39,!b&&y===`art`),ye()}function ze(){C<0&&!b||(w=!w,j=1,Re())}function Be(e){C<0||w||(j=c1(e,1,2.8),Re())}function Ve(){w?ze():b?Pe(Le):C>=0?(C=-1,we(),d1?(p.jump(ke,`gallery`),Ce()):(Ee(ke,1.35),ye())):x===`gallery`&&y!==`art`?De(`art`):x===`gallery`||x===`terrace`?Oe(`hall`):x!==`orb`&&Oe(`orb`)}function He(){if(o.aspect=e.aspect,o.updateProjectionMatrix(),A&&be()&&!p.active&&ce)return;let t=x===`gallery`?`gallery`:`pavilion`;if(C>=0||b){let e=he(y);A||(ke.eye.copy(e.eye),ke.target.copy(e.target)),ke.fov=e.fov,p.jump(je(),t)}else A&&x===`gallery`&&p.space===`gallery`&&!p.active?(o.fov=he(y).fov,o.updateProjectionMatrix()):p.jump(ge(x),t);Ce()}if(h){let e=Math.max(46,29.4/o.aspect);p.jump({eye:new l1(0,-.86,e),target:new l1(0,.18,0),fov:62}),s.arrive(),Ce()}else m===`portal`?(p.jump({eye:new l1(.96,-.86,Q.z),target:m1.target,fov:68}),Ce()):He();A=!0,addEventListener(`resize`,He),addEventListener(`keydown`,e=>{e.altKey||e.ctrlKey||e.metaKey||e.repeat||k||(e.key===`Escape`?me.escape()||Ve():(e.key===`Enter`||e.key===` `)&&e.target instanceof HTMLElement&&e.target.closest(`button,a`)||(e.key>=`1`&&e.key<=String(n1.length)?Oe(n1[Number(e.key)-1]):e.code===`KeyF`||e.code===`KeyQ`?xe(e.code===`KeyF`?1:-1):e.code===`KeyV`?Se():e.key===`7`?Fe():e.key===`8`||e.key===`9`?De(e.key===`8`?`makers`:`history`):e.key===` `&&be()?(e.preventDefault(),xe(1)):e.code===`KeyP`||e.key===` `?(e.preventDefault(),_e()):b?((e.key===`Enter`||e.code===`KeyE`)&&Ie(),e.code===`KeyI`&&ze()):C>=0?(e.key===`ArrowRight`&&Ne(1),e.key===`ArrowLeft`&&Ne(-1),(e.key===`Enter`||e.key===`i`)&&ze(),(e.key===`+`||e.key===`=`)&&Be(j+.25),e.key===`-`&&Be(j-.25)):e.key===`Enter`&&ve()&&!p.active?x===`gallery`?De(`art`):Oe(`hall`):(e.code===`KeyE`||e.key===`Enter`)&&me.active?W():e.key===`Enter`?x===`hall`?Oe(`gallery`):x===`gallery`?Ne(1):x===`door`&&Oe(`hall`):M.add(e.code)))}),addEventListener(`keyup`,e=>M.delete(e.code)),addEventListener(`blur`,()=>{M.clear(),L=!1});function Ue(e,t){if(!Ag(x))return;let n=ve(),r=l||n?O_(x,ue,z,e,t,s.pose.lift,s.above):Mg(x,ue,z,e,t);z=r.yaw;let i=r.room===`gallery`&&S_(`gallery`,ue)?rg(ue)??`art`:`art`,a=i!==y;y=i,r.room===x?(a||ve()!==n)&&ye():(x=r.room,o.position.copy(ue),le.set(Math.sin(z)*Math.cos(oe),Math.sin(oe),-Math.cos(z)*Math.cos(oe)),f.copy(ue).addScaledVector(le,6),p.jump({eye:ue,target:f,fov:o.fov},x===`gallery`?`gallery`:`pavilion`),ye())}function We(e){if((ce||x===`gallery`)&&Ag(x)){let t=Math.ceil(Math.abs(e)/.12);for(let n=0;n<t;n++)Ue(e/t,0)}else if(x===`terrace`&&(ne=c1(ne+e*.078,Cm.start,Cm.end)),x===`hall`){if(re>1.12&&Math.abs(R-Q.z)<1.19&&e>0){Oe(`gallery`);return}R=c1(R-e,-4.6,7.35)}}t.addEventListener(`wheel`,e=>{b||k||(C>=0?Be(j*Math.exp(-e.deltaY*.002)):!p.active&&l&&be()?s.dolly(e.deltaY*(e.deltaMode===1?16:1)):p.active||We(c1(e.deltaY*.009,-2.1,2.1)))},{passive:!0});let Ge=new Hr(new l1(0,1,0),0),Ke=new Hr(Ge.normal,-Sp-.025),U=new l1,qe=(e,t)=>{ee.set(e/innerWidth*2-1,1-t/innerHeight*2),F.setFromCamera(ee,s.lens)},Je=new l1;function Ye(){return l?(Je.copy(s.ground),Je.y+=s.pose.lift+.34,Je):o.position}function Xe(){if(p.active||C>=0||b||k||ve())return null;qe(innerWidth/2,innerHeight/2);let e=F.ray,t=Ye();if(x===`gallery`)return a().hit(F,t);let n=x===`terrace`;if(!n&&e.direction.x>.04||n&&e.direction.x<-.15){let r=((n?6.47:Q.track)-e.origin.x)/e.direction.x;if(r<0||(e.at(r,U),U.y<-2.35||U.y>2.56||!jg(t,U)))return null;if(n)return U.z>4.05&&U.z<6.14?`hall`:null;if(Math.abs(U.z-Q.z)<1.34)return`gallery`;if(U.z>4.29&&U.z<6.01)return`terrace`}return null}function W(e=Xe()){e&&!k&&(typeof e==`object`?e.section===y?V(e.index):De(e.section):e===`water`?Fe():e===`art`||e===`makers`||e===`history`?De(e):Oe(e))}function G(e){let t={eye:e,target:f.clone().sub(o.position).add(e),fov:o.fov};d1?(p.jump(t),Ce()):(p.to(t,c1(ue.distanceTo(e)*.36,.32,3.3)),ye())}function Ze(e){if(b){w?ze():Ie();return}if(C>=0){w?ze():Be(j>1.05?1:1.75);return}qe(P.x,P.y);let t=F.ray;if(ve())e?me.capture():x===`gallery`?De(`art`):Oe(`hall`);else{if(x===`gallery`){let e=a().hit(F);if(e){W(e);return}}if(e&&Ag(x))me.capture();else if(x===`door`)Oe(`hall`);else if(x===`terrace`&&ce){if(t.direction.x<-.05&&t.origin.x>2.35&&(t.at((2.35-t.origin.x)/t.direction.x,U),U.z>4.05&&U.z<6.14&&U.y>-2.35)){Oe(`hall`);return}if(t.intersectPlane(Ke,U)){let e=Math.atan2(ue.x,ue.z),t=c1(Math.atan2(U.x,U.z),Math.max(.42,e-.42),Math.min(1.49,e+.42)),n=c1(Math.hypot(U.x,U.z),8.4,9.34);G(new l1(Math.sin(t)*n,ue.y,Math.cos(t)*n))}}else if(x===`hall`){if(t.direction.x>.05&&t.origin.x<2.1){if(t.at((2.1-t.origin.x)/t.direction.x,U),U.y>-2.35&&Math.abs(U.z-Q.z)<1.67){Oe(`gallery`);return}if(U.y>-2.35&&U.z>4.02&&U.z<6.25){Oe(`terrace`);return}}if(t.intersectPlane(Ke,U)&&Math.abs(U.x)<1.62){if(ce){G(new l1(c1(U.x,-1.46,1.46),ue.y,c1(U.z,-4.6,7.35)));return}ae=c1(U.x,-1.46,1.46),R=c1(U.z,-4.6,7.35)}}else if(x===`gallery`&&t.intersectPlane(Ge,U)){if(Math.hypot(U.x,U.z)<4.05)return;let e=U.clone().setY(Qf.eye);if(y===`art`)op(e);else if(rg(e)!==y){De(`art`);return}else ig(e,ue.x,ue.z);let t={eye:e,target:f.clone().sub(o.position).add(e),fov:o.fov};d1?(p.jump(t,`gallery`),Ce()):Ee(t,c1(e.distanceTo(ue)*.2,.36,2))}}}t.addEventListener(`mousedown`,e=>{me.active&&e.button===0&&W()}),t.addEventListener(`pointerdown`,e=>{me.active||e.button!==0||!e.isPrimary||p.active||k||x===`orb`||(t.setPointerCapture(e.pointerId),L=!0,te=!1,N.set(e.clientX,e.clientY),P.copy(N),be()&&!ce&&pe(),ie=z,se=oe)}),t.addEventListener(`pointermove`,e=>{if(!e.isPrimary||me.active)return;if(!L){let n=x===`door`||C>=0||b;!p.active&&x===`gallery`&&C<0&&!b&&!ve()&&(qe(e.clientX,e.clientY),n=!!a().hit(F)),t.style.cursor=n?`pointer`:Ag(x)?`crosshair`:x===`orb`?`grab`:``;return}let n=e.clientX-N.x,r=e.clientY-N.y;Math.hypot(n,r)>7&&(te=!0),b?(E-=c.horizontal*(e.clientX-P.x)*.006,D=c1(D+c.vertical*(e.clientY-P.y)*.003,-.26,.642),p.jump(je(),`gallery`)):(x===`gallery`||ce)&&C<0&&(z=ie+c.horizontal*(n/innerWidth)*(l?3.86:2.44),oe=c1(se-c.vertical*(r/innerHeight)*1.48,-1.13,1.32)),P.set(e.clientX,e.clientY)}),t.addEventListener(`pointerup`,e=>{e.isPrimary&&L&&(L=!1,P.set(e.clientX,e.clientY),!te&&!p.active?Ze(e.pointerType===`mouse`):C>=0&&!w&&Math.abs(e.clientX-N.x)>62&&Ne(e.clientX>N.x?-1:1))}),t.addEventListener(`lostpointercapture`,()=>L=!1);let Qe=(e,t)=>Number(M.has(e)||!!t&&M.has(t));function $e(e){let t=d1?1:1-Math.exp(-e*10),n=Qe(`KeyW`,`ArrowUp`)-Qe(`KeyS`,`ArrowDown`),r=Qe(`KeyD`,`ArrowRight`)-Qe(`KeyA`,`ArrowLeft`);if(ce&&Ag(x)&&C<0){me.update(e),z+=(Qe(`ArrowRight`)-Qe(`ArrowLeft`))*e*1.41;let t=Qe(`KeyD`)-Qe(`KeyA`),r=Qe(`ShiftLeft`,`ShiftRight`),i=(l||ve()?w_(p.space,ue,!!r,s.above):r?4.7:2.66)*e/Math.max(1,Math.hypot(n,t));(n||t)&&Ue(n*i,t*i),o.position.copy(ue),f.set(Math.sin(z)*Math.cos(oe),Math.sin(oe),-Math.cos(z)*Math.cos(oe)).multiplyScalar(6).add(ue),o.lookAt(f)}else if(x===`orb`)d.autoRotate=!S,d.update(e);else if(x===`terrace`){ne=c1(ne+n*e*.22,Cm.start,Cm.end),re=c1(re-r*e*.68,-.85,.86);let i=Tm(ne,re,o.aspect<.85);o.position.lerp(i.eye,t),f.lerp(i.target,t),o.lookAt(f)}else if(x===`hall`){if(Math.abs(R-Q.z)<1.09&&(r>0&&ae>1.02||n>0&&re>1.01)){Oe(`gallery`);return}if(r>0&&ae>1.11&&R>4.54&&R<5.87){Oe(`terrace`);return}R=c1(R-n*e*1.91,-4.6,7.35),ae=c1(ae+r*e*1.48,-1.46,1.46),o.position.x+=(ae-o.position.x)*t,o.position.z+=(R-o.position.z)*t;let i=K.smoothstep(-o.position.z,2.1,4.6)*Math.max(0,Math.cos(re));f.set(o.position.x+Math.sin(re)*6,-.59-1.86*i,o.position.z-Math.cos(re)*6),o.lookAt(f)}else if(x===`gallery`&&C<0){z+=(Qe(`ArrowRight`)-Qe(`ArrowLeft`))*e*1.19;let r=Qe(`KeyD`)-Qe(`KeyA`),i=e*2.68/Math.max(1,Math.hypot(r,n));if((n||r)&&(Ue(n*i,r*i),x!==`gallery`)){ce=!0;return}o.position.lerp(ue,t),le.set(Math.sin(z)*Math.cos(oe),Math.sin(oe),-Math.cos(z)*Math.cos(oe)),f.copy(o.position).addScaledVector(le,6),o.lookAt(f)}}function et(e,t){if(k){let t=k.at;k.at+=e/.82,t<.5&&k.at>=.5&&k.switchScene(),O=K.smoothstep(1-Math.abs(k.at*2-1),.07,.89),k.at>=1&&(k=void 0,O=0,Ce())}else p.active?(p.update(e),p.active||Ce()):b||$e(e);if(b&&(T!==null&&!S&&(T=Math.min(T+e,oh+ih)),fe.updateTimer(sh(T))),w||B||Ae){let t=fe.frame(w),n=d1?1:1-Math.exp(-e*14);B+=(1-t.x-B)*n,Ae+=(1-t.y-Ae)*n,Math.abs(B)+Math.abs(Ae)<2e-4?(B=Ae=0,o.clearViewOffset()):o.setViewOffset(innerWidth,innerHeight,innerWidth*B*.5,innerHeight*Ae*.5,innerWidth,innerHeight)}if(u&&(o.position.z<=u.z||!p.active)&&(u=void 0),_){let{x:n,z:r}=o.position,i=p.active||Math.hypot(n-s.ground.x,r-s.ground.z)>1e-4&&s.visible;_=g(t&&!S?e:0,Math.hypot(n,r),i),_.seconds===6.2&&(_=void 0)}if(fe.revealing(!!_&&_.seconds<2.1&&!S),s.update(o,p.space,e,{opening:_,enabled:l&&be(),reduced:d1||!!k,greet:!!u||x===`hall`&&Math.abs(o.position.z-Q.z)>1.6,meeting:u}),me.active&&fe.aim(Xe()),!me.active&&!p.active&&!ve()&&!b&&!k&&y===`art`&&(x===`hall`||x===`gallery`&&C<0)){let e=x===`gallery`,t=e?p1:f1;de.copy(t).project(s.lens);let n=jg(Ye(),t)&&(e?o.position.z<Q.entry-.24:o.position.x<Q.track-.4);fe.landmark(de,e,n)}else fe.hideMarker();let n=0;if(L&&(x===`fold`||x===`door`||x===`hall`)){qe(P.x,P.y);let t=F.intersectObjects(x===`hall`?i:[r],!1)[0];if(t){let r=I.pressure<.01?1:1-Math.exp(-e*16);I.x+=(t.point.x-I.x)*r,I.y+=(t.point.y-I.y)*r,I.z+=(t.point.z-I.z)*r,n=x===`hall`?.17:.65}}!L&&x===`hall`&&Math.abs(o.position.x)<1.75&&!p.active&&Math.abs(o.position.x)>1.02&&(I.x=Math.sign(o.position.x)*2.02,I.y=o.position.y-.25,I.z=o.position.z,n=.15*K.smoothstep(Math.abs(o.position.x),1.02,1.44)),I.pressure+=(n-I.pressure)*(1-Math.exp(-e*(n?9:4))),I.pressure<1e-4&&(I.pressure=0)}return{update:et,touch:I,releaseLook:me.release,get basin(){return b},get wash(){return O},get sample(){return sh(T)},follower:s,directions:c,missingBear(){l=!1,_=void 0,u=void 0,ye()},get opening(){return _},get flyby(){return x===`terrace`&&!s.above&&!u?o.position:void 0},get wantsBear(){return l&&s.visible},get space(){return s.space},get inPassage(){return e.position.y<4&&Math.abs(e.position.x)<3.75&&Math.abs(e.position.z-Q.z)<3.38},get paused(){return S},get focus(){return x===`fold`&&!p.active?o.aspect<1.25?5.25:3.92:0}}}var y1=new J(-.86,.68,.46).normalize();function b1(e=96){let t=Kf(503),n=new Float32Array(e**3);for(let r=0;r<5;r++){let i=6<<r,a=Float32Array.from({length:i**3},()=>(t()-.5)*.53**r),o=t=>Math.floor(t*i/e),s=t=>{let n=t*i/e-o(t);return n*n*(3-2*n)};for(let t=0;t<e;t++){let r=o(t)*i*i,c=(o(t)+1)%i*i*i,l=s(t);for(let u=0;u<e;u++){let d=o(u)*i,f=(o(u)+1)%i*i,p=s(u);for(let m=0;m<e;m++){let h=o(m),g=(h+1)%i,_=s(m),v=e=>a[e+h]*(1-_)+a[e+g]*_;n[(t*e+u)*e+m]+=(v(r+d)*(1-p)+v(r+f)*p)*(1-l)+(v(c+d)*(1-p)+v(c+f)*p)*l}}}}return Uint8Array.from(n,e=>K.clamp(128+e*198,0,255))}var x1=`
varying vec2 screen;
void main(){ screen = uv; gl_Position = vec4(position.xy, 0., 1.); }
`,S1=`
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

vec3 drift() { return vec3(clock*.54, 0., clock*.08); }
float density(vec3 p, float lod) {
  vec3 q = (p-drift()) * vec3(.016,.018,.016);
  float f = textureLod(field, q, lod).r
          + .43 * (textureLod(field, q.yzx*3.83 + clock*.0009, lod+1.94).r - .5);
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
  float ice = textureLod(field,cirrus+clock*.0007,0.).r + .28 * textureLod(field,cirrus*3.,0.).r;
  sky = mix(sky,vec3(.92,.948,.98),.39*smoothstep(.64,1.26,ice));
  vec3 light = vec3(0.);
  float trans = 1.;
  veil = vec4(0.);
  float front = max(0.,length(eye)-5.);

  // Project the wind's moving origin onto this ray. A step now visits the
  // same piece of cloud as the eye advances instead of sliding the sample
  // pattern through the noise. Each band doubles its spacing and footprint.
  float phase = dot(eye-drift(), ray);
  float stride = STEP_SCALE;
  float lod = log2(stride * float(textureSize(field,0).x) * .009);
  float start = 1.;
  float end = 19.;
  float boundary = (floor((phase+start)/stride)+1.)*stride - phase;
  for (int i=0; i<STEPS; i++) {
    // Integrate only the fraction of a cell inside this band. New samples
    // enter with zero weight as the camera crosses a boundary.
    float stop = min(boundary,end);
    float ds = stop-start;
    float t = boundary-.5*stride;
    vec3 p = eye + ray*t;
    if ((p.y > 15. && ray.y > 0.) || p.y < -35. || trans < .012 || start >= 175.) break;
    float d = density(p,lod);
    if (d > .001) {
      float tau = density(p+sun*1.5,lod)*1.5 + density(p+sun*4.5,lod)*3. + density(p+sun*9.,lod)*5.;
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
    start = stop;
    if (start >= end) {
      stride *= 2.;
      lod += 1.;
      end = end<20. ? 51. : end<52. ? 107. : 175.;
      boundary = (floor((phase+start)/stride)+1.)*stride - phase;
    } else boundary += stride;
  }
  gl_FragColor = vec4(light + trans * sky, 1.);
}
`,C1=_p+`
uniform sampler2D sky, veilMap, subject, depthMap;
uniform vec2 pixel;
uniform float focus,wash;
uniform bool room;
${Qd}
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
  // The veil is integrated up to the orb. An avatar immediately in
  // front of the lens is on the near side of that cloud bank.
  nearCloud *= smoothstep(4.4,10.,1./mix(20.,.004,z));
  vec3 c = texture2D(sky,screen).rgb * (1.-model.a) + nearCloud.rgb * model.a + model.rgb * (1.-nearCloud.a);
  c=scatter(c,screen,z);
  gl_FragColor = vec4(mix(c,vec3(.896,.929,.942),wash),1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb += (fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5) / 255.;
}
`;function w1(e,t,n,i){let a=t?64:96,o=new Zt(b1(a),a,a,a);o.format=A,o.generateMipmaps=!0,o.minFilter=d,o.magFilter=l,o.wrapS=o.wrapT=o.wrapR=r,o.needsUpdate=!0;let s=new Yt(1,1,{count:2,depthBuffer:!1}),c=new Yt(1,1,{samples:t?0:4,colorSpace:Le});c.depthTexture=new la(1,1);let u=$d(n,c.depthTexture),f={value:0},p={value:0},m={value:!1},h={value:null},g={value:!1},_=new q,v=new Y,y=new J,b={value:0},x=new Po(2,2),S=new X(x,new Yo({vertexShader:x1,fragmentShader:S1,depthTest:!1,depthWrite:!1,defines:{STEPS:t?33:62,STEP_SCALE:t?`2.0`:`1.0`},uniforms:{field:{value:o},sun:{value:y1},clock:b,viewToWorld:{value:v},eye:{value:y}}})),C=new X(x,new Yo({vertexShader:x1,fragmentShader:C1,depthTest:!1,depthWrite:!1,uniforms:{...u.uniforms,pixel:{value:_},depthMap:{value:c.depthTexture},focus:f,room:m,wash:p,air:h,hasAir:g,sky:{value:s.textures[0]},veilMap:{value:s.textures[1]},subject:{value:c.texture}}})),w=Df(x,x1,i),T=sf(x,x1,c.depthTexture,u.uniforms),E,D=0;return S.frustumCulled=C.frustumCulled=!1,{trackGallery:u.trackGallery,trackActor:u.trackActor,sampleCamera(e){return E=e,T.sample(e,i.aa)},reset(){u.reset(),T.reset()},resize(n,r){w.resize(n,r,e.domElement.width>n||e.domElement.height>r),T.resize(n,r),c.setSize(n,r),u.resize(n,r),_.set(1/n,1/r);let i=t?.42:.64;s.setSize(Math.ceil(n*i),Math.ceil(r*i))},panorama(){let n=t?1024:1792,i=new Yt(n,n/2,{depthBuffer:!1,wrapS:r,generateMipmaps:!0,minFilter:d}),a=new Yo({vertexShader:x1,fragmentShader:S1,defines:{...S.material.defines,PANORAMA:1},uniforms:{field:{value:o},sun:{value:y1},clock:{value:3},eye:{value:new J(0,-1,0)}}}),s=e.getRenderTarget(),c=new X(x,a);return c.frustumCulled=!1,e.setRenderTarget(i),e.render(c,new tc),e.setRenderTarget(s),a.dispose(),i.texture},render(t,n,r,a,o=0,l=!1,d=0,_){p.value=d,m.value=l,f.value=o,n.updateMatrixWorld(),y.copy(n.position),v.extractRotation(n.matrixWorld).multiply(n.projectionMatrixInverse),b.value=r,l||(e.setRenderTarget(s),e.render(S,n)),e.setRenderTarget(c),e.render(t,n),h.value=_?.integrate(e,n,c)??null,g.value=!!h.value;let x=u.render(e,E,a,t,l,i.enabled?df(i.shutter):0,i.aa===`temporal`);e.setRenderTarget(T.frame),e.render(C,n);let O=T.resolve(e,n,x&&d===0&&D===0);D=d,w.finish(e,O,n,r)}}}var T1=`modulepreload`,E1=function(e,t){return new URL(e,t).href},D1={},O1={},k1=function(e){return e.pathname.endsWith(`.css`)},A1=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},j1=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=E1(t,n);let r=s(t),i=k1(r);return A1(D1,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?O1[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:T1,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete O1[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(O1[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},M1=new URLSearchParams(location.search),N1=M1.get(`tier`)===`low`||!M1.has(`tier`)&&matchMedia(`(pointer: coarse)`).matches,P1=new Ud({alpha:!0,powerPreference:`high-performance`});P1.shadowMap.enabled=!0,P1.shadowMap.type=1,document.body.appendChild(P1.domElement);var F1=new Fn,I1=new Xs(40,innerWidth/innerHeight,.05,250),L1=wf(M1),R1=0,z1=()=>{R1=L1.aa===`temporal`?nf.length:2},B1=()=>{e0.reset(),z1()},V1=new q,H1=()=>{z1(),I1.aspect=innerWidth/innerHeight,I1.updateProjectionMatrix();let e=Wd(new q(innerWidth,innerHeight).multiplyScalar(devicePixelRatio),N1,2);P1.setSize(e.x,e.y,!1);let{x:t,y:n}=Gd(P1,N1,V1);P1.domElement.style.cssText=`width:100%;height:100%;display:block;touch-action:none`,e0.resize(t,n)},U1=new rc(0xfff0da,1.91);U1.position.copy(y1).multiplyScalar(36),U1.castShadow=!0,U1.shadow.mapSize.setScalar(N1?1024:2048),Object.assign(U1.shadow.camera,{left:-16,right:16,top:16,bottom:-16,far:65}),U1.shadow.normalBias=.032,U1.shadow.bias=-3e-4,U1.shadow.radius=4,F1.add(U1,new Rs(0xe1edff,0xcad6e5,1.56));var W1=rm(),G1=Np(`wrap`,N1),K1=Hf(G1.geometry),q1=new En;F1.add(q1);var J1=cm(W1,`wrap`,N1,K1)(F1,G1.geometry,q1),Y1=Wf(G1.geometry,K1);F1.add(Y1.mesh);var X1=dm(G1.geometry,N1,W1,{kind:`wrap`,pattern:K1});F1.add(X1.mesh),X1.lining&&q1.add(X1.lining);var Z1=Pp(G1.geometry),Q1=cm(W1,`binding`,N1)(F1,Z1.geometry),$1=rh(F1,W1,N1,K.clamp(Number(M1.get(`light`)??1)||0,0,1.5)),e0=w1(P1,N1,[J1,Q1,Y1.mesh,...$1.curtains],L1);H1(),addEventListener(`resize`,H1);var t0,n0,r0,i0=()=>n0??=e0.panorama();$1.updateReflection(G1.geometry,i0(),y1);function a0(){return t0||(t0=Gg(W1,i0(),N1),e0.trackGallery(t0.movingSurface,t0.scene)),t0}var o0=v1(I1,P1.domElement,M1,J1,$1.curtains,a0),s0=o0.opening?Xd():void 0;s0&&F1.add(s0.mesh);var c0=!1,l0,u0=K.clamp(Number(M1.get(`wind`)??1)||0,0,2);Af(M1,L1,o0.directions,o0.releaseLook,B1,()=>V1.x+` × `+V1.y);var d0=new Y,f0=new Y,p0={...Ap};ks.onLoad=B1,P1.domElement.addEventListener(`webglcontextrestored`,B1);var m0=uf();document.addEventListener(`visibilitychange`,()=>{m0.reset(),B1()});var h0=Number(M1.get(`time`)),g0=Number.isFinite(h0)?h0:0;P1.setAnimationLoop(e=>{if(document.hidden)return;let t=m0.tick(e);if(t===null)return;o0.update(t,!!l0),o0.wantsBear&&!l0&&!c0&&(c0=!0,j1(async()=>{let{visitor:e}=await import(`./bear-DW_zaf0I.js`);return{visitor:e}},[],import.meta.url).then(({visitor:e})=>e(W1,N1,$1.lighting,e0.trackActor)).then(e=>{l0=e,B1()}).catch(e=>{console.warn(`Could not load the gallery bear`,e),c0=!1,o0.missingBear()})),o0.paused||(g0+=t);let n=u0*(.77+.44*(.5+.5*Math.sin(.49*g0+.42*Math.sin(g0*.28)))**4);I1.updateMatrixWorld();let{x:r,y:i,z:a,pressure:o}=o0.touch,s=o>0?Math.abs(o-p0.pressure)>1e-4||Math.hypot(r-p0.x,i-p0.y,a-p0.z)>1e-4:p0.pressure>0;if(!o0.paused||s||o0.follower.changed||o0.wash>0||!I1.matrixWorld.equals(d0)||!I1.projectionMatrix.equals(f0))Object.assign(p0,o0.touch),d0.copy(I1.matrixWorld),f0.copy(I1.projectionMatrix),z1();else if(R1>0)R1--;else return;let c=o0.follower,l=o0.opening;s0&&(l&&l.seconds<2.5?s0.update(l.seconds,c.ground,c.pose.lift):(s0.dispose(),s0=void 0)),l0?.(c,g0,F1,a0,l?l.scale:1);let u=e0.sampleCamera(I1);if(o0.basin){let e=r0??=vh(W1,i0(),N1);e.prepare(P1,u,g0,o0.sample),e0.render(e.scene,u,g0,t,5.13,!0,o0.wash);return}if(o0.space===`gallery`){let e=a0();e.gate.render(P1,u,e=>($1.update(g0,n,Ap,e,o0.follower.open),F1)),e.prepare(P1,u,g0,n),e0.render(e.scene,u,g0,t,0,!0,o0.wash,e.volume);return}let d=l?.seconds;G1.update(g0,n,o0.touch,{landing:d,flyby:o0.flyby}),Z1.update(),$1.updateReflection(G1.geometry,i0(),y1),Y1.update(g0,n);let f=u.position.length(),p=f<12.7&&Math.hypot(u.position.x,u.position.z)>6&&u.position.y<5;d===void 0&&(p||f<39&&f>9)?X1.update(u,p?10:20):X1.mesh.visible=!1,q1.visible=p&&X1.mesh.visible,f<9.7&&(X1.mesh.visible=!1),$1.update(g0,n,o0.touch,u,o0.follower.open),o0.inPassage&&$1.gate.render(P1,u,e=>{let t=a0();return t.prepare(P1,e,g0,n),t},o0.follower.open),e0.render(F1,u,g0,t,o0.focus,!1,o0.wash)});export{Po as $,$i as A,Y as B,Fr as C,je as D,Ae as E,Re as F,a as G,Xr as H,As as I,s as J,o as K,ic as L,l as M,d as N,Ji as O,u as P,Xs as Q,Wr as R,Ni as S,os as T,Qo as U,X as V,Zo as W,Tn as X,ys as Y,tc as Z,rc as _,Cs as _t,Q as a,xs as at,sc as b,mp as c,Yo as ct,Xn as d,Er as dt,ec as et,yr as f,Qs as ft,It as g,J as gt,Nn as h,q as ht,Xp as i,Ot as it,Qi as j,Bi as k,ws as l,wi as lt,i as m,Is as mt,S_ as n,ea as nt,zp as o,r as ot,Pr as p,Kt as pt,c as q,hm as r,Cc as rt,Lp as s,Le as st,k_ as t,aa as tt,bi as u,yi as ut,Ns as v,Rr as w,Ti as x,En as y,K as z};