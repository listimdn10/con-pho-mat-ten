import{A as i,B as xi,C as wd,D as Td,E as e,F as a,G as o,H as s,I as c,K as l,L as u,M as d,N as f,O as p,P as m,R as h,S as g,T as _,U as v,V as y,W as b,_ as x,a as S,b as C,c as w,d as T,f as E,h as D,i as O,j as k,k as A,l as j,m as ee,n as M,o as te,p as ne,r as N,s as re,t as P,u as ie,v as ae,x as oe,y as se,z as ce}from"./dom-BtiLiOm2.js";var le=1e3,ue=1001,de=1002,fe=1003,pe=1004,me=1005,he=1006,ge=1007,_e=1008,ve=1009,ye=1010,be=1011,xe=1012,Se=1013,Ce=1014,we=1015,Te=1016,Ee=1017,et=1018,tt=1020,nt=35902,rt=35899,it=1021,at=1022,ot=1023,F=1026,st=1027,ct=1028,lt=1029,ut=1030,dt=1031,ft=1033,pt=33776,I=33777,mt=33778,ht=33779,gt=35840,_t=35841,vt=35842,yt=35843,bt=36196,xt=37492,St=37496,Ct=37488,wt=37489,Tt=37490,Et=37491,en=37808,tn=37809,nn=37810,rn=37811,an=37812,on=37813,sn=37814,cn=37815,ln=37816,un=37817,dn=37818,fn=37819,pn=37820,mn=37821,hn=36492,gn=36494,_n=36495,vn=36283,yn=36284,bn=36285,xn=36286,Sn=2300,Cn=2301,wn=2302,Tn=2303,En=2400,er=2401,tr=2402,nr=3200,rr=`srgb`,ir=`srgb-linear`,ar=`linear`,or=`srgb`,sr=7680,cr=35044,lr=2e3;function ur(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var dr={};function fr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function pr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=pr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=pr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function mr(...e){let t=e.join(` `);t in dr||(dr[t]=!0,L(...e))}var hr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},gr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},_r=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),vr=Math.PI/180,yr=180/Math.PI;function br(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(_r[e&255]+_r[e>>8&255]+_r[e>>16&255]+_r[e>>24&255]+`-`+_r[t&255]+_r[t>>8&255]+`-`+_r[t>>16&15|64]+_r[t>>24&255]+`-`+_r[n&63|128]+_r[n>>8&255]+`-`+_r[n>>16&255]+_r[n>>24&255]+_r[r&255]+_r[r>>8&255]+_r[r>>16&255]+_r[r>>24&255]).toLowerCase()}function xr(e,t,n){return Math.max(t,Math.min(n,e))}function Sr(e,t,n){return(1-n)*e+n*t}function Cr(e){return 2**Math.floor(Math.log2(e))}function wr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Tr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=wr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Er(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=wr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xr(this.x,e.x,t.x),this.y=xr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xr(this.x,e,t),this.y=xr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ni.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ni.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xr(this.x,e.x,t.x),this.y=xr(this.y,e.y,t.y),this.z=xr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xr(this.x,e,t),this.y=xr(this.y,e,t),this.z=xr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ti.copy(this).projectOnVector(e),this.sub(ti)}reflect(e){return this.sub(ti.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ti=new B,ni=new ei,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return mr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ri.makeScale(e,t)),this}rotate(e){return mr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ri.makeRotation(-e)),this}translate(e,t){return mr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ri.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ri=new V,ii=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ai=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),oi=function(){let e={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=si(e.r),e.g=si(e.g),e.b=si(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ci(e.r),e.g=ci(e.g),e.b=ci(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ar:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ir]:{primaries:t,whitePoint:r,transfer:ar,toXYZ:ii,fromXYZ:ai,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:rr},outputColorSpaceConfig:{drawingBufferColorSpace:rr}},[rr]:{primaries:t,whitePoint:r,transfer:or,toXYZ:ii,fromXYZ:ai,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:rr}}}),e}();function si(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ci(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var li,ui=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{li===void 0&&(li=ur(`canvas`)),li.width=e.width,li.height=e.height;let t=li.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=li}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ur(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=si(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(si(t[e]/255)*255):t[e]=si(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},di=0,fi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:di++}),this.uuid=br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(pi(r[t].image)):e.push(pi(r[t]))}else e=pi(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function pi(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ui.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var mi=0,hi=new B,gi=class e extends gr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ue,i=ue,a=he,o=_e,s=ot,c=ve,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mi++}),this.uuid=br(),this.name=``,this.source=new fi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hi).x}get height(){return this.source.getSize(hi).y}get depth(){return this.source.getSize(hi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case le:e.x-=Math.floor(e.x);break;case ue:e.x=e.x<0?0:1;break;case de:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case le:e.y-=Math.floor(e.y);break;case ue:e.y=e.y<0?0:1;break;case de:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null,gi.DEFAULT_MAPPING=300,gi.DEFAULT_ANISOTROPY=1;var _i=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xr(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xr(this.x,e.x,t.x),this.y=xr(this.y,e.y,t.y),this.z=xr(this.z,e.z,t.z),this.w=xr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xr(this.x,e,t),this.y=xr(this.y,e,t),this.z=xr(this.z,e,t),this.w=xr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vi=class extends gr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:he,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _i(0,0,e,t),this.scissorTest=!1,this.viewport=new _i(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new gi({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:he,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new fi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},yi=class extends vi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bi=class extends gi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fe,this.minFilter=fe,this.wrapR=ue,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends gi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fe,this.minFilter=fe,this.wrapR=ue,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Si=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ci.setFromMatrixColumn(e,0).length(),i=1/Ci.setFromMatrixColumn(e,1).length(),a=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ti,e,Ei)}lookAt(e,t,n){let r=this.elements;return na.subVectors(e,t),na.lengthSq()===0&&(na.z=1),na.normalize(),ea.crossVectors(n,na),ea.lengthSq()===0&&(Math.abs(n.z)===1?na.x+=1e-4:na.z+=1e-4,na.normalize(),ea.crossVectors(n,na)),ea.normalize(),ta.crossVectors(na,ea),r[0]=ea.x,r[4]=ta.x,r[8]=na.x,r[1]=ea.y,r[5]=ta.y,r[9]=na.y,r[2]=ea.z,r[6]=ta.z,r[10]=na.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*N,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*N,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*N,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ci.set(r[0],r[1],r[2]).length(),o=Ci.set(r[4],r[5],r[6]).length(),s=Ci.set(r[8],r[9],r[10]).length();i<0&&(a=-a),wi.copy(this);let c=1/a,l=1/o,u=1/s;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=l,wi.elements[5]*=l,wi.elements[6]*=l,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,t.setFromRotationMatrix(wi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=lr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=lr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ci=new B,wi=new Si,Ti=new B(0,0,0),Ei=new B(1,1,1),ea=new B,ta=new B,na=new B,ra=new Si,ia=new ei,aa=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(xr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-xr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(xr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-xr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(xr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-xr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ra.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ra,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ia.setFromEuler(this),this.setFromQuaternion(ia,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};aa.DEFAULT_ORDER=`XYZ`;var oa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},sa=0,ca=new B,la=new ei,ua=new Si,da=new B,fa=new B,pa=new B,ma=new ei,ha=new B(1,0,0),ga=new B(0,1,0),_a=new B(0,0,1),va={type:`added`},ya={type:`removed`},ba={type:`childadded`,child:null},xa={type:`childremoved`,child:null},Sa=!0,Ca=!0,wa=class e extends gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sa++}),this.uuid=br(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new aa,r=new ei,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Si},normalMatrix:{value:new V}}),this.matrix=new Si,this.matrixWorld=new Si,this.matrixAutoUpdate=Sa,this.matrixWorldAutoUpdate=Ca,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.multiply(la),this}rotateOnWorldAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.premultiply(la),this}rotateX(e){return this.rotateOnAxis(ha,e)}rotateY(e){return this.rotateOnAxis(ga,e)}rotateZ(e){return this.rotateOnAxis(_a,e)}translateOnAxis(e,t){return ca.copy(e).applyQuaternion(this.quaternion),this.position.add(ca.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ha,e)}translateY(e){return this.translateOnAxis(ga,e)}translateZ(e){return this.translateOnAxis(_a,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ua.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?da.copy(e):da.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ua.lookAt(fa,da,this.up):ua.lookAt(da,fa,this.up),this.quaternion.setFromRotationMatrix(ua),r&&(ua.extractRotation(r.matrixWorld),la.setFromRotationMatrix(ua),this.quaternion.premultiply(la.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(va),ba.child=e,this.dispatchEvent(ba),ba.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ya),xa.child=e,this.dispatchEvent(xa),xa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ua.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ua.multiply(e.parent.matrixWorld)),e.applyMatrix4(ua),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(va),ba.child=e,this.dispatchEvent(ba),ba.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,pa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,ma,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Sa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Sa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ca}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ca=e}};wa.DEFAULT_UP=new B(0,1,0);var Ta=class extends wa{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ea={type:`move`},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ta,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ta,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ta,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ea)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ta;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},to={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},no={h:0,s:0,l:0},ro={h:0,s:0,l:0};function io(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,oi.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=oi.workingColorSpace){return this.r=e,this.g=t,this.b=n,oi.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=oi.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=xr(t,0,1),n=xr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=io(i,r,e+1/3),this.g=io(i,r,e),this.b=io(i,r,e-1/3)}return oi.colorSpaceToWorking(this,r),this}setStyle(e,t=rr){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rr){let n=to[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rr){return oi.workingToColorSpace(ao.copy(this),e),Math.round(xr(ao.r*255,0,255))*65536+Math.round(xr(ao.g*255,0,255))*256+Math.round(xr(ao.b*255,0,255))}getHexString(e=rr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=oi.workingColorSpace){oi.workingToColorSpace(ao.copy(this),t);let n=ao.r,r=ao.g,i=ao.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=oi.workingColorSpace){return oi.workingToColorSpace(ao.copy(this),t),e.r=ao.r,e.g=ao.g,e.b=ao.b,e}getStyle(e=rr){oi.workingToColorSpace(ao.copy(this),e);let t=ao.r,n=ao.g,r=ao.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(no),this.setHSL(no.h+e,no.s+t,no.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(no),e.getHSL(ro),no.s===0&&(no.h=ro.h),ro.s===0&&(ro.h=no.h);let n=Sr(no.h,ro.h,t),r=Sr(no.s,ro.s,t),i=Sr(no.l,ro.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ao=new H;H.NAMES=to;var oo=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new H(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},so=class extends wa{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new aa,this.environmentIntensity=1,this.environmentRotation=new aa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},co=new B,lo=new B,uo=new B,fo=new B,po=new B,mo=new B,ho=new B,go=new B,_o=new B,vo=new B,yo=new _i,bo=new _i,xo=new _i,So=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),co.subVectors(e,t),r.cross(co);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){co.subVectors(r,t),lo.subVectors(n,t),uo.subVectors(e,t);let a=co.dot(co),o=co.dot(lo),s=co.dot(uo),c=lo.dot(lo),l=lo.dot(uo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,fo)!==null&&fo.x>=0&&fo.y>=0&&fo.x+fo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,fo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,fo.x),s.addScaledVector(a,fo.y),s.addScaledVector(o,fo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return yo.setScalar(0),bo.setScalar(0),xo.setScalar(0),yo.fromBufferAttribute(e,t),bo.fromBufferAttribute(e,n),xo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(yo,i.x),a.addScaledVector(bo,i.y),a.addScaledVector(xo,i.z),a}static isFrontFacing(e,t,n,r){return co.subVectors(n,t),lo.subVectors(e,t),co.cross(lo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return co.subVectors(this.c,this.b),lo.subVectors(this.a,this.b),co.cross(lo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;po.subVectors(r,n),mo.subVectors(i,n),go.subVectors(e,n);let s=po.dot(go),c=mo.dot(go);if(s<=0&&c<=0)return t.copy(n);_o.subVectors(e,r);let l=po.dot(_o),u=mo.dot(_o);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(po,a);vo.subVectors(e,i);let f=po.dot(vo),p=mo.dot(vo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(mo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ho.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ho,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(po,a).addScaledVector(mo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Co=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(To.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(To.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=To.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,To):To.fromBufferAttribute(r,t),To.applyMatrix4(e.matrixWorld),this.expandByPoint(To);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,To),To.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(os),ss.subVectors(this.max,os),es.subVectors(e.a,os),ts.subVectors(e.b,os),ns.subVectors(e.c,os),!ds(us,es,ts,ns,ss)))return!1;rs.subVectors(ts,es),is.subVectors(ns,ts),as.subVectors(es,ns);let t=[0,-rs.z,rs.y,0,-is.z,is.y,0,-as.z,as.y,rs.z,0,-rs.x,is.z,0,-is.x,as.z,0,-as.x,-rs.y,rs.x,0,-is.y,is.x,0,-as.y,as.x,0];return ds(t,es,ts,ns,ss)?(cs.crossVectors(rs,is),t=[cs.x,cs.y,cs.z],ds(t,es,ts,ns,ss)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,To).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(To).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(wo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wo)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wo=[new B,new B,new B,new B,new B,new B,new B,new B],To=new B,Eo=new Co,es=new B,ts=new B,ns=new B,rs=new B,is=new B,as=new B,os=new B,ss=new B,cs=new B,ls=new B,us=[1,0,0,0,1,0,0,0,1];function ds(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ls.fromArray(e,a);let o=i.x*Math.abs(ls.x)+i.y*Math.abs(ls.y)+i.z*Math.abs(ls.z),s=t.dot(ls),c=n.dot(ls),l=r.dot(ls);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var fs=new B,ps=new z,ms=0,hs=class extends gr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ms++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=cr,this.updateRanges=[],this.gpuType=we,this.version=0,this._normalizationScale=e===void 0?void 0:wr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ps.fromBufferAttribute(this,t),ps.applyMatrix3(e),this.setXY(t,ps.x,ps.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fs.fromBufferAttribute(this,t),fs.applyMatrix3(e),this.setXYZ(t,fs.x,fs.y,fs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fs.fromBufferAttribute(this,t),fs.applyMatrix4(e),this.setXYZ(t,fs.x,fs.y,fs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fs.fromBufferAttribute(this,t),fs.applyNormalMatrix(e),this.setXYZ(t,fs.x,fs.y,fs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fs.fromBufferAttribute(this,t),fs.transformDirection(e),this.setXYZ(t,fs.x,fs.y,fs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Tr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Er(e,this.array):Math.round(e*t)}},gs=class extends hs{constructor(e,t,n){super(new Uint16Array(e),t,n)}},_s=class extends hs{constructor(e,t,n){super(new Uint32Array(e),t,n)}},vs=class extends hs{constructor(e,t,n){super(new Float32Array(e),t,n)}},ys=new Co,bs=new B,xs=new B,Ss=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ys.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);let t=bs.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(bs,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(xs)),this.expandByPoint(bs.copy(e.center).sub(xs)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cs=0,ws=new Si,Ts=new wa,Es=new B,ec=new Co,tc=new Co,nc=new B,rc=new B,ic=new B,ac=class e extends gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cs++}),this.uuid=br(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?_s:gs)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ws.makeRotationFromQuaternion(e),this.applyMatrix4(ws),this}rotateX(e){return ws.makeRotationX(e),this.applyMatrix4(ws),this}rotateY(e){return ws.makeRotationY(e),this.applyMatrix4(ws),this}rotateZ(e){return ws.makeRotationZ(e),this.applyMatrix4(ws),this}translate(e,t,n){return ws.makeTranslation(e,t,n),this.applyMatrix4(ws),this}scale(e,t,n){return ws.makeScale(e,t,n),this.applyMatrix4(ws),this}lookAt(e){return Ts.lookAt(e),Ts.updateMatrix(),this.applyMatrix4(Ts.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new vs(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ec.setFromBufferAttribute(n),this.morphTargetsRelative?(rc.addVectors(this.boundingBox.min,ec.min),ic.addVectors(this.boundingBox.max,ec.max),this.boundingBox.expandByPoint(rc),this.boundingBox.expandByPoint(ic)):(this.boundingBox.expandByPoint(ec.min),this.boundingBox.expandByPoint(ec.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(ec.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];tc.setFromBufferAttribute(n),this.morphTargetsRelative?(rc.addVectors(ec.min,tc.min),ic.addVectors(ec.max,tc.max),ec.expandByPoint(rc),ec.expandByPoint(ic)):(ec.expandByPoint(tc.min),ec.expandByPoint(tc.max))}ec.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)nc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(nc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)nc.fromBufferAttribute(a,t),o&&(Es.fromBufferAttribute(e,t),nc.add(Es)),r=Math.max(r,n.distanceToSquared(nc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new hs(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new hs(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nc.fromBufferAttribute(e,t),nc.normalize(),e.setXYZ(t,nc.x,nc.y,nc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new hs(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},oc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=cr,this.updateRanges=[],this.version=0,this.uuid=br()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function sc(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=br()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var cc=new B,lc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:wr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix4(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyNormalMatrix(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.transformDirection(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){fr(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new hs(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fr(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Tr(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Er(e,this.data.array):Math.round(e*t)}},uc=new B,dc=new B,fc=new V,pc=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=uc.subVectors(n,t).cross(dc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(uc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fc.getNormalMatrix(e),r=this.coplanarPoint(uc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mc=0,hc=class extends gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mc++}),this.uuid=br(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new pc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},gc=class extends hc{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_c,vc=new B,yc=new B,bc=new B,xc=new z,Sc=new z,Cc=new Si,wc=new B,Tc=new B,Ec=new B,el=new z,tl=new z,nl=new z,rl=class extends wa{constructor(e=new gc){if(super(),this.isSprite=!0,this.type=`Sprite`,_c===void 0){_c=new ac;let e=new oc(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);_c.setIndex([0,1,2,0,2,3]),_c.setAttribute(`position`,new lc(e,3,0,!1)),_c.setAttribute(`uv`,new lc(e,2,3,!1))}this.geometry=_c,this.material=e,this.center=new z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&R(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),yc.setFromMatrixScale(this.matrixWorld),Cc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),bc.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yc.multiplyScalar(-bc.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;il(wc.set(-.5,-.5,0),bc,a,yc,r,i),il(Tc.set(.5,-.5,0),bc,a,yc,r,i),il(Ec.set(.5,.5,0),bc,a,yc,r,i),el.set(0,0),tl.set(1,0),nl.set(1,1);let o=e.ray.intersectTriangle(wc,Tc,Ec,!1,vc);if(o===null&&(il(Tc.set(-.5,.5,0),bc,a,yc,r,i),tl.set(0,1),(o=e.ray.intersectTriangle(wc,Ec,Tc,!1,vc))===null))return;let s=e.ray.origin.distanceTo(vc);s<e.near||s>e.far||t.push({distance:s,point:vc.clone(),uv:So.getInterpolation(vc,wc,Tc,Ec,el,tl,nl,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function il(e,t,n,r,i,a){xc.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Sc.copy(xc):(Sc.x=a*xc.x-i*xc.y,Sc.y=i*xc.x+a*xc.y),e.copy(t),e.x+=Sc.x,e.y+=Sc.y,e.applyMatrix4(Cc)}var al=new B,ol=new B,sl=new B,cl=new B,ll=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,al)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=al.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(al.copy(this.origin).addScaledVector(this.direction,t),al.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ol.copy(e).add(t).multiplyScalar(.5),sl.copy(t).sub(e).normalize(),cl.copy(this.origin).sub(ol);let i=e.distanceTo(t)*.5,a=-this.direction.dot(sl),o=cl.dot(this.direction),s=-cl.dot(sl),c=cl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ol).addScaledVector(sl,d),f}intersectSphere(e,t){if(e.radius<0)return null;al.subVectors(e.center,this.origin);let n=al.dot(this.direction),r=al.dot(al)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,al)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,N=1/w,re=T-te*D,P=E-ne*D,ie=O-te*A,ae=k-ne*A,oe=j-te*M,se=ee-ne*M,ce=oe*ae-se*ie,le=re*se-P*oe,ue=ie*P-ae*re;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=N*(ce*D+le*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ul=class extends hc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new aa,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dl=new Si,fl=new ll,pl=new Ss,ml=new B,hl=new B,gl=new B,_l=new B,vl=new B,yl=new B,bl=new B,xl=new z,Sl=new z,Cl=new z,wl=new _i,Tl=new _i,El=new B,eu=new B,tu=class extends wa{constructor(e=new ac,t=new ul){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Tl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(wl.fromBufferAttribute(a[e],t),o?Tl.addScaledVector(wl,r):Tl.addScaledVector(wl.sub(n),r))}n.add(Tl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(i),fl.copy(e.ray).recast(e.near),pl.containsPoint(fl.origin)===!1&&(fl.intersectSphere(pl,ml)===null||fl.origin.distanceToSquared(ml)>(e.far-e.near)**2)||(dl.copy(i).invert(),fl.copy(e.ray).applyMatrix4(dl),(n.boundingBox===null||fl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,fl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=nu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=nu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=nu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=nu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function nu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,hl),e.getVertexAttribute(`position`,c,gl),e.getVertexAttribute(`position`,l,_l);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;eu.copy(s),eu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(eu);return c<n.near||c>n.far?null:{distance:c,point:eu.clone(),object:e}}(e,t,n,r,hl,gl,_l,El);if(u){let t=new B;So.getBarycoord(El,hl,gl,_l,t),i&&(e.getVertexAttribute(`uv`,s,xl),e.getVertexAttribute(`uv`,c,Sl),e.getVertexAttribute(`uv`,l,Cl),u.uv=new z().addScaledVector(xl,t.x).addScaledVector(Sl,t.y).addScaledVector(Cl,t.z)),a&&(e.getVertexAttribute(`uv1`,s,xl),e.getVertexAttribute(`uv1`,c,Sl),e.getVertexAttribute(`uv1`,l,Cl),u.uv1=new z().addScaledVector(xl,t.x).addScaledVector(Sl,t.y).addScaledVector(Cl,t.z)),o&&(e.getVertexAttribute(`normal`,s,vl),e.getVertexAttribute(`normal`,c,yl),e.getVertexAttribute(`normal`,l,bl),u.normal=new B().addScaledVector(vl,t.x).addScaledVector(yl,t.y).addScaledVector(bl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};So.getNormal(hl,gl,_l,n.normal),u.face=n,u.barycoord=t}return u}var ru=class extends gi{constructor(e=null,t=1,n=1,r,i,a,o,s,c=fe,l=fe,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},iu=class extends hs{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},au=new Si,ou=new Si,su=[],cu=new Co,lu=new Si,uu=new tu,du=new Ss,fu=class extends tu{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new iu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,lu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Co),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,au),cu.copy(e.boundingBox).applyMatrix4(au),this.boundingBox.union(cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,au),du.copy(e.boundingSphere).applyMatrix4(au),this.boundingSphere.union(du)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(uu.geometry=this.geometry,uu.material=this.material,uu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),du.copy(this.boundingSphere),du.applyMatrix4(n),e.ray.intersectsSphere(du)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,au),ou.multiplyMatrices(n,au),uu.matrixWorld=ou,uu.raycast(e,su);for(let e=0,n=su.length;e<n;e++){let n=su[e];n.instanceId=i,n.object=this,t.push(n)}su.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new iu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ru(new Float32Array(r*this.count),r,this.count,ct,we));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},pu=new Ss,mu=new z(.5,.5),hu=new B,gu=class{constructor(e=new pc,t=new pc,n=new pc,r=new pc,i=new pc,a=new pc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=lr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pu)}intersectsSprite(e){return pu.center.set(0,0,0),pu.radius=.7071067811865476+mu.distanceTo(e.center),pu.applyMatrix4(e.matrixWorld),this.intersectsSphere(pu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(hu.x=r.normal.x>0?e.max.x:e.min.x,hu.y=r.normal.y>0?e.max.y:e.min.y,hu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_u=new Si,vu=class e{constructor(){this.coordinateSystem=lr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];_u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new gu),n[e].setFromProjectionMatrix(_u,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new gu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},yu=class extends hc{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bu=new B,xu=new B,Su=new Si,Cu=new ll,wu=new Ss,Tu=new B,Eu=new B,ed=class extends wa{constructor(e=new ac,t=new yu){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)bu.fromBufferAttribute(t,e-1),xu.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=bu.distanceTo(xu);e.setAttribute(`lineDistance`,new vs(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wu.copy(n.boundingSphere),wu.applyMatrix4(r),wu.radius+=i,e.ray.intersectsSphere(wu)===!1)return;Su.copy(r).invert(),Cu.copy(e.ray).applyMatrix4(Su);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=td(this,e,Cu,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=td(this,e,Cu,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=td(this,e,Cu,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=td(this,e,Cu,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function td(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(bu.fromBufferAttribute(s,i),xu.fromBufferAttribute(s,a),n.distanceSqToSegment(bu,xu,Tu,Eu)>r)return;Tu.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Tu);if(!(c<t.near||c>t.far))return{distance:c,point:Eu.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var nd=new B,rd=new B,id=class extends ed{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)nd.fromBufferAttribute(t,e),rd.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+nd.distanceTo(rd);e.setAttribute(`lineDistance`,new vs(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ad=class extends hc{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},od=new Si,sd=new ll,cd=new Ss,ld=new B,ud=class extends wa{constructor(e=new ac,t=new ad){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cd.copy(n.boundingSphere),cd.applyMatrix4(r),cd.radius+=i,e.ray.intersectsSphere(cd)===!1)return;od.copy(r).invert(),sd.copy(e.ray).applyMatrix4(od);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ld.fromBufferAttribute(l,n),dd(ld,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ld.fromBufferAttribute(l,a),dd(ld,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function dd(e,t,n,r,i,a,o){let s=sd.distanceSqToPoint(e);if(s<n){let n=new B;sd.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fd=class extends gi{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pd=class extends gi{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},md=class extends gi{constructor(e,t,n=Ce,r,i,a,o=fe,s=fe,c,l=F,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},hd=class extends md{constructor(e,t=Ce,n=301,r,i,a=fe,o=fe,s,c=F){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gd=class extends gi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_d=class e extends ac{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new vs(c,3)),this.setAttribute(`normal`,new vs(l,3)),this.setAttribute(`uv`,new vs(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vd=class e extends ac{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new vs(a,3)),this.setAttribute(`normal`,new vs(o,3)),this.setAttribute(`uv`,new vs(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yd=class e extends ac{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new vs(u,3)),this.setAttribute(`normal`,new vs(d,3)),this.setAttribute(`uv`,new vs(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bd=class e extends yd{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xd=class e extends ac{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new vs(i,3)),this.setAttribute(`normal`,new vs(i.slice(),3)),this.setAttribute(`uv`,new vs(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Sd=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new z:new B);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new Si;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(xr(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(xr(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cd=class extends Sd{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends Cd{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ed=new B,ef=new B,tf=new r,nf=new r,rf=new r,af=class extends Sd{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ef.subVectors(n[0],n[1]).add(n[0]),s=ef);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(Ed.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Ed),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),tf.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),nf.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),rf.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(tf.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),nf.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),rf.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(tf.calc(o),nf.calc(o),rf.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function of(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function sf(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function cf(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var lf=class extends Sd{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(cf(e,n.x,r.x,i.x,a.x),cf(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uf=class extends Sd{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(cf(e,n.x,r.x,i.x,a.x),cf(e,n.y,r.y,i.y,a.y),cf(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},df=class extends Sd{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ff=class extends Sd{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pf=class extends Sd{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2;return t.set(sf(e,n.x,r.x,i.x),sf(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mf=class extends Sd{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(sf(e,n.x,r.x,i.x),sf(e,n.y,r.y,i.y),sf(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hf=class extends Sd{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(of(a,o.x,s.x,c.x,l.x),of(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},gf=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:af,CubicBezierCurve:lf,CubicBezierCurve3:uf,EllipseCurve:Cd,LineCurve:df,LineCurve3:ff,QuadraticBezierCurve:pf,QuadraticBezierCurve3:mf,SplineCurve:hf}),_f=class extends Sd{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new gf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new gf[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},vf=class extends _f{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new df(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new pf(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new lf(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new hf([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Cd(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yf=class extends vf{constructor(e){super(e),this.uuid=br(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new vf().fromJSON(n))}return this}};function bf(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=xf(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=xf(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ap(o))}i.sort(tp);for(let e=0;e<i.length;e++)n=np(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Cf(a,o,n,s,c,l,0),o}function xf(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=gp(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=gp(i/r|0,e[i],e[i+1],a);return a&&up(a,a.next)&&(_p(a),a=a.next),a}function Sf(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(up(n,n.next)||lp(n.prev,n,n.next)===0)){if(_p(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Cf(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=ip(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Tf(e,r,i,a):wf(e))t.push(c.i,e.i,l.i),_p(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Ef(Sf(e),t),Cf(e,t,n,r,i,a,2)):o===2&&ep(e,t,n,r,i,a):Cf(Sf(e),t,n,r,i,a,1);break}}}function wf(e){let t=e.prev,n=e.next;if(lp(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&sp(r,o,i,s,a,c,p.x,p.y)&&lp(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Tf(e,t,n,r){let i=e.prev,a=e.next;if(lp(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=ip(f,p,t,n,r),_=ip(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&sp(o,l,s,u,c,d,v.x,v.y)&&lp(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&sp(o,l,s,u,c,d,y.x,y.y)&&lp(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&sp(o,l,s,u,c,d,v.x,v.y)&&lp(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&sp(o,l,s,u,c,d,y.x,y.y)&&lp(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ef(e,t){let n=e;do{let r=n.prev,i=n.next.next;!up(r,i)&&dp(r,n,n.next,i)&&mp(r,i)&&mp(i,r)&&(t.push(r.i,n.i,i.i),_p(n),_p(n.next),n=e=i),n=n.next}while(n!==e);return Sf(n)}function ep(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&cp(o,e)){let s=hp(o,e);o=Sf(o,o.next),s=Sf(s,s.next),Cf(o,t,n,r,i,a,0),Cf(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function tp(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function np(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(up(e,n))return n;do{if(up(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&op(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);mp(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&rp(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=hp(n,e);return Sf(r,r.next),Sf(n,n.next)}function rp(e,t){return lp(e.prev,e,t.prev)<0&&lp(t.next,e,e.next)<0}function ip(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ap(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function op(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function sp(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&op(e,t,n,r,i,a,o,s)}function cp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&dp(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(mp(e,t)&&mp(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(lp(e.prev,e,t.prev)||lp(e,t.prev,t))||up(e,t)&&lp(e.prev,e,e.next)>0&&lp(t.prev,t,t.next)>0)}function lp(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function up(e,t){return e.x===t.x&&e.y===t.y}function dp(e,t,n,r){let i=pp(lp(e,t,n)),a=pp(lp(e,t,r)),o=pp(lp(n,r,e)),s=pp(lp(n,r,t));return!!(i!==a&&o!==s||i===0&&fp(e,n,t)||a===0&&fp(e,r,t)||o===0&&fp(n,e,r)||s===0&&fp(n,t,r))}function fp(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function pp(e){return e>0?1:e<0?-1:0}function mp(e,t){return lp(e.prev,e,e.next)<0?lp(e,t,e.next)>=0&&lp(e,e.prev,t)>=0:lp(e,t,e.prev)<0||lp(e,e.next,t)<0}function hp(e,t){let n=vp(e.i,e.x,e.y),r=vp(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function gp(e,t,n,r){let i=vp(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function _p(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function vp(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var yp=class{static triangulate(e,t,n=2){return bf(e,t,n)}},bp=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];xp(e),Sp(n,e);let a=e.length;t.forEach(xp);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Sp(n,t[e]);let o=yp.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function xp(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Sp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Cp=class e extends ac{constructor(e=new yf([new z(.5,.5),new z(-.5,.5),new z(-.5,-.5),new z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new vs(r,3)),this.setAttribute(`uv`,new vs(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?wp:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new B,b=new B,x=new B}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;bp.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];bp.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||R(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new z(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new z(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=bp.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=bp.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];ae(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;P(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];P(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function P(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);oe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){se(e),se(t),se(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ce(o[0]),ce(o[1]),ce(o[2])}function oe(e,t,i,a){se(e),se(t),se(a),se(t),se(i),se(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ce(s[0]),ce(s[1]),ce(s[3]),ce(s[1]),ce(s[2]),ce(s[3])}function se(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ce(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new gf[i.type]().fromJSON(i)),new e(r,t.options)}},wp={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new z(a,o),new z(s,c),new z(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new z(o,1-c),new z(l,1-d),new z(f,1-m),new z(h,1-_)]:[new z(s,1-c),new z(u,1-d),new z(p,1-m),new z(g,1-_)]}},Tp=class e extends xd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ep=class e extends ac{constructor(e=[new z(0,-.5),new z(.5,0),new z(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=xr(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new B,d=new z,f=new B,p=new B,m=new B,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new vs(a,3)),this.setAttribute(`uv`,new vs(o,2)),this.setAttribute(`normal`,new vs(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},em=class e extends ac{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new vs(p,3)),this.setAttribute(`normal`,new vs(m,3)),this.setAttribute(`uv`,new vs(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},tm=class e extends ac{constructor(e=new yf([new z(0,.5),new z(-.5,-.5),new z(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new vs(r,3)),this.setAttribute(`normal`,new vs(i,3)),this.setAttribute(`uv`,new vs(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;bp.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];bp.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=bp.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},nm=class e extends ac{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new vs(p,3)),this.setAttribute(`normal`,new vs(m,3)),this.setAttribute(`uv`,new vs(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},rm=class e extends ac{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new vs(c,3)),this.setAttribute(`normal`,new vs(l,3)),this.setAttribute(`uv`,new vs(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function im(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(om(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(om(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function am(e){let t={};for(let n=0;n<e.length;n++){let r=im(e[n]);for(let e in r)t[e]=r[e]}return t}function om(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function sm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oi.workingColorSpace}var cm={clone:im,merge:am},lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dm=class extends hc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=im(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new _i().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Si().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fm=class extends dm{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},pm=class extends hc{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new aa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mm=class extends hc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=nr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hm=class extends hc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function _m(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var vm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ym=class extends vm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:En,endingEnd:En}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case er:i=e,o=2*t-n;break;case tr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case er:a=e,s=2*n-t;break;case tr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},bm=class extends vm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},xm=class extends vm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Sm=class extends vm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Tm(n,t,g,y,r);i[p]=Cm(x,o,_,b,m)}return i}};function Cm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function wm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Tm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Cm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=wm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Em=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=gm(t,this.TimeBufferType),this.values=gm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gm(e.times,Array),values:gm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),_m(e.settings)&&(n.settings={inTangents:gm(e.settings.inTangents,Array),outTangents:gm(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ym(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Sn:t=this.InterpolantFactoryMethodDiscrete;break;case Cn:t=this.InterpolantFactoryMethodLinear;break;case wn:t=this.InterpolantFactoryMethodSmooth;break;case Tn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sn;case this.InterpolantFactoryMethodLinear:return Cn;case this.InterpolantFactoryMethodSmooth:return wn;case this.InterpolantFactoryMethodBezier:return Tn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;_m(this.settings)&&(eh(this.settings.inTangents,e),eh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;_m(this.settings)&&(th(this.settings.inTangents,e),th(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===wn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,_m(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function eh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function th(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Em.prototype.ValueTypeName=``,Em.prototype.TimeBufferType=Float32Array,Em.prototype.ValueBufferType=Float32Array,Em.prototype.DefaultInterpolation=Cn;var nh=class extends Em{constructor(e,t,n){super(e,t,n)}};nh.prototype.ValueTypeName=`bool`,nh.prototype.ValueBufferType=Array,nh.prototype.DefaultInterpolation=Sn,nh.prototype.InterpolantFactoryMethodLinear=void 0,nh.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends Em{constructor(e,t,n,r){super(e,t,n,r)}};rh.prototype.ValueTypeName=`color`;var ih=class extends Em{constructor(e,t,n,r){super(e,t,n,r)}};ih.prototype.ValueTypeName=`number`;var ah=class extends vm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ei.slerpFlat(i,0,a,c-o,a,c,s);return i}},oh=class extends Em{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ah(this.times,this.values,this.getValueSize(),e)}};oh.prototype.ValueTypeName=`quaternion`,oh.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends Em{constructor(e,t,n){super(e,t,n)}};sh.prototype.ValueTypeName=`string`,sh.prototype.ValueBufferType=Array,sh.prototype.DefaultInterpolation=Sn,sh.prototype.InterpolantFactoryMethodLinear=void 0,sh.prototype.InterpolantFactoryMethodSmooth=void 0;var ch=class extends Em{constructor(e,t,n,r){super(e,t,n,r)}};ch.prototype.ValueTypeName=`vector`;var lh=class extends wa{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},uh=class extends lh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(wa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},dh=new Si,fh=new B,ph=new B,mh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=ve,this.map=null,this.mapPass=null,this.matrix=new Si,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gu,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new _i(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(fh),ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ph),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){dh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hh=new B,gh=new ei,_h=new B,vh=class extends wa{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Si,this.projectionMatrix=new Si,this.projectionMatrixInverse=new Si,this.coordinateSystem=lr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hh,gh,_h),_h.x===1&&_h.y===1&&_h.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hh,gh,_h.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hh,gh,_h),_h.x===1&&_h.y===1&&_h.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hh,gh,_h.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},yh=new B,bh=new z,xh=new z,Sh=class extends vh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yh.x,yh.y).multiplyScalar(-e/yh.z),yh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yh.x,yh.y).multiplyScalar(-e/yh.z)}getViewSize(e,t){return this.getViewBounds(e,bh,xh),t.subVectors(xh,bh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ch=class extends vh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wh=class extends mh{constructor(){super(new Ch(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Th=class extends lh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(wa.DEFAULT_UP),this.updateMatrix(),this.target=new wa,this.shadow=new wh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Eh=-90,eg=1,tg=class extends wa{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sh(Eh,eg,e,t);r.layers=this.layers,this.add(r);let i=new Sh(Eh,eg,e,t);i.layers=this.layers,this.add(i);let a=new Sh(Eh,eg,e,t);a.layers=this.layers,this.add(a);let o=new Sh(Eh,eg,e,t);o.layers=this.layers,this.add(o);let s=new Sh(Eh,eg,e,t);s.layers=this.layers,this.add(s);let c=new Sh(Eh,eg,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ng=class extends Sh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},rg=RegExp(`[\\[\\]\\.:\\/]`,`g`),ig=`[^\\[\\]\\.:\\/]`,ag=`((?:WC+[\\/:])*)`.replace(`WC`,ig),og=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ig),sg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ig),cg=RegExp(`^`+ag+`([^\\[\\]:\\/]+)?`+og+sg+`$`),lg=[`material`,`materials`,`bones`,`map`],ug=[`__proto__`,`constructor`,`prototype`],dg=class{constructor(e,t,n){let r=n||fg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(rg,``)}static parseTrackName(e){let t=cg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);lg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ug.includes(r)||ug.includes(n.objectIndex)||ug.includes(i)||ug.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fg.Composite=dg,fg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},fg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},fg.prototype.GetterByBindingType=[fg.prototype._getValue_direct,fg.prototype._getValue_array,fg.prototype._getValue_arrayElement,fg.prototype._getValue_toArray],fg.prototype.SetterByBindingTypeAndVersioning=[[fg.prototype._setValue_direct,fg.prototype._setValue_direct_setNeedsUpdate,fg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fg.prototype._setValue_array,fg.prototype._setValue_array_setNeedsUpdate,fg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fg.prototype._setValue_arrayElement,fg.prototype._setValue_arrayElement_setNeedsUpdate,fg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fg.prototype._setValue_fromArray,fg.prototype._setValue_fromArray_setNeedsUpdate,fg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pg=new Si,mg=class{constructor(e,t,n=0,r=1/0){this.ray=new ll(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):R(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return pg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pg),this}intersectObject(e,t=!0,n=[]){return gg(e,this,n,t),n.sort(hg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)gg(e[r],this,n,t);return n.sort(hg),n}};function hg(e,t){return e.distance-t.distance}function gg(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)gg(r[e],t,n,!0)}}function _g(e,t,n,r){let i=function(e){switch(e){case ve:case ye:return{byteLength:1,components:1};case xe:case be:case Te:return{byteLength:2,components:1};case Ee:case et:return{byteLength:2,components:4};case Ce:case Se:case we:return{byteLength:4,components:1};case nt:case rt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case it:return e*t;case ct:case lt:return e*t/i.components*i.byteLength;case ut:case dt:return e*t*2/i.components*i.byteLength;case at:return e*t*3/i.components*i.byteLength;case ot:case ft:return e*t*4/i.components*i.byteLength;case pt:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mt:case ht:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _t:case yt:return Math.max(e,16)*Math.max(t,8)/4;case gt:case vt:return Math.max(e,8)*Math.max(t,8)/2;case bt:case xt:case Ct:case wt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case St:case Tt:case Et:case en:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case tn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case nn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case rn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case an:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case on:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case sn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case cn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ln:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case un:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case dn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case fn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case pn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case mn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case hn:case gn:case _n:return Math.ceil(e/4)*Math.ceil(t/4)*16;case vn:case yn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case bn:case xn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function vg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function yg(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var bg={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},xg=class extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _d(5,5,5),i=new dm({name:`CubemapFromEquirect`,uniforms:im(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new tu(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=he),new tg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Sg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new tg(1,10,null),this._boxMesh=new tu(new _d(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cg(e,t,n){return new xg(e,{minFilter:_e,generateMipmaps:t,type:Te,colorSpace:ir,depthBuffer:n})}function wg(e,t,n){return new dm({name:e,uniforms:t,vertexShader:bg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Tg(e){return wg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Eg(e){return wg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var e_=256,t_=256,n_=512,r_=class{constructor(e){this._cubeMapGenerator=new Sg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Cr(6/i),16),e_),o=Math.min(2*a,t_),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Cg(a,!1,!1),n.texture.minFilter=he);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=wg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Cr(n),t_),n_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},U={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},i_={basic:{uniforms:am([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:bg.meshbasic_vert,fragmentShader:bg.meshbasic_frag},lambert:{uniforms:am([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:bg.meshlambert_vert,fragmentShader:bg.meshlambert_frag},phong:{uniforms:am([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bg.meshphong_vert,fragmentShader:bg.meshphong_frag},standard:{uniforms:am([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bg.meshphysical_vert,fragmentShader:bg.meshphysical_frag},toon:{uniforms:am([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new H(0)}}]),vertexShader:bg.meshtoon_vert,fragmentShader:bg.meshtoon_frag},matcap:{uniforms:am([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:bg.meshmatcap_vert,fragmentShader:bg.meshmatcap_frag},points:{uniforms:am([U.points,U.fog]),vertexShader:bg.points_vert,fragmentShader:bg.points_frag},dashed:{uniforms:am([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bg.linedashed_vert,fragmentShader:bg.linedashed_frag},depth:{uniforms:am([U.common,U.displacementmap]),vertexShader:bg.depth_vert,fragmentShader:bg.depth_frag},normal:{uniforms:am([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:bg.meshnormal_vert,fragmentShader:bg.meshnormal_frag},sprite:{uniforms:am([U.sprite,U.fog]),vertexShader:bg.sprite_vert,fragmentShader:bg.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bg.background_vert,fragmentShader:bg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:bg.backgroundCube_vert,fragmentShader:bg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bg.cube_vert,fragmentShader:bg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bg.equirect_vert,fragmentShader:bg.equirect_frag},distance:{uniforms:am([U.common,U.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bg.distance_vert,fragmentShader:bg.distance_frag},shadow:{uniforms:am([U.lights,U.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:bg.shadow_vert,fragmentShader:bg.shadow_frag}};i_.physical={uniforms:am([i_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:bg.meshphysical_vert,fragmentShader:bg.meshphysical_frag};var a_={r:0,b:0,g:0},o_=new Si,s_=new V;s_.set(-1,0,0,0,1,0,0,0,1);function c_(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new r_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(a_,sm(e)),n.buffers.color.setClear(a_.r,a_.g,a_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new tu(new _d(1,1,1),new dm({name:`BackgroundCubeMaterial`,uniforms:im(i_.backgroundCube.uniforms),vertexShader:i_.backgroundCube.vertexShader,fragmentShader:i_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(o_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(s_),l.material.toneMapped=oi.getTransfer(i.colorSpace)!==or,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new tu(new em(2,2),new dm({name:`BackgroundMaterial`,uniforms:im(i_.background.uniforms),vertexShader:i_.background.vertexShader,fragmentShader:i_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=oi.getTransfer(i.colorSpace)!==or,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function l_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function u_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function d_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function f_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new pc,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var p_=256,m_=3,h_=20,g_=256,__=16,v_=3,y_=new B,b_=new H,x_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=y_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(b_));let h=new tg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(p_,Cr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?p_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cg(e,!1,!1),n=Math.log2(e)-m_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${g_}u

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
	`),this._integrationMaterial=wg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:__}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/__);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-v_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(g_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${h_}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function S_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new x_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new x_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new xg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function C_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&mr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function w_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?_s:gs)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function T_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function E_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function e1(e,t,n){let r=new WeakMap,i=new _i;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new bi(h,p,m,u);g.type=we,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new z(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function t1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var n1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function r1(e,t,n,r,i,a){let o=new yi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ac;u.setAttribute(`position`,new vs([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new vs([0,2,0,0,2,0],2));let d=new fm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new tu(u,d),p=new Ch(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new yi(t,n,{type:Te,depthBuffer:!1,stencilBuffer:!1}),c=new yi(t,n,{type:Te,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new md(t,n),a===!0&&(l.format=st,l.type=tt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},oi.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=n1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var i1=new gi,a1=new md(1,1),o1=new hd(1),s1=new bi,c1=new t,l1=new fd,u1=[],d1=[],f1=new Float32Array(16),p1=new Float32Array(9),m1=new Float32Array(4);function h1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=u1[i];if(a===void 0&&(a=new Float32Array(i),u1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function g1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function v1(e,t){let n=d1[t];n===void 0&&(n=new Int32Array(t),d1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function y1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function b1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g1(n,t))return;e.uniform2fv(this.addr,t),_1(n,t)}}function x1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(g1(n,t))return;e.uniform3fv(this.addr,t),_1(n,t)}}function S1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g1(n,t))return;e.uniform4fv(this.addr,t),_1(n,t)}}function C1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_1(n,t)}else{if(g1(n,r))return;m1.set(r),e.uniformMatrix2fv(this.addr,!1,m1),_1(n,r)}}function w1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_1(n,t)}else{if(g1(n,r))return;p1.set(r),e.uniformMatrix3fv(this.addr,!1,p1),_1(n,r)}}function T1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_1(n,t)}else{if(g1(n,r))return;f1.set(r),e.uniformMatrix4fv(this.addr,!1,f1),_1(n,r)}}function E1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function e0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g1(n,t))return;e.uniform2iv(this.addr,t),_1(n,t)}}function t0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g1(n,t))return;e.uniform3iv(this.addr,t),_1(n,t)}}function n0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g1(n,t))return;e.uniform4iv(this.addr,t),_1(n,t)}}function r0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function i0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g1(n,t))return;e.uniform2uiv(this.addr,t),_1(n,t)}}function a0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g1(n,t))return;e.uniform3uiv(this.addr,t),_1(n,t)}}function o0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g1(n,t))return;e.uniform4uiv(this.addr,t),_1(n,t)}}function s0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function c0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?s0(a1):i1,n.setTexture2D(t||a,i)}function l0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||c1,i)}function u0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?s0(o1):l1,n.setTextureCube(t||a,i)}function d0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||s1,i)}function f0(e,t){e.uniform1fv(this.addr,t)}function p0(e,t){let n=h1(t,this.size,2);e.uniform2fv(this.addr,n)}function m0(e,t){let n=h1(t,this.size,3);e.uniform3fv(this.addr,n)}function h0(e,t){let n=h1(t,this.size,4);e.uniform4fv(this.addr,n)}function g0(e,t){let n=h1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _0(e,t){let n=h1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function v0(e,t){let n=h1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function y0(e,t){e.uniform1iv(this.addr,t)}function b0(e,t){e.uniform2iv(this.addr,t)}function x0(e,t){e.uniform3iv(this.addr,t)}function S0(e,t){e.uniform4iv(this.addr,t)}function C0(e,t){e.uniform1uiv(this.addr,t)}function w0(e,t){e.uniform2uiv(this.addr,t)}function T0(e,t){e.uniform3uiv(this.addr,t)}function E0(e,t){e.uniform4uiv(this.addr,t)}function ev(e,t,n){let r=this.cache,i=t.length,a=v1(n,i),o;g1(r,a)||(e.uniform1iv(this.addr,a),_1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?s0(a1):i1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function tv(e,t,n){let r=this.cache,i=t.length,a=v1(n,i);g1(r,a)||(e.uniform1iv(this.addr,a),_1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||c1,a[e])}function nv(e,t,n){let r=this.cache,i=t.length,a=v1(n,i),o;g1(r,a)||(e.uniform1iv(this.addr,a),_1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?s0(o1):l1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function rv(e,t,n){let r=this.cache,i=t.length,a=v1(n,i);g1(r,a)||(e.uniform1iv(this.addr,a),_1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||s1,a[e])}var iv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return y1;case 35664:return b1;case 35665:return x1;case 35666:return S1;case 35674:return C1;case 35675:return w1;case 35676:return T1;case 5124:case 35670:return E1;case 35667:case 35671:return e0;case 35668:case 35672:return t0;case 35669:case 35673:return n0;case 5125:return r0;case 36294:return i0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return c0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return u0;case 36289:case 36303:case 36311:case 36292:return d0}}(t.type)}},av=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return f0;case 35664:return p0;case 35665:return m0;case 35666:return h0;case 35674:return g0;case 35675:return _0;case 35676:return v0;case 5124:case 35670:return y0;case 35667:case 35671:return b0;case 35668:case 35672:return x0;case 35669:case 35673:return S0;case 5125:return C0;case 36294:return w0;case 36295:return T0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return rv}}(t.type)}},ov=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},sv=/(\w+)(\])?(\[|\.)?/g;function cv(e,t){e.seq.push(t),e.map[t.id]=t}function lv(e,t,n){let r=e.name,i=r.length;for(sv.lastIndex=0;;){let a=sv.exec(r),o=sv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){cv(n,l===void 0?new iv(s,e,t):new av(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ov(s),cv(n,e)),n=e}}}var uv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);lv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function dv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var fv=37297,pv=0,mv=new V;function hv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var gv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},_v=new B;function vv(e){return e!==``}function yv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sv(e){return e.replace(xv,Cv)}function Cv(e,t){let n=bg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Sv(n)}var wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tv(e){return e.replace(wv,Ev)}function Ev(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ey(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ty={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ny={302:`ENVMAP_MODE_REFRACTION`},ry={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function iy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ty[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ny[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ry[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(vv).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vv).join(`
`)).length>0&&(g+=`
`)):(h=[ey(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(vv).join(`
`),g=[ey(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:bg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=gv[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,bg.colorspace_pars_fragment,function(e,t){let n=function(e){oi._getMatrix(mv,oi.workingColorSpace,e);let t=`mat3( ${mv.elements.map(e=>e.toFixed(4))} )`;switch(oi.getTransfer(e)){case ar:return[t,`LinearTransferOETF`];case or:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(oi.getLuminanceCoefficients(_v),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_v.x.toFixed(4)}, ${_v.y.toFixed(4)}, ${_v.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(vv).join(`
`)),o=Sv(o),o=yv(o,n),o=bv(o,n),s=Sv(s),s=yv(s,n),s=bv(s,n),o=Tv(o),s=Tv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=dv(i,i.VERTEX_SHADER,v),x=dv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=hv(i,b,`vertex`),n=hv(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new uv(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,fv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ay=0,oy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sy(e),t.set(e,n)),n}},sy=class{constructor(e){this.id=ay++,this.code=e,this.usedTimes=0}};function cy(e,t,n,r,i,a){let o=new oa,s=new oy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=i_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,P=re&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,F=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:oi.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:P,envMapMaxLod:P?ft.length-1:null,envMapSize:P?ft[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:F,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&oi.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&oi.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=i_[t];n=cm.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new iy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ly(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function uy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fy(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||uy),r.length>1&&r.sort(t||dy),i.length>1&&i.sort(t||dy)}}}function py(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new fy,e.set(t,[i])):n>=r.length?(i=new fy,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function my(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new H};break;case`SpotLight`:n={position:new B,direction:new B,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}var hy=0;function gy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _y(e){let t=new my,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new Si,o=new Si;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(gy);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=hy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function vy(e){let t=new _y(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function yy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new vy(e),t.set(n,[a])):r>=i.length?(a=new vy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var by=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xy=`uniform sampler2D shadow_pass;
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
}`,Sy=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Cy=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],wy=new Si,Ty=new B,Ey=new B;function e2(e,t,n){let r=new gu,i=new z,a=new z,o=new _i,s=new mm,c=new hm,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new dm({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:by,fragmentShader:xy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ac;m.setAttribute(`position`,new hs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new tu(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){L(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new yi(i.x,i.y,{format:ut,type:Te,minFilter:he,magFilter:he,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new md(i.x,i.y,we),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=F,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=fe,d.map.depthTexture.magFilter=fe}else l.isPointLight?(d.map=new xg(i.x),d.map.depthTexture=new hd(i.x,Ce)):(d.map=new yi(i.x,i.y),d.map.depthTexture=new md(i.x,i.y,Ce)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=F,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=he,d.map.depthTexture.magFilter=he):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=fe,d.map.depthTexture.magFilter=fe);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ty.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ty),Ey.copy(e.position),Ey.add(Sy[t]),e.up.copy(Cy[t]),e.lookAt(Ey),e.updateMatrixWorld(),n.makeTranslation(-Ty.x,-Ty.y,-Ty.z),wy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(wy,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new yi(i.x,i.y,{format:ut,type:Te}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function t2(e,t){let n=new function(){let t=!1,n=new _i,r=null,i=new _i(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=hr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new _i().fromArray(ne),P=new _i().fromArray(N);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function n2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new z,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ur(`canvas`)}function v(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ar:oi.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=oi.getPrimaries(oi.workingColorSpace),r=o.colorSpace===``?null:oi.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ce(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(P(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===st,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[le]:e.REPEAT,[ue]:e.CLAMP_TO_EDGE,[de]:e.MIRRORED_REPEAT},N={[fe]:e.NEAREST,[pe]:e.NEAREST_MIPMAP_NEAREST,[me]:e.NEAREST_MIPMAP_LINEAR,[he]:e.LINEAR,[ge]:e.LINEAR_MIPMAP_NEAREST,[_e]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function P(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&mr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=fe,s=s!==1003&&s!==1006&&a.mipmaps.length>0?pe:fe),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,N[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,N[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=oi.getPrimaries(oi.workingColorSpace),r=o.colorSpace===``?null:oi.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=Ce(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);P(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===st,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=_g(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=_g(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=we(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=we(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,xe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=xe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(i.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(oi.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),P(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),P(c,a),se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),P(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function r2(e,t){return{convert:function(n,r=``){let i,a=oi.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var i2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a2=`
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

}`,o2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dm({vertexShader:i2,fragmentShader:a2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tu(new em(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},s2=class extends gr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new o2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new z,C=null,w=null,T=new Sh;T.viewport=new _i;let E=new Sh;E.viewport=new _i;let D=[T,E],O=new ng,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new eo,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new eo,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new eo,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?st:F,a=_.stencil?tt:Ce);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new yi(d.textureWidth,d.textureHeight,{format:ot,type:ve,depthTexture:new md(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new yi(f.framebufferWidth,f.framebufferHeight,{format:ot,type:ve,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=yr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,N=new vg;N.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Sh,o.layers.enable(n),o.viewport=new _i,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new gd,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},c2=new Si,l2=new V;l2.set(-1,0,0,0,1,0,0,0,1);function u2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(c2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(l2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,sm(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function d2(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var f2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),p2=null,m2=class{constructor(e={}){let{canvas:t=function(){let e=ur(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ve}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ft,dt,lt]),g=new Set([ve,Ce,xe,tt,Ee,et]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=rr;let j=0,ee=0,M=null,te=-1,ne=null,N=new _i,re=new _i,P=null,ie=new H(0),ae=0,oe=t.width,se=t.height,ce=1,le=null,de=null,fe=new _i(0,0,oe,se),pe=new _i(0,0,oe,se),me=!1,ge=new gu,ye=new vu,be=!1,Se=!1,we=new Si,nt=new B,rt=new _i,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return M===null?ce:1}let F=n;function st(e,n){return t.getContext(e,n)}let ct,pt,I,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),F===null){let t=`webgl2`;if((F=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),R(`WebGLRenderer: `+e.message),e}function cn(){ct=new C_(F),ct.init(),an=new r2(F,ct),pt=new d_(F,ct,e,an),I=new t2(F,ct),pt.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),mt=new E_(F),ht=new ly,gt=new n2(F,ct,I,ht,pt,an,mt),_t=new S_(T),vt=new yg(F),on=new l_(F,vt),yt=new w_(F,vt,mt,on),bt=new t1(F,yt,vt,on,mt),tn=new e1(F,pt,gt),Tt=new f_(ht),xt=new cy(T,_t,ct,pt,on,Tt),St=new u2(T,ht),Ct=new py,wt=new yy(ct),en=new c_(T,_t,I,bt,p,s),Et=new e2(T,bt,pt),sn=new d2(F,mt,pt,I),nn=new u_(F,ct,mt),rn=new T_(F,ct,mt),mt.programs=xt.programs,T.capabilities=pt,T.extensions=ct,T.properties=ht,T.renderLists=Ct,T.shadowMap=Et,T.state=I,T.info=mt}m!==1009&&(w=new r1(m,t.width,t.height,o,r,i));let ln=new s2(T,F);function un(e){e.preventDefault(),fr(`WebGLRenderer: Context Lost.`),E=!0}function dn(){fr(`WebGLRenderer: Context Restored.`),E=!1;let e=mt.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;cn(),mt.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function fn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=ht.get(e).programs;t!==void 0&&(t.forEach(function(e){xt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&xt.releaseShaderCache(e)})(e),ht.remove(e)}(t)}function mn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),be===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.xr=ln,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&e!==ce&&(ce=e,this.setSize(oe,se,!1))},this.getSize=function(e){return e.set(oe,se)},this.setSize=function(e,n,r=!0){ln.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,se=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*ce,se*ce).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,se=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),I.viewport(N.copy(fe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),I.scissor(re.copy(pe).multiplyScalar(ot()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){I.setScissorTest(me=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),w!==null&&w.dispose(),en.dispose(),Ct.dispose(),wt.dispose(),gt.dispose(),ht.dispose(),_t.dispose(),bt.dispose(),yt.dispose(),on.dispose(),sn.dispose(),xt.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,gn),ln.removeEventListener(`sessionend`,_n),vn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=it),gt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:oi.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=_t.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ht.get(r),b=x.state.lights;if(be===!0&&(Se===!0||e!==ne)){let t=e===ne&&r.id===te;Tt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Tt.numPlanes||v.numIntersection!==Tt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=ht.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Tn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,nt.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,gt),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,gt),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,gt),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,gt)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,gt),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,gt),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,gt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&tn.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(p2===null&&(p2=new ru(f2,16,16,ut,Te),p2.name=`DFG_LUT`,p2.minFilter=he,p2.magFilter=he,p2.wrapS=ue,p2.wrapT=ue,p2.generateMipmaps=!1,p2.needsUpdate=!0),p2)),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&St.refreshFogUniforms(j,a),St.refreshMaterialUniforms(j,r,ce,se,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}uv.upload(F,En(v),j,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(uv.upload(F,En(v),j,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,w),sn.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=yt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=nn;if(c!==null&&(h=vt.get(c),(g=rn).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*ot()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*ot()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?vt.get(c).bytesPerElement:1,o=ht.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=wt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),Se=this.localClippingEnabled,(be=Tt.init(this.clippingPlanes,Se))===!0&&Tt.setGlobalState(this.clippingPlanes,t),D!==null&&Et.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ht.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){vn.stop()}function _n(){vn.start()}let vn=new vg;function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ye:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=bt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ye:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=bt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,rt.z,s,t)}}else a.visible&&b.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function bn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),be===!0&&Tt.setGlobalState(T.clippingPlanes,n),r&&I.viewport(N.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function xn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new yi(1,1,{generateMipmaps:!0,type:e?Te:ve,minFilter:_e,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oi.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||N;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),at&&en.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),be===!0&&Tt.setGlobalState(T.clippingPlanes,r),Sn(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=it);let r=ht.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=xt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=xt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return er(e,s),d}else s.uniforms=xt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=xt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),er(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=uv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function er(e,t){let n=ht.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e){let t=ht.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}vn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){hn=e,ln.setAnimationLoop(e),e===null?vn.stop():vn.start()},ln.addEventListener(`sessionstart`,gn),ln.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=wt.get(e,C.length),x.init(t),x.state.textureUnits=gt.getTextureUnits(),C.push(x),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ye.setFromArrayCamera(t):ge.setFromProjectionMatrix(we,lr,t.reversedDepth),Se=this.localClippingEnabled,be=Tt.init(this.clippingPlanes,Se),b=Ct.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,T.sortObjects)}yn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(le,de),(at=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&en.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),be===!0&&Tt.beginShadows();let i=x.state.shadowsArray;if(Et.render(i,e,t),be===!0&&Tt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xn(n,r,e,i[t]);at&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bn(b,e,n,n.viewport)}}else r.length>0&&xn(n,r,e,t),at&&en.render(e),bn(b,e,t)}M!==null&&ee===0&&(gt.updateMultisampleRenderTarget(M),gt.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),on.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],gt.setTextureUnits(x.state.textureUnits),be===!0&&Tt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=ht.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ht.get(e.texture).__webglTexture=t,ht.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ht.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=ht.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),re.copy(e.scissor),P=e.scissorTest,I.viewport(N),I.scissor(re),I.setScissorTest(P),te=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,ht.get(e.texture).__webglTexture,ht.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ht.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ht.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?ht.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,N.copy(e.viewport),re.copy(e.scissor),P=e.scissorTest}else N.copy(fe).multiplyScalar(ce).round(),re.copy(pe).multiplyScalar(ce).round(),P=me;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(N),I.scissor(re),I.setScissorTest(P),i){let r=ht.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=ht.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=ht.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ht.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ht.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=tr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ht.get(e),r=ht.get(t),h=ht.get(n.__renderTarget),g=ht.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ht.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ht.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ht.has(e)){let n=ht.get(e),r=ht.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){ht.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,I.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return lr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=oi._getDrawingBufferColorSpace(e),t.unpackColorSpace=oi._getUnpackColorSpace()}},W=(e,t=20,n=14)=>new nm(e,t,n),G=(e,t,n,r=20)=>new yd(e,t,n,r),K=(e,t,n=28,r=Math.PI*2)=>new rm(e,t,8,n,r),q=(e,t,n)=>new _d(e,t,n);function J(e,t,n,r=.05){let i=new yf,a=e/2-r,o=t/2-r,s=Math.PI/2;i.absarc(a,o,r*.5,0,s),i.absarc(-a,o,r*.5,s,s*2),i.absarc(-a,-o,r*.5,s*2,s*3),i.absarc(a,-o,r*.5,s*3,s*4);let c=new Cp(i,{depth:Math.max(.001,n-r),bevelThickness:r*.5,bevelSize:r*.5,bevelSegments:2,curveSegments:3});return c.translate(0,0,-(n-r)/2),c}function h2(e,t){let n=[];for(let r of[-1,1])for(let i=0;i<=7;i++){let a=(r<0?i-7:i)/7*(Math.PI/2);n.push(new z(Math.cos(a)*e+1e-4,Math.sin(a)*e+r*t/2))}return new Ep(n,14)}var g2=(e,t=24)=>new Ep(e.map(e=>new z(e[0],e[1])),t),_2=(e,t,n)=>`#`+new H(e).lerp(new H(t),n).getHexString(),v2=7,y2=()=>(v2=v2*16807%0x7fffffff)/0x7fffffff,b2={value:new B(0,0,-10)},x2={value:[0,1,2,3].map(()=>new B(0,0,-10))};function S2(e=1,t={}){let n=new pm({vertexColors:!0,roughness:.82,side:2,...t});return n.userData={sat:{value:e},pool:{value:0}},n.onBeforeCompile=e=>{e.uniforms.uSat=n.userData.sat,e.uniforms.uWave=b2,e.uniforms.uPools=x2,e.uniforms.uPool=n.userData.pool,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vFlat;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 flatPos = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
        flatPos = instanceMatrix * flatPos;
        #endif
        vFlat = (modelMatrix * flatPos).xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uSat;
uniform vec3 uWave;
uniform vec3 uPools[4];
uniform float uPool;
varying vec2 vFlat;
float inside(vec3 c) { return 1. - smoothstep(c.z - 5., c.z, distance(vFlat, c.xy)); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float grey = dot(diffuseColor.rgb, vec3(.3, .59, .11)) * .6 + .16;
        float pool = uPool * max(max(inside(uPools[0]), inside(uPools[1])), max(inside(uPools[2]), inside(uPools[3])));
        diffuseColor.rgb = mix(grey * vec3(1.03, 1., .95), diffuseColor.rgb, max(max(uSat, pool), inside(uWave)));`)},n.customProgramCacheKey=()=>`fade`,n}function C2(e={}){let t=S2(1,e);return t.userData.pool.value=1,t}var w2=S2(1);function Y(e,t,n,r=[0,0,0],i=3,a=w2){let o=new tu(function(e){let t=new Si,n=new V,r=new ei,i=new B,a=e.map(e=>e[0].index?e[0].toNonIndexed():e[0]),o=a.reduce((e,t)=>e+t.attributes.position.count,0),s=new Float32Array(o*3),c=new Float32Array(o*3),l=new Float32Array(o*3),u=0;a.forEach((a,o)=>{let[,d,f=[0,0,0],p=[0,0,0],m=1]=e[o],h=new H(d),g=typeof m==`number`?new B(m,m,m):new B(...m);t.compose(new B(...f),r.setFromEuler(new aa(...p)),g),n.getNormalMatrix(t);let _=a.attributes.position,v=a.attributes.normal;for(let e=0;e<_.count;e++,u+=3)i.fromBufferAttribute(_,e).applyMatrix4(t).toArray(s,u),i.fromBufferAttribute(v,e).applyMatrix3(n).normalize().toArray(c,u),h.toArray(l,u)});let d=new ac;return d.setAttribute(`position`,new hs(s,3)),d.setAttribute(`normal`,new hs(c,3)),d.setAttribute(`color`,new hs(l,3)),d}(n),a);return o.position.set(...r),o.castShadow=!!(i&1),o.receiveShadow=!!(i&2),t&&(o.userData.w=t),e.add(o),o}function X(e,t=0,n=0,r=0){let i=new Ta;return i.position.set(t,n,r),e.add(i),i}function T2(e,t){e.updateMatrixWorld(!0);let n=e.matrixWorld.clone().invert(),r=new Map,i=[];e.traverse(e=>{if(!(e instanceof tu)||e.userData.keep)return;let t=`${e.userData.w??``}|${e.castShadow}|${e.receiveShadow}`;r.set(t,[...r.get(t)??[],e]),i.push(e)});for(let i of r.values()){let r=i.reduce((e,t)=>e+t.geometry.attributes.position.count,0),a=new ac;for(let e of[`position`,`normal`,`color`]){let t=new Float32Array(r*3),o=0;for(let r of i){let i=r.geometry.attributes[e].clone(),a=n.clone().multiply(r.matrixWorld);e===`position`&&i.applyMatrix4(a),e===`normal`&&i.applyNormalMatrix(new V().getNormalMatrix(a)),t.set(i.array,o),o+=i.array.length}a.setAttribute(e,new hs(t,3))}let o=new tu(a,t);o.castShadow=i[0].castShadow,o.receiveShadow=i[0].receiveShadow,o.userData={...i[0].userData},e.add(o)}i.forEach(e=>{e.removeFromParent(),e.geometry.dispose()})}function E2(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new pd(r);return i.colorSpace=rr,i.anisotropy=8,i}var e4=(e,t,n,r,i,a=`#fff8ec`)=>{e.push([q(1.25,1.75,.12),a,[t,n,r+.03]],[q(1,1.5,.14),`#8fc3d6`,[t,n,r+.05]],[q(.07,1.5,.18),a,[t,n,r+.05]],[q(1,.07,.18),a,[t,n+.15,r+.05]]);for(let a of[-1,1])e.push([q(.42,1.6,.1),i,[t+a*.86,n,r+.06]]);e.push([q(1.5,.13,.34),a,[t,n-.92,r+.12]])};function t4(e,t,n,r,i,a,o=2){let s=X(e),c=[],l=3.9+o*2.9;c.push([q(t,l,6),n,[0,l/2,-3]],[q(t+.35,.3,6.3),`#fff6e8`,[0,l,-3]],[q(t+.15,.18,6.1),`#fff6e8`,[0,3.95,-3]]);let u=Math.round(t/3.4);for(let e=0;e<o;e++)for(let n=0;n<u;n++){let r=(n-(u-1)/2)*(t/u),a=5.45+e*2.9;if(e4(c,r,a,0,i),(n+e)%2==0){c.push([J(1.4,.3,.36,.08),`#d9805f`,[r,a-.75,.28]]);for(let e=0;e<6;e++)c.push([W(.13,8,6),[`#f2607d`,`#ffd257`,`#ff9db0`][e%3],[r-.55+e*.22,a-.55+e%2*.07,.32]]);c.push([J(1.3,.14,.3,.05),`#6fb560`,[r,a-.6,.27]])}}Y(s,a,c);let d=[[new yd(.62,.72,2.1,4,1),r,[0,l+1.2,-3],[0,.7854,0],[t,1,6.1]]];for(let e=0;e<u;e++){let n=(e-(u-1)/2)*(t/u)*.86;d.push([q(1,1.2,1),`#fff6e8`,[n,l+.95,-.25]],[q(.7,.8,1.04),`#8fc3d6`,[n,l+.95,-.23]],[new yd(.02,.86,.5,4),r,[n,l+1.78,-.25],[0,.7854,0]])}return d.push([q(.7,1.5,.7),`#dc9a80`,[t*.3,l+2.6,-3.6]],[q(.85,.18,.85),`#fff6e8`,[t*.3,l+3.35,-3.6]]),Y(s,`roof`,d),s}function n4(e,t,n,r){let{wall:i,roof:a,shutter:o,front:s,awning:c}=t,l=t4(e,11,i,a,o,`shop`,2);Y(l,`shop`,[[q(10.4,3.7,.3),s,[0,1.85,.1]],[q(10.6,.28,.5),_2(s,`#000000`,.15),[0,.14,.2]],[q(.3,3.5,.42),_2(s,`#ffffff`,.2),[-5.05,1.85,.15]],[q(.3,3.5,.42),_2(s,`#ffffff`,.2),[5.05,1.85,.15]]]),Y(l,`shop_window`,[[q(5.7,2.15,.1),_2(s,`#ffffff`,.45),[-1.7,1.62,.25]],[q(5.35,1.8,.12),`#ffefcf`,[-1.7,1.62,.27]],[q(5.7,.14,.85),`#c98f62`,[-1.7,.62,.62]],[q(5.7,.5,.12),_2(s,`#000000`,.12),[-1.7,.34,.3]]]),Y(l,`door`,[[J(1.9,2.75,.16,.1),_2(s,`#ffffff`,.45),[3.1,1.38,.24]],[J(1.55,2.5,.2,.1),_2(s,`#000000`,.22),[3.1,1.27,.28]],[J(1.1,1.25,.22,.08),`#bfe4ee`,[3.1,1.7,.3]],[W(.08),`#ffd257`,[3.66,1.1,.42]]]);let u=[];for(let e=0;e<12;e++){let t=-4.95+e*.9,n=e%2?`#fffaf2`:c;u.push([q(.9,.07,1.75),n,[t,3.02,1.02],[.42,0,0]],[G(.45,.45,.07,16),n,[t,2.62,1.83],[1.5708,0,0]])}Y(l,`awning`,u);let d=new tu(new em(5.6,.86),n);return d.position.set(0,3.83,.36),d.userData={w:`shop`,keep:!0},Y(l,``,[[J(5.9,1.05,.14,.14),_2(s,`#000000`,.25),[0,3.83,.27]]]),l.add(d),r?.(l),l}var r4=.7;function i4(e){for(let[t,n]of[[-3.7,`#f2607d`],[-2.5,`#6f9be0`]])Y(e,`dress`,[[G(.03,.03,.5,8),`#a9714b`,[0,.15,0]],[G(.2,.2,.05,14),`#a9714b`,[0,.03,0]],[g2([[.34,0],[.3,.12],[.13,.5],[.17,.72],[.13,.86],[.03,.88]]),n,[0,.32,0]],[K(.135,.025),`#fff4e0`,[0,.82,0],[1.5708,0,0]]],[t,r4,.62]);Y(e,`hat`,[[G(.36,.36,.04,24),`#ffd257`,[0,.42,0]],[W(.21),`#ffd257`,[0,.46,0],[0,0,0],[1,.85,1]],[K(.21,.03),`#e84f6e`,[0,.48,0],[1.5708,0,0]],[G(.05,.14,.42,12),`#a9714b`,[0,.21,0]]],[-1.2,r4,.66]),Y(e,`shoe`,[-.17,.17].flatMap(e=>[[W(.13),`#e8453c`,[e,.1,.08],[0,0,0],[.85,.75,1.35]],[G(.1,.11,.16,14),`#e8453c`,[e,.14,-.08]],[q(.18,.04,.42),`#fff4e0`,[e,.02,.03]]]),[0,r4,.72])}function a4(e){[[`#e8453c`,-3.9],[`#f2607d`,-3.35],[`#b83a66`,-2.8]].forEach(([t,n])=>Y(e,`lipstick`,[[G(.13,.14,.36,18),`#ffd98a`,[0,.18,0]],[G(.11,.11,.14,18),`#fff4e0`,[0,.42,0]],[G(.09,.09,.24,18),t,[0,.56,0]],[W(.09),t,[0,.68,0],[.5,0,0],[1,.9,1]]],[n,r4,.66])),Y(e,`mirror`,[[G(.38,.38,.07,30),`#ffd98a`,[0,.75,0],[1.5708,0,0]],[G(.32,.32,.09,30),`#d5f0f7`,[0,.75,.01],[1.5708,0,0]],[G(.04,.04,.35,10),`#ffd98a`,[0,.22,0]],[G(.2,.24,.06,18),`#ffd98a`,[0,.04,0]]],[-1.6,r4,.62]),Y(e,`bow`,[[W(.2),`#ffb9c8`,[-.2,.22,0],[0,0,.3],[1,.75,.5]],[W(.2),`#ffb9c8`,[.2,.22,0],[0,0,-.3],[1,.75,.5]],[W(.09),`#e84f6e`,[0,.22,.05]]],[-.3,r4,.7])}var o4=([e,t,n],r=1)=>[...[-1,1].flatMap(i=>[[W(.19,18,14),`#f2607d`,[e+i*.19*r,t+.02*r,n],[0,i*.2,i*.3],[r,.74*r,.5*r]],[W(.09,12,10),`#d84467`,[e+i*.17*r,t+.02*r,n+.055*r],[0,0,i*.3],[r,.6*r,.5*r]],[J(.11,.26,.04,.03),`#f2607d`,[e+i*.09*r,t-.17*r,n],[0,0,i*.4],r]]),[W(.075,14,10),`#ffd257`,[e,t,n+.06*r],[0,0,0],r]];function s4(e){Y(e,`pan`,[[G(.42,.36,.42,24),`#5d7387`,[0,.22,0]],[K(.42,.035),`#7f95a8`,[0,.43,0],[1.5708,0,0]],[G(.38,.38,.04,24),`#f5a24a`,[0,.4,0]],[K(.12,.03),`#5d7387`,[-.5,.3,0]],[K(.12,.03),`#5d7387`,[.5,.3,0]]],[-3.7,r4,.66]),[-2.5,-2.05,-1.6].forEach(t=>Y(e,`bread`,[[h2(.13,.5),`#dda25c`,[0,.17,0],[1.35,0,.15]],...[-.16,0,.16].map(e=>[q(.2,.02,.04),`#f8dca8`,[0,.3,e],[0,.5,0]])],[t,r4,.68])),[-.75,-.35,-.55].forEach((t,n)=>Y(e,`tomato`,[[W(.18),`#e8453c`,[0,.16,0],[0,0,0],[1,.86,1]],[new bd(.1,.05,5),`#4f9b4a`,[0,.32,0]]],[t,r4+(n==2?.28:0),.68]))}function c4(e,t,n,r,i){let a=t4(e,t,n,r,i,`building`,2);Y(a,`building`,[[q(t-.4,3.4,.2),_2(n,`#ffffff`,.35),[0,1.75,.03]]]);for(let e=0;e<3;e++){let n=(e-1)*t/3.2;if(e==1)Y(a,`door`,[[J(1.7,2.7,.2,.1),`#fff6e8`,[n,1.35,.12]],[J(1.35,2.4,.26,.1),i,[n,1.2,.14]],[W(.07),`#ffd257`,[n+.45,1.1,.32]]]);else{let e=[];e4(e,n,1.95,.12,i),Y(a,`building`,e)}}return a}var l4=(e,t,n,r,i,a)=>e.push([new Tp(i,i<.5?1:2),a,[t,n,r],[y2()*3,y2()*3,0],[1,.88,1]]);function u4(e,t=1){let n=X(e);n.scale.setScalar(t);let r=[[g2([[.34,0],[.22,.3],[.17,1.2],[.2,2.4],[.02,2.5]],12),`#a9714b`]];r.push([h2(.08,.9),`#a9714b`,[.35,2.1,0],[0,0,-.8]],[h2(.07,.8),`#a9714b`,[-.32,2.2,.1],[0,0,.8]]),[[0,3.5,0,1.25],[.95,3,.2,.85],[-.95,3.05,-.1,.9],[.1,3,.95,.85],[-.1,3,-.95,.85],[.5,4.2,-.2,.8],[-.5,4.15,.25,.78]].forEach((e,t)=>l4(r,...e,[`#7cc36a`,`#8ccf74`,`#6fb560`][t%3]));for(let e=0;e<46;e++){let t=y2()*6.28,n=y2()*2-.5;l4(r,Math.cos(t)*1.5*Math.cos(n*.6),3.4+Math.sin(n)*1.15,Math.sin(t)*1.5*Math.cos(n*.6),.24+y2()*.2,[`#9bdb82`,`#7cc36a`,`#86cb70`][e%3])}return Y(n,`tree`,r),[[1.3,2.7,.9],[-1.2,2.75,1],[.1,2.55,1.7],[1.5,3.4,.3],[-1.4,3.6,.6]].forEach(e=>Y(n,`apple`,[[W(.17,14,10),`#ef4f45`],[G(.02,.02,.14,5),`#6b4632`,[0,.2,0]]],e,1)),n}function d4(e,t=1){let n=X(e);n.scale.setScalar(t);let r=[];for(let e=0;e<11;e++)r.push([G(.17-e*.006,.22-e*.006,.42,12),e%2?`#c9976a`:`#b98556`,[Math.sin(e*.12)*.5,.2+e*.38,0],[0,0,-.06]]);for(let e=0;e<9;e++){let t=e/9*6.283;for(let e=0;e<6;e++){let n=.28+e*.34,i=4.6499999999999995+Math.sin(e*.55)*.32-e*e*.055;r.push([new nm(.27,8,5),e%2?`#5fbf8c`:`#4dae7c`,[.46+Math.cos(t)*n,i,Math.sin(t)*n],[0,-t,-.1-e*.16],[1,.18,.85-e*.08]])}}for(let e=0;e<3;e++)r.push([W(.17,10,8),`#8a5a3c`,[.46+Math.cos(e*2.1)*.22,4.3,Math.sin(e*2.1)*.22]]);return Y(n,`palm`,r),n}function f4(e){let t=X(e),n=[];for(let e=0;e<4;e++)n.push([J(2.3,.07,.15,.04),e%2?`#ef9d68`:`#e98f5c`,[0,.52,-.2+e*.17]]);for(let e=0;e<3;e++)n.push([J(2.3,.15,.06,.04),e%2?`#ef9d68`:`#e98f5c`,[0,.75+e*.19,-.32-e*.035],[-.18,0,0]]);for(let e of[-.95,.95])n.push([J(.1,.5,.55,.04),`#4a6272`,[e,.25,0]],[J(.1,.72,.08,.03),`#4a6272`,[e,.86,-.37],[-.18,0,0]],[h2(.05,.45),`#4a6272`,[e,.78,.02],[1.5708,0,0]]);return Y(t,`bench`,n),t}function p4(e){let t=X(e);Y(t,`pot`,[[J(1.9,.55,.75,.1),`#d9805f`,[0,.3,0]],[J(2.05,.14,.88,.06),`#e8987a`,[0,.58,0]]]);let n=[];for(let e=0;e<15;e++){let t=-.8+e%5*.4+(y2()-.5)*.1,r=-.22+(e/5|0)*.22,i=.32+y2()*.3,a=[`#f2607d`,`#ffd257`,`#b98be0`,`#ff9db0`,`#fff4e0`][e*2%5];n.push([G(.02,.02,i,5),`#5aa45a`,[t,.6+i/2,r]],[W(.075,8,6),a==`#ffd257`?`#e98f5c`:`#ffd257`,[t,.62+i,r+.03]]);for(let e=0;e<6;e++)n.push([W(.075,8,6),a,[t+Math.cos(e*1.047)*.11,.62+i+Math.sin(e*1.047)*.11,r],[0,0,0],[1,1,.6]])}for(let e=0;e<8;e++)n.push([W(.13,8,6),`#7cc36a`,[-.8+e*.23,.66,(e%2-.5)*.3],[0,0,0],[1,.7,1]]);return Y(t,`flower`,n),t}var m4=(e,t,n)=>Y(e,`street_lamp`,[[G(.2,.26,.25,14),`#4a6272`,[0,.12,0]],[G(.06,.09,3.3,12),`#4a6272`,[0,1.75,0]],[W(.11),`#4a6272`,[0,.9,0]],[G(.24,.15,.5,6),`#ffe9a6`,[0,3.62,0]],[G(.05,.34,.25,6),`#4a6272`,[0,3.98,0]],[W(.07),`#4a6272`,[0,4.14,0]],[G(.2,.1,.1,6),`#4a6272`,[0,3.35,0]]],[t,0,n]),h4=(e,t)=>Y(e,`cloud`,[[W(1.6),`#ffffff`,[0,0,0],[0,0,0],[1.4,.8,1]],[W(1.2),`#ffffff`,[1.9,-.1,.2],[0,0,0],[1.2,.8,1]],[W(1.15),`#ffffff`,[-1.9,-.15,0],[0,0,0],[1.2,.75,1]],[W(1),`#ffffff`,[.5,.8,0]]],t,0),g4=(e,t,n)=>Y(e,`shirt`,[[J(.5,.6,.16,.09),t,[0,0,0]],[h2(.09,.24),t,[-.32,.12,0],[0,0,-.55]],[h2(.09,.24),t,[.32,.12,0],[0,0,.55]],[K(.1,.03,18),_2(t,`#ffffff`,.5),[0,.3,.03],[Math.PI/2,0,0]],...[.12,-.02,-.16].map(e=>[W(.022,8,6),`#ffffff`,[0,e,.1]]),[G(.014,.014,.2,6),`#4a6272`,[0,.42,0]]],n),_4=(e,t,n)=>Y(e,`pants`,[[J(.4,.2,.16,.07),t,[0,.26,0]],[h2(.1,.46),t,[-.1,-.05,0],[0,0,-.06]],[h2(.1,.46),t,[.1,-.05,0],[0,0,.06]],[G(.014,.014,.2,6),`#4a6272`,[0,.42,0]]],n),v4=(e,t,n)=>Y(e,`shoe`,[[W(.13),`#e8453c`,[0,.1,.08],[0,0,0],[.85,.75,1.35]],[G(.1,.11,.16,14),`#e8453c`,[0,.14,-.08]],[q(.18,.04,.42),`#fff4e0`,[0,.02,.03]]],t,3,n);function y4(e,t){let n=[];for(let e=0;e+1<t.length;e++){let[r,i]=t[e],[a,o]=t[e+1],s=Math.hypot(a-r,o-i),c=Math.max(1,Math.round(s/.55)),l=(a-r)/s,u=(o-i)/s;for(let e=0;e<c;e++){let t=e%2?.12:-.12,a=r+e/c*l*s-u*t,o=i+e/c*u*s+l*t;n.push([G(.08,.08,.012,12),`#8b6b53`,[a,.02,o]]);for(let e of[-.7,0,.7]){let t=Math.cos(e),r=Math.sin(e),i=l*t-u*r,s=u*t+l*r;n.push([G(.032,.032,.012,8),`#8b6b53`,[a+i*.13,.02,o+s*.13]])}}}return Y(e,``,n,[0,0,0],2)}var b4=(e,t,n=1,r)=>Y(e,`onion`,x4(n),t,3,r),x4=(e,t=[0,0,0])=>[[W(.15*e,14,10),`#dd9a55`,[t[0],t[1]+.13*e,t[2]],[0,0,0],[1,.88,1]],[new bd(.055*e,.13*e,8),`#c98343`,[t[0],t[1]+.3*e,t[2]]],[K(.146*e,.006*e,18),`#b9713a`,[t[0],t[1]+.13*e,t[2]],[0,.6,0],[1,.88,1]],[K(.146*e,.006*e,18),`#b9713a`,[t[0],t[1]+.13*e,t[2]],[0,2.1,0],[1,.88,1]]],S4=(e,t=[0,0,0],n=0)=>{let r=Math.cos(n),i=Math.sin(n),a=(n,a)=>[t[0]+i*n*e,t[1]+a*e,t[2]+r*n*e];return[[new bd(.085*e,.46*e,12),`#f0813a`,a(0,.085),[Math.PI/2,0,-n]],...[-.35,0,.35].map(t=>[h2(.022*e,.16*e),`#5aa94e`,a(-.3,.11),[Math.PI/2,0,-n+t]])]},C4=(e,t,n=1,r)=>Y(e,`carrot`,S4(n),t,3,r),w4=(e,t,n=1,r)=>Y(e,`salt`,[[G(.12*n,.13*n,.26*n,18),`#f4fbff`,[0,.13*n,0]],[G(.13*n,.13*n,.07*n,18),`#4a90c8`,[0,.29*n,0]],[G(.134*n,.14*n,.1*n,18),`#8cc4ea`,[0,.12*n,0]]],t,3,r);function T4(e,t,n){if(Y(e,``,[[J(1.15,.2,.62,.04),`#c98f62`,[0,.1,0]]]),t===`onion`){let t=[];for(let e=0;e<8;e++)t.push(...x4(.95,[-.38+e%4*.255,.17,e<4?.13:-.13]));for(let e of[-.25,0,.25])t.push(...x4(.95,[e,.37,0]));Y(e,`onion`,t,[0,0,0],3,n)}else if(t===`carrot`){let t=[];for(let e=0;e<6;e++)t.push(...S4(1.15,[-.42+e*.168,.19,e%2*.05],e%3*.12-.1));for(let e=0;e<4;e++)t.push(...S4(1.15,[-.27+e*.18,.33,.03],.15-e*.1));Y(e,`carrot`,t,[0,0,0],3,n)}else{Y(e,`salt`,[[g2([[.44,0],[.3,.14],[.13,.27],[.01,.31]],22),`#fbfdff`,[-.17,.19,0],[0,0,0],[.8,1,.62]]],[0,0,0],3,n);for(let t of[-.13,.15])w4(e,[.38,.19,t],.95,n)}}function E4(e,t){Y(e,``,[[J(2.2,.84,.8,.06),`#d9a878`,[0,.42,0]],[J(2.36,.08,.94,.04),`#fff1df`,[0,.88,0]],...[-.7,0,.7].map(e=>[J(.6,.6,.04,.03),`#c98f62`,[e,.42,.4]]),...[[-1.08,.42],[1.08,.42],[-1.08,-1.2],[1.08,-1.2]].map(([e,t])=>[G(.045,.045,2.6,10),`#a9714b`,[e,1.3,t]])]);let n=[];for(let e=0;e<6;e++){let r=-1.05+e*.42,i=e%2?`#fffaf2`:t;n.push([q(.42,.06,2.1),i,[r,2.68,-.35],[.16,0,0]],[G(.21,.21,.06,14),i,[r,2.5,.68],[Math.PI/2,0,0]])}Y(e,`awning`,n)}var e3={onion:b4,carrot:C4,salt:w4,bread:(e,t)=>Y(e,`bread`,[[h2(.13,.42),`#dda25c`,[0,.13,0],[Math.PI/2,0,.4]],...[-.13,0,.13].map(e=>[q(.18,.02,.04),`#f8dca8`,[-e*.4,.255,e]])],t),bowl:(e,t)=>Y(e,``,[[g2([[.02,0],[.12,.01],[.22,.13],[.2,.13],[.1,.03],[.02,.03]],22),`#ffffff`],[G(.18,.17,.02,20),`#c9c3bb`,[0,.1,0]]],t),water:(e,t)=>Y(e,``,[[g2([[.02,0],[.17,.01],[.2,.1],[.18,.1],[.15,.03],[.02,.03]],22),`#f2607d`],[G(.17,.16,.02,20),`#8fdcec`,[0,.075,0]]],t)},t3=(e,t,n,r=1)=>e3[t](e,n,r),n3=(e,t,n)=>Y(e,`backpack`,[[J(.44,.52,.24,.12),`#f2b13e`,[0,.27,0]],[J(.34,.24,.1,.06),`#e0892f`,[0,.17,.14]],[J(.45,.16,.26,.07),`#e0892f`,[0,.48,.01]],[W(.028,8,6),`#fff6e8`,[0,.4,.15]],[K(.07,.018,14,Math.PI),`#a9714b`,[0,.54,0]],...[-.13,.13].map(e=>[K(.17,.028,16,Math.PI),`#a9714b`,[e,.28,-.1],[0,Math.PI/2,Math.PI/2]])],t,3,n),r3=(e,t,n)=>Y(e,`book`,[[J(.5,.05,.64,.02),`#7b6fd0`,[0,.03,0]],[q(.45,.1,.59),`#fff8ee`,[.01,.1,0]],[J(.5,.05,.64,.02),`#7b6fd0`,[0,.17,0]],[J(.07,.19,.64,.03),`#5f54b5`,[-.24,.1,0]],[J(.26,.02,.14,.01),`#ffe08a`,[.02,.2,-.1]]],t,3,n),i3=(e,t,n)=>Y(e,`clock`,[[G(.26,.32,.16,20),`#3f6f8f`,[0,.08,0]],[G(.07,.09,2.3,12),`#3f6f8f`,[0,1.2,0]],[G(.5,.5,.24,36),`#3f6f8f`,[0,2.7,0],[Math.PI/2,0,0]],...[1,-1].flatMap(e=>[[G(.42,.42,.02,36),`#fffaf0`,[0,2.7,e*.125],[Math.PI/2,0,0]],...Array.from({length:12},(t,n)=>[W(n%3?.018:.032,8,6),`#a32f3c`,[Math.sin(n*Math.PI/6)*.35,2.7+Math.cos(n*Math.PI/6)*.35,e*.14]]),[J(.045,.24,.02,.01),`#38222b`,[e*-.09,2.655,e*.145],[0,0,e*2.05]],[J(.03,.33,.02,.01),`#38222b`,[e*-.07,2.84,e*.15],[0,0,e*.52]],[W(.035,10,8),`#ffd257`,[0,2.7,e*.15]]]),[W(.1),`#ffd257`,[0,3.28,0]]],t,3,n),a3=`#fffaf2`,o3=`#ffd98a`,s3=`#4a3b48`,c3=`#c9d3dc`,l3=Math.PI,Z=(e,t,n=0,r=0,i=0,a=[0,0,0],o=1)=>[e,t,[n,r,i],a,o],u3=e=>[-1,1].flatMap(e),d3=(e,t)=>t.map(([t,n,r=[0,0,0],i,a=1])=>[t,n,r.map(t=>t*e),i,typeof a==`number`?a*e:a.map(t=>t*e)]),f3=(e,t,n)=>[...Array(e).keys()].flatMap(r=>n((r-(e-1)/2)*t,r)),p3=(e,t,n,r,i=0)=>[Z(G(r,r,n*.8,20),e,i,n*.4),Z(G(r*1.05,r*1.05,n*.2,20),t,i,n*.9)],m3=(e,t,n=.2)=>[Z(G(n,n,.06,28),e,0,.1,.1,[.5,0,0]),...t.map((e,t)=>Z(G(n*.82,n*.82,.02,24),e,0,.133+t*.012,.115-t*.006,[.5,0,0],[1-t*.45,1,1-t*.45])),Z(G(n,n,.05,28),e,0,.36,-.1,[1.35,0,0]),Z(G(n*.84,n*.84,.02,24),`#d5f0f7`,0,.366,-.07,[1.35,0,0])],h3=(e,t)=>[Z(g2([[.02,0],[.13,.01],[.19,.26],[.17,.26],[.12,.04],[.02,.04]],22),e),Z(G(.165,.16,.015,20),t,0,.225),Z(K(.075,.022,16),e,.23,.14),Z(G(.26,.2,.025,24),e,0,.012)],g3=(e,t,n)=>[Z(J(.54,.09,.42,.04),e,0,.14,0,[.62,0,0]),Z(J(.5,.02,.38,.01),`#2f2b38`,0,.184,.032,[.62,0,0]),...[.14,.09].map(e=>Z(K(e,.012,30),t,0,.232,.012,[.62-l3/2,0,0])),...n,Z(J(.46,.12,.05,.02),_2(e,`#000000`,.2),0,.08,-.15)],_3=e=>[Z(K(.04,.01,14,l3*1.4),s3,0,e+.05,0,[0,0,-.6]),...u3(t=>[Z(G(.012,.012,.2,8),`#a9714b`,t*.09,e-.01,0,[0,0,t*1.2])])],v3=(e,t,n,r=.86)=>[..._3(r),Z(g2([[n,0],[n*.86,t*.3],[.1,t],[.14,t+.2],[.11,t+.26],[.02,t+.27]],26),e,0,r-t-.3,0,[0,0,0],[1,1,.5])],y3=(e,t=.86)=>u3(n=>[Z(G(.01,.01,.12,6),e,n*.08,t-.03,.02,[0,0,n*.35])]),b3=e=>u3(t=>e((e,n,r,i,a,o=[0,0,0],s=1)=>Z(e,n,t*.14+r,i,a,o,s))),x3=(e,t,n=.44)=>[Z(J(.26,n,.18,.03),e,0,n/2),Z(J(.2,n*.45,.02,.02),t,0,n*.5,.09)],S3={croissant:()=>[Z(G(.27,.22,.03,26),a3,0,.02),...[-3,-2,-1,0,1,2,3].map(e=>Z(W(.1-Math.abs(e)*.016,14,10),e%2?`#e0a04e`:`#c98236`,Math.sin(e*.42)*.2,.12,.13-Math.cos(e*.42)*.2+.08,[0,e*.42,0],[.75,1,1.15]))],coconut_water:()=>[Z(W(.21,22,16),`#7fb75a`,0,.2),Z(G(.12,.14,.05,20),a3,0,.385),Z(G(.09,.09,.02,18),`#e6f4f2`,0,.41),Z(G(.014,.014,.3,8),`#f2607d`,.05,.5,0,[0,0,-.3])],che:()=>[Z(g2([[.02,0],[.12,.01],[.05,.05],[.05,.1],[.19,.3],[.17,.42],[.02,.42]],24),`#e8d5c4`),Z(G(.165,.18,.05,22),`#b2473f`,0,.24),Z(G(.175,.17,.05,22),`#8ccf74`,0,.3),Z(G(.17,.175,.07,22),`#fff3dc`,0,.37),...[0,1,2,3,4].map(e=>Z(W(.035,10,8),[`#b2473f`,`#8ccf74`,`#ffd257`][e%3],Math.cos(e*1.3)*.09,.43,Math.sin(e*1.3)*.09))],sesame:()=>[Z(g2([[.02,0],[.18,.01],[.24,.13],[.21,.13],[.02,.1]],24),`#c98f62`),Z(W(.2,20,10),`#f3e2bd`,0,.12,0,[0,0,0],[1,.45,1]),...[...Array(16).keys()].map(e=>Z(W(.016,6,5),e%3?`#fff8e6`:s3,Math.cos(e*2.4)*.045*Math.sqrt(e),.215-e*.0035,Math.sin(e*2.4)*.045*Math.sqrt(e),[0,e,0],[1,.6,1.6]))],rice_milk:()=>[...x3(`#fff3dc`,`#9cc7e8`),Z(G(.05,.05,.05,12),`#5f93b8`,.05,.46),...[-.05,0,.05].map(e=>Z(W(.022,8,6),a3,e,.22+Math.abs(e),.105,[0,0,.4],[.7,1.4,.6]))],tofu:()=>[Z(J(.5,.04,.36,.03),`#5fa08f`,0,.03),...[[-.11,.13,0],[.12,.13,.02],[0,.29,-.01]].map((e,t)=>Z(J(.2,.15,.2,.04),t===2?`#fffdf4`:`#fff6e0`,...e,[0,t*.3-.2,0])),Z(W(.035,8,6),`#7bb07a`,0,.375,0,[0,0,0],[1.4,.4,1])],egg:()=>[Z(J(.5,.09,.3,.04),`#b9a5c9`,0,.05),...f3(3,.155,(e,t)=>[-.07,.07].map(n=>Z(W(.07,14,12),(t+ +(n>0))%2?`#f2c9a0`:a3,e,.14,n,[0,0,0],[1,1.3,1])))],rice:()=>[Z(g2([[.02,0],[.2,.01],[.23,.16],[.19,.32],[.09,.38],[.15,.46],[.02,.44]],20),`#ead9b4`,0,0,0,[0,0,0],[1,1,.75]),Z(K(.095,.02,18),`#d9705c`,0,.38,0,[l3/2,0,0],[1,.8,1]),Z(J(.22,.14,.02,.04),a3,0,.19,.17),...[-.05,0,.05].map(e=>Z(h2(.012,.035),`#e0a04e`,e,.19,.185,[0,0,e*8]))],noodles:()=>[...((e,t)=>[Z(J(.4,.44,.13,.05),e,0,.23),Z(q(.4,.05,.07),_2(e,`#ffffff`,.35),0,.445),Z(q(.4,.04,.07),_2(e,`#ffffff`,.35),0,.03),Z(J(.32,.18,.02,.03),t,0,.25,.066)])(`#e8603c`,`#ffe08a`),...[0,1,2].map(e=>Z(K(.045+e*.012,.009,18),`#c98236`,-.07+e*.07,.25,.08))],cheese:()=>[Z(G(.3,.3,.2,3),`#ffcf4a`,0,.12,-.02,[0,l3/2+.45,0]),...[[-.07,.15,.13],[.09,.09,.12],[.02,.2,.1]].map(e=>Z(W(.035,10,8),`#e0a02f`,...e)),Z(J(.52,.03,.4,.02),`#c98f62`,0,.015)],honey:()=>[Z(g2([[.02,0],[.15,.01],[.19,.12],[.17,.28],[.13,.31],[.02,.31]],22),`#f0a02f`),Z(G(.15,.15,.06,20),`#fff1df`,0,.34),Z(J(.18,.11,.02,.03),a3,0,.15,.18),Z(W(.03,10,8),`#ffd257`,0,.15,.195,[0,0,0],[1.4,1,.5]),Z(G(.012,.012,.28,8),`#a9714b`,.07,.48,0,[0,0,-.35]),Z(W(.045,12,10),`#c98f62`,.12,.6,0)],yogurt:()=>f3(2,.25,(e,t)=>[Z(G(.11,.085,.22,20),a3,e,.11),Z(G(.12,.12,.02,20),t?`#8fb4ea`:`#f2929c`,e,.23),Z(G(.108,.098,.1,20),t?`#8fb4ea`:`#f2929c`,e,.12)]),tea:()=>[...h3(`#8fc9b5`,`#c98236`),Z(G(.005,.005,.16,5),a3,-.13,.2,.13),Z(J(.08,.09,.012,.01),`#7bb07a`,-.13,.12,.165)],coffee:()=>[...h3(`#e8736f`,`#6b4030`),Z(W(.05,12,8),`#f3dcb8`,0,.235,0,[0,0,0],[1.3,.2,1]),...[0,1,2].map(e=>Z(W(.028,10,8),`#6b4030`,-.18+e*.05,.04,.19+e%2*.03,[0,e,0],[1,.7,1.4]))],ice_cream:()=>[Z(G(.12,.01,.28,18),`#dda25c`,0,.18),Z(W(.13,18,14),`#ffb9c8`,0,.36),Z(W(.105,18,14),`#fff3dc`,0,.5),Z(W(.04,12,10),`#e8453c`,0,.62),Z(G(.1,.12,.06,18),`#a77bd0`,0,.03)],chocolate:()=>[Z(J(.36,.48,.05,.02),`#6b4030`,0,.27,0,[-.16,0,0]),...[0,1].flatMap(e=>[-.11,0,.11].map(t=>Z(J(.095,.095,.03,.02),`#84523d`,t,.44-e*.11,.005+e*.018,[-.16,0,0]))),Z(J(.39,.25,.065,.02),`#d8343f`,0,.15,.02,[-.16,0,0]),Z(J(.39,.04,.07,.01),o3,0,.28,0,[-.16,0,0])],frying_pan:()=>[Z(g2([[.01,0],[.18,.01],[.23,.07],[.215,.07],[.17,.025],[.01,.02]],28),`#4a5563`,0,.28,0,[1.25,0,0]),Z(G(.165,.165,.01,26),`#2f3742`,0,.27,.035,[1.25,0,0]),Z(h2(.028,.2),`#c98f62`,.24,.5,0,[0,0,-.72]),Z(J(.3,.05,.16,.02),`#c98f62`,0,.03)],induction_stove:()=>g3(`#f4f0ea`,`#7fc4ff`,[Z(J(.12,.012,.03,.005),`#7fc4ff`,0,.085,.175,[.62,0,0])]),infrared_stove:()=>g3(`#c9d3dc`,`#ff5a4a`,[Z(K(.045,.014,20),`#ff8a5a`,0,.232,.012,[.62-l3/2,0,0]),...u3(e=>[Z(G(.022,.022,.03,12),`#e8453c`,e*.12,.09,.18,[.62,0,0])])]),electric_stove:()=>[Z(J(.5,.2,.34,.04),`#f3b0a8`,0,.12),...[.15,.11,.07,.03].map(e=>Z(K(e,.015,26),`#e8603c`,0,.24,0,[l3/2,0,0])),...u3(e=>[Z(G(.035,.035,.03,14),a3,e*.13,.12,.18,[l3/2,0,0]),Z(q(.01,.05,.01),s3,e*.13,.12,.2)])],charcoal_stove:()=>[Z(g2([[.02,0],[.13,.01],[.15,.14],[.23,.26],[.2,.28],[.13,.17],[.02,.16]],22),`#c9784a`),Z(J(.11,.07,.05,.02),`#3a2b30`,0,.08,.12),...[...Array(7).keys()].map(e=>Z(W(.055,8,6),e%3?`#4a3b48`:`#ff7a3c`,e?Math.cos(e)*.11:0,.25,e?Math.sin(e)*.11:0)),...[-.1,0,.1].map(e=>Z(G(.008,.008,.4,6),c3,e,.31,0,[l3/2,0,0]))],air_fryer:()=>[Z(h2(.19,.12),`#4f5b6b`,0,.25,0,[0,0,0],[1,1.05,1]),Z(J(.26,.17,.1,.04),`#38424f`,0,.17,.13),Z(J(.07,.05,.14,.02),o3,0,.2,.22),Z(G(.055,.055,.02,18),`#a9dcef`,0,.35,.19,[1.3,0,0])],nut_milk_maker:()=>[Z(G(.13,.15,.16,22),`#7fb9ac`,0,.08),Z(G(.15,.12,.28,22),`#eef6f2`,0,.3),Z(G(.135,.12,.17,20),`#fff3dc`,0,.255,0,[0,0,0],1.08),Z(G(.155,.155,.05,22),`#7fb9ac`,0,.46),Z(K(.09,.022,16),`#7fb9ac`,.17,.31),Z(G(.03,.03,.02,12),a3,0,.09,.145,[l3/2,0,0]),...[0,1,2].map(e=>Z(W(.032,10,8),`#c98236`,-.21+e*.03,.03,.1+e*.05,[0,e,0],[.8,.8,1.3]))],rice_cooker:()=>[Z(g2([[.02,0],[.2,.01],[.24,.12],[.23,.26],[.02,.27]],26),`#ffd9e0`),Z(W(.225,24,14),a3,0,.26,0,[0,0,0],[1,.42,1]),Z(W(.035,10,8),`#e8736f`,0,.37),Z(J(.15,.1,.03,.03),a3,0,.13,.225),Z(G(.02,.02,.02,10),`#e8453c`,0,.13,.245,[l3/2,0,0])],robot_vacuum:()=>[Z(G(.24,.25,.1,34),`#eef1f4`,0,.24,0,[1.05,0,0]),Z(G(.2,.2,.02,30),`#5f6f80`,0,.268,.048,[1.05,0,0]),Z(G(.07,.07,.03,20),`#e8736f`,0,.275,.062,[1.05,0,0]),...u3(e=>[Z(W(.022,8,6),`#7fe0c0`,e*.1,.33,.045)]),Z(J(.3,.06,.24,.02),`#a9b6c2`,0,.03)],vacuum:()=>[Z(W(.2,20,14),`#e8603c`,-.12,.2,0,[0,0,0],[1.05,.85,1]),...u3(e=>[Z(G(.08,.08,.05,16),s3,-.12,.08,e*.17,[l3/2,0,0])]),Z(K(.2,.026,24,2.2),`#6b7683`,.05,.36,0,[0,0,.3]),Z(G(.022,.022,.62,10),c3,.24,.36,.03,[0,0,.12]),Z(J(.2,.06,.18,.03),s3,.24,.04,.05),Z(G(.07,.07,.03,18),a3,-.12,.24,.19,[l3/2,0,0])],tv:()=>d3(.84,[Z(J(.74,.46,.06,.03),`#38303f`,0,.38),Z(J(.68,.39,.02,.02),`#7fc4e8`,0,.385,.03),Z(W(.1,16,10),`#8ccf74`,-.17,.25,.036,[0,0,0],[1.6,.8,.1]),Z(W(.1,16,10),`#6fb560`,.14,.25,.038,[0,0,0],[1.9,.6,.1]),Z(W(.05,14,10),`#ffe08a`,.2,.47,.036,[0,0,0],[1,1,.1]),Z(G(.03,.03,.12,10),`#38303f`,0,.1),Z(J(.36,.035,.2,.02),`#38303f`,0,.02)]),air_con:()=>d3(.84,[Z(J(.72,.24,.2,.06),a3,0,.4),Z(J(.62,.045,.03,.01),`#9fb0bd`,0,.31,.095),Z(W(.014,8,6),`#6fd08a`,.28,.43,.105),...[-.2,0,.2].map(e=>Z(h2(.012,.14),`#a9dcef`,e,.17,.13,[.3,0,.15])),Z(q(.02,.3,.02),c3,-.3,.15,-.05),Z(q(.02,.3,.02),c3,.3,.15,-.05)]),heater:()=>[Z(J(.44,.6,.12,.05),`#f4ede2`,0,.38),Z(J(.36,.46,.03,.03),`#5b3a48`,0,.4,.055),...[.26,.4,.54].map(e=>Z(G(.022,.022,.32,10),`#ff7a3c`,0,e,.085,[0,0,l3/2])),...u3(e=>[Z(J(.08,.06,.24,.02),`#a9714b`,e*.15,.04)])],glass:()=>f3(2,.24,(e,t)=>[Z(g2([[.02,0],[.085,.01],[.11,.32],[.098,.32],[.075,.03],[.02,.03]],20),`#dff1f6`,e),Z(G(.106,.092,.18,20),t?`#ffb347`:`#9ad4ec`,e,.12),Z(G(.01,.01,.3,6),t?`#e8453c`:`#5f93b8`,e+.04,.33,0,[0,0,-.2])]),fridge:()=>[Z(J(.46,.9,.38,.06),`#a9d8c8`,0,.46),Z(q(.44,.012,.02),`#5f8f82`,0,.6,.185),Z(h2(.014,.1),a3,-.16,.7,.21),Z(h2(.014,.16),a3,-.16,.44,.21),Z(J(.07,.07,.02,.01),`#ffe08a`,.08,.72,.19,[0,0,.15]),Z(W(.025,8,6),`#e8453c`,.12,.46,.195)],washing_machine:()=>[Z(J(.52,.66,.42,.05),a3,0,.34),Z(K(.16,.032,30),c3,0,.3,.215),Z(G(.145,.145,.02,28),`#8fc3e8`,0,.3,.215,[l3/2,0,0]),...[0,1,2].map(e=>Z(W(.03,10,8),a3,-.06+e*.06,.27+e%2*.05,.225,[0,0,0],[1,1,.4])),Z(J(.46,.09,.02,.02),`#c9d9e6`,0,.59,.21),Z(G(.03,.03,.03,14),`#5f93b8`,.15,.59,.225,[l3/2,0,0])],fan:()=>[Z(G(.18,.2,.05,24),`#8fb4ea`,0,.025),Z(G(.025,.025,.42,10),a3,0,.25),Z(K(.24,.018,32),`#8fb4ea`,0,.6,.06),Z(K(.13,.008,26),`#8fb4ea`,0,.6,.09),...[0,1,2,3].map(e=>Z(W(.1,14,8),`#fff1df`,Math.cos(e*l3/2+.4)*.11,.6+Math.sin(e*l3/2+.4)*.11,.05,[0,0,e*l3/2+.4],[1,.6,.12])),...[0,1,2,3].map(e=>Z(G(.006,.006,.47,5),`#8fb4ea`,0,.6,.09,[0,0,e*l3/4])),Z(W(.05,12,10),`#8fb4ea`,0,.6,.08),Z(G(.07,.07,.12,14),a3,0,.6,-.04,[l3/2,0,0])],kettle:()=>[Z(G(.19,.19,.04,24),s3,0,.02),Z(g2([[.02,0],[.18,.01],[.17,.14],[.12,.34],[.02,.35]],24),`#e8736f`,0,.04),Z(W(.035,10,8),s3,0,.41),Z(K(.13,.024,20,l3),s3,.13,.24,0,[0,0,-l3/2]),Z(G(.02,.045,.14,12),`#e8736f`,-.18,.29,0,[0,0,.8])],lipstick:()=>f3(3,.17,(e,t)=>{let n=[`#ff7a5c`,`#d8343f`,`#f2607d`][t],r=t===1?.07:0;return[Z(G(.06,.065,.2,16),s3,e,.1),Z(G(.05,.05,.08+r,16),o3,e,.24+r/2),Z(G(.038,.038,.11,14),n,e,.33+r),Z(W(.038,12,10),n,e,.385+r,0,[.5,0,0])]}),foundation:()=>[Z(J(.2,.3,.13,.05),`#eec39a`,0,.16),Z(G(.045,.045,.04,14),o3,0,.33),Z(J(.1,.13,.09,.03),s3,0,.41),Z(J(.12,.1,.02,.02),a3,0,.16,.066),Z(W(.06,12,8),`#f6d3b0`,.19,.03,.08,[0,0,0],[1.2,.4,1]),Z(W(.06,12,8),`#d9a272`,-.19,.03,.08,[0,0,0],[1.2,.4,1])],cushion:()=>[...m3(`#ffd9e0`,[`#f3cfab`]),Z(G(.09,.09,.035,20),`#f2929c`,.18,.09,.2,[1.1,.3,0])],concealer:()=>[Z(G(.055,.055,.24,16),`#f0caa4`,-.1,.12),Z(G(.056,.056,.18,16),s3,-.1,.33),Z(G(.056,.056,.18,16),s3,.12,.42),Z(G(.01,.01,.2,8),c3,.12,.24),Z(W(.026,10,8),`#f0caa4`,.12,.13,0,[0,0,0],[.8,1.7,.6])],blush:()=>[...m3(`#f2929c`,[`#ff9aa8`,`#ffc2c8`]),Z(h2(.015,.18),o3,.22,.12,.16,[0,0,-.5]),Z(W(.05,12,10),`#ffd9e0`,.15,.23,.16,[0,0,-.5],[.8,1.2,.8])],contour:()=>[...m3(`#8a6a5a`,[`#a8714e`]),Z(J(.012,.012,.3,.003),`#8a6a5a`,0,.16,.12,[.5,0,0]),Z(G(.1,.1,.02,20),`#e6bd95`,0,.142,.122,[.5,0,0],[.6,1,.6])],face_mist:()=>[Z(G(.085,.085,.34,20),`#a9dcef`,0,.17),Z(G(.06,.085,.05,20),c3,0,.365),Z(G(.05,.05,.08,16),a3,0,.43),Z(J(.12,.12,.02,.03),a3,0,.19,.08),Z(W(.03,10,8),`#5fb0e0`,0,.185,.095,[0,0,0],[.8,1.2,.5]),...[0,1,2,3,4].map(e=>Z(W(.014,6,5),`#cdeaf5`,.1+e%3*.05,.42+e*7%5*.022,.03))],wig:()=>[Z(G(.1,.14,.04,20),o3,0,.02),Z(G(.03,.03,.16,10),o3,0,.1),Z(W(.13,20,14),`#fbe3d0`,0,.32),Z(W(.17,22,16),`#8a4a3a`,0,.36,-.03,[0,0,0],[1,1,.95]),...u3(e=>[Z(h2(.065,.24),`#8a4a3a`,e*.14,.22,0),Z(W(.075,12,10),`#9c5a46`,e*.15,.08,.01)]),Z(W(.09,14,10),`#9c5a46`,0,.46,.09,[.5,0,0],[1.5,.5,.8])],fake_nails:()=>[Z(J(.46,.36,.05,.04),`#ffe3ea`,0,.22,0,[-.2,0,0]),...f3(5,.085,(e,t)=>[Z(h2(.03,.05),[`#e8453c`,`#f2607d`,`#a77bd0`,`#ff9aa8`,`#ffcf4a`][t],e,.29-Math.abs(t-2)*.015,.02,[-.2,0,0],[1,1.2,.5]),Z(h2(.024,.04),`#fbd3dc`,e,.14,.05,[-.2,0,0],[1,1.2,.5])])],clay_mask:()=>[...p3(`#9fae92`,`#6f7f66`,.26,.17),Z(W(.15,18,10),`#b4c2a4`,0,.27,0,[0,0,0],[1,.3,1]),Z(h2(.016,.24),`#c98f62`,.08,.4,0,[0,0,-.5]),Z(J(.16,.09,.02,.03),a3,0,.11,.165)],sheet_mask:()=>[Z(J(.4,.48,.05,.03),`#bfe3dc`,0,.26,0,[-.15,0,0]),Z(W(.15,24,16),a3,0,.27,.035,[-.15,0,0],[.9,1.15,.15]),...u3(e=>[Z(W(.034,12,8),`#7fb9ac`,e*.055,.31,.055,[-.15,0,0],[1.2,.6,.3])]),Z(W(.035,12,8),`#7fb9ac`,0,.19,.075,[-.15,0,0],[1.3,.55,.3])],fake_lashes:()=>[Z(J(.48,.28,.06,.04),`#d9c2f0`,0,.2,0,[-.25,0,0]),...u3(e=>[Z(K(.075,.009,18,l3),s3,e*.11,.18,.05,[-.25,0,l3]),...[-3,-2,-1,0,1,2,3].map(t=>Z(G(.002,.006,.07,5),s3,e*.11+Math.sin(t*.4)*.1,.18-Math.cos(t*.4)*.1,.055,[-.25,0,l3+t*.4]))])],shampoo:()=>[Z(J(.24,.36,.15,.06),`#b794dc`,0,.19),Z(J(.17,.16,.02,.04),a3,0,.19,.077),Z(W(.04,12,8),`#8ccf74`,0,.19,.09,[0,0,.6],[.6,1.2,.3]),Z(G(.04,.04,.05,12),a3,0,.395),Z(G(.012,.012,.07,8),a3,0,.45),Z(J(.14,.035,.05,.015),a3,.04,.49)],deodorant:()=>[Z(h2(.1,.18),`#8fc3e8`,0,.19,0,[0,0,0],[1,1,.7]),Z(W(.085,16,12),a3,0,.35,0,[0,0,0],[1,.9,.8]),Z(G(.102,.102,.03,20),`#5f93b8`,0,.29,0,[0,0,0],[1,1,.7]),Z(J(.12,.1,.02,.03),a3,0,.17,.066),Z(h2(.1,.05),`#5f93b8`,.22,.1,.04,[0,0,0],[.9,.8,.7])],mascara:()=>[Z(G(.045,.045,.4,16),`#f2607d`,-.1,.2),Z(G(.047,.047,.03,16),o3,-.1,.41),Z(G(.045,.045,.2,16),`#f2607d`,.12,.44),Z(G(.008,.008,.14,6),c3,.12,.28),Z(G(.028,.018,.17,8),s3,.12,.14),...[0,1,2,3,4].map(e=>Z(G(.034-e*.003,.034-e*.003,.012,10),s3,.12,.21-e*.032))],sunscreen:()=>[Z(J(.22,.36,.09,.05),`#ffcf4a`,0,.27),Z(q(.23,.03,.05),`#f2a93b`,0,.46),Z(G(.075,.075,.09,18),a3,0,.05),Z(W(.05,16,12),`#ff8a3c`,0,.29,.055,[0,0,0],[1,1,.3]),...[...Array(8).keys()].map(e=>Z(h2(.007,.022),`#ff8a3c`,Math.cos(e*l3/4)*.075,.29+Math.sin(e*l3/4)*.075,.055,[0,0,e*l3/4-l3/2]))],eyeshadow:()=>[Z(J(.48,.05,.26,.02),s3,0,.12,.08,[.55,0,0]),...f3(4,.108,(e,t)=>[-.055,.055].map((n,r)=>Z(J(.09,.015,.09,.01),[`#f6c8d0`,`#d98a94`,`#a77bd0`,`#8fb4ea`,`#ffe0a0`,`#c98236`,`#8a4a5a`,`#7fb9ac`][t+r*4],e,.148-n*.52,.098+n*.85,[.55,0,0]))),Z(J(.48,.26,.04,.02),s3,0,.32,-.06,[-.15,0,0]),Z(J(.42,.2,.01,.02),`#d5f0f7`,0,.325,-.035,[-.15,0,0])],comb:()=>[Z(J(.44,.1,.045,.04),`#e8736f`,0,.38),...f3(12,.034,e=>[Z(J(.018,.2,.03,.006),`#e8736f`,e,.24)]),Z(J(.36,.08,.14,.03),a3,0,.09)],dress:()=>[...v3(`#f2607d`,.5,.25),Z(K(.105,.016,22),a3,0,.56,0,[l3/2,0,0],[1,.52,1])],office_dress:()=>[...v3(`#4f5f86`,.44,.15),Z(K(.103,.018,22),s3,0,.56,0,[l3/2,0,0],[1,.52,1]),...u3(e=>[Z(J(.05,.13,.015,.01),a3,e*.035,.76,.07,[0,0,e*.45])]),...[.68,.62].map(e=>Z(W(.012,8,6),o3,0,e,.075))],floral_dress:()=>[...v3(`#fff1c9`,.52,.25),...[...Array(15).keys()].map(e=>{let t=.09+e*7%15*.045,n=t<.55?.22-t*.25:.07,r=(e%5-2)*.42;return Z(W(.02,8,6),[`#f2607d`,`#8fb4ea`,`#7bb07a`][e%3],Math.sin(r)*n*1.05,t,Math.cos(r)*n*.56+.012,[0,r,0],[1,1,.5])}),...y3(`#fff1c9`)],strappy_dress:()=>[...v3(`#8fcf9b`,.5,.2,.84).slice(0,3),Z(g2([[.2,0],[.17,.18],[.1,.46],[.125,.58],[.02,.58]],26),`#7fc4a0`,0,.08,0,[0,0,0],[1,1,.5]),...u3(e=>[Z(G(.011,.011,.19,6),`#4f9b7c`,e*.085,.74,.03,[0,0,e*.12])])],silk_dress:()=>[...v3(`#d9b3ea`,.6,.2),...[-2,-1,0,1,2].map(e=>Z(h2(.012,.4),`#f1dcf8`,Math.sin(e*.5)*.13,.24,Math.cos(e*.5)*.075,[.06,0,-e*.09]))],nightgown:()=>[..._3(.86),Z(g2([[.17,0],[.15,.16],[.1,.34],[.125,.47],[.02,.47]],26),`#8f2f4f`,0,.24,0,[0,0,0],[1,1,.5]),...u3(e=>[Z(G(.008,.008,.15,6),`#8f2f4f`,e*.08,.78,.02,[0,0,e*.15])]),...f3(9,.036,e=>[Z(W(.024,8,6),`#3f2433`,e,.24,.085-Math.abs(e)*.25)]),...f3(6,.036,e=>[Z(W(.02,8,6),`#3f2433`,e,.7,.062-Math.abs(e)*.2)]),...o4([0,.66,.075],.13)],shorts:()=>[Z(J(.36,.13,.13,.04),`#7fa9d8`,0,.4),...u3(e=>[Z(G(.095,.115,.22,16),`#7fa9d8`,e*.095,.25,0,[0,0,e*.1],[1,1,.65]),Z(G(.119,.119,.04,16),`#a9c8ea`,e*.106,.15,0,[0,0,e*.1],[1,1,.66])]),Z(W(.014,8,6),o3,0,.42,.07),..._3(.5)],jeans:()=>[Z(J(.32,.13,.13,.04),`#46618f`,0,.68),...u3(e=>[Z(G(.085,.075,.54,16),`#46618f`,e*.085,.36,0,[0,0,e*.04],[1,1,.65]),Z(G(.079,.079,.05,16),`#8fa9cf`,e*.096,.1,0,[0,0,e*.04],[1,1,.66]),Z(J(.07,.07,.01,.015),`#5c7aad`,e*.09,.63,.068)]),Z(W(.014,8,6),o3,0,.7,.07),..._3(.79)],scarf:()=>[Z(G(.02,.02,.34,10),`#a9714b`,0,.78,0,[0,0,l3/2]),Z(J(.16,.56,.05,.03),`#f2b13e`,-.05,.51,.03),Z(J(.16,.42,.05,.03),`#e8a02f`,.07,.58,-.02),...[.36,.5,.64].map(e=>Z(J(.165,.045,.055,.01),`#fff1df`,-.05,e,.03)),...f3(5,.032,e=>[Z(h2(.01,.05),`#fff1df`,e-.05,.2,.03)])],belt:()=>[Z(G(.014,.014,.1,8),s3,0,.8,0,[l3/2,0,0]),Z(J(.08,.6,.03,.02),`#8a5238`,-.06,.48),Z(J(.08,.5,.03,.02),`#7a4630`,.06,.53),Z(K(.06,.03,18,l3),`#8a5238`,0,.77,0),Z(J(.13,.11,.02,.02),o3,-.06,.17,.005),Z(J(.075,.06,.03,.01),`#8a5238`,-.06,.17,.005),...[.3,.36,.42].map(e=>Z(W(.01,6,5),s3,.06,e,.018))],tie:()=>[Z(G(.05,.035,.08,4),`#c93f52`,0,.76,0,[0,l3/4,0],[1,1,.6]),Z(G(.035,.085,.46,4),`#d8475c`,0,.49,0,[0,l3/4,0],[1,1,.35]),Z(G(.085,.004,.1,4),`#d8475c`,0,.21,0,[0,l3/4,0],[1,1,.35]),...[.62,.5,.38,.27].map((e,t)=>Z(J(.07+t*.018,.022,.012,.004),`#ffe0a0`,0,e,.022+t*.004,[0,0,.5])),...u3(e=>[Z(J(.13,.05,.03,.015),a3,e*.075,.8,0,[0,0,e*-.45])])],boots:()=>b3(e=>[e(J(.16,.07,.34,.03),`#4a3b48`,0,.035,.02),e(W(.09,16,12),`#8a5238`,0,.1,.11,[0,0,0],[.95,.85,1.1]),e(G(.085,.085,.34,18),`#8a5238`,0,.25,-.04),e(G(.095,.095,.05,18),`#f3e2c4`,0,.42,-.04),...[.18,.25,.32].map(t=>e(J(.09,.016,.02,.004),o3,0,t,.045))]),mary_jane:()=>b3(e=>[e(W(.1,18,12),`#c93f52`,0,.07,.08,[0,0,0],[.85,.62,1.15]),e(W(.09,16,12),`#c93f52`,0,.08,-.07,[0,0,0],[.85,.8,1.1]),e(W(.062,14,10),`#fff3e6`,0,.125,-.03,[0,0,0],[1,.5,1.6]),e(J(.17,.035,.05,.012),`#a82f42`,0,.14,0),e(W(.018,8,6),o3,.075,.145,.01),e(J(.13,.04,.1,.01),s3,0,.02,-.1)]),high_heels:()=>b3(e=>[e(W(.075,16,12),`#e8453c`,0,.05,.13,[0,0,0],[.8,.6,1.5]),e(J(.09,.03,.22,.012),`#e8453c`,0,.12,-.01,[.6,0,0]),e(W(.065,14,10),`#e8453c`,0,.21,-.11,[.3,0,0],[.85,.9,1]),e(G(.022,.012,.18,10),s3,0,.09,-.14),e(J(.07,.012,.16,.004),`#ffd9c8`,0,.142,0,[.6,0,0])]),sneakers:()=>b3(e=>[e(J(.16,.06,.36,.03),a3,0,.035,.02),e(W(.095,16,12),`#8fb4ea`,0,.1,.1,[0,0,0],[.8,.62,1.2]),e(W(.1,16,12),`#6f9be0`,0,.12,-.06,[0,0,0],[.78,.95,1.15]),e(W(.06,12,10),s3,0,.19,-.07,[0,0,0],[.9,.4,1.2]),...[.02,.06,.1].map(t=>e(J(.09,.014,.018,.004),a3,0,.185-t*.45,t))]),slippers:()=>b3(e=>[e(G(.09,.09,.045,20),`#ffd98a`,0,.025,.02,[0,0,0],[.95,1,2]),e(K(.075,.026,16,l3),`#f2607d`,0,.045,.07,[0,0,0],[1,.95,2])]),house_slippers:()=>b3(e=>[e(J(.17,.05,.34,.025),`#fff1df`,0,.03,.02),e(W(.105,18,12),`#ffb9c8`,0,.08,.1,[0,0,0],[.95,.75,1.05]),...[-1,1].map(t=>e(W(.03,10,8),`#fff6ee`,t*.04,.17,.09,[0,0,-t*.2],[.7,1.9,.6])),...[-1,1].map(t=>e(W(.012,8,6),s3,t*.03,.12,.185))]),handbag:()=>[Z(J(.42,.27,.15,.06),`#d98f6a`,0,.15),Z(J(.42,.12,.165,.05),`#c9784a`,0,.24),Z(K(.13,.018,26,l3),`#a9583a`,0,.29),Z(J(.06,.05,.03,.01),o3,0,.19,.085)],knapsack:()=>[Z(J(.34,.4,.19,.09),`#5fb0a6`,0,.22),Z(J(.27,.17,.08,.05),`#7fc9bf`,0,.14,.1),Z(J(.3,.1,.2,.05),`#4f9b8f`,0,.36,.01),Z(K(.05,.014,16,l3),`#3f7f76`,0,.42),Z(J(.05,.06,.02,.01),o3,0,.3,.115),...u3(e=>[Z(h2(.03,.18),`#3f7f76`,e*.18,.18,0)])],wallet:()=>[Z(J(.36,.24,.05,.03),`#b2473f`,0,.16,0,[-.15,0,0]),Z(J(.36,.1,.06,.03),`#c95a50`,0,.225,0,[-.15,0,0]),Z(G(.022,.022,.02,14),o3,0,.17,.045,[l3/2-.15,0,0]),Z(J(.3,.12,.012,.01),`#8ccf74`,.02,.28,-.035,[-.15,0,.05]),...[0,1].map(e=>Z(G(.04,.04,.014,18),`#ffcf4a`,.17-e*.05,.02+e*.014,.14))],card_holder:()=>[...[`#8fb4ea`,`#ffcf4a`,`#f2929c`].map((e,t)=>Z(J(.24,.16,.01,.015),e,(t-1)*.02,.3-t*.045,-.015+t*.012,[-.15,0,(1-t)*.07])),Z(J(.28,.2,.05,.02),`#6b5a7a`,0,.13,.02,[-.15,0,0]),Z(J(.2,.012,.01,.003),`#9b8aab`,0,.17,.045,[-.15,0,0]),Z(J(.1,.06,.008,.01),o3,0,.1,.055,[-.15,0,0])]},C3=e=>{let t=S3[e];if(!t)throw Error(`Thiếu mô hình: ${e}`);return t()},w3={dress:{kind:`dress`,price:20},office_dress:{kind:`dress`,price:20},floral_dress:{kind:`dress`,price:20},strappy_dress:{kind:`dress`,price:20},silk_dress:{kind:`dress`,price:25},jeans:{kind:`bottom`,price:15},shorts:{kind:`bottom`,price:10},boots:{kind:`feet`,price:15},mary_jane:{kind:`feet`,price:10},high_heels:{kind:`feet`,price:10},sneakers:{kind:`feet`,price:10},slippers:{kind:`feet`,price:5},house_slippers:{kind:`feet`,price:5},scarf:{kind:`neck`,price:10},tie:{kind:`neck`,price:10},belt:{kind:`waist`,price:10},knapsack:{kind:`back`,price:15},handbag:{kind:`hand`,price:15},wallet:{kind:`hand`,price:10},card_holder:{kind:`hand`,price:5}},T3=e=>`wear_${e}`,E3=(e,t)=>e.map(e=>e.startsWith(`wear_`)?e.slice(5):``).find(e=>w3[e]?.kind===t),e6=(e,t)=>e.filter(e=>e!==T3(t));function t6(e,t){let n=w3[t].kind,r=e=>e===`dress`||e===`bottom`;return[...e.filter(e=>!(e.startsWith(`wear_`)&&w3[e.slice(5)]&&(e=>e===n||r(e)&&r(n))(w3[e.slice(5)].kind))),T3(t)]}var n6=e=>{let t=E3(e,`dress`);return t?e6(e,t):e},r6=e=>e.filter(e=>!e.startsWith(`wear_`)||w3[e.slice(5)]?.kind===`feet`),i6=`#fffaf2`,a6=`#ffd98a`,o6=`#4a3b48`,s6=[Math.PI/2,0,0],c6=e=>[K(.208,.02,28),e,[0,.555,0],s6],l6=(e,t,n=.8)=>[[.19,.58],[.215,.53],[e*n,(t+.53)/2],[e,t],[e-.025,t-.015],[.19,.36]],u6=(e,t,n)=>[Math.sin(e)*t,n,Math.cos(e)*t],d6={dress:()=>({color:`#f2607d`,parts:[[g2(l6(.43,.23),30),`#f2607d`],[K(.418,.02,32),i6,[0,.24,0],s6],c6(i6),[K(.14,.034,20),i6,[0,.75,0],s6]]}),office_dress:()=>({color:`#4f5f86`,parts:[[g2([[.19,.58],[.215,.53],[.265,.4],[.27,.2],[.25,.185],[.2,.34]],28),`#4f5f86`],c6(o6),[J(.06,.05,.03,.01),a6,[0,.555,.222]],...[-1,1].map(e=>[J(.07,.17,.02,.01),i6,[e*.05,.7,.172],[-.22,0,e*.42]])]}),floral_dress:()=>({color:`#fff1c9`,parts:[[g2(l6(.43,.22),30),`#fff1c9`],c6(`#7bb07a`),[K(.42,.016,32),`#ffd98a`,[0,.23,0],s6],...[...Array(26).keys()].map(e=>{let t=e%2,n=t?.3:.42,r=t?.396:.32;return[W(.032,8,6),[`#f2607d`,`#8fb4ea`,`#7bb07a`][e%3],u6(e/26*Math.PI*2,r,n),[0,e/26*Math.PI*2,0],[1,1,.4]]}),...[-.08,.02,.09].map((e,t)=>[W(.024,8,6),[`#8fb4ea`,`#f2607d`,`#7bb07a`][t],[e,.64+t*.03,.172],[0,0,0],[1,1,.4]])]}),strappy_dress:()=>({color:`#8fcfae`,bare:!0,parts:[[g2([[.02,.32],[.257,.34],[.197,.6],[.172,.69],[.02,.7]],26),`#8fcfae`],[g2(l6(.36,.23),30),`#8fcfae`],c6(`#4f9b7c`),...[-1,1].map(e=>[J(.034,.14,.022,.008),`#4f9b7c`,[e*.09,.735,.13],[-.42,0,0]])]}),silk_dress:()=>({color:`#d9b3ea`,parts:[[g2(l6(.36,.12,.76),30),`#d9b3ea`],c6(`#b98fd0`),...[...Array(12).keys()].map(e=>{let t=e/12*Math.PI*2;return[h2(.013,.26),`#f1dcf8`,u6(t,.305,.31),[Math.cos(t)*-.27,0,Math.sin(t)*.27]]})]})},f6={jeans:{hip:[[g2([[.02,.25],[.2,.26],[.262,.33],[.262,.4],[.235,.41]],26),`#46618f`],[W(.018,8,6),a6,[0,.38,.262]]],leg:[[G(.095,.088,.24,16),`#46618f`,[0,-.1,0]],[G(.095,.095,.045,16),`#8fa9cf`,[0,-.2,0]]]},shorts:{hip:[[g2([[.02,.25],[.2,.26],[.262,.33],[.262,.4],[.235,.41]],26),`#7fa9d8`],[W(.018,8,6),a6,[0,.38,.262]]],leg:[[G(.105,.112,.12,16),`#7fa9d8`,[0,-.05,0]],[G(.117,.117,.035,16),`#a9c8ea`,[0,-.11,0]]]}};function p6(e,t){if(e===`scarf`)return[[K(.19,.085,26),`#f2b13e`,[0,.765,.005],[Math.PI/2,0,0],[1,1,.85]],[J(.13,.32,.055,.025),`#f2b13e`,[.11,.57,.235],[-.22,0,.07]],...[0,1,2].map(e=>[J(.134,.035,.06,.01),`#fff1df`,[.107+e*.006,.63-e*.075,.222+e*.017],[-.22,0,.07]]),...[-.04,0,.04].map(e=>[h2(.011,.03),`#fff1df`,[.123+e,.4,.273],[-.22,0,.07]])];let n=Math.max(1,t);return e===`tie`?[[J(.075,.06,.05,.018),`#c93f52`,[0,.715,.178*n],[-.25,0,0]],[G(.03,.062,.24,4),`#d8475c`,[0,.57,.212*n],[-.25,Math.PI/4,0],[1,1,.5]],[G(.062,.004,.07,4),`#d8475c`,[0,.418,.251*n],[-.25,Math.PI/4,0],[1,1,.5]],...[.63,.56,.49].map((e,t)=>[J(.055+t*.012,.016,.014,.004),`#ffe0a0`,[0,e,(.228+t*.022)*n],[-.25,0,.45]])]:[[K(.212*n,.026,32),`#8a5238`,[0,.545,0],s6,[1,1,1.35]],[J(.1,.085,.03,.015),a6,[0,.545,.238*n]],[J(.058,.044,.034,.008),`#8a5238`,[0,.545,.24*n]]]}var m6={handbag:{reach:-.6,out:.75,size:.62,drop:-.27},wallet:{reach:-1.25,out:.3,size:.62,drop:-.07},card_holder:{reach:-1.25,out:.3,size:.68,drop:-.07}},h6=e=>e===`wallet`?C3(e).slice(0,-2):C3(e),g6=()=>[-1,1].map(e=>[J(.045,.24,.03,.012),`#3f7f76`,[e*.125,.63,.165],[-.24,0,e*.12]]),_6=`#ffdcc2`;function v6(e,t){let n=X(e),r=X(n),i=X(r,0,1.12,0),a={g:n,b:r,hd:i},o=t.hair,s=_2(o,`#ffffff`,.14),c=t.dress?d6[t.dress]?.():void 0,l=!c&&t.bottom?f6[t.bottom]:void 0,u=c?1:t.fit??1,d=c?.bare?_6:c?.color??t.top;Y(r,c?t.dress:t.topWord??t.w,[[g2([[.02,.3],[.24,.3],[.25,.36],[.19,.6],[.15,.76],[.02,.8]],22),d,[0,.8*(1-(u+1)/2),0],[0,0,0],[u,(u+1)/2,u]],...t.collar&&!c?[[K(.14,.035,20),t.collar,[0,.75,0],[1.5708,0,0]]]:[],...c?.parts??[]]),l?Y(r,t.bottom,l.hip.map(([e,t,n,r])=>[e,t,n&&[n[0],n[1],n[2]*Math.max(1,u)],r,[Math.max(1,u),1,Math.max(1,u)]])):t.skirt&&!c&&Y(r,`skirt`,[[g2([[.2,.55],[.235,.52],[.4,.27],[.38,.25],[.2,.3]],26),t.skirt],[K(.385,.018,30),_2(t.skirt,`#ffffff`,.5),[0,.29,0],[1.5708,0,0]]]),t.coat&&Y(r,t.w,[[g2([[.02,.74],[.16,.74],[.24,.55],[.3,.2],[.34,.12],[.3,.1],[.02,.12]],26),t.coat],[W(.02),_2(t.coat,`#000000`,.35),[0,.5,.262]],[W(.02),_2(t.coat,`#000000`,.35),[0,.36,.285]]]),t.scarf&&t.style==`straight`?Y(r,t.w,[[K(.37,.085,30),t.scarf,[0,.79,-.09],[1.5708,0,0],[1.05,1,1.15]],[J(.15,.46,.06,.04),t.scarf,[-.13,.53,-.52],[.06,0,.08]],[J(.15,.05,.065,.02),_2(t.scarf,`#ffffff`,.45),[-.147,.35,-.53],[.06,0,.08]]]):t.scarf&&Y(r,t.w,[[K(.2,.09,24),t.scarf,[0,.77,-.02],[1.5708,0,0]],[J(.13,.42,.06,.04),t.scarf,[-.1,.52,-.27],[.16,0,.08]],[J(.13,.05,.065,.02),_2(t.scarf,`#ffffff`,.45),[-.115,.36,-.3],[.16,0,.08]]]),t.apron&&Y(r,`apron`,[[J(.3,.44,.05,.05),`#fff8ee`,[0,.5,.225],[-.17,0,0]],...[[-.07,.56],[.07,.45],[-.04,.36]].map(([e,n])=>[W(.024,8,6),t.apron,[e,n,.262]])]);let f=e=>{let n=X(r,e*.11,.33,0);return Y(n,t.w,[[h2(.07,.14),t.pants||_6,[0,-.1,0]],...l?.leg??[],...t.feet?function(e,t){let n=C3(e),r=n.slice(n.length/2);return[...e===`slippers`?[[W(.08),t,[0,-.255,.05],[0,0,0],[.85,.55,1.45]]]:[],...r.map(([e,t,n=[0,0,0],r,i])=>[e,t,[n[0]-.14,n[1]-.33,n[2]+.025],r,i])]}(t.feet,_6):[[W(.1),t.shoe,[0,-.27,.035],[0,0,0],[.9,.62,1.35]]]]),n},p=e=>{let n=X(r,e*.17,.69,0);return Y(n,t.w,[[h2(.058,.2),d,[e*.035,-.1*u,0],[0,0,e*.24],[u,u,u]],[W(.064),_6,[e*.082,-.26,0]]]),n};a.l1=f(-1),a.l2=f(1),a.a1=p(-1),a.a2=p(1),t.sing&&Y(a.a2,``,[[G(.028,.036,.2,12),`#4a4a6a`,[.08,-.34,.02]],[W(.062,14,10),`#c9c3c9`,[.08,-.46,.02]]]);let m=[[W(.41,30,22),_6,[0,0,0],[0,0,0],[1.02,.95,.96]],[W(.07),_6,[-.41,-.05,0]],[W(.07),_6,[.41,-.05,0]]];for(let e of[-1,1])m.push([W(.05),`#38222b`,[e*.155,-.035,.362],[0,e*.38,0],[.85,1.28,.45]],[W(.017,8,6),`#ffffff`,[e*.155+.014,-.002,.387]],[W(.055),`#ff9d99`,[e*.255,-.14,.295],[0,e*.7,0],[1.15,.7,.3]]);m.push([W(.02),`#f0b596`,[0,-.085,.4]]);let h=t.lip??`#8c3b46`;if(t.sing?m.push([W(.058,16,12),`#7a2436`,[0,-.155,.362],[.3,0,0],[.85,1,.4]],[K(.055,t.lip?.018:.011,24),h,[0,-.155,.372],[.3,0,0],[.85,1,1]]):t.tache||m.push([K(.045,t.lip?.02:.011,12,3.1416),h,[0,-.13,.374],[.2,0,3.1416]]),t.lip&&!t.sing&&m.push([W(.03,12,8),h,[0,-.173,.366],[.4,0,0],[1.2,.6,.5]]),t.ear)for(let e of[-1,1])m.push([W(.034,12,10),`#ffd257`,[e*.43,-.12,.13]],...t.ear===`big`?[[K(.085,.02,24),`#ffd257`,[e*.45,-.22,.14],[0,e*.5,0]],[W(.035,12,10),`#f2607d`,[e*.455,-.31,.145]]]:[[W(.03,12,10),`#8fdcec`,[e*.435,-.18,.135]]]);if(t.glass)for(let e of[-1,1])m.push([K(.092,.014,24),`#4a3560`,[e*.155,-.035,.388],[0,e*.3,0]]);t.glass&&m.push([q(.13,.018,.018),`#4a3560`,[0,-.02,.415]]),Y(i,t.w,m);let g=[[new nm(.445,30,18,0,6.2832,0,1.75),o,[0,.035,-.035],[-.5,0,0],[1.03,1,1]]];if(t.style!=`cook`)for(let e=0;e<7;e++){let t=(e-3)/3;g.push([W(.13,14,10),e%2?s:o,[t*.31,.235-Math.abs(t)*.09,.33-Math.abs(t)*.13],[.35,t*.7,t*.45],[.85,1.02,.45]])}if(t.style==`long`){g.push([W(.4,22,16),o,[0,-.24,-.17],[0,0,0],[1,1.12,.62]]);for(let e of[-1,1])g.push([h2(.085,.36),o,[e*.36,-.17,.02],[0,0,e*-.05]]);for(let e=0;e<7;e++)g.push([W(.11,12,8),e%2?s:o,[(e-3)*.105,-.58,-.18+Math.abs(e-3)*.015],[0,0,0],[1,1.15,.9]])}if(t.style==`short`&&g.push([W(.4,22,16),o,[0,-.1,-.13],[0,0,0],[1.06,.95,.72]],[h2(.085,.2),o,[-.37,-.12,.02]],[h2(.085,.2),o,[.37,-.12,.02]]),t.style==`straight`){g.push([W(.4,22,16),o,[0,-.1,-.12],[0,0,0],[1.06,.95,.78]]);for(let e=-5;e<=5;e++){let t=e*.36;g.push([h2(.1,.62-Math.abs(e)*.03),e%2?_2(o,`#ffffff`,.06):o,[Math.sin(t)*.36,-.36+Math.abs(e)*.015,-Math.cos(t)*.33-.04],[Math.cos(t)*.05,0,Math.sin(t)*.05]])}for(let e of[-1,1])g.push([W(.1,14,10),`#e8505a`,[e*.1,.16,-.46],[0,0,-e*.35],[1.05,.72,.42]]);g.push([W(.045,12,8),`#b8303c`,[0,.16,-.49]])}if(t.style==`bun`&&g.push([W(.17),s,[0,.52,-.1]],[K(.12,.035,18),`#f2607d`,[0,.41,-.09],[1.4,0,0]],[W(.2),o,[0,-.12,-.33],[0,0,0],[1.6,1.2,.7]]),t.style==`braid`)for(let e of[-1,1]){for(let t=0;t<4;t++)g.push([W(.095-t*.008,14,10),t%2?s:o,[e*(.4+t*.008),-.12-t*.125,.04]]);g.push([W(.045),`#3aa7a0`,[e*.42,-.61,.04]],[W(.05),o,[e*.42,-.68,.04]])}t.style==`cook`&&g.push([W(.3),o,[0,-.1,-.22],[0,0,0],[1.2,.9,.7]],[G(.3,.32,.2,24),`#ffffff`,[0,.4,-.05]],[W(.33,20,14),`#ffffff`,[0,.56,-.05],[0,0,0],[1.1,.62,1.1]],[K(.31,.03),`#e8453c`,[0,.33,-.05],[1.5708,0,0]]),Y(i,`hair`,g),t.tache&&Y(i,t.w,[-1,1].map(e=>[W(.09,14,10),o,[e*.08,-.135,.385],[0,e*.3,-e*.3],[1.15,.5,.45]])),t.bow&&Y(i,`bow`,[[W(.12,14,10),t.bow,[-.11,0,0],[0,0,.35],[1,.8,.42]],[W(.12,14,10),t.bow,[.11,0,0],[0,0,-.35],[1,.8,.42]],[W(.055),_2(t.bow,`#e08a20`,.5),[0,0,.03]]],[.02,.4,-.32]),t.book&&(a.a1.rotation.x=-1.05,a.a2.rotation.x=-1.05,Y(r,`book`,[[J(.34,.25,.07,.03),`#7b6fd0`,[0,.56,.33],[-.35,0,0]],[q(.3,.21,.05),`#fff8ee`,[0,.565,.345],[-.35,0,0]],[J(.34,.25,.02,.02),`#8f84e0`,[0,.57,.375],[-.35,0,0]]]));for(let e of[t.neck,t.waist])e&&Y(r,e,p6(e,u));if(t.back){a.back=X(r);let e=Y(a.back,t.back,h6(t.back),[0,.3,-.42]);e.rotation.y=Math.PI,Y(a.back,t.back,g6())}if(t.hand){let e=m6[t.hand];a.held=t.hand,a.hand=X(a.a2,.082,-.27,0),a.hand.rotation.order=`ZYX`,Y(a.hand,t.hand,h6(t.hand),[0,e.drop,.03]).scale.setScalar(e.size)}return t.scale&&n.scale.setScalar(t.scale),a}function y6(e,t,n,r,i=1){let a=new af(e.map(e=>new B(...e))),o=[],s=[],c=a.computeFrenetFrames(18);for(let e=0;e<=18;e++){let l=e/18,u=a.getPoint(l),d=l*(t.length-1),f=Math.min(t.length-2,Math.floor(d)),p=t[f]+(t[f+1]-t[f])*(d-f);for(let t=0;t<=32;t++){let a=t/32*Math.PI*2,d=p*(1+r*(Math.abs(Math.cos(a*n/2+l*2))-.6)),f=u.clone().addScaledVector(c.normals[e],Math.cos(a)*d).addScaledVector(c.binormals[e],Math.sin(a)*d*i);if(o.push(f.x,f.y,f.z),t<32&&e<18){let n=e*33+t,r=n+32+1;s.push(n,n+1,r,r,n+1,r+1)}}}let l=new ac;return l.setAttribute(`position`,new vs(o,3)),l.setIndex(s),l.computeVertexNormals(),l}var b6=[.3,-.34],x6=[.89,.43],S6=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n,C6=class{scene;still;body;heading=Math.PI;seated=!1;hold=!1;phase=0;constructor(e,t,n){this.scene=e,this.still=n,this.body=v6(e,t)}wear(e){let t=this.body.g;this.body=v6(this.scene,e),this.body.g.position.copy(t.position),this.body.g.rotation.copy(t.rotation),this.body.g.visible=t.visible,t.removeFromParent(),t.traverse(e=>{e instanceof tu&&e.geometry.dispose()})}get pos(){return this.body.g.position}animate(e,t,n){let r=this.body;r.g.rotation.y=this.heading,this.phase+=e*(n?11:0);let i=n?Math.sin(this.phase):0;if(r.l1.rotation.x=i*.75,r.l2.rotation.x=-i*.75,r.a1.rotation.x=-i*.7,r.a2.rotation.x=this.hold?-1.75:i*.7,r.hand){let e=m6[r.held],t=r.hand.visible&&!this.hold;t&&(r.a2.rotation.x=e.reach+i*.15),r.a2.rotation.z=t?e.out:0,r.hand.rotation.set(-r.a2.rotation.x,0,-r.a2.rotation.z)}r.b.position.y=this.seated?.2:n?Math.abs(Math.cos(this.phase))*.045:0,this.seated&&(r.l1.rotation.x=r.l2.rotation.x=-1.35),r.b.scale.y=n||this.still?1:1+Math.sin(t*2.2)*.008}},w6=class{id;x;z;ry;h;idle;still;pace;body;constructor(e,t,n,r,i,a,o,s,c,l=0){this.id=n,this.x=r,this.z=i,this.ry=a,this.h=o,this.idle=s,this.still=c,this.pace=l,this.home=r,this.body=v6(e,t),this.body.g.position.set(r,0,i),this.body.g.rotation.y=a}face=null;goTo=null;follow=!1;act=``;place(e,t,n,r=0){this.x=this.home=e,this.z=t,this.ry=n,this.goTo=null,this.body.g.position.set(e,r,t),this.body.g.rotation.y=n}wear(e){let t=this.body.g,n=t.visible;this.body=v6(t.parent,e),this.body.g.position.copy(t.position),this.body.g.rotation.copy(t.rotation),this.body.g.visible=n,t.removeFromParent(),t.traverse(e=>{e instanceof tu&&e.geometry.dispose()})}shadow(e){(this.lit!==e||this.litOn!==this.body)&&(this.lit=e,this.litOn=this.body,this.body.g.traverse(t=>t.castShadow=e))}lit=!0;litOn=null;r=.45;home;worried=!1;seated=!1;happy=!1;low=!1;plain=!1;hug=!1;get shown(){return this.body.g.visible}set shown(e){this.body.g.visible=e}update(e,t,n){let r=Math.hypot(n.x-this.x,n.z-this.z),i=r<3.2,a=this.body;if(this.shadow(r<11&&!this.follow&&!this.plain),this.hug&&(a.a1.rotation.x=a.a2.rotation.x=-1.1),this.low){a.b.position.y=-.2,a.l1.rotation.x=a.l2.rotation.x=-1.45,a.a1.rotation.x=a.a2.rotation.x=-.9,a.hd.rotation.x=.16,this.still||(a.hd.rotation.z=Math.sin(t*1.1)*.05);return}if(this.seated){a.b.position.y=.2,a.l1.rotation.x=a.l2.rotation.x=-1.35;let r=i?Math.max(-.7,Math.min(.7,S6(0,Math.atan2(n.x-this.x,n.z-this.z)-this.ry,1))):0;a.hd.rotation.y+=(r-a.hd.rotation.y)*Math.min(1,e*4),a.hd.rotation.x+=((this.happy?0:i?.15:.38)-a.hd.rotation.x)*Math.min(1,e*4),this.still||(a.hd.rotation.z=this.happy?Math.sin(t*3+this.x)*.1:0);return}if(this.goTo){let n=this.goTo[0]-this.x,r=this.goTo[1]-this.z,i=Math.hypot(n,r),o=Math.min(1,(this.follow?Math.max(3.9,i*2.2):3.6)*e/(i||1));this.x+=n*o,this.z+=r*o,a.g.position.set(this.x,a.g.position.y,this.z),a.g.rotation.y=S6(a.g.rotation.y,Math.atan2(n,r),e*10),a.l1.rotation.x=Math.sin(t*13)*.8,a.l2.rotation.x=-a.l1.rotation.x,i<.1&&(this.goTo=null);return}if(this.act){let n=+!this.still,r=this.act;if(a.g.rotation.y=S6(a.g.rotation.y,this.face??this.ry,e*6),a.l1.rotation.x=a.l2.rotation.x=0,a.b.position.x=r===`shy`?Math.sin(t*42)*.007*n:0,a.b.position.y=r===`laugh`?Math.abs(Math.sin(t*10))*.05*n:r===`sing`?Math.abs(Math.sin(t*4.3))*.04*n:0,a.b.rotation.z=r===`sing`?Math.sin(t*2.15)*.07*n:0,a.hd.rotation.x=r===`shy`?.24:r===`laugh`?-.16:-.08,a.hd.rotation.z=r===`shy`?0:Math.sin(t*2.15)*.08*n,a.a1.rotation.set(r===`shy`?-.9:0,0,r===`shy`?.5:r===`sing`?-.9-Math.sin(t*2.15)*.3*n:-.2),a.a2.rotation.set(r===`sing`?-2.25:r===`shy`?-.9:0,0,r===`sing`||r===`shy`?-.45:.2),r===`wave`)for(let[e,r]of[[a.a1,-1],[a.a2,1]])e.rotation.set(0,0,r*(1.85+Math.sin(t*9)*.4*n));return}if(this.face!==null){a.g.rotation.y=S6(a.g.rotation.y,this.face,e*6),a.a2.rotation.z=S6(a.a2.rotation.z,0,e*6);return}a.g.rotation.y=S6(a.g.rotation.y,i?Math.atan2(n.x-this.x,n.z-this.z):this.ry,e*4);let o=this.worried&&!i&&!this.still;if(o){let n=this.home+Math.sin(t*2.2)*this.pace;a.g.rotation.y=S6(a.g.rotation.y,n>this.x?Math.PI/2:-Math.PI/2,e*14),this.x=a.g.position.x=n}let s=o?Math.sin(t*13)*.8:0;a.l1.rotation.x=s,a.l2.rotation.x=-s,this.still||(a.hd.rotation.z=Math.sin(t*1.3+this.x)*.05,this.follow||this.hug?a.a2.rotation.z=S6(a.a2.rotation.z,0,e*6):a.a2.rotation.z=i?2.3+Math.sin(t*9)*.35:S6(a.a2.rotation.z,0,e*6))}},T6=class{still;mat=S2(.1);lit(e){this.mat.color.setScalar(e)}body;heading=0;mode=`follow`;path=[];runTo=[0,0];tumble=0;yawn=0;hear=null;hold=null;perk=0;stuck=!1;spot=null;idle=0;phase=0;hop=0;constructor(e,t){this.still=t,this.body=function(e,t){let n=X(e),r=X(n),i=X(r,0,b6[0],b6[1]),a=X(r,0,x6[0],x6[1]),o=`#f3b544`,s=`#f9c868`,c=`#fbd98f`,l=`#fff3d8`,u=`#3b2530`,d={g:n,b:r,bd:i,hd:a,sit:0},f=[0,-b6[0],-b6[1]],p=[[W(.3,40,28),o,[0,.415,-.08],[0,0,0],[1.53,1.21,1.51]],[W(.27,34,24),c,[0,.32,-.04],[0,0,0],[1.5,1.05,1.3]],[W(.22,28,20),o,[0,.575,.22],[.5,0,0],[1.4,1.22,1.14]]];for(let[e,t,n]of[[-.18,.575,.112],[.18,.575,.112],[0,.595,.134],[-.112,.475,.127],[.112,.475,.127]])p.push([y6([[e*.8,t+.08,.424],[e,t-.04,.519],[e*.7,t-.2,.454]],[n*.6,n,n*.8,.004],5,.18),c]);for(let e of[-1,1])p.push([W(.195,24,18),o,[e*.25,.315,-.32],[0,0,0],[.85,1.15,1.05]],[y6([[e*.25,.315,-.45],[e*.26,.185,-.51],[e*.25,.113,-.45]],[.05,.08,.055,.004],5,.18),s]);Y(i,`dog`,p,f,3,t),Y(i,`dog`,[[K(.31,.04,40),`#2f9aa0`,[0,.575,.27],[1.15,0,0]],[G(.07,.07,.03,22),`#ffe9a0`,[0,.425,.657],[1.4,0,0]]],f),p=[[W(.32,36,26),o,[0,0,0],[0,0,0],[1.17,.96,.98]],[W(.105,18,14),l,[0,-.06,.36],[0,0,0],[1,.8,1.38]]];for(let e of[-1,1])p.push([W(.15,24,18),o,[e*.217,-.115,.13],[0,0,0],[1.14,.85,1]],[W(.105,20,14),l,[e*.145,.055,.25],[0,e*.45,0],[1,1.12,.5]],[W(.062,18,14),u,[e*.138,.055,.295],[0,e*.4,0],[.95,1.12,.55]],[W(.021,10,8),`#ffffff`,[e*.138+.02,.088,.329]],[W(.1,18,14),l,[e*.062,-.105,.377],[0,0,0],[1,.82,1.32]],[y6([[0,.285,0],[e*.05,.315,.11],[e*.12,.25,.21],[e*.17,.17,.25]],[.03,.055,.045,.004],5,.15),s]);p.push([W(.062,18,14),u,[0,-.03,.497],[0,0,0],[1.25,.88,.8]],[W(.018,8,6),`#8a6a76`,[.02,-.004,.54]],[W(.058,14,10),`#ff8d9a`,[0,-.205,.423],[.5,0,0],[.85,1.1,.4]]),Y(a,`dog`,p,[0,0,0],3,t),d.mouth=X(a,0,-.15,.4),Y(d.mouth,`dog`,[[W(.1,18,14),`#5a2433`,[0,-.07,0],[.35,0,0],[1,1.15,.75]],[W(.06,14,10),`#ff8d9a`,[0,-.12,.045],[.35,0,0],[1,.8,.6]]],[0,0,0],0,t),d.lids=Y(a,`dog`,[-1,1].flatMap(e=>[[W(.112,18,12),o,[e*.145,.055,.258],[0,e*.45,0],[1,1.12,.56]],[K(.06,.012,14,Math.PI),u,[e*.15,.075,.315],[0,e*.4,Math.PI]]]),[0,0,0],0,t),d.bow=Y(i,`bow`,o4([0,.5,.74],1.1),f),d.mouth.visible=d.lids.visible=d.bow.visible=!1;let m=e=>{let n=X(a,e*.2,.24,-.06);return Y(n,`ear`,[[y6([[0,0,0],[e*.189,-.09,.02],[e*.243,-.3,.06],[e*.203,-.51,.11]],[.05,.1,.13,.105,.005],7,.13),`#d98f2b`]],[0,0,0],3,t),n};return d.e1=m(-1),d.e2=m(1),d.tail=X(r,0,.573,-.48),Y(d.tail,`tail`,[[y6([[0,-.03,.05],[0,.03,-.14],[0,.14,-.3],[0,.32,-.38]],[.05,.09,.135,.12,.005],8,.2,.8),s]],[0,0,0],3,t),d.legs=[[-1,.24,.2],[1,.24,.2],[-1,-.34,.08],[1,-.34,.08]].map(([e,n,i])=>{let a=X(r,e*.25,.24,n),s=.128;return Y(a,`dog`,[[h2(s,i),o,[0,i/2-.12,0]],[W(s*1.22,18,12),l,[0,-.165,.035],[0,0,0],[1,.62,1.25]],...[-1,0,1].map(e=>[W(s*.42,10,8),l,[e*s*.62,-.185,.18359999999999999],[0,0,0],[1,.9,1]])],[0,0,0],3,t),a}),n.scale.setScalar(.98),d}(e,this.mat),this.leaf=Y(this.body.hd,``,[[W(.13,12,8),`#e0892f`,[0,0,0],[0,.4,.12],[1,.14,.62]],[G(.01,.01,.12,5),`#a9714b`,[.16,.02,-.05],[0,.4,1.4]]],[.02,.385,.05]),this.leaf.visible=!1}leaf;get shown(){return this.body.g.visible}set shown(e){this.body.g.visible=e}get pos(){return this.body.g.position}tag=null;label(e){if(this.tag?.userData.name===e||(this.tag&&(this.tag.removeFromParent(),this.tag.material.map?.dispose()),this.tag=null,!e))return;let t=E2(256,128,t=>{t.fillStyle=`#ffe08a`,t.fillRect(0,0,256,128),t.fillStyle=`#7a3b2a`,t.textAlign=`center`,t.textBaseline=`middle`;let n=70;do t.font=`700 ${n}px "Be Vietnam Pro","PingFang SC","Noto Sans SC","Noto Sans CJK SC",sans-serif`;while(t.measureText(e).width>220&&(n-=4)>16);t.fillText(e,128,68)}),n=new yf;n.absarc(.16,.045,.07,0,Math.PI/2),n.absarc(-.16,.045,.07,Math.PI/2,Math.PI),n.absarc(-.16,-.045,.07,Math.PI,Math.PI*1.5),n.absarc(.16,-.045,.07,Math.PI*1.5,Math.PI*2);let r=new tm(n,6),i=r.attributes.position,a=r.attributes.uv;for(let e=0;e<i.count;e++)a.setXY(e,(i.getX(e)+.23)/.46,(i.getY(e)+.115)/.23);this.tag=new tu(r,new pm({map:t,roughness:.5,side:2})),this.tag.position.set(0,.2-b6[0],.83-b6[1]),this.tag.rotation.x=.3,this.tag.userData.name=e,this.tag.raycast=()=>{},this.body.bd.add(this.tag)}wrapped=null;wrap(e){e&&!this.wrapped&&(this.wrapped=Y(this.body.bd,``,[[K(.325,.085,40),`#d8343f`,[0,.68,.24],[2.07,0,0],[1.14,1.05,1]],[K(.335,.07,40),`#e2444e`,[0,.61,.24],[2.07,0,0],[1.2,1.1,1]],[W(.1,18,14),`#d8343f`,[.2,.43,.57],[0,.3,0],[1,.9,.75]],[h2(.085,.2),`#d8343f`,[.23,.29,.6],[.12,.3,.12],[1,1,.45]],...[.25,.2].map(e=>[h2(.016,.13),`#ef7a80`,[.24,e,.635],[0,.3,Math.PI/2+.12]])],[0,-b6[0],-b6[1]])),this.wrapped&&(this.wrapped.visible=e)}coat(e){this.mat.userData.sat.value=Math.min(1,e/8)}stay(e,t){this.mode=`stay`,this.spot=[e,t]}come(){this.mode=`come`,this.spot=null}lead(e){this.mode=`lead`,this.path=[...e]}get arrived(){return!this.path.length}place(e,t){this.pos.set(e,0,t),this.mode=`follow`,this.path=[]}jump(){this.hop=1}update(e,t,n,r,i){let a=this.pos,o=Math.hypot(n.x-a.x,n.z-a.z),s=null,c=o>3?5:3.9;this.mode===`stay`?(s=this.spot,r.length=0):this.mode===`come`?(s=[n.x,n.z],c=4.6,o<1.3&&(this.mode=`follow`,this.jump(),r.length=0,s=null)):this.mode===`lead`?(r.length=0,c=3.3,o<4&&(s=this.path[0]??null)):this.mode===`run`?(r.length=0,s=this.runTo,c=5.4):o>1.75&&r.length&&(s=r[0]);let l=!1;if(s){let t=s[0]-a.x,n=s[1]-a.z,i=Math.hypot(t,n),o=c*e;if(i<=o&&(this.mode===`follow`?r.shift():this.mode===`stay`?this.spot=null:this.mode===`lead`&&this.path.shift()),i>1e-4){let r=Math.min(1,o/i);a.x+=t*r,a.z+=n*r,i>.03&&(this.heading=S6(this.heading,Math.atan2(t,n),1-Math.exp(-e*10))),l=!0}}if(this.mode===`run`&&(l=!0),l)this.idle=0;else{for(this.idle+=e;r.length>90;)r.shift();let t=this.mode===`stay`||this.mode===`lead`?Math.atan2(n.x-a.x,n.z-a.z):Math.atan2(i.x-a.x,i.z-a.z)-.35;this.hear?this.heading=S6(this.heading,Math.atan2(this.hear[0]-a.x,this.hear[1]-a.z),Math.min(1,e*7)):this.hold===null?this.idle>.5&&(this.heading=S6(this.heading,t,Math.min(1,e*2.5))):this.heading=S6(this.heading,this.hold,Math.min(1,e*7))}let u=this.body;u.g.rotation.y=this.heading,this.phase+=e*(l?16:0);let d=l?Math.sin(this.phase):0;u.sit+=(+(this.idle>1)-u.sit)*Math.min(1,e*6);let f=u.sit;this.hop=Math.max(0,this.hop-e*1.6),u.legs.forEach((e,t)=>{e.rotation.x=(t===0||t===3?d:-d)*.8,t>1&&e.position.set((t===2?-1:1)*(.25+f*.07),.24,b6[1]+f*.2)}),u.b.position.y=(l?Math.abs(Math.cos(this.phase))*.05:0)+(this.still?0:Math.abs(Math.sin(this.hop*Math.PI*2))*.3);let p=this.tumble*Math.PI*2;u.b.rotation.z=d*.07+p,u.b.rotation.y=this.stuck&&!this.still?Math.sin(t*13)*.13:0,u.b.position.x=Math.sin(p)*.5,u.b.position.y+=.5-Math.cos(p)*.5;let m=f*.36,h=b6[0]-f*.1,g=x6[0]-b6[0],_=x6[1]-b6[1];if(u.bd.rotation.x=-m,u.bd.position.y=h,u.hd.position.set(0,h+g*Math.cos(m)+_*Math.sin(m),b6[1]-g*Math.sin(m)+_*Math.cos(m)),u.tail.position.y=.573-f*.2,this.perk+=(+!!this.hear-this.perk)*Math.min(1,e*9),u.hd.rotation.x=-this.yawn*.38-this.perk*.22,u.e1.rotation.z=-this.perk*.85,u.e2.rotation.z=this.perk*.85,u.mouth.visible=this.yawn>.05,u.mouth.scale.setScalar(.4+this.yawn*.95),u.lids.visible=this.yawn>.3,this.still)return;let v=l?Math.abs(Math.sin(this.phase))*.55:.04;u.tail.rotation.z=Math.sin(t*(l?17:9))*.55,u.hd.rotation.z=l?0:Math.sin(t*1.1)*.09*(1-this.perk)+this.perk*.16,u.e1.rotation.z=-v-this.perk*.85,u.e2.rotation.z=v+this.perk*.85}},E6=class{still;body;shoe;running=!1;constructor(e,t){this.still=t,this.body=function(e){let t=X(e),n=X(t),r=`#c5a68b`,i=`#8b6b53`,a=`#fff4e0`,o={g:t,b:n};Y(n,`cat`,[[g2([[.02,0],[.24,.02],[.26,.15],[.17,.42],[.02,.52]],20),r],[W(.13),a,[0,.2,.16],[0,0,0],[1,1.4,.6]],[W(.075),a,[-.09,.04,.22]],[W(.075),a,[.09,.04,.22]],...[.14,.25,.36].map(e=>[K(.245-e*.17,.022,24,3.1416),i,[0,e,0],[1.5708,0,3.1416]])]);let s=o.hd=X(n,0,.66,.05),c=[[W(.25,24,18),r,[0,0,0],[0,0,0],[1.1,.92,.95]],[W(.075),a,[-.045,-.08,.21]],[W(.075),a,[.045,-.08,.21]],[W(.025),`#e8788a`,[0,-.045,.28]]];for(let e of[-1,1])c.push([new bd(.095,.2,4),r,[e*.16,.25,0],[0,.7854,-e*.22]],[new bd(.055,.13,4),`#f4b6b0`,[e*.16,.24,.035],[0,.7854,-e*.22]],[W(.042),`#38222b`,[e*.11,.02,.215],[0,e*.4,0],[.85,1.2,.5]],[W(.013,8,6),`#ffffff`,[e*.11+.012,.042,.238]]);for(let e=-1;e<2;e++)c.push([q(.03,.1,.03),i,[e*.06,.2,.12],[-.8,0,0]]);return Y(s,`cat`,c),o.tail=X(n,.18,.08,-.14),Y(o.tail,`cat`,[0,1,2,3,4,5].map(e=>[W(.062,10,8),e%2?i:r,[.06+e*.05,.02+e*e*.017,-.02]])),t.scale.setScalar(1.05),o}(e),this.shoe=X(this.body.hd,0,-.17,.3),this.shoe.rotation.y=Math.PI/2,v4(this.shoe,[0,0,0]).scale.setScalar(.9),this.body.g.visible=!1}get pos(){return this.body.g.position}set shown(e){this.body.g.visible=e}update(e){let t=this.body;t.b.position.y=this.running?Math.abs(Math.sin(e*9))*.28:0,t.b.rotation.x=this.running?.35+Math.sin(e*18)*.18:0,this.still||(t.tail.rotation.y=Math.sin(e*(this.running?12:2))*.4)}},eb={girl:{w:`girl`,topWord:`shirt`,hair:`#7a4a3a`,style:`long`,top:`#fff4e8`,collar:`#f2607d`,skirt:`#f2607d`,shoe:`#e8453c`,bow:`#ffd257`},hoa:{w:`seller`,hair:`#4d3a55`,style:`bun`,top:`#2f9aa0`,apron:`#e84f6e`,pants:`#4a4a6a`,shoe:`#a77bd0`},bo:{w:`cook`,hair:`#4a342c`,style:`cook`,top:`#fffaf4`,apron:`#f2b13e`,pants:`#4a6272`,shoe:`#5b3a48`,tache:!0,scale:1.16},seller_onion:{w:`seller`,hair:`#3b2a2a`,style:`braid`,top:`#f2b13e`,apron:`#4f9b8f`,pants:`#6b5a7a`,shoe:`#5b3a48`},seller_carrot:{w:`seller`,hair:`#6a6a72`,style:`bun`,top:`#7bb07a`,apron:`#f0813a`,pants:`#4a4a6a`,shoe:`#a9714b`,glass:!0},seller_salt:{w:`seller`,hair:`#2f2a33`,style:`short`,top:`#8fc3e8`,apron:`#d9705c`,pants:`#4a6272`,shoe:`#3d2a2e`,tache:!0},guest_a:{w:`student`,hair:`#5a3a2e`,style:`short`,top:`#9b7fc4`,pants:`#4a4a6a`,shoe:`#5b3a48`,glass:!0},guest_b:{w:`girl`,hair:`#b5713c`,style:`braid`,top:`#fff4e8`,collar:`#4f9b8f`,skirt:`#4f9b8f`,shoe:`#e8453c`},guest_c:{w:``,hair:`#c9c3c9`,style:`bun`,top:`#d9705c`,pants:`#6b5a7a`,shoe:`#5b3a48`},teacher:{w:``,hair:`#4a342c`,style:`bun`,top:`#5b72c0`,collar:`#fff6e8`,skirt:`#4a4a6a`,shoe:`#5b3a48`,glass:!0,scale:1.06},linh:{w:`student`,hair:`#33324a`,style:`braid`,top:`#ffe08a`,collar:`#fff6e8`,skirt:`#5b72c0`,shoe:`#4a4a6a`,glass:!0},linh_out:{w:`student`,hair:`#33324a`,style:`braid`,top:`#ffe08a`,collar:`#fff6e8`,skirt:`#5b72c0`,shoe:`#4a4a6a`,glass:!0,book:!0},seller_son:{w:`seller`,hair:`#8a4a5a`,style:`bun`,top:`#fce0da`,collar:`#a77bd0`,skirt:`#a77bd0`,shoe:`#7a55a8`,lip:`#e8453c`,ear:`small`},seller_home:{w:`seller`,hair:`#b9b0b8`,style:`bun`,top:`#fff4e0`,apron:`#5f93b8`,pants:`#6b5a7a`,shoe:`#a9714b`,glass:!0},pupil_a:{w:`student`,hair:`#8a5a3c`,style:`short`,top:`#8fcf9b`,pants:`#4a6272`,shoe:`#5b3a48`},pupil_b:{w:`student`,hair:`#3b2a2a`,style:`long`,top:`#ff9db0`,collar:`#fff6e8`,skirt:`#e8a95c`,shoe:`#e8453c`},pupil_c:{w:`student`,hair:`#d9a05c`,style:`short`,top:`#8fc3e8`,pants:`#6b5a7a`,shoe:`#4a4a6a`,glass:!0},sender:{w:``,hair:`#2b2430`,style:`straight`,top:`#dcc3a1`,coat:`#dcc3a1`,scarf:`#d8343f`,pants:`#4a3f4a`,shoe:`#5b3a48`}},tb=[{id:`cream`,hex:`#fff4e8`,vi:`kem`,pt:`creme`,zh:`米色`,py:`mǐsè`},{id:`yellow`,hex:`#ffd46b`,vi:`vàng`,pt:`amarelo`,zh:`黄色`,py:`huángsè`},{id:`blue`,hex:`#7fb2e6`,vi:`xanh dương`,pt:`azul`,zh:`蓝色`,py:`lánsè`},{id:`green`,hex:`#8fcf9b`,vi:`xanh lá`,pt:`verde`,zh:`绿色`,py:`lǜsè`}],nb=[{id:`s`,fit:.94,vi:`nhỏ`,pt:`pequeno`,zh:`小号`,py:`xiǎo hào`},{id:`m`,fit:1,vi:`vừa`,pt:`médio`,zh:`中号`,py:`zhōng hào`},{id:`l`,fit:1.1,vi:`lớn`,pt:`grande`,zh:`大号`,py:`dà hào`}],rb=[{id:`red`,hex:`#e0322f`,vi:`đỏ`,pt:`vermelho`,zh:`红色`,py:`hóngsè`},{id:`pink`,hex:`#f2568a`,vi:`hồng`,pt:`rosa`,zh:`粉色`,py:`fěnsè`},{id:`orange`,hex:`#ff7a45`,vi:`cam`,pt:`laranja`,zh:`橙色`,py:`chéngsè`}],ib=[{id:`small`,vi:`đôi nhỏ`,pt:`o par menor`,zh:`小的那对`,py:`xiǎo de nà duì`},{id:`big`,vi:`đôi lớn`,pt:`o par maior`,zh:`大的那对`,py:`dà de nà duì`}];function ab(e,t={}){let n=t=>e.find(e=>e.startsWith(t))?.slice(t.length);return{...eb.linh,lip:rb.find(e=>e.id===n(`lip_`))?.hex,ear:ib.find(e=>e.id===n(`ear_`))?.id,...t}}function ob(e){let[,t,n]=(e.find(e=>e.startsWith(`shirt_`))??``).split(`_`);return{...eb.girl,top:tb.find(e=>e.id===t)?.hex??eb.girl.top,fit:nb.find(e=>e.id===n)?.fit??1,dress:E3(e,`dress`),bottom:E3(e,`bottom`),feet:E3(e,`feet`),neck:E3(e,`neck`),waist:E3(e,`waist`),back:E3(e,`back`),hand:E3(e,`hand`)}}var Q={bounds:{x0:-14.4,x1:14.4,z0:-12.2,z1:17.4},start:[0,13.2],dogStart:[.9,11.2],things:[{id:`tree`,x:-5.6,z:9.2,r:.5,h:5.2,ry:0},{id:`bench`,x:-8.2,z:3.8,r:1,h:1.7,ry:1.3},{id:`flower`,x:-6,z:-7.4,r:1,h:1.7,ry:.5},{id:`fountain`,x:0,z:0,r:2.85,h:3.2,ry:0},{id:`fish`,zone:`park`,x:-4.2,z:-18.4,r:.6,h:1.3,ry:.3}],npcs:[{id:`hoa`,x:-12.4,z:-.6,ry:1.57,h:1.9,idle:`idle_hoa`},{id:`bo`,x:12.2,z:.8,ry:-1.57,h:2.35,idle:`idle_bo`},{id:`linh`,x:-15.7,z:-27,ry:1.2,h:1.95,idle:`idle_linh`},{id:`sender`,x:-3.2,z:14,ry:2.6,h:1.95,idle:`idle_sender`}],sender:{from:[14.8,-6.9],to:[22.7,-6.9]},lamps:[[-10,-9.8],[10,-9.8],[-10.6,8.2],[13.7,5.9],[-4.6,15.6],[4.6,15.6]],trees:[[-10.2,12.4,1],[7,-7.6,1],[-12.6,15.2,.95],[13.4,16.5,.95]],palms:[[-12.4,-10.4,1],[12.4,-10.4,1],[2.9,-22.5,1.05],[-2.9,-22.5,1.05]],parkTrees:[[-13,-16.8,1.1],[6.8,-18,1.2],[9.5,-23,1.1],[-4.5,-25,1.2],[4,-28,1.15],[1.6,-31.4,1.1],[20,-17,1.1]],catTree:[-7.6,-21],catHome:[-12.4,-5.9],park:{x0:-16,x1:18,z0:-33,z1:-14.4},gate:{x0:-1.2,x1:1.2,z0:-14.6,z1:-12},doors:[{to:`shop_hoa`,x:-14.6,z:-3.1,from:2,yaw:.35},{to:`cafe_bo`,x:14.6,z:3.1,from:3,yaw:-2.5},{to:`shop_son`,x:-14.6,z:8.5,from:5,yaw:.35},{to:`school`,x:-17.8,z:-25,from:4,yaw:.6},{to:`room`,x:0,z:17.4,from:6,yaw:2.7,out:[0,-2.6]},{to:`shop_home`,x:8.5,z:17.4,from:6,yaw:2.6,out:[0,-2]}],school:{gate:[-14.6,-25],half:1.7,end:6,yard:{x0:-17.5,x1:-15.9,z0:-30.4,z1:-19.6},dog:[-12,-24.4],items:[{id:`clock`,x:3.3,z:10.2,r:.4,h:3.4,ry:-.2,solid:!0},{id:`backpack`,x:-2.7,z:11.2,r:.4,h:1.1,ry:.5},{id:`book`,zone:`park`,x:-9.4,z:-25.2,r:.45,h:1.1,ry:.7}]},fest:{hide:[10.5,-23.8],ahead:[3.6,-19.6],foot:[10.4,-26.4],stage:[15,-28],deck:1.05,lights:[15,-25.2]},market:{zone:{x0:8.6,z0:6.2,z1:15},stalls:[{id:`onion`,x:12.7,z:7.7,awning:`#e8603c`},{id:`carrot`,x:12.7,z:10.6,awning:`#4f9b8f`},{id:`salt`,x:12.7,z:13.5,awning:`#5f86c0`}]},trails:{to_bread:[[-10,-3.6],[-4,-5],[3,-5.2],[9,-3.4],[13.2,-2.4]],to_cafe:[[10.2,-1.6],[9.4,3.7]],to_fountain:[[6.6,2.6],[4.2,3.4]]},paws:[[-13.6,-3.1],[-11.6,-3.4],[-9.6,-3.7],[-7.6,-4.1],[-5.6,-4.6],[-3.6,-4.9],[-1.6,-5]],rain:{hoa:[-1.9,12.6],umbrella:[-3.1,11.9],bo:[12.2,.8],linh:[-12.4,-25.4],lamps:[[5.4,12.6],[10.2,12.2],[8.4,-.4],[3.4,-6.4],[-4,-4.9],[-10.4,-3],[-3,-10.6],[2.6,-16.4],[-4.6,-22.4],[-7.4,-27.6],[-1.6,-28],[4.6,-24.6]],bench:[8.6,-20.6,.6],paws:[[-11.6,-26],[-7.6,-26.9],[-1.6,-27.1],[2.4,-25.6],[5,-23.8],[7.6,-21.9]]},last:{start:[5,-20.5],seat:[-6,-20.3],lap:[-6.72,-20.25],paws:[[4.2,-20.7],[.6,-20],[-2.6,-20.1],[-5,-20.3]],trail:{hoa:[2.4,-21.8,0],bo:[.4,-18.5,3.14],linh:[-1.1,-21.8,0]},door:{hoa:[-2.95,15,3.14],bo:[2.1,15.2,3.14],linh:[-1.95,15.3,3.14],sender:[-.95,15.1,3.14]},home:[0,15.4],letter:[0,17.95]},cafe:[9.4,5.2],benches:[[8.4,-3.4,-1.2]],planters:[[6.4,15.8,0]]},sb=`conpho.save`,cb=()=>({words:{},kho:{items:[],done:[]}}),lb=()=>({version:1,player:{name:``,outfit:[`shirt_cream`,`skirt_pink`],coins:40,closet:[]},dogName:null,ui:`vi`,learning:null,mic:`ask`,voices:{},ptKind:`br`,story:{chapter:1,step:0,colored:[]},learn:{pt:cb(),zh:cb()},room:[],rain:[]}),ub=e=>typeof e==`object`&&!!e&&!Array.isArray(e),db=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?Math.max(t,Math.min(n,Math.floor(e))):r,fb=e=>Array.isArray(e)?[...new Set(e.filter(e=>typeof e==`string`))]:[];function pb(e,t){let n=JSON.parse(e);if(!ub(n)||n.version!==1||!ub(n.story)||!ub(n.learn)||!ub(n.player)||!ub(n.learn.pt)||!ub(n.learn.zh))throw Error(`bad-save`);let r=lb();if(r.player={name:typeof n.player.name==`string`?n.player.name.slice(0,20):``,outfit:fb(n.player.outfit),coins:db(n.player.coins,0,1e6,0),closet:fb(n.player.closet).filter(t)},r.dogName=typeof n.dogName==`string`?n.dogName.slice(0,20):null,r.ui=n.ui===`pt`||n.ui===`zh`?n.ui:`vi`,r.learning=n.learning===`pt`||n.learning===`zh`?n.learning:null,r.mic=n.mic===!0||n.mic===`on`?`on`:n.mic===`off`?`off`:`ask`,r.ptKind=n.ptKind===`pt`?`pt`:`br`,ub(n.voices))for(let e of[`pt`,`zh`])typeof n.voices[e]==`string`&&(r.voices[e]=n.voices[e].slice(0,200));r.story={chapter:db(n.story.chapter,1,9,1),step:db(n.story.step,0,99,0),colored:fb(n.story.colored)},Array.isArray(n.room)&&(r.room=n.room.filter(e=>ub(e)&&typeof e.item==`string`&&[e.x,e.z,e.ry].every(e=>typeof e==`number`))),r.rain=fb(n.rain).filter(t).slice(0,12);for(let e of[`pt`,`zh`]){let i=n.learn[e],a=r.learn[e];if(ub(i.words))for(let[e,n]of Object.entries(i.words)){if(!t(e)||!ub(n))continue;let r=typeof n.next==`string`&&/^\d{4}-\d\d-\d\d$/.test(n.next)?n.next:mb();a.words[e]={box:db(n.box,1,3,1),ok:db(n.ok,0,1e6,0),wrong:db(n.wrong,0,1e6,0),next:r}}if(ub(i.kho)){let e=new Set;for(let n of Array.isArray(i.kho.items)?i.kho.items:[])!ub(n)||typeof n.k!=`string`||!t(n.k)||e.has(n.k)||e.size>=10||(e.add(n.k),a.kho.items.push({k:n.k,ok:db(n.ok,0,2,0)}));a.kho.done=fb(i.kho.done).filter(n=>t(n)&&!e.has(n))}}return r}function mb(e=0,t=new Date){let n=new Date(t.getFullYear(),t.getMonth(),t.getDate()+e),r=e=>String(e).padStart(2,`0`);return`${n.getFullYear()}-${r(n.getMonth()+1)}-${r(n.getDate())}`}var hb=[1,3,7];function gb(e,t,n,r=new Date,i=+!n){let a=e.words[t],o=!a||i?1:Math.min(3,a.box+1);e.words[t]={box:o,ok:(a?.ok??0)+ +!!n,wrong:(a?.wrong??0)+i,next:mb(hb[o-1],r)}}function _b(e,t,n=new Set,r=()=>0){let i=t=>e.words[t]??{wrong:0,box:0,ok:0,next:``},a=[...new Set([...Object.keys(e.words),...t])].filter(e=>e!==`umbrella`).sort((e,t)=>i(t).wrong-i(e).wrong||i(e).box-i(t).box||i(e).ok-i(t).ok||r(t)-r(e)),o=a.filter(e=>i(e).wrong).slice(0,12),s=a.filter(e=>!i(e).wrong),c=12-o.length,l=s.filter(e=>n.has(e)),u=s.filter(e=>!n.has(e)).slice(0,c-Math.min(3,l.length,c));return[...o,...l.slice(0,c-u.length),...u.sort((e,t)=>r(e)-r(t))]}function vb(e,t){return e.kho.items.some(e=>e.k===t)?`dup`:e.kho.items.length>=10?`full`:(e.kho.items.push({k:t,ok:0}),e.kho.done=e.kho.done.filter(e=>e!==t),`ok`)}function yb(e,t){e.kho.items=e.kho.items.filter(e=>e.k!==t)}var bb=class{knownWord;data;kept=!0;frozen=!1;constructor(e){this.knownWord=e,this.data=lb();try{let t=localStorage.getItem(sb);if(t)try{this.data=pb(t,e)}catch{localStorage.setItem(sb+`.hong`,t)}}catch{this.kept=!1}document.addEventListener(`visibilitychange`,()=>document.hidden&&this.save())}get lang(){return this.data.learning??`pt`}get now(){return this.data.learn[this.lang]}save(){if(!this.frozen)try{localStorage.setItem(sb,JSON.stringify(this.data)),this.kept=!0}catch{this.kept=!1}}replace(e){this.data=e,this.save(),this.frozen=!0,location.reload()}check(e){return pb(e,this.knownWord)}download(){let e=document.createElement(`a`);e.href=URL.createObjectURL(new Blob([JSON.stringify(this.data,null,2)],{type:`application/json`})),e.download=`con-pho-tien-do.json`,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),1e4)}},xb={vi:`Tiếng Việt`,pt:`Português`,zh:`中文`};function Sb(...e){let t=P(`modal`);return t.replaceChildren(...e),t.open||t.showModal(),t}var Cb=()=>wb(),wb=()=>P(`modal`).close();function Tb(e,t,n){let r=O(`div`,``,`tabs`);r.setAttribute(`role`,`group`);for(let[i,a]of e){let e=N(a,()=>{r.querySelectorAll(`button`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),n(i)});e.setAttribute(`aria-pressed`,String(i===t)),r.append(e)}return r}function Eb(e,t){return new Promise(n=>{let r=O(`div`,``,`go`),i=!1;r.append(N(t,()=>{i=!0,wb()},`big`),N(E(`cancel`),wb)),Sb(O(`p`,e,`mean`),r).addEventListener(`close`,()=>n(i),{once:!0})})}var e8={br:`Oi! Vamos passear com o cachorro?`,pt:`Olá! Vamos passear o cão?`,zh:`你好!我们带小狗去散步吧。`};function t8(e,t,n,r,i){let a=e.data,o=O(`p`,``,`vmsg`),s=()=>t8(e,t,n,r,i);o.setAttribute(`role`,`status`);let c=O(`input`);c.type=`checkbox`,c.checked=a.mic!==`off`&&ee,c.disabled=!ee,c.onchange=()=>{a.mic=c.checked?`ask`:`off`,e.save()};let l=O(`label`,``,`check`);l.append(c,O(`span`,E(`mic`)));let u=O(`input`);u.type=`file`,u.accept=`application/json,.json`,u.hidden=!0,u.onchange=async()=>{let t=u.files?.[0];if(u.value=``,t)try{let n=e.check(await t.text());await Eb(E(`uploadAsk`,{n:n.player.name||`?`,c:n.story.chapter}),E(`replace`))&&e.replace(n)}catch{o.textContent=E(`uploadBad`)}};let d=N(E(`replay`),async()=>{await Eb(E(`replayAsk`),E(`replayYes`))&&n()}),f=O(`div`,``,`go`);f.append(N(E(`download`),()=>e.download()),N(E(`upload`),()=>u.click()),d,u),a.dogName&&f.prepend(N(E(`nameChange`),()=>{wb(),r()})),Sb(te(E(`settings`),wb),O(`p`,E(`uiLang`),`mean`),Tb([[`vi`,xb.vi],[`pt`,xb.pt],[`zh`,xb.zh]],a.ui,e=>{t(e),s()}),O(`p`,E(`ptKind`),`mean`),Tb([[`br`,`Brasil`],[`pt`,`Portugal`]],a.ptKind,t=>{a.ptKind=t,xi(t),e.save(),i(),s()}),O(`small`,E(`ptKindNote`)),O(`p`,E(`voice`),`mean`),function(e){let t=O(`div`,``,`voices`),{voices:n}=e.data,r=()=>t.replaceChildren(...[`pt`,`zh`].map(t=>{let r=O(`div`,``,`voice`),i=O(`label`),a=Td(t).slice(0,20),o=O(`select`),s=t===`pt`?e8[e.data.ptKind]:e8.zh;o.append(new Option(a.length?E(`voiceAuto`,{v:a[0].name}):E(`voiceNone`),``));for(let e of a)o.append(new Option(e.name,e.voiceURI));o.value=a.some(e=>e.voiceURI===n[t])?n[t]:``,o.disabled=!a.length,o.onchange=()=>{o.value?n[t]=o.value:delete n[t],e.save(),j(s,t)},i.append(O(`span`,E(`voiceOf`,{l:E(t)})),o);let c=T(s,t,E(`voiceTry`));return c.disabled=!a.length,r.append(i,c),t===`pt`&&x(a[0])&&r.append(O(`small`,E(`voiceOther`))),r})),i=()=>t.isConnected?r():C(i);return r(),oe(i),t}(e),l,O(`small`,E(ee?`micNote`:`micNone`)),f,o)}function n8(e,t){return new Promise(n=>{let r=O(`div`,``,`go`);r.append(N(E(`stroll`),wb,`big`),N(E(`download`),()=>e.download())),Sb(O(`h1`,t===8?E(`theEnd`):E(`endTitle`,{n:t})),O(`p`,E(`endText${t}`,{ten:e.data.player.name,cun:e.data.dogName??``})),O(`p`,E(`plusCoins`,{n:30}),`coins`),O(`small`,E(`endBackup`)),r).addEventListener(`close`,()=>n(),{once:!0})})}var r8=null;async function i8(e,t,n){try{r8??=await Promise.all([i(()=>import(`./grammar-DouL_Svj.js`).then(e=>()=>e.default),[],import.meta.url),i(()=>import(`./usage-D3f8OrWY.js`).then(e=>()=>e.default),[],import.meta.url)])}catch{return w(E(`explainError`))}let[r,a]=r8,o=t===`zh`?`zh`:h()===`pt`?`pt`:`br`,s=r.lines[e.id],c=s?.[o]??s?.br,l=a[e.id]?.[o];if(!c||!l)return;let u=n(e[t]),d=O(`div`,``,`said`),f=O(`dl`),p=O(`div`);p.append(O(`p`,u,``,t),...t===`zh`?[O(`small`,n(e.py))]:[],O(`small`,n(e.vi),``,`vi`)),d.append(p,T(u,t));for(let[e,r,i]of c.w){let a=O(`dt`,n(e),``,t);i&&i!==e&&a.append(O(`small`,n(i))),f.append(a,O(`dd`,n(r),``,`vi`))}let m=O(`div`,``,`gram`),g=e=>{let r=O(`ul`,``,`ways`);for(let[i,a,o,s]of e){let e=O(`li`),c=O(`div`),l=n(i);c.append(O(`b`,l,``,t),...o?[O(`small`,n(o))]:[],O(`span`,n(a),``,`vi`),...s?[O(`em`,n(s),``,`vi`)]:[]),e.append(c,T(l,t)),r.append(e)}return r},_=O(`div`,``,`real`);for(let[e,t]of[[`tone`,l.t],[`inBooks`,l.b],[`inLife`,l.r]])_.append(O(`h2`,E(e)),O(`p`,n(t),``,`vi`));m.append(te(E(`explain`),Cb),d,_);let v=O(`div`,``,`more`),y=(e,...t)=>{let n=O(`details`);n.append(O(`summary`,e),...t),n.addEventListener(`toggle`,()=>{if(n.open){for(let e of v.querySelectorAll(`details`))e!==n&&(e.open=!1);n.scrollIntoView({block:`nearest`}),n.offsetHeight>m.parentElement.clientHeight-80&&n.scrollIntoView({block:`start`})}}),v.append(n)};y(E(`otherWays`),g(l.v.map(([e,t,n,r])=>[e,t,r,n]))),y(E(`eachWord`),f,O(`h2`,E(`howBuilt`)),O(`p`,n(c.s),``,`vi`));let b=[];for(let e of c.n){let i=r.notes[e],a=O(`section`),o=O(`ul`);for(let[e,n,r]of i.e){let i=O(`li`);i.append(O(`b`,e,``,t),...r?[O(`small`,r)]:[],O(`span`,n,``,`vi`)),o.append(i)}a.append(O(`h3`,i.t),O(`p`,n(i.x),``,`vi`),o),b.push(a)}b.length&&y(E(`points`),...b),m.append(v),m.append(Object.assign(O(`p`,``,`vmsg`),{ariaLive:`polite`})),Sb(m).scrollTop=0}var a8=e=>ee&&e.data.mic!==`off`;function o8(e){let{store:t,status:n}=e,r=e=>{a.classList.toggle(`live`,e),a.querySelector(`span`).textContent=E(e?`listening`:`speakBtn`)},i=async()=>{a.disabled=!0,w(``),n.textContent=E(`micWait`);let t=e=>{/^(start|audiostart)$/.test(e)&&!a.classList.contains(`live`)&&a.disabled&&(r(!0),n.textContent=E(`hearing`))};try{let r=await se(e.learn,t),i=await ae(r,e.wants,e.learn);if(!a.isConnected)return;if(i.good)return e.good(i);n.textContent=E(`heard`,{h:r[0]??``}),e.bad(r[0]??``)}catch(e){let t=String(e);n.textContent=E(/not-allowed/.test(t)?`micDenied`:/network/.test(t)?`micNet`:/audio-capture/.test(t)?`micGone`:`micFail`)}a.disabled=!1,r(!1)},a=re(M.mic,E(`speakBtn`),()=>{if(t.data.mic===`on`)return void i();let e=O(`span`,``,`row`);e.append(N(E(`agree`),()=>{t.data.mic=`on`,t.save(),i()},`big`),N(E(`cancel`),()=>n.textContent=``)),n.replaceChildren(E(`micNote`),e),n.scrollIntoView({block:`nearest`})},E(`speakBtn`));return a}function s8(e){return new Promise(t=>{let n=P(`ask`),r=e.learn,i=0,a=e=>{n.hidden=!0,document.body.classList.remove(`asking`),c8=null,t(e)};c8=e.canClose?()=>a(null):null;let o=()=>te(e.question,e.canClose?()=>a(null):void 0),s=()=>Object.assign(O(`p`,``,`vmsg`),{ariaLive:`polite`}),c=t=>u(t.missingArticle?E(`article`,{w:e.model.text}):E(`right`)),l=()=>{let t=O(`p`,``,`result`);t.setAttribute(`role`,`status`);let i=O(`p`,e.model.text,`model`,r),o=O(`div`,``,`row`);o.append(T(e.model.text,r,E(`listen`)),T(e.model.text,r,E(`slow`),.7),...e.explain?[e.explain]:[]);let l=a8(e.store),u=N(E(l?`pickInstead`:`readyName`),f,l?`pick`:`pick big`),d=l?o8({store:e.store,learn:r,wants:e.wants,status:t,good:c,bad:()=>void j(e.model.text,r,.7)}):null;d?.classList.add(`big`),d?t.textContent=e.how??E(`speakHow`):ee||(t.textContent=E(`micNone`)),n.replaceChildren(te(E(l?`hearSay`:`hearFirst`),e.canClose?()=>a(null):void 0),i,...e.model.read?[O(`small`,e.model.read)]:[],O(`p`,e.meaning.text,`mean`,e.meaning.lang),o,t,...d?[d]:[],u,s()),j(e.model.text,r),(d??u).focus({preventScroll:!0})},u=t=>{D(),e.onRight?.();let o=N(E(`next`),()=>a(i),`big`),c=O(`p`,t,`result`);c.setAttribute(`role`,`status`),n.replaceChildren(te(e.question,e.canClose?()=>a(i):void 0),O(`p`,e.model.text,`model`,r),...e.model.read?[O(`small`,e.model.read)]:[],c,o,s()),c8=null,j(e.model.text,r),o.focus({preventScroll:!0})},f=()=>{let t=O(`div`,``,`opts`),a=O(`p`,``,`result`),l=O(`div`,``,`row`);a.setAttribute(`role`,`status`);let f=O(`p`,``,`model`);f.hidden=!0;let p=()=>{f.lang=d[r],f.textContent=e.model.text,e.model.read&&f.append(O(`small`,e.model.read)),f.hidden=!1},m=async t=>{await j(e.model.text,r,t)!==`ok`&&f.hidden&&p()},h=()=>{i++;let t=i===e.help;e.hear?(t&&p(),m(.7)):(t&&l.prepend(T(e.model.text,r,E(`listen`))),(!e.bare||e.help&&i>=e.help)&&j(e.model.text,r,.7))};for(let n of y(e.choices)){let i=N(e.hear?n.meaning:n.text,()=>{if(n.right)return u(E(`right`));i.disabled=!0,i.classList.add(`no`),a.textContent=e.silly(n),h()});i.lang=d[e.hear?e.meaning.lang:r],n.read&&!e.hear&&i.append(O(`small`,n.read)),t.append(i)}e.hear?l.append(re(M.sound,E(`listen`),()=>void m(),E(`listen`)),re(M.sound,E(`slow`),()=>void m(.7),E(`slow`))):e.bare||l.append(T(e.model.text,r,E(`listen`))),!e.hear&&a8(e.store)&&l.append(o8({store:e.store,learn:r,wants:e.wants,status:a,good:c,bad:h})),e.hear?(n.replaceChildren(o(),l,f,t,a,s()),m()):n.replaceChildren(o(),O(`p`,e.meaning.text,`mean`,e.meaning.lang),t,a,l,s()),t.querySelector(`button`).focus({preventScroll:!0})};w(``),n.hidden=!1,document.body.classList.add(`asking`),e.known?(f(),e.bare||j(e.model.text,r)):l()})}var c8=null,l8=e=>S()===e?`vi`:S(),u8={name:``};function d8(e,t,n){return e[t].replace(`{ten}`,n).replace(`{cun}`,u8.name)}var f8=class{store;changed;closed;open=null;tab=`pt`;wait=null;round={queue:[],last:``};constructor(e,t,n){this.store=e,this.changed=t,this.closed=n}show(e,...t){this.open=e;let n=P(`panel`);n.replaceChildren(...t,Object.assign(O(`p`,``,`vmsg`),{ariaLive:`polite`})),n.hidden=!1,n.scrollTop=0,document.body.classList.add(`reading`),this.changed()}close=()=>{this.open&&(this.open=null,P(`panel`).hidden=!0,document.body.classList.remove(`reading`),this.changed(),this.closed())};word(e,t){if(!m.has(e))return;let n=s(e),r=this.store.lang,i=l8(r),o=O(`div`,``,`main`),c=O(`div`),l=O(`div`,``,`acts`);if(c.append(function(e,t){let n=O(`h2`,``,``,t);return t===`pt`?n.append(O(`span`,e.pt.article,e.pt.article.startsWith(`o`)?`m`:`f`),e.pt.word):n.textContent=e.zh.word,n}(n,r)),r===`pt`){let e=n.pt.article.startsWith(`o`)?E(`masc`):E(`fem`);c.append(O(`small`,E(`sounds`,{r:n.pt.read})),O(`small`,n.pt.article.endsWith(`s`)?`${e}, ${E(`plural`)}`:e))}else c.append(O(`small`,n.zh.py)),n.zh.measure&&c.append(O(`small`,E(`measure`,{m:`${n.zh.measure} (${n.zh.measurePy})`})));let u=O(`div`,``,`full`);u.hidden=!0,u.setAttribute(`role`,`alert`),l.append(T(b(n,r),r),this.saveButton(e,r,u)),o.append(c,l);let d=O(`div`,``,`sent`,r);for(let[e,t]of n.example[r]){let n=O(`span`);n.append(O(`b`,e),O(`small`,t)),d.append(n)}let f=O(`div`,``,`go`),p=O(`div`,``,`go`);t?.hint&&p.append(O(`p`,t.hint,`hint`)),t&&p.append(N(t.label,t.run,`big`)),t?.note&&p.append(O(`p`,t.note,`hint`));for(let e of t?.back??[])p.append(N(e.label,e.run));f.append(T(a(n,r),r,E(`example`)),T(b(n,r),r,E(`slow`),.7)),this.show(`word`,te(E(`noun`),this.close),o,O(`p`,b(n,i),`mean`,i),...t?[p]:[],d,O(`small`,a(n,i),``,i),f,u),j(b(n,r),r)}shelf(e,t,n,r=E(`shelfHint`)){let i=this.store.lang,a=l8(i),o=[te(e,this.close),O(`p`,r,`how`)];for(let e of t){let t=s(e),r=O(`div`,``,`it`),c=N(``,()=>n(e),`pickw`);c.append(O(`b`,b(t,i),``,i),O(`small`,`${v(t,i)} · ${b(t,a)}`)),r.append(c,T(b(t,i),i)),o.push(r)}this.show(`word`,...o)}saveButton(e,t,n){let r=this.store.data.learn[t],i=!1,a=N(``,()=>{n.hidden=!0,r.kho.items.some(t=>t.k===e)?i?(yb(r,e),i=!1,w(E(`unsaved`))):w(E(`inKho`)):vb(r,e)===`full`?(this.wait={k:e,l:t},n.replaceChildren(O(`p`,E(`full`)),N(E(`study`),()=>{this.tab=t,this.study()},`big`)),n.hidden=!1,w(``),n.scrollIntoView({block:`nearest`})):(i=!0,this.store.save(),w(this.store.kept?E(`savedTo`,{n:r.kho.items.length}):E(`savedTemp`))),this.store.save(),o(),this.changed()},`icon save`),o=()=>{let n=r.kho.items.some(t=>t.k===e),i=!n&&r.kho.done.includes(e),o=E(n?`saved`:i?`again`:`save`);a.innerHTML=n||i?M.marked:M.mark,a.append(O(`span`,o)),a.setAttribute(`aria-pressed`,String(n)),a.setAttribute(`aria-label`,`${o}: ${b(s(e),t)}`)};return o(),a}dots(e){let t=O(`span`,``,`dots`);t.setAttribute(`role`,`img`),t.setAttribute(`aria-label`,E(`dots`,{n:e}));for(let n=0;n<3;n++)t.append(O(`i`,``,n<e?`on`:``));return t}openKho(){this.tab=this.store.lang,this.kho()}kho(){let e=this.tab,t=this.store.data.learn[e].kho,n=l8(e),r=[te(E(`kho`),this.close)],i=O(`div`,``,`tabs`);for(let t of[`pt`,`zh`]){let n=N(`${E(t)} ${this.store.data.learn[t].kho.items.length}/10`,()=>{this.tab=t,this.kho()});n.setAttribute(`aria-pressed`,String(t===e)),i.append(n)}let a=O(`div`,``,`slots`);a.setAttribute(`aria-hidden`,`true`);for(let e=0;e<10;e++)a.append(O(`i`,``,e<t.items.length?`on`:``));r.push(i,a),t.items.length?r.push(N(E(t.items.length>=10?`fullStudy`:`study`),()=>this.study(),`big wide`)):r.push(O(`p`,E(t.done.length?`khoAllDone`:`khoEmpty`)));for(let i of t.items){let t=s(i.k),a=O(`div`,``,`it`),o=O(`div`),c=O(`p`,b(t,e),``,e);c.append(this.dots(i.ok)),o.append(c,O(`small`,`${v(t,e)} · ${b(t,n)}`)),a.append(o,T(b(t,e),e)),r.push(a)}if(t.done.length){let i=O(`div`,``,`done`);for(let r of t.done){let t=s(r),a=N(b(t,e),()=>void j(b(t,e),e));a.lang=e,a.setAttribute(`aria-label`,`${b(t,e)}, ${b(t,n)}`),i.append(a)}r.push(O(`p`,E(`doneN`,{n:t.done.length}),`mean`),i)}this.show(`kho`,...r)}group=()=>y([...this.store.data.learn[this.tab].kho.items].sort((e,t)=>t.ok-e.ok).slice(0,3).map(e=>e.k));study(){this.round={queue:this.group(),last:``},this.question()}question(){let e=this.tab,t=this.store.data.learn[e],n=l8(e),r=this.round;if(!t.kho.items.length)return this.kho();r.queue=r.queue.filter(e=>t.kho.items.some(t=>t.k===e)),r.queue.length||(r.queue=this.group(),r.queue[0]===r.last&&r.queue.length>1&&r.queue.push(r.queue.shift()));let i=r.queue.shift(),a=s(i),o=t.kho.items.find(e=>e.k===i),c=o.ok===2&&a8(this.store),u=!c&&o.ok%2==0;r.last=i;let d=O(`div`,``,`ask`),f=O(`div`),p=O(`div`,``,`opts`),m=O(`div`,``,`go`);f.append(this.dots(o.ok)),d.append(O(`small`,E(u?`qMeaning`:`qWord`)),O(`p`,u?b(a,e):b(a,n),``,u?e:n)),u&&d.append(O(`small`,v(a,e))),d.append(f);let h=N(E(`backKho`),()=>this.kho());m.append(h);let g=!1,_=O(`p`,``,`result`);_.setAttribute(`role`,`status`);let x=(r,o=``)=>{g=!0;let c=function(e,t,n){let r=e.kho.items.find(e=>e.k===t);if(!r)return{ok:0,learnt:!1};r.ok=n?r.ok+1:Math.max(0,r.ok-1);let i=r.ok>=3;return i&&(yb(e,t),e.kho.done.includes(t)||e.kho.done.push(t),gb(e,t,!0)),{ok:r.ok,learnt:i}}(t,i,r);this.store.save(),this.changed(),f.replaceChildren(this.dots(c.ok)),j(b(a,e),e);let l=b(a,e),u=10-t.kho.items.length,d=O(`p`,c.learnt?E(`learnt`,{w:l,n:u}):o||(r?E(`right`):E(`wrongIs`,{w:l,m:b(a,n)})),`result`);d.setAttribute(`role`,`status`);let p=N(E(t.kho.items.length?`nextQ`:`finish`),()=>this.question(),`big`),_=[d],v=this.wait;if(c.learnt&&v?.l===e&&!t.kho.items.some(e=>e.k===v.k)){let n=N(E(`saveFree`,{w:b(s(v.k),e)}),()=>{vb(t,v.k)===`ok`&&(this.wait=null,this.store.save(),this.changed(),n.remove(),w(E(`savedTo`,{n:t.kho.items.length})),p.textContent=E(`nextQ`))});_.push(n)}m.replaceChildren(..._,p,h),p.focus({preventScroll:!0}),m.scrollIntoView({block:`nearest`})};for(let t of y([a,...l(i,e)])){let r=N(b(t,u?n:e),()=>{if(g)return;let e=t.id===i;p.querySelector(`[data-k="${i}"]`).classList.add(`ok`),e||r.classList.add(`no`),x(e)});r.dataset.k=t.id,u||(r.lang=e,e===`zh`&&r.append(O(`small`,t.zh.py))),p.append(r)}if(c){p.hidden=!0,d.firstElementChild.textContent=E(`sayIt`);let t=o8({store:this.store,learn:e,wants:[b(a,e)],status:_,good:t=>{_.textContent=``,x(!0,t.missingArticle?E(`article`,{w:b(a,e)}):``)},bad:()=>{}});t.classList.add(`big`);let n=N(E(`pickInstead`),()=>{p.hidden=!1,t.remove(),n.remove(),_.textContent=``});m.replaceChildren(t,n,h)}this.show(`kho`,te(E(`studyHead`,{n:t.kho.items.length}),this.close),d,p,_,m),u&&j(b(a,e),e)}refresh(){this.open&&this.close()}},p8=(e,t)=>t===`pt`?ce(e.pt):e[t];function m8(e,t,n,r,i){let a=O(`div`,``,`picks`),o=l8(e);a.setAttribute(`role`,`group`),a.setAttribute(`aria-label`,t);let s=()=>[...a.children].forEach((e,t)=>e.setAttribute(`aria-pressed`,String(n[t].id===r())));for(let t of n){let n=N(``,()=>{i(t.id),s(),j(p8(t,e),e)});if(t.hex){let e=O(`i`);e.style.background=t.hex,n.append(e)}let r=O(`span`,p8(t,e),``,e);r.append(O(`small`,e===`zh`?`${t.py} · ${t[o]}`:t[o])),n.append(r),a.append(n)}return s(),a}function h8(...e){P(`ask`).replaceChildren(...e,O(`p`,``,`vmsg`)),P(`ask`).hidden=!1,document.body.classList.add(`asking`)}function g8(){P(`ask`).hidden=!0,document.body.classList.remove(`asking`)}function _8(e,t,n,r,i){return new Promise(a=>{let o=r[0].id;h8(te(t),m8(e,t,r,()=>o,e=>{o=e,i(o)}),N(n,()=>{g8(),a(o)},`big`)),i(o)})}function v8(e){return new Promise(t=>{let n=P(`ask`),r=O(`div`,``,`opts`),i=O(`p`,``,`result`),a=e.heard;i.setAttribute(`role`,`status`),e.items.forEach((o,s)=>{let c=N(``,()=>{let r=e.wrong?.(s);r?(c.disabled=!0,c.classList.add(`no`),i.textContent=r,a&&j(a.text,a.learn,.7)):(n.hidden=!0,document.body.classList.remove(`asking`),t(s))});c.append(o.learn?O(`span`,o.text,``,o.learn):o.text),o.read&&c.append(O(`small`,o.read)),r.append(c)});let o=O(`div`,``,`row`);a&&o.append(T(a.text,a.learn,E(`listen`)),T(a.text,a.learn,E(`slow`),.7)),n.replaceChildren(te(e.title),...a?[O(`p`,a.text,`model`,a.learn)]:[],...a?.read?[O(`small`,a.read)]:[],...a?[o]:[],r,i,Object.assign(O(`p`,``,`vmsg`),{ariaLive:`polite`})),n.hidden=!1,document.body.classList.add(`asking`),a&&j(a.text,a.learn),r.querySelector(`button`).focus({preventScroll:!0})})}var y8=16;function b8(e,t,n){return new Promise(r=>{let i=P(`ask`),a=O(`form`),o=O(`p`,e||`?`,`dogtag`),s=O(`input`),c=O(`button`,E(`nameYes`),`big wide`),l=e=>{i.hidden=!0,document.body.classList.remove(`asking`),r(e)};o.setAttribute(`aria-hidden`,`true`),s.value=e,s.maxLength=y8,s.placeholder=E(`namePh2`),s.autocomplete=`off`,s.setAttribute(`aria-label`,E(`namePh2`)),s.enterKeyHint=`done`,c.type=`submit`;let u=()=>s.value.replace(/\s+/g,` `).trim(),d=()=>{let e=u();c.disabled=!e,o.textContent=e||`?`,n(e)};s.oninput=d,a.onsubmit=e=>{e.preventDefault();let t=u();t&&(s.blur(),l(t))},a.append(o,s,O(`p`,E(`nameHint`),`how`),c),t&&a.append(N(E(`cancel`),()=>l(null))),i.replaceChildren(te(E(`nameTitle`)),a),i.hidden=!1,document.body.classList.add(`asking`),d(),matchMedia(`(hover: hover)`).matches&&s.focus({preventScroll:!0})})}function x8(...e){P(`ask`).replaceChildren(...e),P(`ask`).hidden=!1,document.body.classList.add(`asking`)}function S8(){P(`ask`).hidden=!0,document.body.classList.remove(`asking`)}function C8(e,t){return new Promise(n=>{let r=N(t,()=>{S8(),n()},`big`);x8(te(e),r),r.focus({preventScroll:!0})})}function w8(e,t){for(let n of e)!n.on||n.t>=1||(n.t=Math.min(1,n.t+t/.7),n.mats.forEach(e=>e.userData.sat.value=n.t))}function T8(e,t){e&&(e.on=!0,t&&(e.t=1,e.mats.forEach(e=>e.userData.sat.value=1)))}var E8=.17,ex=.14,tx=.66,nx=class{x;z;w;shelves;slots=new Map;h;order;tags=[];constructor(e,t,n,r,i,a,o){this.x=t,this.z=n,this.w=r,this.shelves=i,this.order=[...i].reverse().flatMap(e=>e.ids),this.h=ex+i.reduce((e,t)=>e+t.h+E8,0);let s=_2(o,`#000000`,.14),c=this.h,l=[],u=[[q(r,c,.06),_2(o,`#fff6e8`,.72),[0,c/2,-.33]],[J(r+.2,ex,.72,.03),s,[0,ex/2,0]],...[-1,1].map(e=>[J(.12,c,.7000000000000001,.03),o,[e*(r/2+.03),c/2,0]]),[J(r+.34,.16,.8200000000000001,.05),o,[0,c+.06,0]],...[...Array(7).keys()].map(e=>[W(.045,10,8),`#fff3c4`,[(e-3)*r/7.5,c-.03,.38]])],d=ex;for(let a of i){u.push([J(r,E8,tx,.02),o,[0,d+E8/2,0]]);let i=d+E8,s=r/a.ids.length;a.ids.forEach((e,r)=>{let o=(r-(a.ids.length-1)/2)*s;this.slots.set(e,{x:t+o,y:i+a.h*.42,z:n+.05,h:a.h});for(let[t,n,r=[0,0,0],a,s]of C3(e))l.push([t,n,[r[0]+o,r[1]+i,r[2]+.05],a,s])}),a.h>=1&&u.push([G(.016,.016,r,10),`#a9b6c2`,[0,i+.93,.05],[0,0,Math.PI/2]]);let c=new tu(new em(r-.04,.15000000000000002),new pm({roughness:.9}));c.position.set(t,d+E8/2,n+tx/2+.012),this.tags.push(c),e.add(c),d=i+a.h}let f=e=>this.nearest(e);for(let r of[Y(e,`cabinet`,u,[t,0,n],2,a),Y(e,`cabinet`,l,[t,0,n],2,a),...this.tags])Object.assign(r.userData,{w:`cabinet`,thing:`cabinet`,at:f})}nearest(e){let t=``,n=1/0;for(let[r,i]of this.slots){let a=Math.abs(e.x-i.x)+Math.max(0,Math.abs(e.y+.1-i.y)-i.h/2)*3;a<n&&(n=a,t=r)}return t}label(e){this.tags.forEach((t,n)=>{let r=this.shelves[n].ids,i=Math.round(300*r.length*.15000000000000002/(this.w-.04));t.material.map?.dispose(),t.material.map=E2(300*r.length,i,t=>{t.fillStyle=`#fff6e8`,t.fillRect(0,0,300*r.length,i),t.fillStyle=`#3d2a2e`,t.textAlign=`center`,t.textBaseline=`middle`,r.forEach((n,r)=>{let a=b(s(n),e),o=i*.62;do t.font=`700 ${o}px "Be Vietnam Pro","PingFang SC","Noto Sans SC","Noto Sans CJK SC",sans-serif`;while(t.measureText(a).width>278&&(o-=2)>16);t.fillText(a,300*(r+.5),i*.54),r&&t.fillRect(300*r-1,i*.2,2,i*.6)})}),t.material.needsUpdate=!0})}},rx={cafe_bo:[{h:.68,ids:[`rice`,`noodles`,`sesame`,`egg`,`tofu`]},{h:.68,ids:[`coconut_water`,`rice_milk`,`yogurt`,`honey`,`cheese`]},{h:.68,ids:[`croissant`,`che`,`ice_cream`,`chocolate`,`coffee`,`tea`]}],shop_home:[{h:.96,ids:[`fridge`,`washing_machine`,`vacuum`,`fan`,`heater`]},{h:.56,ids:[`induction_stove`,`electric_stove`,`infrared_stove`,`charcoal_stove`,`frying_pan`,`kettle`]},{h:.64,ids:[`air_con`,`tv`,`robot_vacuum`,`rice_cooker`,`air_fryer`,`nut_milk_maker`,`glass`]}],shop_son:[{h:.66,ids:[`shampoo`,`deodorant`,`face_mist`,`sunscreen`,`wig`,`comb`]},{h:.66,ids:[`clay_mask`,`sheet_mask`,`fake_lashes`,`fake_nails`,`mascara`,`eyeshadow`]},{h:.66,ids:[`lipstick`,`foundation`,`cushion`,`concealer`,`blush`,`contour`]}],shop_hoa:[{h:.5,ids:[`boots`,`mary_jane`,`high_heels`,`sneakers`,`slippers`,`house_slippers`]},{h:.58,ids:[`handbag`,`knapsack`,`wallet`,`card_holder`,`shorts`]},{h:1,ids:[`dress`,`office_dress`,`floral_dress`,`strappy_dress`,`silk_dress`,`nightgown`,`jeans`,`scarf`,`belt`,`tie`]}]},ix=class{W;D;E;root=new Ta;ground;things=[];npcs=[];doors;spots=[];cabinet;entry;fixed;tone=S2(1);wallTone=S2(1,{side:0});solids=[];constructor(e,t,n,r,i=0){this.W=t,this.D=n,this.E=i,e.add(this.root),this.fixed=X(this.root),this.doors=[{door:!0,to:`town`,x:0,z:n-.3,r:0}],this.entry=[0,n-1.5],this.ground=Y(this.root,``,[[q(t*2+i,.1,n*2),r.floor,[i/2,-.05,0]]],[0,0,0],2,this.tone);let a=(e,t,n,i)=>Y(this.root,``,[[new em(e,3.6),r.wall,[0,1.8,0]],[new em(e,.9),r.panel,[0,.45,.01]],[new em(e,.09),`#fff6e8`,[0,.93,.02]],[new em(e,.16),`#fff6e8`,[0,3.5,.02]]],[t,0,n],2,this.wallTone).rotation.set(0,i,0);a(t*2+i,i/2,-n,0),a(n*2,-t,0,Math.PI/2),a(n*2,t+i,0,-Math.PI/2),a(t*2+i,i/2,n,Math.PI);let o=[];for(let e=1;e<14+i/(t/7);e++)o.push([q(.02,.012,n*2),r.plank,[-t+e*(t*2/14),.004,0]]);Y(this.fixed,``,o,[0,0,0],2)}stock(e,t,n,r=this.E-.7,i=this.W+this.E/2+.05){let a=-this.D+.45;this.cabinet=new nx(this.root,i,a,r,rx[e],this.tone,t),Y(this.root,``,[[G(1.35,1.35,.026,44),n,[0,.012,0]],[G(1.1,1.1,.03,44),`#fff6e8`,[0,.013,0]]],[i,0,a+2],2,this.tone),this.spots.push({spot:!0,item:`cabinet`,x:i,z:a+.4,r:1.1});for(let e=-r/2;e<=r/2+.01;e+=r/8)this.solids.push([i+e,a,.42])}zone(){return this.id}counter=!0;free(e,t,n=.38){return e>.45-this.W&&e<this.W+this.E-.45&&t>-this.D+.5&&t<this.D-.4&&!(this.counter&&t<-1.4&&Math.abs(e)<2.5)&&this.solids.every(r=>Math.hypot(e-r[0],t-r[1])>r[2]+n)}clamp(e){e.y=Math.min(e.y,5.5)}color(e,t=!1){T8(this.things.find(t=>t.id===e),t)}update(e,t){w8(this.things,e)}dispose(){this.root.removeFromParent();let e=new Set;this.root.traverse(t=>{t instanceof tu&&(t.geometry.dispose(),e.add(t.material),t.material.map?.dispose())}),e.forEach(e=>e.dispose())}},ax=[.95,1.07,-2.1],ox=[4.3,-2.9],sx=class extends ix{still;id=`cafe_bo`;goal=.3;now=.3;steam=[];letter;constructor(e,t){super(e,5.8,4.4,{floor:`#d9a878`,plank:`#bd8a5c`,wall:`#fff0c9`,panel:`#e98a4b`},4.8),this.still=t;let n=this.fixed,r=this.D,i=S2(0);Y(n,``,[[J(1.7,.05,.8,.03),`#4f9b8f`,[0,.02,r-.45]],[G(1.5,1.5,.03,48),`#f6d58a`,[0,.012,1.1]],[G(1.2,1.2,.034,48),`#fff6e0`,[0,.014,1.1]]],[0,0,0],2),Y(n,``,[[J(3.8,1,.8,.08),`#e98a4b`,[0,.5,-2.1]],[J(4,.1,.96,.05),`#fff6e8`,[0,1.02,-2.1]],[J(1.2,.05,.8,.02),`#4a6272`,[ax[0],1.06,-2.1]],[J(.62,.05,.4,.04),`#c98f62`,[-1.2,1.1,-2]]]);for(let e of[-1.6,-.8,0,.8,1.6])this.solids.push([e,-2.1,.5]);Y(n,`bread`,[-.12,.12].map(e=>[h2(.1,.36),`#dda25c`,[-1.2,1.2,-2+e],[0,0,Math.PI/2]]));let a=[[J(4.2,.08,.4,.03),`#c98f62`,[0,1.75,-4.1]],[J(4.2,.08,.4,.03),`#c98f62`,[0,2.45,-4.1]]];for(let e=0;e<9;e++){let t=-1.8+e*.45,n=e%2?1.79:2.49;a.push([G(.13,.13,.3,14),[`#d9705c`,`#7bb07a`,`#f2b13e`,`#9b7fc4`][e%4],[t,n+.15,-4.1]],[G(.14,.14,.06,14),`#fff6e8`,[t,n+.33,-4.1]])}Y(n,``,a),Y(n,`pan`,[[G(.32,.28,.08,24),`#4a6272`,[-3.3,2.2,-4.28],[Math.PI/2,0,0]],[q(.07,.5,.05),`#4a6272`,[-3.3,2.68,-4.3]],[G(.24,.2,.08,24),`#7f95a8`,[-2.6,2.15,-4.28],[Math.PI/2,0,0]],[q(.06,.44,.05),`#7f95a8`,[-2.6,2.53,-4.3]]]);for(let[e,t]of[[-3.6,.6],[3.6,.8]])Y(n,``,[[G(.012,.012,.9,6),`#5b3a48`,[e,3.3,t]],[W(.24,16,12),`#ffd98a`,[e,2.75,t]]],[0,0,0],0);let o=(e,t)=>{Y(n,`table`,[[G(.72,.72,.07,28),`#fff6e8`,[0,.82,0]],[G(.07,.07,.8,10),`#a9714b`,[0,.4,0]],[G(.36,.4,.06,18),`#a9714b`,[0,.03,0]]],[e,0,t]),this.solids.push([e,t,.7])},s=(e,t,r)=>{Y(n,`chair`,[[G(.3,.3,.08,20),`#d9705c`,[0,.48,0]],[J(.52,.5,.07,.06),`#d9705c`,[0,.86,-.29],[-.1,0,0]],...[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]].map(([e,t])=>[G(.03,.03,.46,8),`#a9714b`,[e,.23,t]])],[e,0,t]).rotation.y=r,this.solids.push([e,t,.42])},c=(e,t,r)=>{Y(n,``,[[g2([[.02,0],[.1,.01],[.2,.12],[.18,.12],[.09,.03],[.02,.03]],22),`#ffffff`]],[e,.86,t]),r&&(Y(this.root,`soup`,[[G(.165,.15,.02,20),`#f5a24a`,[0,.09,0]],[W(.03,8,6),`#e8603c`,[.05,.1,.03]],[W(.025,8,6),`#7bb07a`,[-.06,.1,-.04]]],[e,.86,t],2,i).userData.thing=`soup`)},l=Math.PI/2;o(-3.8,.5),o(3.8,.9),o(...ox);let u=[[`guest_a`,-4.8,.5,l],[`guest_b`,-2.8,.5,-l],[`guest_c`,4.8,.9,-l]];this.npcs=[new w6(this.root,eb.bo,`bo`,-.7,-3.05,0,2.35,`idle_bo`,t)];for(let[e,n,r,i]of u){s(n,r,i),c(n+Math.sin(i)*.55,r,!0);let a=new w6(this.root,eb[e],e,n,r,i,1.95,`idle_guest`,t);a.seated=!0,this.npcs.push(a)}s(ox[0]-.75,ox[1]+.95,2.4),c(ox[0],ox[1],!1),Y(n,``,[[h2(.018,.26),`#c98f62`,[ox[0]-.3,.88,ox[1]+.05],[Math.PI/2,0,.2]]]),T2(n,this.tone),this.stock(`cafe_bo`,`#e98a4b`,`#f6d58a`);let d=X(this.root,ox[0],0,ox[1]);Y(d,`letter`,[[J(.5,.024,.34,.01),`#f2929c`,[.17,.868,.24],[0,.35,0]],...[-1,1].map(e=>[q(.27,.006,.014),`#c9566a`,[.17+e*.105,.884,.205-e*.04],[0,.35-e*.55,0]]),[W(.045,14,10),`#d8343f`,[.18,.886,.27],[0,0,0],[1,.4,1]]],[0,0,0],2,this.tone),Y(d,`letter`,[[q(1.1,.3,1.1),`#ffffff`,[0,1,0]]],[0,0,0],0,new ul({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1})),this.letter=d,d.visible=!1;let f=X(this.root,...ax);Y(f,`pan`,[[g2([[.02,0],[.4,.01],[.46,.08],[.46,.5],[.42,.5],[.42,.1],[.02,.06]],30),`#5d7387`],[K(.45,.035),`#7f95a8`,[0,.5,0],[Math.PI/2,0,0]],[K(.11,.03),`#5d7387`,[-.53,.38,0]],[K(.11,.03),`#5d7387`,[.53,.38,0]]],[0,0,0],3,this.tone);let p=Y(f,`soup`,[[G(.42,.42,.03,30),`#f5a24a`,[0,.42,0]],...[0,1,2,3,4].map(e=>[W(.05,10,8),e%2?`#e8603c`:`#ffe0a0`,[Math.cos(e*2.4)*.24,.43,Math.sin(e*2.4)*.24],[0,0,0],[1,.5,1]])],[0,0,0],2,i);p.userData.thing=`soup`,this.things=[{id:`soup`,word:`soup`,zone:`cafe_bo`,x:ax[0],z:ax[2],r:.75,h:1.75,mats:[i],on:!1,t:0,locked:!0}];let m=S2(1,{transparent:!0,opacity:.45,depthWrite:!1});for(let e=0;e<4;e++){let e=Y(f,``,[[W(.13,12,8),`#ffffff`]],[0,.6,0],0,m);e.visible=!1,this.steam.push(e)}this.tint()}cooked(e){this.things[0].locked=!e,this.steam.forEach(t=>t.visible=e)}color(e,t=!1){if(super.color(e,t),e===`soup`){this.goal=1,this.letter.visible||(this.letter.visible=!0,this.spots.push({spot:!0,item:`letter`,x:ox[0],z:ox[1],r:.75})),t&&(this.now=1,this.tint());for(let e of this.npcs)e.seated&&(e.happy=!0,e.idle=`idle_guest_ok`)}}tint(){this.tone.userData.sat.value=this.wallTone.userData.sat.value=this.now}update(e,t){super.update(e,t),this.now<this.goal&&(this.now=Math.min(this.goal,this.now+e*.45),this.tint()),this.still||this.steam.forEach((e,n)=>{let r=(t*.35+n/4)%1;e.position.set(Math.sin(t+n*2)*.12,.5+r*1.1,0),e.scale.setScalar(Math.sin(r*Math.PI)*1.2+.01)})}},cx=[`lamp`,`rug`,`blanket`,`dog_bed`],lx={lamp:[.3,.3],rug:[1.35,.95],blanket:[.95,.85],dog_bed:[.7,.55]},ux=[[G(.24,.28,.07,28),`#c98f62`,[0,.035,0]],[G(.035,.035,1.3,12),`#c98f62`,[0,.7,0]],[W(.05,12,10),`#ffd257`,[0,1.32,0]],[g2([[.36,0],[.37,.03],[.22,.42],[.2,.42],[.34,.03],[.34,0]],30),`#ffd98a`,[0,1.2,0]],[K(.36,.022,32),`#f2a93b`,[0,1.21,0],[Math.PI/2,0,0]],[K(.21,.018,28),`#f2a93b`,[0,1.61,0],[Math.PI/2,0,0]]],dx=[[J(2.7,.04,1.9,.02),`#e8736f`,[0,.022,0]],[J(2.4,.044,1.6,.02),`#fff1df`,[0,.026,0]],[J(2.16,.048,1.36,.02),`#5fb0a6`,[0,.03,0]],...[-.7,0,.7].map(e=>[G(.24,.24,.05,28),`#ffd98a`,[e,.034,0]]),...[-.7,0,.7].map(e=>[G(.12,.12,.054,20),`#e8736f`,[e,.036,0]]),...[-1,1].flatMap(e=>[...Array(9).keys()].map(t=>[h2(.02,.08),`#fff1df`,[e*1.38,.02,-.8+t*.2],[0,0,Math.PI/2]]))],fx=[...[0,1,2].map(e=>[J(.86,.13,.6,.06),e%2?`#a9c8f2`:`#8fb4ea`,[0,.075+e*.13,0]]),[J(.2,.42,.63,.04),`#ffd98a`,[0,.2,0]]],px=[[K(.5,.17,34),`#d98f6a`,[0,.16,0],[Math.PI/2,0,0],[1.12,.86,1]],[G(.5,.5,.12,34),`#fff1df`,[0,.1,0],[0,0,0],[1.12,1,.86]],[W(.07,12,8),`#fff6e8`,[0,.2,.58],[0,0,0],[1.2,.9,.4]],...[-.1,0,.1].map(e=>[W(.032,10,8),`#fff6e8`,[e,.29-Math.abs(e)*.25,.575],[0,0,0],[1,1,.5]])],mx={lamp:()=>ux,rug:()=>dx,blanket:()=>[[J(1.98,.16,1.7,.07),`#8fb4ea`,[0,.74,0]],[J(2,.17,.34,.07),`#fff6e8`,[0,.755,-.72]],...[-1,1].map(e=>[J(.1,.42,1.68,.04),`#8fb4ea`,[e*.98,.58,0]]),...[...Array(8).keys()].map(e=>[W(.075,12,8),e%2?`#ffd98a`:`#fff6e8`,[-.66+e%4*.44,.82,e<4?-.18:.38],[0,0,0],[1,.28,1]])],dog_bed:()=>px},hx=e=>e.map(e=>[e[0].clone(),...e.slice(1)]),gx=(e,t,n)=>Y(e,t,hx(mx[t]()),[0,0,0],t===`rug`?2:3,n),_x=(e,t,n,r,i=1)=>{let a=Y(e,t,hx(t===`blanket`?fx:mx[t]()),n,3,r);return a.scale.setScalar(i),a},vx=(e,t,n)=>{let r=Y(e,`chair`,[[J(.56,.08,.54,.04),`#f2607d`,[0,.47,0]],[J(.54,.5,.07,.05),`#c98f62`,[0,.86,-.25]],...[-.22,.22].flatMap(e=>[-.21,.21].map(t=>[G(.035,.03,.44,10),`#c98f62`,[e,.22,t]]))],t);return r.rotation.y=n,r},yx=(e=1)=>[[q(.5,.62,.016),`#fffaf0`,[0,0,0]],[q(.42,.46,.018),`#cfe3dc`,[0,.05,.001]],[W(.12,18,12),`#dcc3a1`,[0,-.09,.008],[0,0,0],[1.05,1,.08]],[W(.1,18,12),`#2b2430`,[0,.1,.008],[0,0,0],[1.05,1.15,.08]],[W(.074,18,12),`#f1e9dd`,[0,.09,.012],[0,0,0],[1,1.05,.1]],[J(.19,.045,.02,.01),`#d8343f`,[0,0,.012]],[W(.062,16,12),`#f3b544`,[.01,-.08,.018],[0,0,0],[1.15,1,.12]]].map(([t,n,r,i,a])=>[t.scale(e,e,e),n,r.map(t=>t*e),i,a]);function bx(e){_x(e,`lamp`,[-3.8,.7,.66],void 0,.75),_x(e,`blanket`,[-2.4,.7,.66]),_x(e,`dog_bed`,[-1,.7,.66],void 0,.62),Y(e,`cup`,[[`#f2607d`,0],[`#7fb2e6`,.34]].flatMap(([e,t])=>[[G(.13,.1,.24,18),e,[t,.12,0]],[K(.07,.022,16),_2(e,`#ffffff`,.2),[t+.14,.13,0]]]),[0,.7,.7])}var xx=4.5,Sx=3.8,Cx={x:-3,z:-2,w:1.05,d:1.55},wx={x:2.75,z:.75,w:.85,d:.55},Tx={x:2.3,z:-2.75,w:.95,d:.48},Ex=.9,e5=[1.1,-2.3],t5={lamp:{item:`lamp`,x:-1.5,z:-2.5,ry:0},rug:{item:`rug`,x:2.5,z:1,ry:0},blanket:{item:`blanket`,x:Cx.x,z:-1.5,ry:0},dog_bed:{item:`dog_bed`,x:-1,z:.5,ry:0}},n5=e=>{let[t,n]=lx[e.item];return(e=>Math.abs(Math.sin(e.ry))>.5)(e)?{x:e.x,z:e.z,w:n,d:t}:{x:e.x,z:e.z,w:t,d:n}},r5=(e,t)=>Math.max(Math.abs(e.x-t.x)-e.w-t.w,Math.abs(e.z-t.z)-e.d-t.d),i5=e=>cx.includes(e),a5=class extends ix{still;id=`room`;spots=[];meshes=new Map;placed=[];closet;photo;frame;glow;mark;lit=0;constructor(e,t){super(e,xx,Sx,{floor:`#dcb185`,plank:`#c39768`,wall:`#fbe3d3`,panel:`#e79a94`}),this.still=t,this.counter=!1,this.entry=[0,2.3];let n=this.fixed;Y(n,`window`,[[J(1.9,1.6,.12,.06),`#fff6e8`,[0,0,0]],[q(1.66,1.36,.14),`#39407c`,[0,0,0]],[W(.17,18,12),`#fff3c4`,[.42,.32,.07],[0,0,0],[1,1,.1]],...[[-.5,.4],[-.2,.1],[.1,.48],[.6,-.1],[-.62,-.2]].map(([e,t])=>[W(.025,8,6),`#fff6e8`,[e,t,.075]]),[q(.06,1.4,.17),`#fff6e8`,[0,0,0]],[q(1.7,.06,.17),`#fff6e8`,[0,0,0]],[J(2.1,.1,.34,.04),`#fff6e8`,[0,-.84,.1]]],[-.35,1.9,-3.8+.08]),Y(n,``,[[G(.035,.035,2.9,10),`#a9714b`,[-.35,2.85,-3.8+.2],[0,0,Math.PI/2]],...[-1,1].flatMap(e=>[0,1,2].map(t=>[J(.2,1.8,.12,.06),t%2?`#f4b8a8`:`#f2a598`,[-.35+e*(.98+t*.16),1.92,-3.8+.2]]))]),((e,t)=>Y(e,`table`,[[J(1.7,.09,1.1,.04),`#e0b07f`,[0,.8,0]],[J(1.5,.14,.9,.04),`#c98f62`,[0,.7,0]],...[-.7,.7].flatMap(e=>[-.42,.42].map(t=>[G(.055,.04,.66,12),`#c98f62`,[e,.33,t]]))],t))(n,[wx.x,0,wx.z]),vx(n,[wx.x,0,wx.z+1.05],Math.PI),Y(n,``,[[q(.8,.6,.66),`#d9a870`,[0,.3,0]],[q(.82,.02,.12),`#f4dcae`,[0,.61,0]],[q(.62,.44,.54),`#cf9c62`,[.08,.83,.02],[0,.3,0]],[q(.63,.02,.1),`#f4dcae`,[.08,1.06,.02],[0,.3,0]]],[-3.95,0,2.9]),Y(n,``,[[J(1.5,.04,.7,.02),`#a8786a`,[0,.02,3.38]]],[0,0,0],2),T2(n,this.tone);let r=(e,t,n,r,i,a=S2(0))=>(this.things.push({id:e,word:e,zone:`room`,x:t,z:n,r,h:i,mats:[a],on:!1,t:0}),a),i=((e,t)=>Y(e,`bed`,[[J(2,.34,3,.08),`#c98f62`,[0,.34,0]],...[-.85,.85].flatMap(e=>[-1.35,1.35].map(t=>[G(.08,.07,.24,12),`#a9714b`,[e,.12,t]])),[J(2.1,1.25,.16,.12),`#c98f62`,[0,.8,-1.48]],[J(1.7,.8,.18,.1),`#e0b07f`,[0,.88,-1.46]],[J(2.04,.6,.14,.1),`#c98f62`,[0,.42,1.48]],[J(1.86,.24,2.8,.1),`#fffaf2`,[0,.6,0]],[J(1.24,.24,.6,.12),`#ffd9e0`,[0,.8,-1.02],[-.14,0,0]]],[0,0,0],3,t))(this.root,r(`bed`,Cx.x,Cx.z,1.3,1.9));i.position.set(Cx.x,0,Cx.z),i.userData.thing=`bed`,this.closet=X(this.root,Tx.x,0,Tx.z),((e,t)=>Y(e,`wardrobe`,[[J(1.8,2.3,.86,.08),`#c98f62`,[0,1.25,0]],[J(1.96,.16,1,.06),`#a9714b`,[0,2.42,0]],...[-.42,.42].flatMap(e=>[[J(.78,1.5,.06,.05),`#e0b07f`,[e,1.5,.43]],[J(.54,1.2,.07,.05),`#ecc79a`,[e,1.5,.44]],[W(.05,12,10),`#ffd257`,[e>0?.12:-.12,1.4,.5]]]),[J(1.62,.44,.06,.05),`#e0b07f`,[0,.44,.43]],...[-.3,.3].map(e=>[W(.05,12,10),`#ffd257`,[e,.44,.49]]),...[-.76,.76].flatMap(e=>[-.32,.32].map(t=>[G(.07,.06,.14,12),`#a9714b`,[e,.07,t]]))],[0,0,0],3,t))(this.closet,r(`wardrobe`,Tx.x,Tx.z,.9,2.5)).userData.thing=`wardrobe`,this.photo=Y(this.root,`photo`,yx(),[e5[0],.02,e5[1]],3,r(`photo`,...e5,.2,.7)),this.photo.rotation.set(-Math.PI/2,0,.35),this.photo.userData.thing=`photo`,this.frame=Y(this.root,`photo`,[[J(.66,.8,.06,.04),`#a9714b`,[0,0,-.03]],...yx(1.05)],[Cx.x,2.05,-3.8+.1],1),this.glow=X(this.root);let a=document.createElement(`canvas`),o=a.getContext(`2d`);a.width=a.height=128;let s=o.createRadialGradient(64,64,0,64,64,64);for(let[e,t]of[[0,.9],[.4,.4],[1,0]])s.addColorStop(e,`rgba(255,205,120,${t})`);o.fillStyle=s,o.fillRect(0,0,128,128);let c={map:new pd(a),transparent:!0,blending:2,depthWrite:!1,fog:!1},l=new rl(new gc(c)),u=new tu(new em(4.4,4.4).rotateX(-Math.PI/2),new ul(c));l.position.y=1.4,l.scale.setScalar(2.4),l.raycast=()=>{},u.position.y=.07,this.glow.add(l,u),this.mark=new tu(new em(1,1).rotateX(-Math.PI/2),new ul({color:`#57b98a`,transparent:!0,opacity:.45,depthWrite:!1,fog:!1})),this.mark.visible=!1,this.root.add(this.mark),this.push(0),this.light(0)}hint(e){return{...t5[e]}}at(e){return this.placed.find(t=>t.item===e)}arrange(e,t,n){this.placed=[];for(let t of e)i5(t.item)&&!this.at(t.item)&&this.placed.push(this.fits(t)?{...t}:this.hint(t.item));for(let e of cx){let t=this.at(e),n=this.meshes.get(e);t?(n||(n=gx(this.root,e),this.meshes.set(e,n)),n.visible=!0,this.pose(n,t)):n&&(n.visible=!1)}this.spots=t?this.placed.map(e=>({spot:!0,item:e.item,x:e.x,z:e.z,r:e.item===`blanket`?1:.3})):[],t&&n&&this.spots.push({spot:!0,item:`closet`,x:this.closet.position.x,z:Tx.z,r:.8}),this.restPhoto(),this.light(this.lit)}restPhoto(){let e=this.at(`rug`);this.photo.position.y=e&&r5(n5(e),{x:e5[0],z:e5[1],w:.36,d:.4})<0?.085:.02}pose(e,t,n=0){e.position.set(t.x,n,t.z),e.rotation.y=t.ry}preview(e){let t=e.item,n=n5(e),r=this.fits(e),i=this.meshes.get(t);return i||(i=gx(this.root,t),this.meshes.set(t,i)),i.visible=!0,this.pose(i,e,.12),this.mark.visible=!0,this.mark.position.set(n.x,t===`blanket`?.86:.075,n.z),this.mark.scale.set(n.w*2+.2,1,n.d*2+.2),this.mark.material.color.set(r?`#57b98a`:`#e0524e`),t===`lamp`&&this.glow.position.set(e.x,0,e.z),r}dropped(){this.mark.visible=!1}snap(e){let t=n5(e),n=(e,t)=>Math.max(-Math.floor(t*2)/2,Math.min(Math.floor(t*2)/2,Math.round(e*2)/2))+0;return e.item===`blanket`&&Math.abs(e.x-Cx.x)<1.4&&Math.abs(e.z-Cx.z)<2.2?{...t5.blanket}:{...e,x:n(e.x,xx-t.w),z:n(e.z,Sx-t.d)}}fits(e){let t=e.item,n=n5(e);return[e.x,e.z,e.ry].every(Number.isFinite)?t===`blanket`?e.x===t5.blanket.x&&e.z===t5.blanket.z:Math.abs(n.x)+n.w>xx||Math.abs(n.z)+n.d>Sx?!1:t===`rug`||[Cx,wx,{...Tx,x:Tx.x+Ex/2,w:Tx.w+Ex/2},{x:wx.x,z:wx.z+1.05,w:.3,d:.3},{x:-3.95,z:2.9,w:.42,d:.36},{x:0,z:2.6999999999999997,w:.8,d:1.1},{x:.75,z:-2.7,w:.6,d:1.1},...this.placed.filter(e=>e.item!==t&&(e.item===`lamp`||e.item===`dog_bed`)).map(n5)].every(e=>r5(n,e)>=0):!1}where(e){let t=this.at(e);if(!t)return`middle`;let n=n5(t),r=[[`bed`,Cx],[`desk`,wx],[`closet`,Tx]].map(([e,t])=>[e,r5(n,t)]).sort((e,t)=>e[1]-t[1])[0];return e===`rug`?r5(n,wx)<-.2?`desk`:r5(n,Cx)<.6?`bed`:`middle`:r[1]<=1?r[0]:`middle`}light(e){this.lit=e,this.tone.userData.sat.value=this.wallTone.userData.sat.value=e;let t=this.at(`lamp`);this.glow.visible=e>0&&!!t,t&&this.glow.position.set(t.x,0,t.z);for(let t of this.glow.children)t.material.opacity=e*(t instanceof rl?.75:.5)}push(e){this.closet.position.x=this.things.find(e=>e.id===`wardrobe`).x=Tx.x+Ex*e}showPhoto(e){this.photo.visible=e===`floor`,this.restPhoto(),this.frame.visible=e===`wall`;let t=this.things.find(e=>e.id===`photo`);t.locked=e!==`floor`,e===`wall`&&([t.x,t.z]=[Cx.x,-9])}free(e,t,n=.38){if(Math.abs(e)>4.05||t<-3.8+.45||t>3.4)return!1;let r={x:this.closet.position.x,z:Tx.z,w:Tx.w,d:Tx.d},i={x:e,z:t,w:n-.08,d:n-.08};return[Cx,wx,r,{x:wx.x,z:wx.z+1.05,w:.28,d:.28},{x:-3.95,z:2.9,w:.42,d:.36},...this.placed.filter(e=>e.item===`lamp`||e.item===`dog_bed`).map(e=>{let t=n5(e);return{...t,w:t.w-.08,d:t.d-.08}})].every(e=>r5(i,e)>0)}update(e,t){super.update(e,t),this.glow.visible&&!this.still&&this.lit>=1&&this.glow.children[0].scale.setScalar(2.4+Math.sin(t*1.7)*.06)}},o5=class extends ix{id=`shop_home`;constructor(e,t){super(e,5.4,4.2,{floor:`#e4c49c`,plank:`#cda878`,wall:`#fdf0d8`,panel:`#86b6cf`},5.3);let n=this.fixed,r=this.D,i=`#c98f62`;Y(n,``,[[G(1.7,1.7,.03,48),`#bcd9e6`,[0,.012,.8]],[G(1.4,1.4,.034,48),`#fff6e8`,[0,.014,.8]],[J(1.7,.05,.8,.03),`#5f93b8`,[0,.02,r-.45]]],[0,0,0],2),Y(n,``,[[J(3.6,1,.7,.08),i,[0,.5,-2.1]],[J(3.8,.1,.86,.05),`#fff6e8`,[0,1.02,-2.1]],...[-1.2,0,1.2].map(e=>[J(1,.62,.06,.05),`#e0b07f`,[e,.5,-1.74]])]);for(let e of[-1.5,-.75,0,.75,1.5])this.solids.push([e,-2.1,.5]);Y(n,`cup`,[`#f2607d`,`#ffd98a`,`#8fcf9b`].flatMap((e,t)=>[[G(.12,.09,.22,18),e,[t*.34,.11,0]],[K(.065,.02,16),e,[t*.34+.13,.12,0]]]),[-1.5,1.07,-2]),Y(n,`pot`,[[G(.18,.13,.26,18),`#e8736f`,[0,.13,0]],...[0,1,2,3,4].map(e=>[W(.12,10,8),e%2?`#8ccf74`:`#6fb560`,[Math.cos(e*1.3)*.1,.34+e%3*.09,Math.sin(e*1.3)*.1]])],[1.4,1.07,-2]),this.npcs=[new w6(this.root,eb.seller_home,`seller_home`,0,-3,0,1.95,`idle_home`,t)],Y(n,``,[...[1.75,2.45].map(e=>[q(5.2,.06,.34),i,[0,e,-r+.18]]),...[...Array(9).keys()].map(e=>[e%3==1?G(.13,.1,.24,16):J(.44,.26,.2,.09),[`#ffb9c8`,`#ffd98a`,`#8fcf9b`,`#8fb4ea`][e%4],[-2.2+e*.55,2.61,-r+.18]]),...[...Array(8).keys()].map(e=>[e%2?J(.3,.3,.2,.05):W(.15,14,10),[`#e8736f`,`#fff6e8`,`#5fb0a6`,`#d9c2f0`][e%4],[-2+e*.57,1.93,-r+.18]])]);let a=(e,t,r,a,o,s,c)=>{a&&Y(n,``,[[G(.62,.66,a-.06,32),`#fff6e8`,[0,(a-.06)/2,0]],[G(.68,.68,.07,32),i,[0,a-.03,0]]],[t,0,r]);let l=S2(0),u=_x(this.root,e,[t,a,r],l,e===`blanket`?1.1:1);u.rotation.y=o,u.userData.thing=e,this.things.push({id:e,word:e,zone:`shop_home`,x:t,z:r,r:s,h:c,mats:[l],on:!1,t:0}),this.solids.push([t,r,s])};a(`lamp`,-3.9,.7,.18,0,.66,2.3),a(`blanket`,3.9,1.6,.6,-1.1,.66,1.6),a(`dog_bed`,-3.8,-2,.3,.9,.7,1.2);let o=X(this.root,4,0,-1.2),s=S2(0);o.rotation.y=-1.1,Y(n,``,[...[-1.5,1.5].flatMap(e=>[[G(.05,.05,2.3,12),i,[4+Math.cos(1.1)*e,1.15,-1.2+Math.sin(1.1)*e]],[G(.2,.22,.06,20),i,[4+Math.cos(1.1)*e,.03,-1.2+Math.sin(1.1)*e]]])]),Y(n,``,[[G(.045,.045,3.1,12),i,[4,2.22,-1.2],[0,-1.1,Math.PI/2]]]);let c=_x(o,`rug`,[0,1.24,.02],s);c.rotation.x=Math.PI/2,c.userData.thing=`rug`,this.things.push({id:`rug`,word:`rug`,zone:`shop_home`,x:4,z:-1.2,r:.7,h:2.3,mats:[s],on:!1,t:0});for(let e of[-1.2,-.6,0,.6,1.2])this.solids.push([4+Math.cos(1.1)*e,-1.2+Math.sin(1.1)*e,.25]);for(let e of[-2.9,2.9])Y(n,``,[[h2(.05,.1),`#ffd98a`,[e,3.1,-r+.2]],[W(.13,14,10),`#fff3c4`,[e,2.92,-r+.26]]]);T2(n,this.tone),this.stock(`shop_home`,`#86b6cf`,`#bcd9e6`)}},s5=[4.5,.6],c5=6.2,l5=4.8,u5=class extends ix{id=`school`;box;constructor(e,t){super(e,c5,l5,{floor:`#dcb58a`,plank:`#c1946a`,wall:`#eaf3e6`,panel:`#8fbfae`}),this.counter=!1;let n=this.fixed;Y(n,``,[[J(1.7,.05,.8,.03),`#5b72c0`,[0,.02,4.35]]],[0,0,0],2);let r=[[J(5,1.75,.1,.05),`#a9714b`,[0,1.95,0]],[q(4.76,1.52,.1),`#3f7a68`,[0,1.95,.02]],[q(4.6,.06,.18),`#c98f62`,[0,1.1,.1]]],i=(e,t,n,i=0)=>r.push([q(n,.035,.02),`#f4fbf4`,[e,t,.08],[0,0,i]]);for(let[e,t]of[1.3,.95,1.15].entries())i(-1.4,2.4-e*.28,t);r.push([K(.3,.018,28),`#ffe08a`,[1.3,2.15,.08]]);for(let e=0;e<8;e++){let t=e*Math.PI/4;i(1.3+Math.cos(t)*.46,2.15+Math.sin(t)*.46,.16,t)}i(.2,1.5,1.6);for(let e of[-.6,-.4])r.push([h2(.018,.09),e<-.5?`#ffffff`:`#ff9db0`,[e,1.15,.13],[0,0,1.57]]);Y(n,``,r,[0,0,-4.72]),Y(n,`table`,[[J(1.7,.08,.75,.04),`#c98f62`,[0,.84,0]],[J(1.6,.7,.08,.03),`#dda87a`,[0,.45,.28]],...[-.75,.75].map(e=>[J(.08,.82,.6,.03),`#c98f62`,[e,.41,0]])],[-3.6,0,-3.1]),Y(n,`apple`,[[W(.11,14,10),`#ef4f45`,[0,.98,0]],[G(.015,.015,.1,5),`#6b4632`,[0,1.1,0]]],[-3.1,0,-3.1]),Y(n,`book`,[[J(.4,.07,.3,.02),`#d9705c`,[0,.92,0]],[J(.36,.07,.27,.02),`#5b72c0`,[.02,.99,0],[0,.2,0]]],[-4,0,-3.1]),this.solids.push([-4.1,-3.1,.5],[-3.1,-3.1,.5],[-1.4,-3.2,.45]),Y(n,`clock`,[[G(.3,.3,.07,28),`#5b72c0`,[0,0,0],[Math.PI/2,0,0]],[G(.25,.25,.08,28),`#fffaf2`,[0,0,.01],[Math.PI/2,0,0]],[q(.03,.2,.02),`#38222b`,[0,.09,.06]],[q(.03,.14,.02),`#38222b`,[-.05,-.04,.06],[0,0,2.1]]],[3.4,2.75,-4.7]);let a=(e,t)=>{Y(n,`table`,[[J(1.15,.07,.62,.04),`#f0cf9c`,[0,.74,0]],[J(1,.16,.5,.03),`#dda87a`,[0,.63,0]],...[[-.48,-.22],[.48,-.22],[-.48,.22],[.48,.22]].map(([e,t])=>[G(.03,.03,.62,8),`#4a6272`,[e,.31,t]])],[e,0,t]),Y(n,`chair`,[[J(.52,.06,.48,.04),`#7fb9ac`,[0,.48,0]],[J(.5,.42,.06,.05),`#7fb9ac`,[0,.86,.26],[.1,0,0]],...[[-.2,-.18],[.2,-.18],[-.2,.2],[.2,.2]].map(([e,t])=>[G(.025,.025,.48,8),`#4a6272`,[e,.24,t]])],[e,0,t+.8]),this.solids.push([e-.3,t,.36],[e+.3,t,.36],[e,t+.8,.4])},o=[[-4.2,-.2,`pupil_a`],[-2.4,-.2,`pupil_b`],[2.8,-.2,`linh`],[s5[0],s5[1]-.8],[-4.2,2],[-2.4,2,`pupil_c`]];this.npcs=[new w6(this.root,eb.teacher,`teacher`,-1.4,-3.2,0,2.05,`idle_teacher`,t)];for(let[e,r,i]of o){if(a(e,r),!i)continue;let o=new w6(this.root,eb[i],i,e,r+.8,Math.PI,1.95,i===`linh`?`idle_linh_class`:`idle_pupil`,t);o.seated=o.happy=!0,this.npcs.push(o),Y(n,`book`,[[J(.34,.03,.26,.01),[`#f2b13e`,`#9b7fc4`,`#4f9b8f`][this.npcs.length%3],[-.2,.79,0]]],[e,0,r])}let s=[[J(.5,1.5,1.8,.04),`#c98f62`,[0,.75,0]]];for(let e of[.35,.85,1.3]){s.push([q(.4,.42,1.66),`#8a5a3c`,[.07,e,0]]);for(let t=0;t<9;t++)s.push([q(.24,.26+t%3*.04,.12),[`#d9705c`,`#5b72c0`,`#f2b13e`,`#7bb07a`][(t+Math.round(e*9))%4],[.18,e-.06,-.7+t*.17]])}Y(n,`book`,s,[-5.9,0,-2.4]),Y(n,`pot`,[[G(.26,.2,.36,18),`#d9805f`,[0,.18,0]],...[0,1,2,3,4,5].map(e=>[W(.16,10,8),e%2?`#6fb560`:`#8ccf74`,[Math.cos(e)*.16,.5+e%3*.15,Math.sin(e)*.16],[0,e,.4],[.7,1.5,.7]])],[5.6,0,-4.2]),this.solids.push([5.6,-4.2,.35],[-5.8,-2.4,.9]),T2(n,this.tone);let c=S2(0),l=X(this.root,6.15,0,.6);l.rotation.y=-Math.PI/2;let u=[];for(let e of[-2.3,0,2.3]){u.push([J(1.7,1.6,.12,.06),`#fff8ea`,[e,2.05,0]],[q(1.46,1.36,.13),`#a9dcef`,[e,2.05,.01]],[q(.06,1.4,.16),`#fff8ea`,[e,2.05,.01]],[q(1.5,.06,.16),`#fff8ea`,[e,2.15,.01]],[J(1.86,.08,.3,.03),`#c98f62`,[e,1.2,.1]]);for(let t of[-1,1])u.push([J(.3,1.75,.08,.04),`#f2b13e`,[e+t*.86,2.05,.12]]);u.push([W(.2,10,8),`#ffffff`,[e-.3,2.42,.03],[0,0,0],[1.4,.6,.3]])}let d=Y(l,`window`,u,[0,0,0],2,c);d.userData.thing=`window`;let f=S2(0);this.box=X(this.root,s5[0],.78,s5[1]-.8),Y(this.box,``,[[J(.44,.07,.24,.03),`#f2607d`,[.22,.03,-.08]]]);let p=((e,t,n)=>Y(e,`pencil`,[0,1].flatMap(e=>{let t=e*.09,n=e?`#5aa9d6`:`#ffc83d`;return[[G(.026,.026,.4,6),n,[0,.03,t],[0,0,Math.PI/2]],[new bd(.026,.08,6),`#f3d7ad`,[-.24,.03,t],[0,0,Math.PI/2]],[W(.012,6,5),`#38222b`,[-.275,.03,t]],[G(.028,.028,.05,8),`#ff8d9a`,[.21,.03,t],[0,0,Math.PI/2]]]}),t,3,n))(this.box,[0,.02,.06],f);p.userData.thing=`pencil`,this.things=[{id:`pencil`,word:`pencil`,zone:`school`,x:s5[0],z:s5[1]-.8,r:.75,h:1.2,mats:[f],on:!1,t:0,locked:!0},{id:`window`,word:`window`,zone:`school`,x:6,z:.6,r:.6,h:2.4,mats:[c],on:!1,t:0,locked:!0}],this.lend(!1)}lend(e){this.box.visible=e,this.things.forEach(t=>t.locked=!e)}},d5=[-1.4,.5],f5=class extends ix{id=`shop_son`;linh;constructor(e,t){super(e,5.4,4.2,{floor:`#e6c3b4`,plank:`#cfa595`,wall:`#fbe6ee`,panel:`#b794dc`},4.9);let n=this.fixed,r=this.D,i=`#ffd98a`,a=`#a77bd0`;Y(n,``,[[G(1.7,1.7,.03,48),`#d9c2f0`,[0,.012,.7]],[G(1.4,1.4,.034,48),`#fff1f5`,[0,.014,.7]],[J(1.7,.05,.8,.03),`#7a55a8`,[0,.02,r-.45]]],[0,0,0],2),Y(n,``,[[J(3.6,1,.7,.08),a,[0,.5,-2.1]],[J(3.8,.1,.86,.05),`#fff6e8`,[0,1.02,-2.1]],...[-1.2,0,1.2].map(e=>[J(1,.62,.06,.05),`#c9a8ea`,[e,.5,-1.74]])]);for(let e of[-1.5,-.75,0,.75,1.5])this.solids.push([e,-2.1,.5]);Y(n,`perfume`,[[`#ffb9c8`,-.16,.2],[`#a9dcef`,.1,.26],[`#ffe08a`,.34,.17]].flatMap(([e,t,n])=>[[J(.19,n,.14,.05),e,[t,n/2,0]],[G(.035,.035,.06,10),i,[t,n+.03,0]],[W(.05,12,10),i,[t,n+.09,0]]]),[-1.35,1.07,-2]),Y(n,`necklace`,[[W(.2,18,14),`#7a55a8`,[0,.2,0],[0,0,0],[1,1.15,.6]],[G(.07,.09,.16,14),`#7a55a8`,[0,.44,0]],[G(.16,.18,.04,18),i,[0,.02,0]],[K(.15,.018,26,Math.PI),i,[0,.36,.1],[-.25,0,Math.PI]],[W(.05,12,10),`#e8453c`,[0,.2,.15]]],[.45,1.07,-2]),Y(n,`ring`,[[J(.36,.1,.24,.04),`#fce0da`,[0,.05,0]],...[-.09,.09].flatMap((e,t)=>[[K(.06,.014,20),i,[e,.14,0]],[W(.032,8,6),t?`#8fc3e8`:`#f2607d`,[e,.215,0]]])],[1.3,1.07,-1.95]),this.linh=new w6(this.root,ab([]),`linh`,d5[0],d5[1],.5,1.95,`idle_linh_shop`,t),this.npcs=[new w6(this.root,eb.seller_son,`seller_son`,0,-3,0,1.95,`idle_son`,t),this.linh],Y(n,`table`,[[J(1.5,.08,.7,.04),`#fff6e8`,[0,.8,0]],[J(1.3,.18,.56,.04),`#d9c2f0`,[0,.68,0]],...[-.62,.62].map(e=>[G(.04,.03,.62,10),i,[e,.31,0]])],[-3.6,0,-3.4]),Y(n,`mirror`,[[G(.62,.62,.08,40),i,[0,1.62,0],[Math.PI/2,0,0]],[G(.54,.54,.1,40),`#d5f0f7`,[0,1.62,.01],[Math.PI/2,0,0]],[G(.05,.05,.3,10),i,[0,.95,0]],...[...Array(9).keys()].map(e=>[W(.055,10,8),`#fff3c4`,[Math.cos(e/8*Math.PI)*.62,1.62+Math.sin(e/8*Math.PI)*.62,.07]])],[-3.6,0,-3.55]),this.solids.push([-4,-3.4,.5],[-3.2,-3.4,.5]),Y(n,`chair`,[[G(.3,.3,.14,24),`#f2607d`,[0,.48,0]],[G(.05,.05,.42,10),i,[0,.22,0]],[G(.22,.24,.05,20),i,[0,.03,0]]],[-3.6,0,-2.5]),this.solids.push([-3.6,-2.5,.32]),Y(n,`pot`,[[G(.24,.18,.34,18),`#fff6e8`,[0,.17,0]],...[0,1,2,3,4,5,6].map(e=>[W(.15,10,8),e%2?`#ffb9c8`:`#8ccf74`,[Math.cos(e)*.14,.44+e%3*.13,Math.sin(e)*.14]])],[4.7,0,-3.5]),this.solids.push([4.7,-3.5,.3]);let o=(e,t)=>{Y(n,``,[[G(.52,.56,.72,32),`#fff6e8`,[0,.36,0]],[G(.58,.58,.07,32),a,[0,.74,0]],[K(.54,.03,32),i,[0,.12,0],[Math.PI/2,0,0]]],[e,0,t]),this.solids.push([e,t,.58])},s=(e,t,n,r,i,a)=>{o(t,n);let s=S2(0),c=Y(this.root,e,i,[t,.78,n],3,s);c.rotation.y=a,c.userData.thing=e,this.things.push({id:e,word:e,zone:`shop_son`,x:t,z:n,r:.62,h:r,mats:[s],on:!1,t:0})};s(`lipstick`,-3.9,.3,1.8,[[`#ff7a5c`,-.27,.05],[`#e8453c`,0,.16],[`#f2607d`,.27,.05]].flatMap(([e,t,n])=>[[G(.12,.13,.34,20),`#7a55a8`,[t,.17,0]],[G(.1,.1,.12+n,20),i,[t,.38+n/2,0]],[G(.075,.075,.2,18),e,[t,.52+n,0]],[W(.075,16,12),e,[t,.62+n,0],[.5,0,0],[1,1,1]]]),1.2),s(`earring`,3.9,-.9,1.9,[[J(.86,.74,.08,.06),`#b794dc`,[0,.42,-.08],[-.12,0,0]],[G(.24,.26,.05,20),i,[0,.03,0]],...[-.2,.2].flatMap(e=>[[W(.05,12,10),i,[e,.64,0]],[K(.12,.03,28),i,[e,.46,.04]],[W(.055,12,10),`#f2607d`,[e,.3,.05]]])],-1.2),s(`bow`,3.7,1.5,1.7,[[G(.05,.05,.3,10),i,[0,.15,0]],[G(.24,.26,.05,20),i,[0,.03,0]],...o4([0,.5,0],1.25)],-1.9);for(let e of[-2.6,0,2.6])Y(n,``,[[h2(.05,.1),i,[e,3.1,-r+.2]],[W(.13,14,10),`#fff3c4`,[e,2.92,-r+.26]]]);Y(n,``,[[q(5.2,.05,.3),`#c9a8ea`,[0,2.1,-r+.17]],...[...Array(11).keys()].map(e=>[e%3?G(.07,.08,.24,14):J(.18,.2,.12,.04),[`#f2607d`,`#ffe08a`,`#a9dcef`,`#e8453c`][e%4],[-2.3+e*.46,2.25,-r+.17]])]),T2(n,this.tone),this.stock(`shop_son`,`#b794dc`,`#d9c2f0`)}},p5=class extends ix{id=`shop_hoa`;pawsMesh;constructor(e,t){super(e,5.4,4.2,{floor:`#e2b98f`,plank:`#c99c70`,wall:`#fbe3d0`,panel:`#7fb9ac`},3.2);let n=this.fixed,r=this.D;Y(n,``,[[G(1.7,1.7,.03,48),`#f6b8a8`,[0,.012,.9]],[G(1.4,1.4,.034,48),`#fff1df`,[0,.014,.9]],[J(1.7,.05,.8,.03),`#a32f3c`,[0,.02,r-.45]]],[0,0,0],2),Y(n,``,[[J(3.4,1,.7,.08),`#4fa79a`,[0,.5,-2.1]],[J(3.6,.1,.86,.05),`#fff6e8`,[0,1.02,-2.1]],[J(.5,.3,.36,.05),`#d9705c`,[1.2,1.2,-2.1]],[q(.36,.14,.02),`#fff6e8`,[1.2,1.26,-1.91]]]);for(let e of[-1.4,-.7,0,.7,1.4])this.solids.push([e,-2.1,.5]);this.npcs=[new w6(this.root,eb.hoa,`hoa`,0,-3,0,2.25,`idle_hoa`,t,1.1)],this.npcs[0].body.g.position.y=.36,Y(n,``,[[J(3.4,.36,.8,.04),`#c98f62`,[0,.18,-3]]]);let i=[[G(.035,.035,3.6,10),`#4a6272`,[0,1.75,0],[Math.PI/2,0,0]]];for(let e of[-1.75,1.75])i.push([G(.04,.04,1.75,10),`#4a6272`,[0,.88,e]],[J(.7,.06,.12,.03),`#4a6272`,[0,.03,e]]);Y(n,``,i,[-4.4,0,-.6]);let a=e=>{let t=X(n,-4.4,1.26,e);return t.rotation.y=Math.PI/2-.35,t};g4(a(-2),`#fff4e8`,[0,0,0]),g4(a(-1.2),`#ffe08a`,[0,0,0]),g4(a(-.4),`#8fc3e8`,[0,0,0]),_4(a(.4),`#5b72c0`,[0,0,0]),_4(a(1),`#6b5a7a`,[0,0,0]),this.solids.push([-4.4,-2,.5],[-4.4,-1.2,.5],[-4.4,-.4,.5],[-4.4,.4,.5],[-4.4,1,.5]),Y(n,`mirror`,[[J(.95,1.9,.1,.12),`#ffd98a`,[0,1.02,0]],[J(.76,1.68,.06,.05),`#d5f0f7`,[0,1.02,.06]],[q(.6,.06,.6),`#c98f62`,[0,.03,-.1]]],[-3.2,0,-3.3]).rotation.y=.5,this.solids.push([-3.2,-3.3,.55]),Y(n,`hat`,[[G(.03,.05,1.3,10),`#a9714b`,[0,.65,0]],[G(.26,.28,.05,20),`#a9714b`,[0,.03,0]],[G(.36,.36,.04,24),`#ffd257`,[0,1.32,0]],[W(.21),`#ffd257`,[0,1.36,0],[0,0,0],[1,.85,1]],[K(.21,.03),`#e84f6e`,[0,1.38,0],[Math.PI/2,0,0]]],[2.32,0,-3.5]),this.solids.push([2.32,-3.5,.3]),Y(n,``,[[G(.34,.4,.62,28),`#c98f62`,[0,.31,0]],[G(.44,.44,.07,32),`#fff1df`,[0,.655,0]]],[2.5,0,.1]),this.solids.push([2.5,.1,.6]);let o=[];for(let[e,t]of[[-5.3,-1.7],[-1.7,1.9],[1.9,5.3],[5.3,8.5]])for(let n=0;n<=9;n++){let i=n/9,a=e+(t-e)*i,s=3.3-Math.sin(i*Math.PI)*.36;o.push(n%2?[new bd(.11,.2,3),[`#f2607d`,`#ffd257`,`#4fa79a`,`#8fb4ea`][(n>>1)%4],[a,s-.1,-r+.08],[Math.PI,Math.PI/6,0],[1,1,.3]]:[W(.06,12,8),`#fff3c4`,[a,s-.03,-r+.1]])}Y(n,``,o,[0,0,0],0),T2(n,this.tone),this.stock(`shop_hoa`,`#7fb9ac`,`#f6b8a8`,5.2,5.65),this.dummy(`floral_dress`,-2.9,-.7,.45),this.dummy(`dress`,3.8,1.9,-.6);let s=S2(0),c=X(this.root,2.5,.69,.1);c.rotation.y=-.6;let l=v4(c,[0,0,0],s);l.scale.setScalar(1.35),l.userData.thing=`shoe_left`,this.things=[{id:`shoe_left`,word:`shoe`,zone:`shop_hoa`,x:2.5,z:.1,r:.75,h:1.5,mats:[s],on:!1,t:0}],this.pawsMesh=y4(this.root,[[1.9,.5],[1.5,1.5],[.7,2.6],[.1,r-.5]]),this.pawsMesh.visible=!1}dummy(e,t,n,r){let i=`#e9c9a4`,{color:a,bare:o,parts:s}=d6[e](),c=Y(this.root,e,[[G(.3,.34,.06,26),`#a9714b`,[0,.03,0]],[G(.03,.03,.5,10),`#a9714b`,[0,.3,0]],...[[g2([[.02,.3],[.24,.3],[.25,.36],[.19,.6],[.15,.76],[.02,.8]],22),o?i:a],[G(.055,.07,.14,14),i,[0,.84,0]],[W(.075),`#a9714b`,[0,.94,0]],...s].map(([e,t,n=[0,0,0],r,i=1])=>[e,t,[n[0]*1.35,n[1]*1.35+.1,n[2]*1.35],r,typeof i==`number`?i*1.35:[i[0]*1.35,i[1]*1.35,i[2]*1.35]])],[t,0,n],3,this.tone);c.rotation.y=r,c.userData.thing=`cabinet`,this.solids.push([t,n,.4])}paws(e){this.pawsMesh.visible=e}},m5=Q.rain,h5=m5.lamps,g5=1.62,_5=9,v5=()=>{let e=document.createElement(`canvas`),t=e.getContext(`2d`);e.width=e.height=128;let n=t.createRadialGradient(64,64,0,64,64,64);for(let[e,t]of[[0,.85],[.25,.42],[.6,.12],[1,0]])n.addColorStop(e,`rgba(255,168,70,${t})`);return t.fillStyle=n,t.fillRect(0,0,128,128),new pd(e)},y5=null,b5=()=>({map:y5??=v5(),transparent:!0,blending:2,depthWrite:!1,fog:!1});function x5(e,t,n){let r=[[G(.022,.022,1.5,8),`#8a5a3c`,[0,.6,0]],[K(.07,.022,14,Math.PI),`#8a5a3c`,[.07,-.15,0],[0,0,Math.PI]],[W(.035,10,8),`#fff6e8`,[0,1.4,0]]];for(let e=0;e<8;e++){let n=new nm(.92,4,6,e*Math.PI/4,Math.PI/4,0,Math.PI*.42);r.push([n,e%2?t:_2(t,`#ffffff`,.28),[0,.86,0],[0,0,0],[1,.56,1]])}return Y(e,`umbrella`,r,[0,0,0],1,n)}function S5(e){let t=X(e,-.33,.42,.3);Y(t,``,[[J(.17,.2,.17,.03),`#ffe3a0`,[0,0,0]],[G(.03,.14,.08,6),`#4a6272`,[0,.14,0]],[q(.2,.03,.2),`#4a6272`,[0,-.11,0]],[K(.07,.012,14),`#4a6272`,[0,.23,0]]],[0,0,0],0,w5());let n=new rl(new gc({...b5(),depthTest:!1,opacity:.8}));return n.scale.setScalar(1.3),n.raycast=()=>{},t.add(n),t}var C5=null,w5=()=>C5??=S2(1,{emissive:`#c9893a`,emissiveIntensity:.9}),T5=class{still;root;brolly;brollyMat;solids=[...h5.map(([e,t])=>[e,t,.14]),[m5.bench[0],m5.bench[1],.95]];drops;bulbs;pools;halos;beads;print;gift;upto=[];lit=0;pouring=!0;last;note;shown=0;constructor(e,t,n){this.still=n,this.root=X(e);let r=h5.length,i=h5.map(([e,n])=>t(e,n)),a=new Si,o=`#4a6272`,s=h5.flatMap(([e,t],n)=>[[G(.13,.17,.12,12),o,[e,i[n]+.06,t]],[G(.035,.045,1.4,8),o,[e,i[n]+.75,t]],[G(.13,.1,.05,6),o,[e,i[n]+g5-.17,t]],[G(.03,.19,.13,6),o,[e,i[n]+g5+.2,t]],[W(.035,8,6),o,[e,i[n]+g5+.28,t]]]);Y(this.root,``,s,[0,0,0],1),this.bulbs=new fu(G(.14,.1,.3,6),new ul({fog:!1}),r),this.pools=new fu(new em(5.4,5.4).rotateX(-Math.PI/2),new ul(b5()),r),h5.forEach(([e,t],n)=>{this.bulbs.setMatrixAt(n,a.makeTranslation(e,i[n]+g5,t)),this.pools.setMatrixAt(n,a.makeTranslation(e,i[n]+.05,t))});for(let e of[this.bulbs,this.pools])e.frustumCulled=!1,e.raycast=()=>{},this.root.add(e);let c=(e,t,n)=>{let r=new ac;r.setAttribute(`position`,new vs(e,3));let i=new ud(r,new ad({...b5(),size:t,opacity:n,color:`#fff0d0`}));return i.frustumCulled=!1,i.raycast=()=>{},this.root.add(i),i};this.halos=c(h5.flatMap(([e,t],n)=>[e,i[n]+g5,t]),2.6,.85);let l=[];h5.forEach(([e,t],n)=>{this.upto.push(l.length/3);let r=h5[n+1];if(!r)return;let a=Math.round(Math.hypot(r[0]-e,r[1]-t)/.6);for(let o=1;o<a;o++){let s=o/a;l.push(e+(r[0]-e)*s,i[n]+(i[n+1]-i[n])*s+g5+.75-Math.sin(s*Math.PI)*.35-(1-Math.min(1,Math.min(s,1-s)*6))*.5,t+(r[1]-t)*s)}}),this.beads=c(l,.42,1);let u=[];for(let e=0;e<520;e++){let e=Math.random()*Math.PI*2,t=1.2+Math.sqrt(Math.random())*15,n=Math.cos(e)*t,r=Math.sin(e)*t,i=Math.random()*_5;for(let e of[0,_5])u.push(n,i+e,r,n+.05,i+e+.42,r)}let d=new ac;d.setAttribute(`position`,new vs(u,3)),this.drops=new id(d,new yu({color:`#c3d3f5`,transparent:!0,opacity:.55,depthWrite:!1,fog:!1})),this.drops.frustumCulled=!1,this.drops.raycast=()=>{},this.root.add(this.drops),this.brollyMat=S2(0),this.brolly=X(this.root,m5.umbrella[0],.75,m5.umbrella[1]);let f=x5(this.brolly,`#ffcf4a`,this.brollyMat);f.userData.thing=`umbrella`,Y(this.brolly,``,[[G(.2,.24,.42,16),`#5f93b8`,[0,-.52,0]],[K(.2,.025,20),`#fff6e8`,[0,-.31,0],[Math.PI/2,0,0]]]);let p=this.print=y4(this.root,m5.paws);p.material=new ul({color:`#fff0c4`,transparent:!0,opacity:.6,depthWrite:!1}),p.position.y=.2,this.last=y4(this.root,Q.last.paws),this.last.material=p.material,this.last.position.y=.2,this.note=Y(this.root,``,[[J(.74,.5,.035,.012),`#fff6e8`,[0,0,0]],...[-1,1].map(e=>[q(.42,.016,.008),`#c9566a`,[e*.185,.12,.02],[0,0,e*.6]]),[W(.065,14,10),`#d8343f`,[0,.01,.025],[0,0,0],[1,1,.4]]],[Q.last.letter[0],.36,Q.last.letter[1]]),this.note.rotation.set(.25,Math.PI-.12,0,`YXZ`);let[m,h,g]=m5.bench,_=f4(this.root);_.position.set(m,.2,h),_.rotation.y=g;let v=this.gift=X(this.root,m,.2,h);v.rotation.y=g;let y=X(v,.35,.72,.05);y.rotation.set(.1,0,-.3),x5(y,`#d8343f`);let b=X(v,-.02,.92,.3);b.rotation.set(-.12,0,.08),Y(b,``,[[J(.62,.42,.03,.012),`#fff0dc`,[0,0,0]],...[-1,1].map(e=>[q(.36,.014,.008),`#c9566a`,[e*.155,.1,.018],[0,0,e*.6]]),[W(.05,14,10),`#d8343f`,[0,0,.02],[0,0,0],[1,1,.4]],[G(.008,.008,.4,5),`#c9566a`,[.24,.3,-.06],[-.3,0,-.35]]]),this.set(0,!0),this.show(!1,!1,!1)}show(e,t,n){this.root.visible=e,this.print.visible=t,this.gift.visible=n,this.morning(!1,!1,!1)}morning(e,t,n){this.pouring=this.drops.visible=!e,this.last.visible=t,this.note.visible=n}set(e,t=!1){this.lit=e;let n=new H(`#ffe9b0`),r=new H(`#4c5478`);for(let t=0;t<h5.length;t++)this.bulbs.setColorAt(t,t<e?n:r);this.bulbs.instanceColor.needsUpdate=!0,this.pools.count=e,this.pools.visible=e>0,this.halos.geometry.setDrawRange(0,e),t&&(this.shown=this.goal),this.beads.geometry.setDrawRange(0,Math.floor(this.shown))}get goal(){return this.lit?this.upto[this.lit-1]:0}rerun(){this.shown=0}aerial(e){this.beads.material.size=e?1.1:.42,this.halos.material.size=e?5:2.6,this.drops.visible=!e&&this.pouring}update(e,t){if(!this.root.visible)return;this.shown<this.goal&&(this.shown=Math.min(this.goal,this.shown+e*(this.still?1e4:60)),this.beads.geometry.setDrawRange(0,Math.floor(this.shown)));let n=this.drops.position;n.x=t.x,n.z=t.z,this.still||(n.y=n.y-e*11<-9?0:n.y-e*11)}},E5={hoa:{front:`#4fa79a`,text:{pt:`Loja da Tia Hoa`,zh:`花阿姨服装店`}},son:{front:`#a77bd0`,text:{pt:`Cosméticos`,zh:`口红店`}},bo:{front:`#e98a4b`,text:{pt:`Bar do Tio Bo`,zh:`阿波小吃店`}},home:{front:`#5f93b8`,text:{pt:`Casa e Conforto`,zh:`家居店`}},school:{front:`#7b8fd6`,text:{pt:`Escola`,zh:`学校`}}},e7={tree:9.5,bench:9.5,flower:10,fountain:24},t7=[[`#7fc4e8`,`#c3c1bd`],[`#cdebf3`,`#d6d3ce`],[`#fdeeda`,`#e6e2db`]],n7=[`#d5ecef`,`#d6d3ce`],r7=.76,i7=class{scene;still;id=`town`;root=new Ta;npcs;doors=Q.doors.map(e=>({door:!0,to:e.to,from:e.from,yaw:e.yaw,out:e.out,x:e.x,z:e.z,r:0}));entry=[-13.2,-3.1];gateOpen=!1;gate=[];posts=[];slide=1;pawsMesh;parkTrees;sun=new Th(`#ffe6bd`,.92*Math.PI);things=[];solids=[];ground;square=C2();far=C2();airMat=C2();air={now:1,goal:1};letters={now:1,goal:1,drawn:1};learn=`pt`;spreads=Object.entries(e7).map(([e,t])=>({id:e,r:t,on:!1,k:0}));kin=[];kindred(e,t,n){e.traverse(e=>{let r=e instanceof tu&&n(e.userData.w??``);if(!r)return;let i=this.kin.find(e=>e.id===r&&e.base===t);i||this.kin.push(i={id:r,base:t,mat:C2()}),e.material=i.mat})}paveMat;signs=[];deco={};palms;clouds=[];drops;rain;squareSat={now:1,goal:1};hemi=new uh(`#e6f3ff`,`#c9a68f`,.72*Math.PI);skies=[];constructor(e,t){this.scene=e,this.still=t,e.add(this.root),this.parkTrees=X(this.root),this.light();let n=E2(512,512,e=>{e.fillStyle=`#c7a491`,e.fillRect(0,0,512,512);let t=[`#e3c6b4`,`#dfbfad`,`#e7ccbb`,`#dabaa8`,`#e4c3b5`];for(let n=0;n<8;n++)for(let r=-1;r<5;r++)e.fillStyle=t[(r*3+n*7+20)%5],e.fillRect(r*128+n%2*64+2,n*64+2,124,60)});n.wrapS=n.wrapT=le,n.repeat.set(26,26),this.paveMat=C2({map:n,vertexColors:!1,roughness:.95}),this.ground=new tu(new em(110,110),this.paveMat),this.ground.rotation.x=-Math.PI/2,this.ground.receiveShadow=!0,this.root.add(this.ground),this.buildings(),this.park(),this.street(),this.makeThings(),this.palms=this.makePalms(),this.stalls=this.makeMarket(),this.makeItems(),this.makeFest(),this.drops=this.makeDrops(),this.rain=new T5(this.root,(e,t)=>this.floor(e,t),t);let[r,i]=Q.rain.umbrella;this.things.push({id:`umbrella`,word:`umbrella`,zone:`square`,x:r,z:i,r:.35,h:2.3,mats:[this.rain.brollyMat],on:!1,t:0,locked:!0});for(let e of[`pt`,`zh`])this.deco[e]=this.strings(e);for(let[e,t,n,r]of[[-22,19,-46,1.7],[6,23,-50,2],[30,20,-38,1.6],[-38,20,4,1.7],[38,21,8,1.6],[0,22,46,1.8]]){let i=h4(this.root,[e,t,n]);i.material=this.airMat,i.scale.setScalar(r),i.lookAt(0,t,0),this.clouds.push(i)}this.pawsMesh=y4(this.root,Q.paws),this.pawsMesh.visible=!1,this.npcs=Q.npcs.map(e=>new w6(this.root,eb[e.id===`linh`?`linh_out`:e.id],e.id,e.x,e.z,e.ry,e.h,e.idle,t));for(let e of Q.market.stalls)this.npcs.push(new w6(this.root,eb[`seller_${e.id}`],`seller_${e.id}`,e.x+.85,e.z,-Math.PI/2,1.95,`idle_market`,t));for(let e of this.npcs)(e.id===`hoa`||e.id===`bo`)&&e.body.g.traverse(e=>{e instanceof tu&&e.material===w2&&(e.material=this.airMat)});this.market(!1)}light(){let e=this.scene,t=e=>E2(8,256,t=>{let n=t.createLinearGradient(0,0,0,256);e.forEach((e,t)=>n.addColorStop([0,.6,1][t],e)),t.fillStyle=n,t.fillRect(0,0,8,256)});this.skies=[t(t7.map(e=>e[0])),t([`#2f2f6e`,`#7d5a9e`,`#f0a27c`]),t([`#161c42`,`#2b3468`,`#4d5088`]),t([`#7c8fc4`,`#d3b3c6`,`#ffdcb8`])],e.background=this.skies[0],e.fog=new oo(n7[0],38,95),e.add(this.hemi);let n=this.sun;n.position.set(-17,24,17),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-30,right:30,top:27,bottom:-27,near:1,far:80}),n.shadow.bias=-4e-4,n.shadow.normalBias=.09,e.add(n,n.target)}buildings(){let e=X(this.root),t=(e,t,n,r)=>{e.position.set(t,0,n),e.rotation.y=r},n=Math.PI/2,r=-Math.PI/2,i=Math.PI,a=e=>{let t=C2({vertexColors:!1});return this.signs.push({key:e,mat:t}),t},o=n4(e,{wall:`#ffe2c4`,roof:`#d9705c`,shutter:`#7fb9ac`,front:E5.hoa.front,awning:`#f0657d`},a(`hoa`),i4),s=n4(e,{wall:`#fbd3da`,roof:`#9b7fc4`,shutter:`#c89ad0`,front:E5.son.front,awning:`#a77bd0`},a(`son`),a4),c=n4(e,{wall:`#fff0b8`,roof:`#4f9b8f`,shutter:`#e8a95c`,front:E5.bo.front,awning:`#f2b13e`},a(`bo`),s4);t(o,-16,0,n),t(s,-16,11.6,n),t(c,16,0,r),t(c4(e,8,`#cfe6f3`,`#7d8fc4`,`#5f86c0`),-16,-10,n),t(c4(e,8,`#e3d8f3`,`#9b7fc4`,`#9b7fc4`),16,-12.4,r),t(c4(e,11,`#cfe9e2`,`#7d8fc4`,`#5aa39a`),16,11.6,r),t(c4(e,11,`#ffd9c9`,`#d9705c`,`#a32f3c`),0,19.2,i),t(n4(e,{wall:`#ffe7c8`,roof:`#d9705c`,shutter:`#dd9360`,front:E5.home.front,awning:`#8fc3e8`},a(`home`),bx),11.6,19.2,i),t(c4(e,11,`#d3e8f5`,`#7d8fc4`,`#6a93c9`),-11.6,19.2,i),t(c4(e,14,`#ffd9e0`,`#9b7fc4`,`#c878a0`),29,-7,r),t(c4(e,14,`#fff0c4`,`#d9705c`,`#e0a04a`),-24,-36,0),t(c4(e,14,`#dff0c8`,`#4f9b8f`,`#7bb07a`),-9,-38,0),t(c4(e,14,`#ffe7c8`,`#d9705c`,`#dd9360`),7,-38,0),t(c4(e,14,`#d3e8f5`,`#7d8fc4`,`#6a93c9`),23,-36,0),T2(e,this.far)}park(){let e=X(this.root);Y(e,``,[[J(44,.24,20,.2),`#f3e2d2`,[0,.02,-24.6]],[J(20,.3,19.4,.2),`#a8d882`,[-12,.05,-24.6]],[J(20,.3,19.4,.2),`#a8d882`,[12,.05,-24.6]]],[0,0,0],2);let t=[];for(let e=0;e<30;e++){let n=-14.5+e;Math.abs(n)<2||t.push([W(.62,12,9),e%2?`#7cc36a`:`#6fb560`,[n,.45,-13.4],[0,e,0],[1,.95,.75]])}for(let e of[-1.9,1.9])this.posts.push(Y(this.root,``,[[J(.4,2.6,.4,.08),`#fff6e8`,[0,1.3,0]],[W(.27),`#ffd98a`,[0,2.8,0]]],[e,0,-13.4],2,this.far));for(let e of[-1,1]){let t=X(this.root,e*1.7,0,-13.4),n=[];for(let t=0;t<5;t++)n.push([G(.045,.045,1.5+t*.11,8),`#4a6272`,[-e*(.12+t*.36),.8+t*.055,0]]);for(let t of[.35,1.3])n.push([q(1.66,.08,.08),`#4a6272`,[-e*.84,t,0]]);Y(t,``,n,[0,0,0],3,this.far),this.gate.push(t)}Y(e,``,t),Y(e,``,[[J(7,.9,4.4,.15),`#d98a6a`,[15,.6,-28]],[J(7.4,4.2,.3,.1),`#b98be0`,[15,2.9,-30.2]],[J(7.8,.6,4.8,.15),`#f0657d`,[15,5,-28.2]],...[-3.4,3.4].map(e=>[G(.13,.13,4.2,12),`#fff6e8`,[15+e,2.9,-26.2]])]);let n=c4(e,12,`#fff6e8`,`#d9705c`,`#5b72c0`);n.position.set(-18.1,0,Q.school.gate[1]),n.rotation.y=Math.PI/2;let r=C2({vertexColors:!1}),i=this.schoolGate=X(this.root,Q.school.gate[0],0,Q.school.gate[1]);this.signs.push({key:`school`,mat:r}),function(e,t,n,r){let i=[];for(let e of[-1,1]){i.push([J(.46,2.9,.46,.08),`#e9836a`,[0,1.45,e*n]],[J(.6,.16,.6,.05),`#fff6e8`,[0,2.95,e*n]]),i.push([J(.3,.5,r-n,.05),`#e9836a`,[0,.25,e*(n+r)/2]]);for(let t=n+.4;t<r;t+=.36)i.push([G(.035,.035,.95,8),`#5b72c0`,[0,.95,e*t]]);i.push([q(.06,.07,r-n),`#5b72c0`,[0,1.35,e*(n+r)/2]])}i.push([J(.2,.74,n*2+.7,.08),`#5b72c0`,[0,3.35,0]]),Y(e,``,i);let a=new tu(new em(n*2+.3,.56),t);a.position.set(.12,3.35,0),a.rotation.y=Math.PI/2,a.userData.keep=!0,e.add(a)}(i,r,Q.school.half,Q.school.end);for(let t of[e,i])t.traverse(e=>e.castShadow=!1),T2(t,this.far);let a=this.parkTrees,[o,s]=Q.catTree;for(let[e,t,n]of Q.parkTrees)u4(X(a,e,.1,t),n).rotation.y=y2()*6;u4(X(a,o,.1,s),1.15),Y(a,`tree`,[[G(.09,.14,1.9,10),`#a9714b`,[o+.95,2.05,s+.55],[0,-.5,-1.45]]]),a.traverse(e=>e.receiveShadow=!0),T2(a,this.far),this.kindred(a,this.far,()=>`tree`),this.parkSolids=[...Q.parkTrees.map(([e,t])=>[e,t,.5]),[o,s,.5],[15,-28,4.2],...this.schoolFence()],this.shade(!1)}street(){let e=X(this.root);Y(e,``,[[K(4.3,.22,56),`#f6b8a8`,[0,0,0],[Math.PI/2,0,0],[1,1,.1]],[K(5.1,.14,56),`#fff1df`,[0,0,0],[Math.PI/2,0,0],[1,1,.1]],[J(3,.1,1.3,.05),`#f2b7a6`,[0,.03,18.3]]],[0,0,0],2);for(let[t,n]of Q.lamps)m4(e,t,n),this.solids.push([t,n,.25]);for(let[t,n,r]of Q.trees)u4(X(e,t,0,n),r).rotation.y=y2()*6,this.solids.push([t,n,.5]);for(let[t,n,r]of Q.benches){let i=f4(e);i.position.set(t,0,n),i.rotation.y=r,this.solids.push([t,n,1])}for(let[t,n,r]of Q.planters){let i=p4(e);i.position.set(t,0,n),i.rotation.y=r,this.solids.push([t,n,1])}let[t,n]=Q.cafe;(function(e){let t=X(e);Y(t,`table`,[[G(.75,.75,.07,28),`#fff6e8`,[0,.86,0]],[G(.06,.06,.85,10),`#4a6272`,[0,.43,0]],[G(.36,.4,.06,18),`#4a6272`,[0,.03,0]]]),Y(t,`cup`,[[g2([[.02,0],[.09,.01],[.13,.16],[.11,.16],[.08,.04]],18),`#ffffff`],[G(.115,.1,.02,16),`#8a5a3c`,[0,.13,0]],[K(.055,.016,14),`#ffffff`,[.15,.09,0]],[G(.2,.17,.02,18),`#ffffff`]],[.3,.9,.2]);for(let[e,n,r]of[[-1.15,.2,1.4],[1.15,.1,-1.6]]){let i=X(t,e,0,n);i.rotation.y=r,Y(i,`chair`,[[J(.6,.07,.56,.05),`#f0657d`,[0,.5,0]],[J(.58,.55,.07,.06),`#f0657d`,[0,.92,-.27],[-.12,0,0]],...[[-.24,-.22],[.24,-.22],[-.24,.22],[.24,.22]].map(([e,t])=>[G(.03,.03,.5,8),`#4a6272`,[e,.25,t]])])}{let e=[[G(.04,.04,3,10),`#fff6e8`,[0,1.5,0]]];for(let t=0;t<8;t++)e.push([new bd(1.75,.65,2,1,!1,t*.7854,.7854),t%2?`#fffaf2`:`#f2b13e`,[0,3,0]]);Y(t,`parasol`,e)}return t})(e).position.set(t,0,n),this.solids.push([t,n,.85],[t-1.15,n+.2,.4],[t+1.15,n+.1,.4]),T2(e,this.square),this.kindred(e,this.square,e=>({tree:`tree`,apple:`tree`,bench:`bench`,flower:`flower`,pot:`flower`})[e])}makeThings(){let e={tree:e=>u4(e),bench:e=>f4(e),flower:e=>p4(e),fountain:e=>function(e){let t=X(e);return Y(t,`fountain`,[[g2([[2.75,0],[2.8,.12],[2.6,.2],[2.6,.55],[2.78,.62],[2.78,.75],[2.4,.75],[2.4,.3],[0,.3]],44),`#f4dccb`],[g2([[.55,.3],[.3,.5],[.24,1.4],[.4,1.55],[1.25,1.75],[1.3,1.88],[1.12,1.85],[.2,1.7]],36),`#f9e8da`],[g2([[.2,1.7],[.15,2.3],[.28,2.42],[.62,2.55],[.64,2.64],[.5,2.62],[0,2.55]],28),`#f4dccb`],[W(.17),`#ffd98a`,[0,2.78,0]]]),Y(t,`water`,[[G(2.42,2.42,.04,44),`#62c6df`,[0,.58,0]],[G(1.16,1.16,.04,32),`#7ad3e6`,[0,1.82,0]],[G(.52,.52,.04,24),`#7ad3e6`,[0,2.6,0]],[K(1.7,.03,40),`#c5eff6`,[0,.6,0],[1.5708,0,0]],[K(1.1,.025,36),`#c5eff6`,[0,.6,0],[1.5708,0,0]]],[0,0,0],2),t}(e),fish:e=>function(e){Y(e,``,[[J(.8,.5,.6,.06),`#c98f62`,[0,.25,0]],[G(.4,.3,.07,26),`#ffffff`,[0,.54,0]]]),Y(e,`fish`,[[W(.2),`#5aa9d6`,[.03,.68,0],[0,0,0],[1.5,.7,.55]],[new bd(.15,.22,4),`#3d86b8`,[-.34,.7,0],[0,0,-Math.PI/2],[1,1,.4]],[new bd(.09,.14,4),`#3d86b8`,[.02,.84,0],[0,0,.3],[1,1,.3]],[W(.028,8,6),`#38222b`,[.21,.72,.075]],[W(.13),`#d5f0f7`,[.05,.63,.02],[0,0,0],[1.6,.5,.75]]])}(e)};for(let t of Q.things){let n=X(this.root,t.x,t.zone===`park`?.2:0,t.z);n.rotation.y=t.ry,e[t.id](n);let r=S2(0);T2(n,r),n.traverse(e=>{e.userData.thing=t.id}),this.things.push({id:t.id,word:t.id,zone:t.zone??`square`,x:t.x,z:t.z,r:t.r,h:t.h,mats:[r],on:!1,t:0}),this.solids.push([t.x,t.z,t.r])}}schoolGate;schoolFence(){let{gate:[e,t],half:n,end:r}=Q.school,i=[];for(let a=n;a<=r+.5;a+=.5)i.push([e,t-a,.28],[e,t+a,.28]);return i}makeItems(){let e={clock:i3,backpack:n3,book:r3};for(let t of Q.school.items){let n=t.zone??`square`,r=n===`park`?.2:0,i=X(this.root,t.x,r,t.z),a=S2(0);i.rotation.y=t.ry,e[t.id](i,[0,0,0],a).userData.thing=t.id,this.things.push({id:t.id,word:t.id,zone:n,x:t.x,z:t.z,r:t.r,h:t.h,mats:[a],on:!1,t:0,locked:!0}),this.items[t.id]=i}this.schoolDay(!1,[])}items={};schoolDay(e,t){for(let[n,r]of Object.entries(this.items))r.visible=e&&!t.includes(n),this.thing(n).locked=!e}makeFest(){let{stage:[e,t],lights:[n,r]}=Q.fest,i=S2(0),a=this.festRoot=X(this.root,e,0,t),o=this.glowRoot=X(a),s=[],c=[],l=[`#ffd257`,`#f2607d`,`#8fdcec`,`#a5dd86`],u=(e,t,n,r)=>{let i=r=>[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r-Math.sin(r*Math.PI)*n,e[2]+(t[2]-e[2])*r];for(let e=0;e<r;e++){let t=i(e/r),n=i((e+1)/r),a=i((e+.5)/r);s.push([G(.016,.016,Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2]),5),`#5b3a48`,a,[0,0,Math.atan2(n[1]-t[1],n[0]-t[0])-Math.PI/2]]),c.push([W(.1,10,8),l[e%4],[a[0],a[1]-.12,a[2]]])}};for(let[e,t]of[[-3.8,-1.27],[-1.27,1.27],[1.27,3.8]])u([e,4.7,2.3],[t,4.7,2.3],.45,6);for(let e=0;e<14;e++)c.push([W(.085,10,8),l[e%4],[-3.3+e*.507,.95,2.24]]);Y(a,`lights`,[...s,...c],[0,0,0],0,i).userData.thing=`lights`,this.things.push({id:`lights`,word:`lights`,zone:`park`,x:n,z:r,r:1.6,h:2.2,mats:[i],on:!1,t:0,locked:!0});let d=(e,t)=>new ul({color:e,opacity:t,transparent:!0,blending:2,depthWrite:!1,side:2,fog:!1}),f=[],p=c.map(([,e,t])=>[W(.17,10,8),e,t]);for(let e of[-1,0,1])f.push([new yd(.12,1.15,3.7,28,1,!0),`#ffffff`,[e*2.3,2.95,.2],[0,0,-e*.12]],[new vd(1.15,32),`#ffffff`,[e*2.5,1.07,.2],[-Math.PI/2,0,0]]);Y(o,``,f,[0,0,0],0,d(`#ffdf9a`,.2)),Y(o,``,p,[0,0,0],0,Object.assign(d(`#ffffff`,.75),{vertexColors:!0})),this.note=X(a,.1,1.27,1.85),this.note.rotation.set(-.3,.12,0),Y(this.note,``,[[J(.62,.42,.03,.012),`#f2929c`,[0,0,0]],...[-1,1].map(e=>[q(.36,.014,.008),`#c9566a`,[e*.155,.1,.018],[0,0,e*.6]]),[W(.05,14,10),`#d8343f`,[0,0,.02],[0,0,0],[1,1,.4]]]),this.letter(!1),this.fest(!1,!1)}note;letter(e){this.note.visible=e}floor(e,t){let n=(n,r,i,a,o)=>o*Math.max(0,Math.min(1,Math.min(e-n,r-e,t-i,a-t)/.25));return Math.max(n(-22,22,-34.6,-14.6,.14),n(2,22,-34.3,-14.9,.2),n(-22,-2,-34.3,-14.9,.2))}festRoot;glowRoot;fest(e,t){this.festRoot.visible=e,this.thing(`lights`).locked=!t}glow(e){this.glowRoot.visible=e}pool=null;spot(e,t,n){if(!this.pool){let e=document.createElement(`canvas`),t=e.getContext(`2d`);e.width=e.height=128;let n=t.createRadialGradient(64,64,0,64,64,64);for(let[e,t]of[[0,1],[.45,.8],[.75,.3],[1,0]])n.addColorStop(e,`rgba(255,214,140,${t})`);t.fillStyle=n,t.fillRect(0,0,128,128),this.pool=new tu(new em(3.8,3.8).rotateX(-Math.PI/2),new ul({map:new pd(e),transparent:!0,blending:2,depthWrite:!1,fog:!1})),this.root.add(this.pool)}this.pool.visible=!0,this.pool.position.set(e,.23,t),this.pool.material.opacity=n*.9,this.hemi.intensity=.8*Math.PI*(1-r7*n),this.sun.intensity=.5*Math.PI*(1-r7*n)}spotOff(){this.pool&&(this.pool.visible=!1),this.evening(!0)}indoor(e){let t=(t,n)=>new H(t).lerp(new H(n),e);this.scene.background=this.skies[1],this.hemi.color.copy(t(`#8f9ad6`,`#fff0dc`)),this.hemi.groundColor.copy(t(`#4a4468`,`#d9a582`)),this.hemi.intensity=(.4+.4*e)*Math.PI,this.sun.color.copy(t(`#8f9ee0`,`#ffd9a8`)),this.sun.intensity=(.16+.5*e)*Math.PI}evening(e){this.scene.background=this.skies[+!!e],e?this.scene.fog.color.set(`#a97f9c`):this.paintDay(),this.hemi.color.set(e?`#b7aef0`:`#e6f3ff`),this.hemi.groundColor.set(e?`#a8788c`:`#c9a68f`),this.hemi.intensity=(e?.8:.72)*Math.PI,this.sun.color.set(e?`#ffae86`:`#ffe6bd`),this.sun.intensity=(e?.5:.92)*Math.PI}storm(e){this.scene.background=this.skies[2],this.scene.fog.color.set(`#333b70`),this.hemi.color.set(`#93a0e6`),this.hemi.groundColor.set(`#5c5684`),this.hemi.intensity=(.5+.12*e)*Math.PI,this.sun.color.set(`#a9b6f2`),this.sun.intensity=.2*Math.PI}dawn(e){let t=(t,n)=>new H(t).lerp(new H(n),e);this.scene.background=this.skies[e<.5?3:0],this.scene.fog.color.copy(t(`#b9b4d0`,`#d5ecef`)),this.hemi.color.copy(t(`#c3c9ee`,`#fff0dc`)),this.hemi.groundColor.copy(t(`#8d83a4`,`#cfa68c`)),this.hemi.intensity=(.62+.12*e)*Math.PI,this.sun.color.copy(t(`#ffc9b0`,`#ffe0ae`)),this.sun.intensity=(.3+.6*e)*Math.PI}wet(e){this.paveMat.roughness=e?.45:.95}aerial(e){Object.assign(this.scene.fog,e?{near:120,far:220}:{near:38,far:95}),this.rain.aerial(e),this.sun.shadow.autoUpdate=!e}flash(e){this.hemi.intensity=(.8+1.5*e)*Math.PI}dim(e){for(let t of this.things)t.on&&t.t>=1&&t.id!==`umbrella`&&t.mats.forEach(t=>t.userData.sat.value=e)}crowd(e){if(e&&!this.crowds.length){let e=[[`hoa`,-3.3,4.6],[`pupil_a`,-2.3,4.3],[`bo`,2.9,5],[`pupil_b`,1.7,4.4],[`teacher`,-2.9,5.9],[`pupil_c`,3.9,4.4],[`guest_c`,-4.3,5.5],[`seller_onion`,.3,5.9]];for(let t of[0,1]){let n=X(this.root,Q.fest.stage[0],.2,Q.fest.stage[1]);e.forEach(([e,r,i],a)=>{if(a%2!==t)return;let o=v6(n,eb[e]);o.g.position.set(r,0,i),o.g.rotation.y=Math.PI+r*.09,a%3==0?o.a1.rotation.z=o.a2.rotation.z=0:(o.a1.rotation.set(-.9,0,.5),o.a2.rotation.set(-.9,0,-.5))}),n.traverse(e=>{e.userData={},e.castShadow=e.receiveShadow=!1}),T2(n,this.crowdMat),this.crowds.push(n)}}this.crowds.forEach(t=>t.visible=e)}crowds=[];crowdMat=S2(1);makeMarket(){let e=X(this.root),t=X(e);for(let n of Q.market.stalls){let r=X(t,n.x,0,n.z),i=X(e,n.x-.1,.92,n.z),a=S2(0);r.rotation.y=i.rotation.y=-Math.PI/2,E4(r,n.awning),T4(i,n.id,a),i.traverse(e=>{e.userData.thing=n.id}),this.things.push({id:n.id,word:n.id,zone:`market`,x:n.x-.2,z:n.z,r:.9,h:1.7,mats:[a],on:!1,t:0}),this.stallSolids.push([n.x,n.z-.7,.55],[n.x,n.z,.55],[n.x,n.z+.7,.55])}return T2(t,this.square),e}market(e){this.stalls.visible=e,this.things.forEach(t=>t.zone===`market`&&(t.locked=!e)),this.npcs.forEach(t=>t.id.startsWith(`seller_`)&&(t.shown=e))}stalls;stallSolids=[];makePalms(){let e=X(this.root);for(let[t,n,r]of Q.palms)d4(X(e,t,0,n),r).rotation.y=y2()*6;return T2(e,this.square),this.kindred(e,this.square,()=>`tree`),e}makeDrops(){let e=S2(0,{vertexColors:!1,color:`#8fdcec`,roughness:.3,transparent:!0,opacity:.85});this.thing(`fountain`).mats.push(e);let t=new fu(W(.055,8,6),e,132);return t.frustumCulled=!1,t.visible=!1,this.root.add(t),t}strings(e){let t=X(this.root),n=[];for(let t of[5.4,-5.2]){let r=e=>{let t=e/26;return[-15.8+31.6*t,5.7-Math.sin(t*Math.PI)*1.1]};for(let i=0;i<26;i++){let[a,o]=r(i),[s,c]=r(i+1);if(n.push([G(.018,.018,Math.hypot(s-a,c-o),5),`#5b3a48`,[(a+s)/2,(o+c)/2,t],[0,0,Math.atan2(c-o,s-a)-Math.PI/2]]),i%2!=0){if(e===`pt`)n.push([new bd(.24,.5,3),[`#ffd257`,`#3aa7a0`,`#f2607d`,`#fffaf2`][(i>>1)%4],[a,o-.27,t],[Math.PI,0,0],[1,1,.2]]);else{n.push([W(.27,14,10),`#e8453c`,[a,o-.38,t],[0,0,0],[1,.85,1]]);for(let e of[.14,.62])n.push([G(.12,.12,.07,12),`#ffd257`,[a,o-e,t]])}}}}return Y(t,e===`pt`?`flags`:`lantern`,n,[0,0,0],1,this.airMat),t}thing(e){return this.things.find(t=>t.id===e)}color(e,t=!1){T8(this.thing(e),t),e===`fountain`&&(this.drops.visible=!0)}mood(e,t,n=!1){this.squareSat.goal=e,n&&(this.squareSat.now=e),this.farGoal=t,n&&(this.far.userData.sat.value=t)}farGoal=1;sky(e,t=e,n=!1){this.air.goal=e,this.letters.goal=t,n&&(this.air.now=e,this.letters.now=t,this.airMat.userData.sat.value=e,this.paintDay(),this.write())}paintDay(){let e=this.air.now,t=this.skies[0],n=t.image.getContext(`2d`),r=n.createLinearGradient(0,0,0,256);t7.forEach(([t,n],i)=>r.addColorStop([0,.6,1][i],_2(n,t,e))),n.fillStyle=r,n.fillRect(0,0,8,256),t.needsUpdate=!0,this.scene.background===t&&this.scene.fog.color.set(_2(n7[1],n7[0],e))}spread(e,t=!1){this.spreads.forEach((n,r)=>{let i=this.thing(n.id),a=x2.value[r];n.on=e.includes(n.id),a.x=i.x,a.y=i.z,n.on?t?(a.z=n.r,n.k=1):a.z=Math.max(0,a.z):(a.z=-10,n.k=0)})}dress(e){this.deco.pt.visible=e===`pt`,this.deco.zh.visible=e===`zh`,this.palms.visible=e===`pt`,this.learn=e,this.write()}write(){let e=this.letters.drawn=this.letters.now;for(let t of this.signs)t.mat.map?.dispose(),t.mat.map=E2(1024,158,n=>{n.fillStyle=_2(E5[t.key].front,`#000000`,.25),n.fillRect(0,0,1024,158),n.fillStyle=`#fff6e4`,n.font=`700 92px "Be Vietnam Pro","PingFang SC","Noto Sans SC","Noto Sans CJK SC",sans-serif`,n.textBaseline=`middle`;let r=E5[t.key].text[this.learn];if(e>=1){n.textAlign=`center`,n.fillText(r,512,85);return}let i=512-n.measureText(r).width/2;[...r].forEach((t,r,a)=>{let o=Math.max(0,Math.min(1,(1-e)*2-r/a.length)),s=n.measureText(t).width;o<1&&(n.save(),n.globalAlpha=1-o,this.still?n.translate(i,85):(n.translate(i+o*o*260,85-o*60),n.rotate(o*.9)),n.fillText(t,0,0),n.restore()),i+=s})}),t.mat.needsUpdate=!0}free(e,t,n=.38){let r=n=>e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1;if(!r(Q.bounds)&&!(this.gateOpen&&(r(Q.gate)||r(Q.park)||r(Q.school.yard))))return!1;let i=r=>Math.hypot(e-r[0],t-r[1])>r[2]+n;return this.palms.visible&&!Q.palms.every(([e,t])=>i([e,t,.25]))||this.items.clock.visible&&!i([Q.school.items[0].x,Q.school.items[0].z,.35])?!1:this.solids.every(i)&&(!this.stalls.visible||this.stallSolids.every(i))&&this.parkSolids.every(i)&&(!this.rain.root.visible||this.rain.solids.every(i))&&this.npcs.every(e=>!e.shown||e.follow||i([e.x,e.z,e.r]))}parkSolids=[];zone(e,t){let n=Q.market.zone;return e<-13.4?`park`:this.stalls.visible&&t>n.x0&&e>n.z0&&e<n.z1?`market`:`square`}clamp(e,t){let n=Math.hypot(e.x-t.x,e.z-t.z),r=t.z<-13,i=Math.max(r?-17:-11.8,Math.min(r?17:11.8,e.x));i!==e.x&&(Math.abs(e.z-t.z)>1&&(this.slide=Math.sign(e.z-t.z)),e.z=t.z+this.slide*Math.sqrt(Math.max(0,n*n-(i-t.x)**2)));let a=Math.max(this.gateOpen?-34:-12.6,Math.min(t.x>5&&t.z>6?15.6:18.2,e.z));e.y+=Math.min(3,Math.abs(e.z-a)*.6),e.x=i,e.z=a,this.dodge(e,t);let o=(-13.4-t.z)/(e.z-t.z||1e-6),s=t.x+(e.x-t.x)*o;this.posts.forEach((e,t)=>e.visible=this.gate[t].visible=!(o>0&&o<1.15&&Math.abs(s-e.position.x)<1))}dodge(e,t){let n=e.x-t.x,r=e.y-1.35,i=e.z-t.z,a=Math.hypot(n,r,i),o=a;for(let[e,s,c,l,u]of this.covers){if(u&&!this.stalls.visible)continue;let d=t.x-e,f=1.35-s,p=t.z-c,m=d*d+f*f+p*p-l*l;if(m<=0)continue;let h=(d*n+f*r+p*i)/a,g=h*h-m;g>0&&-h-Math.sqrt(g)>0&&(o=Math.min(o,-h-Math.sqrt(g)))}if(o>=a)return;let s=Math.max(2.6,o-.15)/a;s<1&&e.set(t.x+n*s,1.35+r*s,t.z+i*s)}covers=[...[...Q.trees,...Q.parkTrees,[Q.things[0].x,Q.things[0].z,1],[...Q.catTree,1.15]].map(([e,t,n])=>[e,3.4*n,t,1.95*n]),[Q.cafe[0],3.05,Q.cafe[1],1.6],...[-1.7,0,1.7].map(e=>[Q.school.gate[0],2.8,Q.school.gate[1]+e,1]),...Q.market.stalls.flatMap(e=>[-.75,.75].map(t=>[e.x-.1,2.6,e.z+t,.95,!0]))];openGate(e,t=!1){this.gateOpen=e,t&&this.gate.forEach((t,n)=>t.rotation.y=e?n?-1.5:1.5:0)}paws(e){this.pawsMesh.visible=e}shade(e){let t=e?-24:0;this.sun.position.set(-17,24,17+t),this.sun.target.position.set(0,0,t),this.parkTrees.traverse(t=>t.castShadow=e&&t instanceof tu)}dispose(){}m4=new Si;update(e,t){w8(this.things,e),this.gateOpen&&this.gate.forEach((t,n)=>t.rotation.y+=((n?-1.5:1.5)-t.rotation.y)*Math.min(1,e*3));let n=this.squareSat,r=this.far.userData.sat;n.now+=Math.sign(n.goal-n.now)*Math.min(Math.abs(n.goal-n.now),e*.5),r.value+=Math.sign(this.farGoal-r.value)*Math.min(Math.abs(this.farGoal-r.value),e*.4),this.square.userData.sat.value=this.paveMat.userData.sat.value=n.now,this.signs.forEach(e=>e.mat.userData.sat.value=r.value);let i=(e,t)=>e.now+=Math.sign(e.goal-e.now)*Math.min(Math.abs(e.goal-e.now),t);this.air.now!==this.air.goal&&(this.airMat.userData.sat.value=i(this.air,e*.6),this.paintDay()),this.letters.now!==this.letters.goal&&i(this.letters,e*.6),this.letters.drawn!==this.letters.now&&(Math.abs(this.letters.drawn-this.letters.now)>.03||this.letters.now===this.letters.goal)&&this.write(),this.spreads.forEach((t,n)=>{let r=x2.value[n];t.on&&r.z<t.r&&(r.z=Math.min(t.r,r.z+e*t.r/1.5)),t.on&&(t.k=Math.min(1,t.k+e/1.5))});for(let e of this.kin)e.mat.userData.sat.value=Math.max(e.base.userData.sat.value,this.spreads.find(t=>t.id===e.id).k);if(this.still||this.crowds.forEach((e,n)=>e.position.y=e.visible?.2+Math.abs(Math.sin(t*4.3+n*1.5))*.05:0),this.drops.visible){for(let e=0;e<132;e++){let n=e<44,r=n?8:22,i=e%r/r*Math.PI*2+(n?0:.1),a=this.still?e*7%22/22:(t*.75+e*.618)%1,o=n?.1:.62,s=n?.95:1.95,c=n?2.8:2.62,l=n?1.86:.62,u=o+(s-o)*a,d=c+(l-c)*a*a+Math.sin(a*Math.PI)*(n?.5:.32);this.drops.setMatrixAt(e,this.m4.makeTranslation(Math.cos(i)*u,d,Math.sin(i)*u))}this.drops.instanceMatrix.needsUpdate=!0}this.still||this.clouds.forEach((t,n)=>t.position.x+=e*.12*(n%2?1:-1))}},a7={ArrowUp:`u`,KeyW:`u`,ArrowDown:`d`,KeyS:`d`,ArrowLeft:`l`,KeyA:`l`,ArrowRight:`r`,KeyD:`r`},o7=class{stage;scene;area;taps;cam=new Sh(46,1,.1,160);renderer;yaw=.12;locked=!0;goal=null;seen=0;trail=[];aim=null;focus=null;pitch=.24;dist=6.2;keys={};joy={x:0,y:0};drag=null;look=new B(0,1.3,8);want=new B;tgt=new B;first=!0;side=1;turnTo=null;lift=0;constructor(e,t,n,r,i){this.stage=e,this.scene=n,this.area=r,this.taps=i,this.renderer=new m2({antialias:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.75)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,e.append(this.renderer.domElement),new ResizeObserver(()=>this.fit()).observe(e),this.fit(),this.listen(),this.stick(t)}fit(){let e=this.stage.clientWidth,t=this.stage.clientHeight;e&&t&&(this.renderer.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.fov=e<t?56:46,this.cam.updateProjectionMatrix())}listen(){addEventListener(`keydown`,e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;if(e.key===`Escape`)return this.taps.escape();let t=a7[e.code],n=document.activeElement?.closest(`button,aside,input,select,dialog`);if(t&&!n){if(e.preventDefault(),this.locked)return;this.keys[t]=!0,this.goal=null,this.taps.walk()}else/^(Space|KeyE|Enter)$/.test(e.code)&&!n&&!this.locked&&(e.preventDefault(),this.taps.action())}),addEventListener(`keyup`,e=>{let t=a7[e.code];t&&(this.keys[t]=!1)}),addEventListener(`blur`,()=>this.stop());let e=this.stage;e.addEventListener(`pointerdown`,t=>{this.drag||(this.drag={id:t.pointerId,x:t.clientX,y:t.clientY,X:t.clientX,Y:t.clientY,moved:!1},e.setPointerCapture(t.pointerId),e.focus({preventScroll:!0}),this.aim&&this.drop(t.clientX,t.clientY))}),e.addEventListener(`pointermove`,e=>{let t=this.drag;if(t&&e.pointerId===t.id){if(this.aim)return this.drop(e.clientX,e.clientY);Math.hypot(e.clientX-t.X,e.clientY-t.Y)>7&&(t.moved=!0),t.moved&&(this.yaw-=(e.clientX-t.x)*.006,this.pitch=Math.max(.05,Math.min(1,this.pitch+(e.clientY-t.y)*.004))),t.x=e.clientX,t.y=e.clientY}}),e.addEventListener(`pointercancel`,()=>this.drag=null),e.addEventListener(`pointerup`,e=>{let t=this.drag;t&&e.pointerId===t.id&&(this.drag=null,!t.moved&&!this.locked&&this.tap(e.clientX,e.clientY))}),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.dist=Math.max(3.4,Math.min(10,this.dist+e.deltaY*.005))},{passive:!1})}ray(e,t){let n=this.stage.getBoundingClientRect(),r=new mg;return r.setFromCamera(new z((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.cam),r}drop(e,t){let n=this.ray(e,t).ray.intersectPlane(new pc(new B(0,1,0),0),new B);n&&this.aim?.(n.x,n.z)}tap(e,t){let n=this.ray(e,t),r=e=>{for(;e;e=e.parent)if(!e.visible)return!1;return!0},i=n.intersectObjects(this.scene.children,!0).filter(e=>r(e.object)&&(e.object.userData.w||e.object===this.area.ground)),a=i.find(e=>e.object.userData.w===`letter`)??this.past(i);a&&(a.object===this.area.ground?(this.taps.walk(),this.goal={x:a.point.x,z:a.point.z,stuck:0}):this.taps.word(a.object.userData.at?.(a.point)??a.object.userData.w,a.object.userData.thing))}past(e){let t=e=>{for(;e;e=e.parent)if(this.taps.mine(e))return!0;return!1},n=e[0],r=e.find(e=>!t(e.object));return n&&r&&r.object!==this.area.ground&&r.distance-n.distance<5?r:n}stick(e){let t=e.firstElementChild,n=n=>{if(this.locked)return;let r=e.getBoundingClientRect(),i=(n.clientX-r.left-r.width/2)/46,a=(n.clientY-r.top-r.height/2)/46,o=Math.hypot(i,a);o>1&&(i/=o,a/=o),this.joy={x:i,y:a},t.style.transform=`translate(${i*36}px,${a*36}px)`,this.goal=null,this.taps.walk()},r=()=>{this.joy={x:0,y:0},t.style.transform=``};e.addEventListener(`pointerdown`,t=>{e.setPointerCapture(t.pointerId),n(t)}),e.addEventListener(`pointermove`,t=>{e.hasPointerCapture(t.pointerId)&&n(t)}),e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r)}face(e,t,n){this.turnTo=Math.atan2(e.x-t,e.z-n)}stop(){this.keys={},this.joy={x:0,y:0},this.goal=null}walk(e,t){if(this.locked)return!1;let n=e.pos,r=this.keys,i=+!!r.r-!!r.l+this.joy.x,a=+!!r.d-!!r.u+this.joy.y,o=0,s=0;if(Math.hypot(i,a)>.12){let e=Math.cos(this.seen),t=Math.sin(this.seen);o=i*e+a*t,s=-i*t+a*e}else if(this.goal){if(o=this.goal.x-n.x,s=this.goal.z-n.z,Math.hypot(o,s)<.15||this.goal.stuck>25)return this.goal=null,!1}else return!1;let c=Math.atan2(o,s),l=3.7*t;for(let r of[0,.5,1,1.45])for(let i of r?[this.side,-this.side]:[1]){let a=c+r*i,o=n.x+Math.sin(a)*l,s=n.z+Math.cos(a)*l;if(!this.area.free(o,s))continue;r&&(this.side=i),n.x=o,n.z=s,this.trail.push([o,s]),e.heading=S6(e.heading,a,1-Math.exp(-t*12));let u=Math.atan2(-Math.sin(a),-Math.cos(a));return this.drag||(this.yaw=S6(this.yaw,u,t*(Math.cos(u-this.yaw)<-.5?0:.75))),!0}return this.goal&&this.goal.stuck++,!1}render(e,t){this.turnTo!==null&&(this.yaw=S6(this.yaw,this.turnTo,1-Math.exp(-t*6)),this.drag||Math.abs(Math.sin(this.yaw-this.turnTo))<.02)&&(this.turnTo=null);let n=this.focus,r=this.cam.aspect<1?1.1:1,i=(n?.dist??this.dist)*r,a=n?.yaw??this.yaw,o=n?n.pitch??.16:this.pitch;n?this.tgt.set(n.x,n.y,n.z):this.tgt.set(e.x,1.35,e.z);let s=this.want.set(this.tgt.x+Math.sin(a)*Math.cos(o)*i,this.tgt.y+Math.sin(o)*i,this.tgt.z+Math.cos(a)*Math.cos(o)*i);n||(this.area.clamp(s,e),this.seen=Math.atan2(s.x-e.x,s.z-e.z));let c=this.first?1:1-Math.exp(-t*(n?4:9));this.first=!1,this.cam.position.lerp(s,c),this.look.lerp(this.tgt,c),this.cam.lookAt(this.look);let l=document.body.classList,u=this.stage.clientWidth,d=this.stage.clientHeight,f=u<=700&&(l.contains(`asking`)||l.contains(`reading`))?.17:0;this.lift+=(f-this.lift)*Math.min(1,t*8),this.lift>.001?this.cam.setViewOffset(u,d,0,this.lift*d,u,d):this.cam.view?.enabled&&this.cam.clearViewOffset(),this.renderer.render(this.scene,this.cam)}cut(e){this.yaw=e,this.first=!0,this.trail.length=0,this.stop()}hiddenSide(e,t,n){let r=this.project(e,t,n);return r&&r.x>0&&r.x<this.stage.clientWidth?null:new B(e,t,n).applyMatrix4(this.cam.matrixWorldInverse).x<0?`left`:`right`}project(e,t,n){let r=new B(e,t,n).project(this.cam);return r.z>1?null:{x:(r.x+1)/2*this.stage.clientWidth,y:(1-r.y)/2*this.stage.clientHeight}}},$=e=>new Promise(t=>setTimeout(t,e)),s7={name:5,chapter:30},c7=e=>!!e&&`door`in e,l7=e=>!!e&&`spot`in e,u7=e=>!!e&&`mats`in e,d7=1.5,f7=class{store;scene=new so;town;view;me;dog;cat;area;carried=null;basket=null;pack=null;script=null;sender;senderGo=!1;panels;marker;target=null;near=null;bubbleAt=null;busy=!1;objective={key:`goalStory`};checks=[];still=matchMedia(`(prefers-reduced-motion: reduce)`).matches;constructor(e){this.store=e,this.town=new i7(this.scene,this.still),this.area=this.town,this.view=new o7(P(`stage`),P(`stick`),this.scene,this.town,{walk:()=>this.panels.close(),word:(e,t)=>this.openWord(e,t),mine:e=>e===this.me.body.g||e===this.dog.body.b,action:()=>this.act(),escape:()=>{c8?.(),this.panels.close()}}),this.me=new C6(this.scene,ob(e.data.player.outfit),this.still),this.me.pos.set(Q.start[0],0,Q.start[1]),this.me.heading=Math.PI,this.dog=new T6(this.scene,this.still),this.dog.pos.set(Q.dogStart[0],0,Q.dogStart[1]),this.cat=new E6(this.scene,this.still),this.sender=new C6(this.scene,eb.sender,this.still),this.sender.body.g.visible=!1;let t=[[new bd(.24,.42,20),`#ffd46b`,[0,0,0],[Math.PI,0,0]]];this.marker=Y(this.scene,``,t,[0,0,0],0,S2(1,{emissive:`#a86f10`,fog:!1,depthTest:!1,transparent:!0})),this.marker.renderOrder=10,this.marker.visible=!1,this.panels=new f8(e,()=>this.hud(),()=>P(`stage`).focus({preventScroll:!0})),P(`act`).onclick=()=>this.act(),P(`point`).innerHTML=M.point,P(`point`).onclick=()=>{let e=this.target?.();e&&this.view.face(this.me.pos,e.x,e.z),P(`stage`).focus({preventScroll:!0})},P(`bag`).onclick=()=>this.panels.open===`kho`?this.panels.close():this.panels.openKho(),P(`gear`).onclick=()=>{this.panels.close(),this.view.stop(),t8(e,e=>this.setUi(e),()=>this.replay(),()=>void this.rename(),()=>this.relabel())},P(`gear`).innerHTML=M.gear,P(`shelf`).onclick=()=>this.browse(),this.restore(),this.drawLangs(),this.town.dress(e.lang),document.fonts?.ready.then(()=>this.town.dress(e.lang)),this.hud(),this.loop()}get chapter(){return k.find(e=>e.chapter===this.store.data.story.chapter)}restore(){let e=this.store.data.story;if(u8.name=this.store.data.dogName??``,e.colored.forEach(e=>this.town.color(e,!0)),this.dog.coat(e.chapter),this.mood(!0),this.sync(),this.fresh&&(b2.value.set(0,0,95),this.town.sky(1,1,!0)),e.chapter===8&&e.step>0&&e.step<9&&this.area===this.town){let t=Q.last,[n,r]=e.step===1?t.start:[t.seat[0]+1.6,t.seat[1]-1.3];this.me.pos.set(n,.2,r),this.me.heading=e.step===1?-Math.PI/2:0,this.lastPast(`call`)&&this.dog.place(n+.3,r+1.8),this.view.cut(e.step===1?1.5:Math.PI),this.town.shade(!0),this.sync()}}sync(){let e=this.store.data.story,t=e.chapter===2,n=k.find(e=>e.chapter===2).steps,r=e=>n.findIndex(t=>t.type===`event`&&t.event===e),i=r(`chase`),a=r(`cat_down`),o=r(`try_big`),s=this.town.npcs.find(e=>e.id===`hoa`);s.shown=e.chapter===1||e.chapter===7||e.chapter===8,this.town.npcs.find(e=>e.id===`bo`).shown=e.chapter<3||e.chapter===7||e.chapter===8,this.town.market(e.chapter>=3),this.syncCook(),this.syncSchool(),this.syncFest(),this.syncRoom(),this.syncRain(),this.syncLast();let c=t&&e.step>=2&&e.step<=i;this.town.paws(c),this.town.openGate(e.chapter>2||t&&e.step>i,e.step!==i+1),this.area instanceof p5&&(this.area.paws(c),this.area.npcs[0].worried=t&&e.step<2);let l=this.cat,u=t&&e.step>i&&e.step<=a;l.running=!1,l.shown=this.area===this.town&&(e.chapter>2||t&&e.step>i),l.shoe.visible=u,u?(l.pos.set(...this.branch()),l.body.g.rotation.y=.6):(e.chapter>2?l.pos.set(Q.catHome[0],0,Q.catHome[1]):l.pos.set(...this.byFish()),l.body.g.rotation.y=.9),this.carry(t&&e.step===a+1),t&&e.step===o+1&&this.me.wear({...ob(r6(this.store.data.player.outfit)),fit:d7})}syncCook(){let e=this.store.data.story,t=e.chapter===3,n=k.find(e=>e.chapter===3).steps,r=n.findIndex(e=>e.type===`event`&&e.event===`cook`),i=n.slice(0,e.step).flatMap(e=>e.type===`buy`?[e.stall]:[]);this.holdBasket(t&&e.step>0&&e.step<=r?i:null),this.area instanceof sx&&this.area.cooked(e.chapter>3||t&&e.step>r)}syncSchool(){let e=this.store.data.story,t=e.chapter===4,n=k.find(e=>e.chapter===4).steps,r=e=>n.findIndex(t=>t.type===`event`&&t.event===e),i=r=>t&&n.slice(0,e.step).some(e=>e.type===`name`&&e.object===r);this.town.schoolDay(e.chapter>=4,e.chapter>4?[`backpack`,`book`]:[`backpack`,`book`].filter(i)),this.pack?.removeFromParent(),this.pack=null,i(`backpack`)&&(this.pack=X(this.me.body.b,0,.32,-.33),this.pack.rotation.y=Math.PI,this.pack.scale.setScalar(.85),n3(this.pack,[0,0,0]));let a=n.findIndex(e=>e.type===`speak`&&e.line===`c4_01`);if(this.waiting=t&&e.step>a&&e.step<=r(`reunite`),this.dog.leaf.visible=this.waiting&&e.step>r(`window`),this.dog.shown=!this.waiting||this.area===this.town,this.waiting){let[e,t]=Q.school.dog;(this.area!==this.town||Math.hypot(this.dog.pos.x-e,this.dog.pos.z-t)>6)&&this.dog.place(e,t),this.dog.stay(e,t)}this.area instanceof u5&&(this.area.lend(e.chapter>4||t&&e.step>r(`lesson`)),this.area.npcs.find(e=>e.id===`linh`).shown=t),this.town.npcs.find(e=>e.id===`linh`).shown=e.chapter>4||t&&e.step===r(`reunite`),this.schoolShut=t&&e.step<=r(`signs`)}syncFest(){let e=this.store.data.story,t=e.chapter===5,n=k.find(e=>e.chapter===5).steps,r=r=>e.chapter>5||t&&e.step>(e=>n.findIndex(t=>t.type===`event`&&t.event===e))(r),i=this.town.npcs.find(e=>e.id===`linh`),a=Q.fest,o=Q.npcs.find(e=>e.id===`linh`),s=this.store.data.player.outfit,c=t&&r(`dogbow`);i.act=``,i.face=null,i.h=o.h,t?(i.shown=!r(`ahead`)||c,c?i.place(a.foot[0],a.foot[1],.9):i.place(a.hide[0],a.hide[1],1.2)):e.chapter!==7&&e.chapter!==8&&i.place(o.x,o.z,o.ry),this.dressLinh(i,e.chapter<5?[]:s,!c&&e.chapter!==7&&e.chapter!==8),this.area instanceof f5&&(this.area.linh.shown=t&&!c,this.dressLinh(this.area.linh,s,!1)),this.dog.body.bow.visible=r(`dogbow`),this.town.fest(e.chapter>=5,e.chapter>5||c),this.town.evening(c&&this.area===this.town),this.town.glow(c&&r(`show`)),this.town.crowd(!1),this.town.letter(e.chapter===5&&c&&r(`show`)),this.mood()}syncRoom(){if(!(this.area instanceof a5))return;let e=this.store.data.story,t=e.chapter===6,n=k.find(e=>e.chapter===6).steps,r=this.area,i=r=>e.chapter>6||t&&e.step>n.findIndex(r),a=e=>i(t=>t.type===`event`&&t.event===e);if(t)for(let e of cx)i(t=>t.type===`place`&&t.item===e)&&!this.store.data.room.some(t=>t.item===e)&&this.store.data.room.push(r.hint(e));r.arrange(this.store.data.room,e.chapter>6,this.stored().length),r.push(+!!a(`stuck`)),r.showPhoto(a(`photo`)?`wall`:a(`stuck`)?`floor`:`none`),r.light(+!!a(`light`)),this.town.indoor(r.lit)}syncRain(){let e=this.store.data.story,t=e.chapter===7,n=k.find(e=>e.chapter===7).steps,r=this.town,i=Q.rain,a=r=>t&&e.step>=n.length-[...n].reverse().findIndex(r),o=e=>a(t=>t.type===`event`&&t.event===e),s=this.lastPast(`bloom`),c=e.chapter===8&&!s;this.lost=o(`storm`)||e.chapter===8&&!this.lastPast(`call`),this.lost&&(this.dog.shown=!1);let l=n.findIndex(e=>e.type===`name`),u=t?n.slice(0,e.step).filter(e=>e.type===`lamp`).length:0,d=t?o(`dark`)?.3+.7*u/12:.6:1;r.rain.show(t,a(e=>e.type===`talk`&&e.npc===`linh`),o(`chain`)),r.rain.brolly.visible=t&&e.step<=l,r.thing(`umbrella`).locked=!(t&&e.step===l),r.rain.set(u),r.dim(d),r.wet(t),t&&(r.npcs.forEach(e=>{e.id.startsWith(`seller_`)&&(e.shown=!1)}),r.mood(d,d),this.area===r&&r.storm(u/12)),this.floorBow(t&&e.step===1&&this.area instanceof a5);let f=t&&e.step>l&&this.area===r;f!==!!this.brolly?.parent&&(this.brolly?.removeFromParent(),this.brolly=null,f&&(this.brolly=X(this.me.body.b,.3,.92,.3),this.brolly.rotation.set(-.16,0,.1),x5(this.brolly,`#ffcf4a`))),this.me.hold=f,this.helpers=[];for(let e of[`hoa`,`bo`,`linh`]){let n=r.npcs.find(t=>t.id===e),o=a(t=>t.type===`talk`&&t.npc===e),[s,l]=i[e],u=this.handLamps.get(n);if((o||c)&&u?.parent!==n.body.b&&(u?.removeFromParent(),this.handLamps.set(n,S5(n.body.b))),!o&&!c&&u&&(u.removeFromParent(),this.handLamps.delete(n)),n.follow=o,o){let e=this.helpers.push(n)-1;this.dist(n.x,n.z)>7&&n.place(this.me.pos.x+[-1.1,1.1,0][e],this.me.pos.z+[.6,.6,1.2][e],Math.PI)}else t&&(n.x!==s||n.z!==l)&&n.place(s,l,e===`bo`?-Math.PI/2:e===`linh`?1.2:.4)}}lost=!1;brolly=null;handLamps=new Map;helpers=[];lastPast(e){let t=this.store.data.story;return t.chapter>8||t.chapter===8&&t.step>k.find(e=>e.chapter===8).steps.findIndex(t=>t.type===`event`&&t.event===e)}syncLast(){let e=this.store.data.story,t=e.chapter===8,n=e=>this.lastPast(e),r=this.town,i=Q.last,a=this.area===r,o=this.dog,s=r.npcs.find(e=>e.id===`sender`),c=Q.npcs.find(e=>e.id===`sender`);s.shown=e.chapter>=8,r.npcs.forEach(e=>e.plain=!1);let l=n(`call`),u=n(`turn`),d=n(`bloom`),f=n(`home`);if(s.body.b.visible=!0,s.low=t&&!u,this.scarf(s,!t||d?`neck`:u?`arms`:`off`),s.follow=t&&d&&!f,s.follow)this.helpers=[s],this.dist(s.x,s.z)>7&&s.place(this.me.pos.x-1.1,this.me.pos.z+.4,Math.PI);else if(t){let[e,t,n]=f?i.door.sender:[...i.seat,u?Math.PI/2:-Math.PI/2];(s.x!==e||s.z!==t)&&s.place(e,t,n),u||(s.face=null)}else(s.x!==c.x||s.z!==c.z)&&s.place(c.x,c.z,c.ry);if(o.wrap(t&&!l),o.hold=t&&!l?-Math.PI/2:null,o.lit(t&&!n(`christen`)?.86:1),e.chapter>=8&&(t&&!n(`christen`)?o.coat(5):o.coat(8),o.body.bow.visible=n(`christen`)),o.label(n(`christen`)?this.store.data.dogName:null),!t)return;l||(o.shown=a,a&&(o.place(i.lap[0],i.lap[1]),o.heading=-Math.PI/2,o.stay(i.lap[0],i.lap[1])));let p=d?i.door:i.trail,m=!d;for(let e of[`hoa`,`bo`,`linh`]){let t=r.npcs.find(t=>t.id===e),[n,i,a]=p[e];(t.x!==n||t.z!==i)&&t.place(n,i,a),t.plain=m}r.npcs.forEach(e=>{e.id.startsWith(`seller_`)&&(e.shown=n(`finale`))}),r.rain.show(!0,!1,!d),r.rain.morning(!0,!l,d&&!n(`finale`)),r.rain.set(d?0:12,!0),d||(r.mood(.3,.3),r.dim(.3)),a&&r.dawn(+!!d)}scarfOn=`neck`;scarfMesh=null;scarf(e,t){e.hug=t===`arms`,this.scarfOn!==t&&(this.scarfOn=t,e.wear(t===`neck`?eb.sender:{...eb.sender,scarf:void 0}),this.scarfMesh=null,t===`arms`&&(this.scarfMesh=X(e.body.b,0,.52,.34),Y(this.scarfMesh,``,[[J(.46,.13,.26,.06),`#d8343f`,[0,0,0]],[J(.42,.1,.24,.05),`#e4515a`,[.01,.1,0]],[J(.15,.4,.05,.03),`#d8343f`,[-.14,-.2,.12],[-.08,0,.05]],[J(.15,.05,.055,.02),`#f0a0a4`,[-.15,-.36,.135],[-.08,0,.05]]])))}bowMesh=null;floorBow(e){this.bowMesh?.removeFromParent(),this.bowMesh?.geometry.dispose(),this.bowMesh=null,e&&(this.bowMesh=Y(this.scene,`bow`,o4([0,0,0],1.25),[-.35,.16,2.35],3),this.bowMesh.rotation.set(-1.15,0,.35))}lead(){let e=this.view.cam.position;if(this.helpers.forEach(t=>t.body.b.visible=Math.hypot(e.x-t.x,e.z-t.z)>2),this.area!==this.town||!this.helpers.length||this.staged||this.view.locked)return;let t=this.me.pos,n=this.view.cam,r=Math.atan2(n.position.x-t.x,n.position.z-t.z),i=n.aspect<1?1.15:1.6;this.helpers.forEach((e,n)=>{let[a,o]=[[1,.2],[-1,.2],[1.5,1.7]][n],s=(e,n)=>[t.x+Math.cos(r)*a*i*e-Math.sin(r)*n,t.z-Math.sin(r)*a*i*e-Math.cos(r)*n],c=[s(1,o),s(.8,o+1),s(1,-.8),s(-1,1.4)].find(e=>this.town.free(...e,.3))??s(.7,.4);Math.hypot(e.x-c[0],e.z-c[1])>(e.goTo?.12:.9)&&(e.goTo=c)})}staged=!1;rainWords(){let e=this.store.data;if(e.rain.length<12){let t=e.story.colored.filter(e=>e!==`fountain`).map(e=>e===`shoe_left`?`shoe`:e).filter(e=>m.has(e)),n=[..._b(this.store.now,t,f,e=>b(s(e),this.store.lang).length),...m.keys()].filter(e=>e!==`umbrella`);e.rain=[...new Set(n)].slice(0,12),this.store.save()}return e.rain}stored(){return cx.filter(e=>!this.store.data.room.some(t=>t.item===e))}dressed=new WeakMap;dressLinh(e,t,n,r=!1){let i=`${t.filter(e=>/^(lip|ear)_/.test(e))}|${n}|${r}`;this.dressed.get(e)!==i&&(this.dressed.set(e,i),e.wear(ab(t,{book:n,sing:r})))}waiting=!1;schoolShut=!1;holdBasket(e){this.basket?.removeFromParent(),this.basket?.traverse(e=>e instanceof tu&&e.geometry.dispose()),this.basket=null,e&&(this.basket=X(this.me.body.a1,-.12,-.6,.06),function(e,t){Y(e,``,[[g2([[.02,0],[.15,.01],[.21,.18],[.19,.18],[.13,.03],[.02,.03]],20),`#d9a05c`],[K(.2,.02,24),`#b97f42`,[0,.18,0],[Math.PI/2,0,0]],[K(.19,.016,20,Math.PI),`#b97f42`,[0,.17,0]]]),t.forEach((t,n)=>t3(e,t,[[-.08,.08,0][n],.08,[.03,.02,-.09][n]],.62))}(this.basket,e))}branch(){return[Q.catTree[0]+1.6,2.33,Q.catTree[1]+.95]}byFish(){return[-5.1,.2,-18.2]}carry(e){this.carried?.removeFromParent(),this.carried=null,e&&(this.carried=X(this.me.body.a2,.1,-.42,.06),v4(this.carried,[0,0,0]))}mood(e=!1){let{colored:t,chapter:n,step:r}=this.store.data.story,i=t.includes(`fountain`),a=n>5||n===5&&k[4].steps.slice(0,r).some(e=>e.type===`event`&&e.event===`show`);this.town.mood(+!!i,a?1:i?.75:0,e),this.town.sky(+!!i,+!!i,e),this.town.spread(n<7?t:[],e)}get fresh(){let e=this.store.data.story;return e.chapter===1&&e.step===0&&!e.colored.length}replay(){this.store.data.story={chapter:1,step:0,colored:[]},this.store.data.room=[],this.store.data.rain=[],this.store.data.dogName=null;let e=this.store.data.player;e.outfit=e.outfit.filter(e=>!/^(lip|ear)_/.test(e)),this.store.replace(this.store.data)}addCoins(e){this.store.data.player.coins+=e}async play(){for(this.town.dress(this.store.lang),this.drawLangs(),this.hud();;){let e=this.chapter,t=this.store.data.story;if(!e)break;let n=e.steps[t.step];if(n)await this.run(n,n.area??`town`),t.step++,this.sync();else{let e=t.chapter++;t.step=0,this.addCoins(s7.chapter),this.store.save(),this.dog.coat(t.chapter),this.dog.jump(),this.lock(!0),this.sync(),await n8(this.store,e)}this.store.save()}this.lock(!1),this.setGoal(`goalFree`,null,()=>this.store.data.dogName??E(`dogPlain`))}async run(e,t){switch(e.type){case`say`:await this.reach(t,()=>{},()=>!0),this.setGoal(`goalStory`,null),e.lines[0]===`c1_01`&&this.fresh&&await this.openingScene(),e.lines[0]===`c5_08`&&this.noteView(!0),e.lines[0]===`c7_07`&&this.benchView(!0),e.lines[0]===`c8_07`&&this.doorView(!0),e.lines[0]===`c8_02`&&(this.meet(),this.dog.place(Q.last.seat[0]+1.5,Q.last.seat[1]-.9),this.faceSender(!1)),await this.talk(e.lines,!1,e.lines[0]===`c8_02`),this.view.focus=null,this.store.data.story.chapter===1&&this.store.data.story.step===0&&await this.dogNote();return;case`name`:return this.store.data.story.colored.includes(e.object)?void 0:this.reach(t,()=>{let t=this.area.things.find(t=>t.id===e.object);this.setGoal(`goalName`,()=>({x:t.x,y:Math.min(t.h,2.5),z:t.z}),()=>b(s(t.word),l8(this.store.lang)))},()=>this.store.data.story.colored.includes(e.object));case`talk`:{let n=()=>this.area.npcs.find(t=>t.id===e.npc);return await this.reach(t,()=>this.setGoal(e.goal??`goalTalk`,()=>({x:n().x,y:n().h+.35,z:n().z}),()=>E(e.npc)),()=>this.dist(n().x,n().z)<2.1),this.talk(e.lines)}case`event`:if(e.event===`signs`){let e=this.town.doors.find(e=>e.to===`school`);await this.reach(t,()=>this.setGoal(`goalSigns`,()=>({x:e.x,y:1.6,z:e.z})),()=>this.dist(e.x,e.z)<2)}else if(e.event===`found`||e.event===`home`){let[n,r]=e.event===`found`?Q.last.seat:Q.last.home;this.view.focus=null,await this.reach(t,()=>this.setGoal(e.event===`found`?`goalPrints`:`goalHome`,()=>({x:n,y:1.7,z:r})),()=>this.dist(n,r)<(e.event===`found`?4.4:2.2))}else await this.reach(t,()=>{},()=>!0);return this.setGoal(`goalStory`,null),{sender:()=>this.senderScene(),chase:()=>this.chaseScene(),cat_down:()=>this.catDownScene(),try_big:()=>this.bigShirtScene(),cook:()=>this.cookScene(),corner:()=>this.cornerScene(),clock:()=>this.clockScene(),signs:()=>this.signScene(),lesson:()=>this.lessonScene(),window:()=>this.windowScene(),reunite:()=>this.reuniteScene(),ahead:()=>this.aheadScene(),lips:()=>this.lipScene(),ears:()=>this.earScene(),dogbow:()=>this.bowScene(),show:()=>this.showScene(),light:()=>this.lightScene(),stuck:()=>this.stuckScene(),photo:()=>this.photoScene(),storm:()=>this.stormScene(),dark:()=>this.darkScene(),chain:()=>this.chainScene(),dawn:()=>this.dawnScene(),found:()=>this.foundScene(),call:()=>this.callScene(),turn:()=>this.turnScene(),christen:()=>this.nameScene(),bloom:()=>this.bloomScene(),home:()=>this.homeScene(),finale:()=>this.finaleScene()}[e.event]();case`speak`:{let n=e.dog,r=e.near;if(n)await this.reach(t,()=>{this.dog.stay(...n),this.setGoal(e.goal,()=>({x:this.dog.pos.x,y:1.75,z:this.dog.pos.z}))},()=>this.dist(...n)<5&&Math.hypot(this.dog.pos.x-n[0],this.dog.pos.z-n[1])<.5);else if(r){await this.reach(t,()=>this.setGoal(e.goal,()=>({x:r[0],y:1.6,z:r[1]})),()=>this.dist(...r)<(e.face?1.6:2.6));let[n,i]=e.face??[this.cat.pos.x,this.cat.pos.z];this.me.heading=Math.atan2(n-this.me.pos.x,i-this.me.pos.z)}else await this.reach(t,()=>{},()=>!0);await this.talk([e.line],e.known,!!e.face),n&&(this.dog.come(),this.lock(!0),await this.until(()=>this.dog.mode===`follow`),await $(700));return}case`buy`:{let n=this.town.thing(e.stall)??{x:0,z:0,r:0,h:0};return await this.reach(t,()=>{Object.assign(n,this.area.things.find(t=>t.id===e.stall)),this.setGoal(t===`town`?`goalBuy`:`goalBuyHere`,()=>({x:n.x,y:n.h,z:n.z}),()=>b(s(e.stall),l8(this.store.lang)))},()=>this.dist(n.x,n.z)<n.r+1.5),this.buyScene(e)}case`lamp`:{let[n,r]=h5[e.n];return await this.reach(t,()=>this.setGoal(`goalLamp`,()=>({x:n,y:2.05,z:r})),()=>this.dist(n,r)<1.7),this.lampScene(e.n)}case`place`:return await this.reach(t,()=>{},()=>!0),this.placeScene(e.item);case`follow`:{let n=Q.trails[e.trail];return this.reach(t,()=>{this.dog.lead(n),this.setGoal(`goalFollow`,()=>({x:this.dog.pos.x,y:1.75,z:this.dog.pos.z}))},()=>this.dog.arrived&&this.dist(this.dog.pos.x,this.dog.pos.z)<4)}case`choose`:return await this.reach(t,()=>{},()=>!0),this.shirtScene()}}async reach(e,t,n){for(;;){for(;this.area.id!==e;){let t=this.area.id;this.lock(!1);let n=this.area.doors.find(t=>t.to===e)??this.area.doors[0];this.setGoal(n.to===`town`?`goalLeave`:`goalEnter`,()=>({x:n.x,y:1.6,z:n.z}),()=>n.to===`town`?``:E(n.to).replace(/^[TQP](?=iệm|uán|hòng)/,e=>e.toLowerCase())),await this.until(()=>this.area.id!==t&&!this.busy)}if(t(),n()||(this.lock(!1),await this.until(()=>!this.busy&&(this.area.id!==e||n())),this.area.id===e))return}}greeted=!1;async enter(e){this.busy=!0,this.lock(!0),this.hideBubble(),this.near=null,ne(),P(`fade`).classList.add(`on`),await $(280);let t=this.area;t===this.town?this.town.root.visible=!1:t.dispose(),this.area=this.view.area=e===`town`?this.town:new{shop_hoa:p5,shop_son:f5,cafe_bo:sx,school:u5,shop_home:o5,room:a5}[e](this.scene,this.still),this.area.root.visible=!0,this.area instanceof ix&&this.area.cabinet?.label(this.store.lang),this.store.data.story.colored.forEach(e=>this.area.color(e,!0));let n=e===`town`,r=n&&this.town.doors.find(e=>e.to===t.id),i=r&&r.x>0?-1:1,a=r&&r.out,[o,s]=a?[r.x+a[0],r.z+a[1]]:r?[r.x+1.4*i,r.z]:this.area.entry;this.me.pos.set(o,0,s),this.me.heading=n&&!a?Math.PI/2*i:Math.PI,this.dog.place(o+(n?.6*i:1),s+(n?1:.5)),this.view.cut(r&&r.yaw||0),this.sync(),this.hud();let c=this.store.data.story,l=e===`shop_hoa`&&c.chapter===2&&c.step===0&&!this.greeted,u=this.view.cam.aspect<1;if(l&&this.area instanceof p5){let e=this.area.cabinet;this.view.focus={x:e.x+1.3,y:e.h/2+.1,z:e.z+.3,dist:u?5.6:4.6,yaw:0,pitch:.05}}await $(120),P(`fade`).classList.remove(`on`),l&&(this.greeted=!0,await this.shopIntro()),this.busy=!1,this.lock(!1)}until(e){return new Promise(t=>this.checks.push({test:e,done:t}))}dist(e,t){return Math.hypot(this.me.pos.x-e,this.me.pos.z-t)}setGoal(e,t,n){this.objective={key:e,name:n},this.target=t,this.hud()}lock(e){this.view.locked=e,e&&(this.view.stop(),this.panels.close()),this.hud()}async talk(e,t=!1,n=!1){this.busy=!0,this.hideBubble(),this.lock(!0);for(let r of e){let e=c(r),i=this.npcFor(e.speaker)??this.nearest(e=>this.dist(e.x,e.z)<3);i&&!n&&(this.me.heading=Math.atan2(i.x-this.me.pos.x,i.z-this.me.pos.z)),e.mode===`speak`&&await this.speakLine(e,t),await this.sayLine(e)}this.busy=!1}nearest(e){return this.area.npcs.filter(t=>t.shown&&!t.follow&&e(t)).sort((e,t)=>this.dist(e.x,e.z)-this.dist(t.x,t.z))[0]}npcFor(e){return this.area.npcs.find(t=>t.id===e)??this.nearest(t=>t.id.startsWith(`${e}_`))}async speakLine(e,t){let n=this.store.lang,r=l8(n),i=this.store.data.player.name,a=e=>n===`zh`?d8({...e,zh:e.py},`zh`,i):void 0,s=e=>d8(e,n,i),c=d8(e,r,i);await s8({learn:n,meaning:{text:E(`sayTo`,{m:c}),lang:r},model:{text:s(e),read:a(e)},question:E(e.id===`c8_01`?`callAlone`:`whatSay`),choices:[e,...o(e.id,n)].map(t=>({text:s(t),read:a(t),meaning:d8(t,r,i),right:t===e})),wants:[s(e),...e[n].includes(`{ten}`)?[e[n].replace(`{ten}`,``)]:[],...e.accept?.[n]??[]],silly:e=>E(this.lost?`sillyRain`:`sillySay`,{chosen:e.meaning}),known:t,store:this.store,canClose:!1,bare:e.id===`c8_01`,explain:this.explain(e)[0]})}sayLine(e){return new Promise(t=>{let n=e.speaker===`letter`,r=this.npcFor(e.speaker);this.bubble(e,()=>r?{x:r.x,y:r.h,z:r.z}:{x:this.me.pos.x,y:1.85,z:this.me.pos.z},n,()=>{this.hideBubble(),t()})})}dogNote(){return this.busy=!0,this.lock(!0),new Promise(e=>{let t=P(`bubble`),n=O(`div`,``,`row`);n.append(N(E(`next`),()=>{this.hideBubble(),this.busy=!1,e()},`big`)),t.replaceChildren(O(`p`,E(`dogNote`)),n),t.className=`card note`,t.style.transform=``,t.hidden=!1,this.bubbleAt=null})}bubble(e,t,n,r){let i=this.store.lang,a=l8(i),o=this.store.data.player.name,s=P(`bubble`),c=n?`letter`:e.speaker===`player`?`me`:e.speaker,l=d8(e,i,o),u=O(`div`,``,`row`);u.append(T(l,i),...this.explain(e)),r&&u.append(N(E(`next`),r,`big`)),s.replaceChildren(O(`b`,E(c)),O(`p`,l,``,i),...i===`zh`?[O(`small`,d8({...e,zh:e.py},`zh`,o))]:[],O(`small`,d8(e,a,o),``,a),u,Object.assign(O(`p`,``,`vmsg`),{ariaLive:`polite`})),s.className=n?`card letter`:`card`,s.style.transform=``,s.hidden=!1,this.bubbleAt=n?null:t,r&&(j(l,i),u.querySelector(`.big`).focus({preventScroll:!0}))}explain(e){let t=function(e,t,n){return S()===`vi`?re(M.info,E(`explain`),()=>void i8(e,t,n)):null}(e,this.store.lang,e=>e.replace(`{ten}`,this.store.data.player.name).replace(`{cun}`,u8.name));return t?[t]:[]}hideBubble(){P(`bubble`).hidden=!0,this.bubbleAt=null}async senderScene(){this.busy=!0,this.lock(!0),this.setGoal(`goalStory`,null);let[e,t]=Q.sender.from,n=this.sender;n.pos.set(e,0,t),n.heading=Math.PI/2,n.body.g.visible=!0;let r=this.dog,i=r.pos,a=Math.atan2(e-i.x,t-i.z),o=Math.atan2(this.me.pos.x-i.x,this.me.pos.z-i.z),s=Math.cos(a+.6-o)<Math.cos(a-.6-o)?a+.6:a-.6;this.view.focus={x:i.x,y:.75,z:i.z,dist:this.view.cam.aspect<1?3.8:3.4,yaw:s,pitch:.14},await $(1100),p(),this.caption(`perk`),r.hear=[e,t],r.jump(),await $(2200),this.view.focus={x:e+.5,y:1.1,z:t,dist:6,yaw:-1.35},this.view.cut(this.view.yaw),this.caption(`someone`),await $(1500),this.senderGo=!0,await this.until(()=>!this.senderGo),n.body.g.visible=!1,r.hear=null,this.caption(null),this.view.focus=null,this.busy=!1}caption(e,t={}){P(`caption`).textContent=e?E(e,t):``,P(`caption`).hidden=!e}animate(e){return this.script=e,this.until(()=>this.script===null)}async fade(e){P(`fade`).classList.toggle(`on`,e),await $(280)}async chaseScene(){this.busy=!0,this.lock(!0),await this.fade(!0);let e=this.cat,t=Math.PI*3.5,n=Math.PI/2,r=(e,t)=>e.set(Math.cos(t)*4.3,0,Math.sin(t)*4.3),i=e=>Math.atan2(-Math.sin(e),Math.cos(e));e.shown=e.shoe.visible=e.running=this.chasing=!0,r(this.me.pos,n-.75),r(this.dog.pos,n-1.45),this.dog.mode=`run`;let a=this.view.cam.aspect<1;this.view.focus={x:0,y:.6,z:0,dist:a?14:11,yaw:a?0:.35},this.view.cut(this.view.yaw),this.caption(`capCat`);let o=this.animate(a=>{n=Math.min(t,n+a*1.1627906976744187),r(e.pos,n),e.body.g.rotation.y=i(n),r(this.me.pos,n-.75),this.me.heading=i(n-.75);let o=n-1.35;return this.dog.runTo=[Math.cos(o)*4.3,Math.sin(o)*4.3],n>=t});await this.fade(!1),await o,this.dog.mode=`follow`,this.chasing=!1,this.town.openGate(!0),this.town.shade(!0),this.caption(`capPark`);let s=[[0,-9],[0,-15.5],[Q.catTree[0]+1.6,Q.catTree[1]+1.8]],c=this.view.focus={x:0,y:1.4,z:-9,dist:a?9:8,yaw:.25};await this.animate(t=>{let[n,r]=s[0],i=n-e.pos.x,a=r-e.pos.z,o=Math.hypot(i,a),l=Math.min(1,6.5*t/(o||1));return e.pos.x+=i*l,e.pos.z+=a*l,e.body.g.rotation.y=Math.atan2(i,a),c.x=e.pos.x*.8,c.z=e.pos.z,o<.2&&s.shift(),!s.length}),await this.hop(this.branch()),e.running=!1,await $(1400),this.caption(null),this.view.focus=null,this.view.yaw=0,this.town.shade(!1),this.busy=!1}hop(e){let t=this.cat,n=t.pos.clone(),r=new B(...e),i=0;return this.animate(e=>(i=Math.min(1,i+e*1.6),t.pos.lerpVectors(n,r,i),t.pos.y+=Math.sin(i*Math.PI)*.9,i>=1))}async catDownScene(){this.busy=!0,this.lock(!0);let e=this.cat;await this.fade(!0),this.me.pos.set(-2.6,0,-19.6),this.me.heading=-.9,this.dog.place(-1.6,-18.9),this.view.focus={x:-5.2,y:1.3,z:-19.4,dist:this.view.cam.aspect<1?7.5:6,yaw:.3},this.view.cut(this.view.yaw),await this.fade(!1),await $(500),await this.hop(this.byFish()),e.body.g.rotation.y=1.4,e.shoe.visible=!1,this.carry(!0),this.caption(`capDown`),await $(2200),this.caption(null),this.view.focus=null,this.busy=!1}async buyScene(e){let t=e.price;await this.talk([e.line,...e.reply],e.known);let n=e.bargain,r=!1;if(n&&(r=await v8({title:E(`bargainTitle`),items:[{text:E(`bargainAsk`)},{text:E(`bargainPay`,{n:e.price})}]})===0)&&(await this.talk([n.line,...n.reply]),t=n.price),this.pay(t),await this.talk([`c3_09`]),this.busy=!0,e.area===`shop_home`){this.caption(`capStored`,{n:t,m:b(s(e.stall),l8(this.store.lang)).replace(/^./,e=>e.toUpperCase())}),await $(2600),e.stall===`dog_bed`&&(this.caption(`capAllBought`),await $(1800)),this.caption(null),this.busy=!1;return}let i=this.chapter.steps.slice(0,this.store.data.story.step+1);if(this.holdBasket(i.flatMap(e=>e.type===`buy`?[e.stall]:[])),this.caption(`capPaid`,{n:t}),await $(1300),n){let e=this.dog.pos;this.view.focus={x:e.x,y:.7,z:e.z,dist:4.2,yaw:Math.atan2(this.view.cam.position.x-e.x,this.view.cam.position.z-e.z)};let t=r?t3(this.scene,`bread`,[e.x+Math.sin(this.dog.heading)*.75,0,e.z+Math.cos(this.dog.heading)*.75]):null;r&&(this.pay(n.price),this.dog.jump()),this.caption(r?`capBread`:`capNoBread`),await $(2600),t?.removeFromParent(),t?.geometry.dispose(),this.view.focus=null}this.caption(null),this.busy=!1}pay(e){let t=this.store.data.player;t.coins=Math.max(0,t.coins-e),this.hud()}async cookScene(){this.busy=!0,this.lock(!0),this.hideBubble();let e=this.area,t=this.store.lang,n=l8(t),r=this.view.cam.aspect<1,i=[`onion`,`carrot`,`salt`];await this.fade(!0),this.me.pos.set(-.15,0,-1.05),this.me.heading=Math.atan2(ax[0]+.15,ax[2]+1.05),this.dog.place(2.1,-.7),this.view.focus={x:.7,y:1.15,z:-1.9,dist:r?5.2:4.6,yaw:.3},this.view.cut(0),this.holdBasket(i),await this.fade(!1);let a=y(i);for(let[e,r]of[`c3_12`,`c3_13`,`c3_14`].entries()){let o=c(r),l=i[e],u=a.filter(t=>i.indexOf(t)>=e||e===2);await v8({title:E(`cookTitle`),heard:{text:d8(o,t,``),read:t===`zh`?o.py:void 0,learn:t},items:u.map(e=>({text:b(s(e),n)})),wrong:e=>u[e]===l?null:E(`cookWrong`,{m:b(s(u[e]),n)})}),this.holdBasket(i.slice(e+1)),await this.toss(l)}e.cooked(!0),D(),await $(700);let o=this.dog.pos,l=t3(this.scene,`bowl`,[o.x-.1,0,o.z+.8]);this.view.focus={x:o.x,y:.7,z:o.z+.2,dist:r?4.6:3.8,yaw:.35},this.dog.heading=0,this.caption(`capTaste`),await $(1900),this.dog.jump(),this.caption(`capWag`),await $(2300),l.removeFromParent(),l.geometry.dispose(),this.caption(null),this.view.focus=null,this.busy=!1}async toss(e){let t=new B(this.me.pos.x-.15,.9,this.me.pos.z),n=new B(ax[0],ax[1]+.4,ax[2]),r=t3(this.scene,e,[t.x,t.y,t.z],1.1),i=0;await this.animate(e=>(i=Math.min(1,i+e*1.5),r.position.lerpVectors(t,n,i),r.position.y+=Math.sin(i*Math.PI)*.9,r.rotation.x=i*5,i>=1)),r.removeFromParent(),r.geometry.dispose(),g()}cornerView(){this.view.focus={x:ox[0]+.05,y:.9,z:ox[1]+.1,dist:this.view.cam.aspect<1?2.3:1.9,yaw:.3,pitch:.62}}async cornerScene(){this.busy=!0,this.lock(!0),this.hideBubble(),this.cornerView(),this.dog.place(-.6,1.6),this.caption(`capCorner`),await $(3e3),this.caption(null),this.busy=!1}async clockScene(){this.busy=!0,this.lock(!0);let e=this.town.thing(`clock`),t=this.view.cam.aspect<1;this.view.focus={x:e.x,y:2.1,z:e.z,dist:t?6:5,yaw:-.2},ne(),this.caption(`capClock`),await $(1200),ne(),await $(1900),this.caption(null),this.view.focus=null,this.busy=!1}async signScene(){this.busy=!0,this.lock(!0),this.hideBubble();let e=this.store.lang,t=y([{pt:`Sala de aula`,zh:`教室`,py:`jiàoshì`,right:!0},{pt:`Biblioteca`,zh:`图书馆`,py:`túshūguǎn`,name:`libraryVi`},{pt:`Cantina`,zh:`食堂`,py:`shítáng`,name:`canteenVi`}]);await v8({title:E(`signsTitle`),items:t.map(t=>({text:t[e],read:e===`zh`?t.py:void 0,learn:e})),wrong:n=>(j(t[n][e],e),t[n].right?null:E(`signWrong`,{m:E(t[n].name)}))}),await this.enter(`school`)}async lessonScene(){this.busy=!0,this.lock(!0),this.hideBubble();let e=this.view.cam.aspect<1,t=this.area;await this.fade(!0),this.me.pos.set(s5[0],0,s5[1]),this.me.heading=Math.PI,this.me.seated=!0,this.view.focus={x:3.7,y:1.05,z:.2,dist:e?4.6:3.8,yaw:2.75,pitch:.22},this.view.cut(0),await this.fade(!1),this.caption(`capForgot`),await $(2800),this.caption(null),await this.talk([`c4_06`],!1,!0),this.busy=!0,t.lend(!0),D(),this.view.focus={x:s5[0]-.1,y:.8,z:s5[1]-.8,dist:e?3:2.5,yaw:2.9,pitch:.6},this.caption(`capBox`),await $(3e3),this.caption(null),await this.fade(!0),this.me.seated=!1,this.me.pos.set(3.65,0,1.75),this.me.heading=Math.PI,this.view.focus=null,this.view.cut(0),await this.fade(!1),this.busy=!1}async windowScene(){this.busy=!0,this.lock(!0),this.hideBubble();let[e,t]=Q.school.dog,n=this.sender,r=this.area;await this.fade(!0),r.root.visible=this.me.body.g.visible=!1,this.town.root.visible=this.dog.shown=n.body.g.visible=!0,this.town.schoolGate.visible=!1,this.town.shade(!0),this.dog.pos.set(e,0,t),this.dog.heading=-Math.PI/2;let i=this.me.pos.clone();this.me.pos.set(e+.1,0,t+1.15),n.pos.set(e+.1,0,t+1.15),n.heading=2.3;let a=t3(this.scene,`water`,[e-.25,this.town.floor(e,t),t+.62]);this.view.focus={x:e+.3,y:.7,z:t+.6,dist:5.4,yaw:-Math.PI/2,pitch:.66},this.view.cut(0),P(`pane`).hidden=!1,await this.fade(!1),this.caption(`capYard`),await $(2600),this.dog.jump(),await $(900),this.caption(`capWave`),n.body.a2.rotation.z=2.5;let o=0;await this.animate(e=>(o+=e,n.heading+=(Math.PI/2-n.heading)*Math.min(1,e*6),n.pos.x+=e*1.1,n.body.a2.rotation.z=2.5+Math.sin(o*9)*.35,n.animate(e,o,!0),o>3)),await this.fade(!0),n.body.a2.rotation.z=0,n.body.g.visible=this.town.root.visible=this.dog.shown=!1,this.town.schoolGate.visible=!0,a.removeFromParent(),a.geometry.dispose(),P(`pane`).hidden=!0,this.me.pos.copy(i),r.root.visible=this.me.body.g.visible=!0,this.town.shade(!1),this.view.focus=null,this.view.cut(0),this.caption(null),await this.fade(!1),this.busy=!1}async reuniteScene(){this.busy=!0,this.lock(!0),this.hideBubble();let e=this.dog,[t,n]=Q.school.dog,r=this.view.cam.aspect<1;await this.fade(!0),this.me.pos.set(-16.5,0,-25),this.me.heading=Math.PI/2,e.pos.set(t,0,n),this.view.focus={x:t,y:.75,z:n,dist:r?4:3.4,yaw:-.75,pitch:.2},this.view.cut(0),await this.fade(!1),this.caption(`capStill`),await $(2800),p(),this.view.focus={x:-14.2,y:.8,z:-24.8,dist:r?6.2:5.8,yaw:1.4,pitch:.24},await $(900),this.caption(`capRoll`),e.leaf.visible=!1,e.mode=`run`,e.runTo=[-15.6,-24.9];let i=0;await this.animate(t=>(i+=t,e.tumble=Math.max(0,Math.min(1,(i-.2)/.85)),i>1.1)),e.tumble=0,e.mode=`follow`,e.jump(),await $(1700),this.caption(null),this.view.focus=null,this.busy=!1}async aheadScene(){this.busy=!0,this.lock(!0),this.hideBubble();let e=this.town.npcs.find(e=>e.id===`linh`),t=this.view.cam.aspect<1,n=this.view.focus={x:e.x,y:1.2,z:e.z,dist:t?7:6,yaw:.5};await $(500),e.goTo=[Q.fest.ahead[0],Q.fest.ahead[1]],this.caption(`capAhead`),await this.animate(()=>(n.x=e.x,n.z=e.z,!e.goTo)),e.shown=!1,await $(900),this.caption(null),this.view.focus=null,this.busy=!1}faceLinh(){let e=this.area.linh,t=this.view.cam.aspect<1;return this.me.pos.set(d5[0]+1.15,0,d5[1]-.15),this.me.heading=-Math.PI/2+.35,this.dog.place(d5[0]-1.2,d5[1]+.2),e.face=.2,this.view.focus={x:d5[0],y:1.08,z:d5[1],dist:t?2.6:2.3,yaw:.2,pitch:.06},e}keep(e,t){let n=this.store.data.player;n.outfit=[...n.outfit.filter(t=>!t.startsWith(e)),e+t]}async lipScene(){this.busy=!0,this.lock(!0);let e=this.faceLinh(),t=this.store.data.player.outfit.filter(e=>!e.startsWith(`lip_`)),n=await _8(this.store.lang,E(`pickLip`),E(`tryOn`),rb,n=>this.dressLinh(e,[...t,`lip_${n}`],!1));this.keep(`lip_`,n),D(),await this.talk([`c5_05`],!1,!0),e.face=null,this.view.focus=null}async earScene(){this.busy=!0,this.lock(!0);let e=this.faceLinh(),t=this.store.data.player.outfit.filter(e=>!e.startsWith(`ear_`)),n=await _8(this.store.lang,E(`pickEar`),E(`tryEar`),ib,n=>this.dressLinh(e,[...t,`ear_${n}`],!1));this.keep(`ear_`,n),D(),await this.talk([n===`small`?`c5_03`:`c5_10`],!1,!0),e.face=null,this.view.focus=null}async bowScene(){await this.talk([`c3_04`,`c3_05`],!0),this.pay(10),await this.talk([`c3_09`]),this.busy=!0;let e=this.dog,t=this.me.pos,n=this.view.cam.aspect<1;await this.fade(!0),t.set(1.2,0,1.4),this.me.heading=-Math.PI/2,e.place(0,1.3),e.heading=0,e.body.bow.visible=!0,this.view.focus={x:0,y:.65,z:1.3,dist:n?3.6:3,yaw:.35,pitch:.14},this.view.cut(.35),await this.fade(!1),this.dog.jump(),this.caption(`capBow`,{n:10}),await $(2600),this.caption(`capDusk`),await $(2e3),this.caption(null),this.view.focus=null,this.busy=!1}async showScene(){this.busy=!0,this.lock(!0),this.hideBubble();let e=Q.fest,[t,n]=e.stage,r=e.deck,i=this.town,a=this.dog,o=this.view.cam.aspect<1,s=i.npcs.find(e=>e.id===`linh`),c=this.store.data.player.outfit,l={x:t,y:2,z:n+.9,dist:o?8.6:7.4,yaw:0,pitch:.13};await this.fade(!0),i.crowd(!0),this.me.pos.set(t-1,0,n+4.7),this.me.heading=Math.PI,a.place(t+.6,n+4.6),a.heading=Math.PI,s.shown=!0,s.place(t,n+.3,0,r),s.h=1.95+r,s.act=`shy`,this.dressLinh(s,c,!1),this.view.focus=l,this.view.cut(0),await this.fade(!1),this.caption(`capStage`),await $(2800),this.view.focus={...l,y:r+.95,z:n+.3,dist:o?3.6:3.2,pitch:.05},this.caption(`capFreeze`),await $(2800),this.view.focus={...l,y:1.6,dist:o?7:6.2},this.caption(`capDash`),await $(500);let u=[t+1.05,n+1];a.mode=`run`,a.runTo=u,await this.animate(()=>(a.pos.y=r*Math.max(0,Math.min(1,(n+3.4-a.pos.z)/1.1)),Math.hypot(a.pos.x-u[0],a.pos.z-u[1])<.12)),a.pos.y=r,a.stay(...u),await $(500),this.caption(null),await this.talk([`c5_06`],!1,!0),this.busy=!0,this.view.focus={x:u[0]-.2,y:r+.75,z:u[1],dist:o?4:3.4,yaw:-.1,pitch:.08},this.caption(`capYawn`),await $(1300);let d=0;await this.animate(e=>(d+=e/2.2,a.yawn=Math.max(0,Math.sin(Math.min(1,d)*Math.PI))**.6,d>=1)),a.yawn=0,this.view.focus={x:t+.35,y:r+.9,z:n+.5,dist:o?4.4:3.8,yaw:-.05,pitch:.06},s.act=`laugh`,this.caption(`capLaugh`),await $(2200),this.caption(null),await this.talk([`c5_07`],!1,!0),this.busy=!0,this.dressLinh(s,c,!1,!0),s.act=`sing`,D(),i.glow(!0),i.mood(1,1),this.view.focus={...l,y:2.3,dist:o?10:8.6},this.caption(`capLights`),wd();let f=this.notes(s);await $(4200);let p=this.sender,m=[t+1.45,n+6];p.pos.set(m[0],.2,m[1]),p.heading=Math.PI,p.body.g.visible=!0;let h=S2(1),g=S2(1),_=(e,t)=>e.traverse(e=>{e instanceof tu&&e.material===w2&&(e.material=t)});_(p.body.g,h),_(s.body.g,g),this.view.focus={x:t+1.1,y:1.2,z:n+5,dist:o?6:6.2,yaw:.06,pitch:.24},this.caption(`capScarf`),d=0,await this.animate(e=>{d+=e;let t=this.still?1:Math.min(1,d/1.6),n=t*t*(3-2*t),r=this.still?0:Math.sin(d*2.6);i.spot(m[0],m[1],n);let o=1/(1-r7*n);return h.color.setRGB(o*(1+.95*n),o*(1+.65*n),o*(1+.2*n)),g.color.setScalar(o),a.lit(o),p.animate(e,d,!1),p.body.b.rotation.z=r*.17,p.body.b.position.x=r*.08,p.body.hd.rotation.z=r*.12,p.body.a1.rotation.z=-.12+r*.12,p.body.a2.rotation.z=.12+r*.12,d>6}),await this.fade(!0),f(),i.spotOff(),p.wear(eb.sender),h.dispose(),g.dispose(),a.lit(1),p.body.g.visible=!1,i.crowd(!1),s.act=``,s.place(e.foot[0],e.foot[1],.9),s.h=1.95,this.dressLinh(s,c,!1),this.me.pos.set(t-2.4,.2,n+4.4),this.me.heading=2.6,a.place(t-3.3,n+4.9),i.letter(!0),this.noteView(!1),this.view.cut(0),await this.fade(!1),this.caption(`capGone`),await $(3200),this.caption(null),this.busy=!1}noteView(e){let[t,n]=Q.fest.stage;this.view.focus={x:t+.1,y:e?.68:1.3,z:n+1.85,dist:2.7,yaw:.1,pitch:.12}}notes(e){let t=X(this.scene),n=[...Array(7).keys()].map(e=>Y(t,``,[[W(.075,12,10),[`#ffd257`,`#f2607d`,`#8fdcec`][e%3],[0,0,0],[0,0,.4],[1.2,.85,.7]],[q(.022,.3,.022),`#fff6e8`,[.08,.15,0]],[q(.12,.05,.022),`#fff6e8`,[.13,.28,0],[0,0,-.4]]],[0,0,0],0,S2(1,{emissive:`#554433`}))),r=performance.now(),i=!0,a=()=>{if(!i)return;let t=(performance.now()-r)/1e3;n.forEach((r,i)=>{let a=(t*.32+i/n.length)%1,o=i*2.4+t*.4;r.position.set(e.x+Math.cos(o)*(.6+a),e.body.g.position.y+1+a*1.9,e.z+.3+Math.sin(o)*.4),r.rotation.z=Math.sin(t*2+i)*.3,r.scale.setScalar(Math.sin(a*Math.PI))}),requestAnimationFrame(a)};return a(),()=>{i=!1,t.removeFromParent(),n.forEach(e=>{e.geometry.dispose(),e.material.dispose()})}}faceCamera(){let e=this.me.pos.set(0,0,.6);this.dog.place(1.05,.5),this.me.heading=0,this.view.focus={x:e.x,y:.85,z:e.z,dist:3.4,yaw:.15}}async bigShirtScene(){this.busy=!0,this.lock(!0),this.carry(!1),this.me.wear({...ob(r6(this.store.data.player.outfit)),fit:d7}),this.faceCamera(),this.caption(`capBig`),await $(2200),this.caption(null),this.view.focus=null,this.busy=!1}async shirtScene(){this.busy=!0,this.lock(!0),this.faceCamera();let e=this.store.data.player,t=n6(e.outfit).filter(t=>!t.startsWith(`shirt_`)&&t!==`wear_${E3(e.outfit,`bottom`)}`),n=await function(e,t){return new Promise(n=>{let r=tb[1].id,i=nb[0].id,a=N(E(`wear`),()=>{g8(),n({color:r,size:i})},`big`);h8(te(E(`pickShirt`)),O(`p`,E(`size`),`mean`),m8(e,E(`size`),nb,()=>i,e=>{i=e,t(r,i)}),O(`p`,E(`color`),`mean`),m8(e,E(`color`),tb,()=>r,e=>{r=e,t(r,i)}),a),t(r,i)})}(this.store.lang,(e,n)=>this.me.wear(ob([`shirt_${e}_${n}`,...t])));e.outfit=[`shirt_${n.color}_${n.size}`,...t],this.me.wear(ob(e.outfit)),this.dog.jump(),await $(700),await this.pocketScene(),this.busy=!1}async pocketScene(){let e=ob(this.store.data.player.outfit),t=function(e,t,n){let r=X(e,.07,.645,.172*n),i=_2(t,`#7a4a3a`,.5);r.rotation.set(-.24,.36,0),Y(r,``,[[J(.125,.085,.022,.01),_2(t,`#7a4a3a`,.24),[0,-.035,.014]],[q(.125,.01,.026),i,[0,.005,.014]]],[0,0,0],2);let a=X(r,0,-.008,.012);Y(a,``,[[J(.13,.09,.006,.003),`#ee6f80`],[W(.0115,12,8),`#d8343f`,[0,.006,.006],[0,0,0],[1,1,.35]]],[0,0,0],0);let o=Y(a,``,[[q(.1144,.0774,.002),`#fffaf0`],...[.02,.005,-.01].map(e=>[q(.078,.004,.003),`#d9a7a0`,[0,e,0]])],[0,0,-.005],0),s=X(a,0,.045,.0035),c=new yf([new z(-.065,0),new z(.065,0),new z(0,-.0495)]);s.add(new tu(new tm(c),new pm({color:`#d9566a`,roughness:.8,side:2})));let l=new ul({map:E2(128,128,e=>{let t=e.createRadialGradient(64,64,4,64,64,64);t.addColorStop(0,`#fff3c400`),t.addColorStop(.22,`#fff3c420`),t.addColorStop(.42,`#fff3c4ee`),t.addColorStop(1,`#ffd98a00`),e.fillStyle=t,e.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1,fog:!1}),u=new tu(new em(.4,.32),l);return u.position.z=.03,u.renderOrder=2,a.add(u),{g:r,note:a,paper:o,flap:s,halo:l}}(this.me.body.b,e.top,e.fit??1),n=this.view.focus,r=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},i=t.note.position.clone();this.view.focus={...n,y:.74,dist:1.6},this.caption(`capLetter`),D();let a=0;await this.animate(e=>{a+=e;let n=r((a-2.6)/.9),o=r((a-3.4)/.5),s=r((a-3.8)/.6),c=+!this.still,l=r(a/.6)*.022;return t.note.position.set(i.x-.07*n,i.y+l+.07*n,i.z+.3*n),t.note.rotation.set(.2*n,-.3*n,Math.sin(a*5)*.05*(1-n)*c),t.note.scale.setScalar(1+n*.9),t.flap.rotation.x=-Math.PI*.95*o,t.paper.position.y=.055*s,t.halo.opacity=.62+Math.sin(a*3.6)*.22*c,a>5}),t.g.removeFromParent(),t.g.traverse(e=>{e instanceof tu&&e.geometry.dispose()}),t.halo.map?.dispose(),t.halo.dispose(),this.caption(null),this.view.focus=null}async drag(e,t){this.busy=!0,this.lock(!0),this.hideBubble();let n=this.area,r=this.view.cam.aspect<1,i=b(s(e),l8(this.store.lang)),a=this.store.data;await this.fade(!0),this.me.pos.set(0,0,2.3),this.me.heading=Math.PI,this.dog.place(-.2,3.1),this.view.focus={x:0,y:0,z:r?-1.4:1,dist:r?14.8:10.6,yaw:0,pitch:r?1.2:1.05},this.view.cut(0);let o=n.at(e)??n.hint(e);n.fits(o)||(o=this.freeSpot(n,o));let c=function(e){let t=O(`p`,``,`result`),n=N(E(`placeYes`),()=>c(`ok`),`big`),r=O(`div`,``,`place-row`);t.setAttribute(`role`,`status`);let i,a=new Promise(e=>i=e),o={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],KeyW:[0,-1],KeyS:[0,1],KeyA:[-1,0],KeyD:[1,0]},s=t=>{t.metaKey||t.ctrlKey||t.altKey||(o[t.code]?(t.preventDefault(),e.move(...o[t.code])):t.code===`KeyR`&&e.canTurn?e.turn():t.key===`Enter`&&!t.repeat&&!document.activeElement?.closest(`button`)&&(t.preventDefault(),n.click()))},c=e=>{removeEventListener(`keydown`,s),S8(),i(e)};return addEventListener(`keydown`,s),e.canTurn&&r.append(N(E(`turnIt`),e.turn)),e.canStore&&r.append(N(E(`storeIt`),()=>c(`store`))),x8(te(e.title),O(`p`,e.how,`how`),t,n,...r.childElementCount?[r]:[]),P(`ask`).classList.add(`placing`),a.then(()=>P(`ask`).classList.remove(`placing`)),n.focus({preventScroll:!0}),{done:a,state:(e,r)=>{n.disabled=!e,t.textContent=e?``:r}}}({title:E(`placeTitle`,{m:i}),how:E(`placeHow`)+(matchMedia(`(hover: hover)`).matches?` ${E(`placeKeys`)}`:``),canTurn:e!==`blanket`,canStore:t,move:(e,t)=>l({...o,x:o.x+e*.5,z:o.z+t*.5}),turn:()=>l({...o,ry:(o.ry+Math.PI/2)%(Math.PI*2)})}),l=t=>{o=n.snap(t),c.state(n.preview(o),E(e===`blanket`?`placeBed`:`placeNo`))};l(o),this.view.aim=(e,t)=>l({...o,x:e,z:t}),await this.fade(!1);let u=await c.done;return this.view.aim=null,n.dropped(),a.room=a.room.filter(t=>t.item!==e),u===`ok`&&a.room.push(o),this.store.save(),this.syncRoom(),g(),this.view.focus=null,u===`ok`}freeSpot(e,t){for(let n=.5;n<8;n+=.5)for(let r=0;r<16;r++){let i=e.snap({...t,x:t.x+Math.cos(r*Math.PI/8)*n,z:t.z+Math.sin(r*Math.PI/8)*n});if(e.fits(i))return i}return t}async placeScene(e){this.setGoal(`goalStory`,null),await this.drag(e,!1);let t=this.area,n=t.at(e),r=this.view.cam.aspect<1,i=e===`lamp`?{bed:`c6_02`,desk:`c6_12`,closet:`c6_13`,middle:`c6_14`}[t.where(e)]:e===`rug`?{desk:`c6_03`,bed:`c6_15`,closet:`c6_16`,middle:`c6_16`}[t.where(e)]:e===`blanket`?`c6_17`:`c6_18`;if(this.view.focus={x:n.x*.85,y:.8,z:n.z*.85,dist:r?6.4:5.6,yaw:n.x>0?-.75:.75,pitch:.42},this.me.heading=Math.atan2(n.x-this.me.pos.x,n.z-this.me.pos.z),await this.talk([i],!1,!0),this.busy=!0,e===`dog_bed`){let e=this.dog;this.caption(`capNest`),e.mode=`run`,e.runTo=[n.x,n.z],await this.animate(()=>Math.hypot(e.pos.x-n.x,e.pos.z-n.z)<.1),e.pos.y=.12,e.stay(n.x,n.z),e.jump(),await $(2800),this.caption(null),e.pos.y=0,e.mode=`follow`}this.view.focus=null,this.busy=!1}async lightScene(){this.busy=!0,this.lock(!0),this.hideBubble();let e=this.area,t=e.at(`lamp`),n=this.view.cam.aspect<1;this.view.focus={x:t.x*.8,y:1,z:t.z*.8,dist:n?6.4:5.4,yaw:t.x>0?.3:-.3,pitch:.26},await C8(E(`lightTitle`),E(`lightYes`)),g(),await $(250),D(),this.view.focus={x:0,y:.7,z:-.2,dist:n?11:8.4,yaw:.12,pitch:.42},this.caption(`capLit`),this.dog.jump();let r=0;await this.animate(t=>{r=Math.min(1,r+t/1.6);let n=r*r*(3-2*r);return e.light(n),this.town.indoor(n),r>=1}),await $(2200),this.caption(null),this.view.focus=null,this.busy=!1}async stuckScene(){this.busy=!0,this.lock(!0),this.hideBubble();let e=this.area,t=this.dog,n=this.view.cam.aspect<1,r=Tx.x-Tx.w,i=[r-.1,-3.35];await this.fade(!0),this.me.pos.set(r-.42,0,Tx.z+.72),this.me.heading=Math.PI/2+.5,t.place(i[0]-1.6,i[1]+.35),t.heading=Math.PI/2,this.view.focus={x:i[0]-.1,y:.75,z:i[1]+.4,dist:n?4.8:4.2,yaw:-1.05,pitch:.34},this.view.cut(0),t.mode=`run`,t.runTo=[t.pos.x,t.pos.z],await this.fade(!1),this.caption(`capBite`),t.runTo=i,await this.animate(()=>Math.hypot(t.pos.x-i[0],t.pos.z-i[1])<.08),t.stuck=!0,await $(2600),this.caption(null),await this.talk([`c6_04`],!1,!0),this.busy=!0;for(let t=1;t<=3;t++){await C8(E(`pushTitle`),E(`pushYes`,{n:t})),g();let n=0,r=this.me.pos.x;await this.animate(i=>(n=Math.min(1,n+i/.45),e.push((t-1+n)/3),this.me.pos.x=r+.3*n,n>=1))}t.stuck=!1,t.mode=`follow`;let a=Y(t.body.hd,``,[[W(.1,16,10),`#e0a860`,[0,0,0],[Math.PI/2,0,0],[1,.35,1]],...[0,1,2].map(e=>[W(.018,8,6),`#7a4a3a`,[Math.cos(e*2.1)*.05,Math.sin(e*2.1)*.05,.035]])],[0,-.14,.42]);t.place(i[0]-1.35,i[1]+.8),t.heading=.3,t.jump(),e.showPhoto(`floor`),D(),this.caption(`capFree`),this.view.focus={x:e5[0]-.2,y:.4,z:e5[1],dist:n?4.6:3.8,yaw:-.1,pitch:.6},await $(2800),this.caption(null),await this.talk([`c6_05`],!1,!0),a.removeFromParent(),a.geometry.dispose(),this.view.focus=null,this.busy=!1}async photoScene(){this.busy=!0,this.lock(!0),this.hideBubble();let e=this.store.lang,t=l8(e),n=this.store.data.player.name,r=P(`bubble`),i=(i,a,o,s,l,u)=>new Promise(d=>{let f=c(a),p=d8(f,e,n),m=O(`div`,``,`row`);m.append(T(p,e),...this.explain(f),N(o,d,`big`)),r.replaceChildren(O(`b`,i),...l,O(`p`,p,``,e),...e===`zh`?[O(`small`,d8({...f,zh:f.py},`zh`,n))]:[],O(`small`,d8(f,t,n),``,t),...u,m,Object.assign(O(`p`,``,`vmsg`),{ariaLive:`polite`})),r.className=`card letter ${s}`,r.style.transform=``,r.hidden=!1,this.bubbleAt=null,j(p,e),m.querySelector(`.big`).focus({preventScroll:!0})});await i(E(`photoFront`),`c6_06`,E(`photoFlip`),`front`,[function(e){let t=O(`div`,``,`photo`);return t.setAttribute(`role`,`img`),t.setAttribute(`aria-label`,e),t.innerHTML=`<svg viewBox="0 0 240 230" aria-hidden="true">
    <defs><radialGradient id="fadeface"><stop offset="0" stop-color="#fffaf0"/><stop offset=".7" stop-color="#fbeedd"/><stop offset="1" stop-color="#fbeedd" stop-opacity="0"/></radialGradient></defs>
    <rect width="240" height="230" rx="6" fill="#e6dcc0"/><circle cx="190" cy="48" r="22" fill="#f6e3ac"/>
    <path d="M0 172Q60 140 120 164T240 156V230H0Z" fill="#c4cba6"/>
    <path d="M76 92Q72 34 120 34T164 92L170 172Q120 188 70 172Z" fill="#4b4147"/>
    <path d="M78 230Q78 146 120 142T162 230Z" fill="#dcc3a1"/>
    <ellipse cx="120" cy="92" rx="37" ry="38" fill="#f3dcc5"/>
    <path d="M82 84Q86 48 120 48T158 84Q140 66 120 68T82 84Z" fill="#4b4147"/>
    <ellipse cx="120" cy="97" rx="40" ry="33" fill="url(#fadeface)"/>
    <path d="M84 132Q120 152 156 132L158 148Q120 168 82 148Z" fill="#cf5a5c"/><path d="M138 146L152 144L156 190L140 192Z" fill="#cf5a5c"/>
    <g fill="#f0bd62"><circle cx="118" cy="192" r="27"/><circle cx="97" cy="180" r="11" fill="#d99b45"/><circle cx="139" cy="180" r="11" fill="#d99b45"/></g>
    <ellipse cx="118" cy="199" rx="12" ry="9" fill="#fff3d8"/><g fill="#4a3238"><circle cx="109" cy="188" r="3"/><circle cx="127" cy="188" r="3"/><ellipse cx="118" cy="195" rx="4" ry="3"/></g>
    <path d="M82 178Q74 210 104 214M158 178Q168 208 134 214" fill="none" stroke="#dcc3a1" stroke-width="15" stroke-linecap="round"/>
    <path d="M0 0L34 0L0 26Z" fill="#fff" opacity=".35"/><path d="M178 0L240 74" stroke="#fff" stroke-width="1.5" opacity=".6"/>
  </svg>`,t}(E(`photoFade`)),O(`small`,E(`photoFade`))],[]),await i(E(`photoBack`),`c6_07`,E(`next`),`back`,[],[O(`p`,E(`photoHand`),`same`)]),this.hideBubble(),this.busy=!1}async redecorate(e){this.busy=!0,this.lock(!0);let t=e.item;if(e.item===`closet`){let e=this.stored(),n=l8(this.store.lang);t=e[await v8({title:E(`closetPick`),items:[...e.map(e=>({text:b(s(e),n)})),{text:E(`cancel`)}]})]}t&&await this.drag(t,!0),this.near=null,this.busy=!1,this.lock(!1)}async stormScene(){this.busy=!0,this.lock(!0),this.hideBubble();let e=this.dog,t=this.view.cam.aspect<1;await this.fade(!0),this.me.pos.set(.75,0,2.1),this.me.heading=-.5,e.place(-.5,2.3),e.heading=.35,e.mode=`run`,e.runTo=[-.5,2.3],this.view.focus={x:0,y:.8,z:2.1,dist:t?5.4:4.6,yaw:.1,pitch:.2},this.view.cut(0),e.stay(-.5,2.3),await this.fade(!1),this.caption(`capCalm`),await $(2800),_(),this.caption(`capThunder`),e.hear=[-.35,-3.8],e.jump();let n=0;await this.animate(e=>(n+=e,this.still||this.town.flash(Math.max(0,1-Math.abs(n-.25)/(n<.25?.25:1.1))),n>1.7)),this.town.indoor(1),e.hear=null,e.mode=`run`,e.runTo=[.1,6.4],await this.animate(()=>e.pos.z>5.6),this.lost=!0,e.shown=!1,e.mode=`follow`,this.floorBow(!0),this.caption(`capRunaway`),this.view.focus={x:-.2,y:.35,z:2.3,dist:t?3.4:2.9,yaw:.05,pitch:.4},this.me.heading=-Math.PI/2,await $(3e3),this.caption(null),this.busy=!1}async darkScene(){this.busy=!0,this.lock(!0),this.hideBubble(),this.rainWords();let e=this.view.cam.aspect<1;this.caption(`capJoin`,{m:E(`hoa`)}),this.lampFor(`hoa`),await $(1900),this.view.focus={x:0,y:.6,z:-2.5,dist:e?17:14,yaw:-.06,pitch:.5},this.town.mood(.3,.3),this.town.dim(.3),this.caption(`capDark`),await $(3200);let[t,n]=h5[0];this.view.focus={x:t,y:1.3,z:n,dist:e?6:5.4,yaw:Math.PI-.35,pitch:.2},this.view.cut(this.view.yaw),this.caption(`capDark2`),await $(3400),this.caption(null),this.view.focus=null,this.busy=!1}lampFor(e){let t=this.town.npcs.find(t=>t.id===e);this.handLamps.get(t)?.parent!==t.body.b&&this.handLamps.set(t,S5(t.body.b))}async lampScene(e){this.busy=!0,this.hideBubble(),this.lock(!0);let[t,n]=h5[e],r=this.store.lang,i=l8(r),a=s(this.rainWords()[e]),o=this.store.now;this.me.heading=Math.atan2(t-this.me.pos.x,n-this.me.pos.z);let c=e>=8,l=await s8({learn:r,meaning:{text:b(a,i),lang:i},model:{text:b(a,r),read:v(a,r)},question:E(c?`hearLamp`:`whatLamp`),bare:!0,help:2,hear:c,choices:[a,...u(a.id,r,e<4?2:3)].map(e=>({text:b(e,r),read:(e=>r===`zh`?v(s(e),r):void 0)(e.id),meaning:b(e,i),right:e===a})),wants:[b(a,r)],silly:e=>E(c?`sillyHear`:`sillyLamp`,{right:b(a,i),chosen:e.meaning}),known:a.id in o.words,store:this.store,canClose:!1,onRight:()=>this.town.rain.set(e+1)});gb(o,a.id,!0,new Date,l??0),this.addCoins(s7.name),this.busy=!1}async chainScene(){this.busy=this.staged=!0,this.lock(!0),this.hideBubble();let[e,t,n]=Q.rain.bench,r=this.town,i=this.view.cam.aspect<1;await this.fade(!0),r.aerial(!0),r.rain.set(12),r.rain.rerun(),this.view.focus={x:0,y:0,z:i?-8:-7.6,dist:i?55:38,yaw:i?0:Math.PI/2,pitch:1.12},this.view.cut(0),await this.fade(!1),this.caption(`capChain`),await $(5600),await this.fade(!0),r.aerial(!1),r.rain.show(!0,!0,!0);let a=(r,i)=>[e+Math.cos(n)*r+Math.sin(n)*i,t-Math.sin(n)*r+Math.cos(n)*i],[o,s]=a(-1.7,1.5);this.me.pos.set(o,.2,s),this.me.heading=Math.atan2(e-o,t-s),[[2.1,.9],[2.7,-.1],[-2.4,.4]].forEach(([n,r],i)=>this.helpers[i]?.place(...a(n,r),Math.atan2(e-a(n,r)[0],t-a(n,r)[1])+.6)),this.benchView(!1),this.view.cut(n),this.caption(`capBrolly`),await this.fade(!1),await $(4200),this.caption(null),this.staged=!1,this.busy=!1}benchView(e){let[t,n,r]=Q.rain.bench,i=this.view.cam.aspect<1;this.view.focus={x:t,y:e?.45:1.05,z:n,dist:i?5.4:4.4,yaw:r+.1,pitch:.14}}begin(){return this.busy=!0,this.lock(!0),this.hideBubble(),this.view.cam.aspect<1}get writer(){return this.town.npcs.find(e=>e.id===`sender`)}async dawnScene(){this.begin();let[e,t]=Q.last.start;await this.fade(!0),this.me.pos.set(e,.2,t),this.me.heading=-Math.PI/2,this.town.shade(!0),this.view.focus={x:1.5,y:1.2,z:-20.4,dist:7.2,yaw:1.6,pitch:.28},this.view.cut(1.6),await this.fade(!1),this.caption(`capDawn`),await $(3600),this.view.focus={x:1.6,y:.4,z:-20.4,dist:4.6,yaw:1.4,pitch:.55},this.caption(`capPrints`),await $(3600),this.caption(null),this.view.focus=null,this.busy=!1}meet(){let[e,t]=Q.last.seat;this.me.pos.set(e+2.7,.2,t),this.me.heading=-Math.PI/2}async foundScene(){let e=this.begin(),[t,n]=Q.last.seat;await this.fade(!0),this.meet(),this.view.focus={x:t-.3,y:.7,z:n,dist:4.2,yaw:Math.PI/2-.5,pitch:.2},this.view.cut(Math.PI/2),await this.fade(!1),this.caption(`capFound`),await $(4e3),this.view.focus={x:t-.5,y:.72,z:n,dist:e?4.2:3.4,yaw:2.75,pitch:.3},this.caption(`capWrap`),await $(3600),this.caption(null),this.view.focus=null,this.busy=!1}async callScene(){let e=this.begin(),[t,n]=Q.last.seat,r=this.dog;this.meet(),this.view.focus={x:t+1.2,y:.8,z:n,dist:e?6.4:5,yaw:Math.PI/2-.65,pitch:.24},await this.talk([`c8_01`],!0,!0),this.busy=!0,r.wrap(!1),r.hold=null,this.lost=!1,r.hear=[this.me.pos.x,this.me.pos.z],r.jump(),await $(700),r.hear=null,this.caption(`capRunBack`),r.mode=`run`,r.runTo=[t-.2,n+1.1],await this.animate(()=>Math.hypot(r.pos.x-r.runTo[0],r.pos.z-r.runTo[1])<.15),r.runTo=[t+1.35,n+.35];let i=0;await this.animate(e=>(i+=e,r.tumble=Math.max(0,Math.min(1,(i-.25)/.85)),i>1.2)),r.tumble=0,r.mode=`follow`,r.jump(),D(),await $(1900),this.caption(null),this.busy=!1}faceSender(e){let[t,n]=Q.last.seat,r=this.view.cam.aspect<1;this.writer.face=Math.PI/2,this.view.focus=e?{x:t+.1,y:1.05,z:n,dist:r?3.3:2.8,yaw:Math.PI/2-.42,pitch:.06}:{x:t+1.2,y:r?1.9:1.3,z:n,dist:r?6.4:5,yaw:Math.PI/2-.62,pitch:.2}}async turnScene(){let e=this.begin(),[t,n]=Q.last.seat,r=this.writer,i=this.dog;this.meet(),this.me.pos.z=n-1.1,i.place(t+2,n-1.5),this.view.focus={x:t,y:.95,z:n,dist:e?4:3.4,yaw:Math.PI/2-.42,pitch:.12},this.caption(`capStand`),await $(900),r.low=!1,this.scarf(r,`arms`),r.face=-Math.PI/2,await $(1700);let a=0;await this.animate(e=>(a=Math.min(1,a+e/1.8),r.face=-Math.PI/2+Math.PI*a*a*(3-2*a),a>=1)),this.faceSender(!0),D(),this.caption(`capFace`),await $(3200),this.caption(null),this.busy=!1}async nameScene(){let e=this.begin(),[t,n]=Q.last.seat,r=this.dog,i=this.store.data,a=[t+1.4,n+.2];await this.fade(!0),this.meet(),this.me.pos.x+=.1,r.place(...a),r.heading=Math.PI-.6,r.mode=`stay`,r.hear=[a[0]+2,a[1]-3],r.body.bow.visible=!0,this.view.focus={x:a[0],y:.62,z:a[1],dist:3,yaw:Math.PI-.5,pitch:.12},this.view.cut(0),await this.fade(!1);let o=await b8(i.dogName??``,!1,e=>r.label(e||null));i.dogName=u8.name=o,this.store.save(),r.label(o),D(),this.caption(`capGold`,{cun:o}),r.jump();let s=0;await this.animate(e=>(s=Math.min(1,s+e/1.6),r.coat(5+3*s),r.lit(.86+.14*s+Math.sin(s*Math.PI)*.35),s>=1)),await $(2200),this.caption(null),e&&Object.assign(this.view.focus,{y:2.1,dist:4.6}),await this.talk([`c8_05`],!1,!0),r.hear=null}async bloomScene(){let e=this.begin(),t=this.dog,n=this.town,r=e=>e*e*(3-2*e);(Math.abs(t.pos.x-Q.last.seat[0])>4||Math.abs(t.pos.z-Q.last.seat[1])>4)&&(this.meet(),t.place(Q.last.seat[0]+1.4,Q.last.seat[1]+.2),this.view.cut(Math.PI));let i={x:t.pos.x,y:.7,z:t.pos.z,dist:e?4.4:3.8,yaw:Math.PI-.5,pitch:.14},a={x:0,y:0,z:e?-8:-7.6,dist:e?55:38,yaw:e?0:Math.PI/2,pitch:1.12},o=this.view.focus={...i};b2.value.set(i.x,i.z,0),n.aerial(!0),t.jump(),D(),wd(),this.caption(`capBloom`,{cun:u8.name});let s=0;await this.animate(e=>{s=Math.min(1,s+e/(this.still?3:7));let t=r(Math.min(1,s*1.15));for(let e of[`x`,`y`,`z`,`dist`,`yaw`])o[e]=i[e]+(a[e]-i[e])*t;return o.pitch=i.pitch+(a.pitch-i.pitch)*r(Math.min(1,s*2.4)),b2.value.z=5+58*s**1.6,n.dawn(r(s)),s>=1}),n.mood(1,1,!0),n.dim(1),await $(1700),await this.fade(!0),b2.value.z=-10,this.caption(null),n.aerial(!1),n.rain.set(0,!0);let[c,l]=Q.last.seat,u=this.writer;this.scarf(u,`neck`),u.face=null,u.place(c+1.5,l-.1,2.2),this.me.pos.set(c+1.6,.2,l-1.3),this.me.heading=.9,t.place(c+1.7,l+1),t.heading=Math.PI/2,this.view.focus={x:c+1.6,y:e?2.5:1.1,z:l-.15,dist:e?7:4.6,yaw:Math.PI/2-.1,pitch:.14},this.view.cut(Math.PI),await this.fade(!1),this.busy=!1}doorView(e){let[t,n]=Q.last.letter;this.view.focus={x:t,y:e?.1:.55,z:n,dist:this.view.cam.aspect<1?1.75:1.7,yaw:Math.PI-.12,pitch:.24}}async homeScene(){this.begin(),await this.fade(!0),this.group(),this.doorView(!1),this.view.cut(Math.PI),await this.fade(!1),this.caption(`capLast`),await $(3e3),this.caption(null),this.busy=!1}group(){let e=this.writer,[t,n,r]=Q.last.door.sender;this.staged=!0,e.place(t,n,r);for(let t of this.town.npcs)(t===e||t.id in Q.last.door)&&(t.face=r);this.me.pos.set(.95,0,15.1),this.me.heading=Math.PI,this.dog.place(0,14.8),this.dog.heading=Math.PI,this.dog.mode=`stay`,this.dog.hear=[0,5]}async finaleScene(){let e=this.begin(),t=this.town;await this.fade(!0),this.group(),t.rain.morning(!0,!1,!1);let n={x:-.4,y:1,z:15,dist:e?11.2:6.2,yaw:Math.PI,pitch:.14},r={x:0,y:0,z:e?-6:-7,dist:e?72:52,yaw:e?Math.PI:Math.PI/2,pitch:1.05},i=this.view.focus={...n};this.view.cut(Math.PI),await this.fade(!1),wd(),await $(2600),t.aerial(!0),this.caption(`capFinale`);let a=0;await this.animate(e=>{a=Math.min(1,a+e/(this.still?3:8));let t=(e=>e*e*(3-2*e))(a);for(let e of[`x`,`y`,`z`,`dist`,`yaw`,`pitch`])i[e]=n[e]+(r[e]-n[e])*t;return a>=1}),await $(1600),await this.fade(!0),t.aerial(!1),this.caption(null),this.staged=!1,t.npcs.forEach(e=>{e.id in Q.last.door&&(e.face=null)}),this.dog.hear=null,this.me.pos.set(0,0,12),this.dog.place(1,12.4),this.view.focus=null,this.view.cut(.12),await this.fade(!1),this.busy=!1}async rename(){if(this.busy||this.view.locked||!this.store.data.dogName)return;this.busy=!0,this.lock(!0),this.hideBubble();let e=this.store.data.dogName,t=await b8(e,!0,t=>this.dog.label(t||e));this.store.data.dogName=u8.name=t??e,this.dog.label(u8.name),this.store.save(),this.busy=!1,this.lock(!1)}act(){let e=this.near;this.busy||this.view.locked||!e||(c7(e)?this.enter(e.to):l7(e)?e.item===`cabinet`?this.browse():e.item===`letter`?this.readLetter():this.redecorate(e):u7(e)&&!e.on&&!e.locked&&this.name(e))}async name(e){if(this.busy=!0,this.hideBubble(),this.lock(!0),this.me.heading=Math.atan2(e.x-this.me.pos.x,e.z-this.me.pos.z),await this.quiz(e.word,()=>{this.area.color(e.id),this.dog.jump()})){this.paint(e.id),this.addCoins(s7.name);let t=this.store.data.story,n=this.chapter?.onColored;t.chapter===1&&this.area===this.town&&await this.spreadScene(e),n&&!t.colored.includes(n.color)&&t.colored.length>=n.count&&await this.fountainScene(n.color),this.store.save()}this.busy=!1,this.lock(!1)}async quiz(e,t,n){let r=this.store.lang,i=l8(r),a=s(e),o=this.store.now,c=await s8({learn:r,meaning:{text:b(a,i),lang:i},model:{text:b(a,r),read:v(a,r)},question:E(`whatName`),choices:[a,...l(a.id,r)].map(e=>({text:b(e,r),read:(e=>r===`zh`?v(s(e),r):void 0)(e.id),meaning:b(e,i),right:e===a})),wants:[b(a,r)],silly:e=>E(this.lost?`sillyLost`:`sillyName`,{right:b(a,i),chosen:e.meaning}),known:a.id in o.words,store:this.store,canClose:!0,onRight:t,how:n});return c!==null&&(gb(o,a.id,!0,new Date,c),!0)}paint(e){let t=this.store.data.story;t.colored.includes(e)||t.colored.push(e),this.area.color(e),this.hud()}async openingScene(){let e=this.begin(),t=this.town,n=this.store.lang,r=e=>Math.max(0,Math.min(1,e));this.me.body.g.visible=this.dog.body.b.visible=!1;let i={x:-5,y:2,z:4.5,dist:e?18:19,yaw:2.08,pitch:.3},a=this.view.focus={...i};this.view.cut(.12);let o=[`tree`,`bench`,`flower`,`fountain`].map((r,i)=>{let a=t.thing(r),o=b(s(r),n),c=new rl(new gc({map:E2(512,128,e=>{e.font=`700 62px "Be Vietnam Pro","PingFang SC","Noto Sans SC","Noto Sans CJK SC",sans-serif`;let t=Math.min(500,e.measureText(o).width+64);e.fillStyle=`#fffaf2`,e.beginPath(),e.roundRect(256-t/2,12,t,104,52),e.fill(),e.fillStyle=`#4a2f3c`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(o,256,67,440)}),transparent:!0,depthTest:!1,fog:!1})),l=e?4.4:3.6;return c.scale.set(l,l/4,1),c.position.set(a.x,a.h+.7,a.z),c.renderOrder=9,this.scene.add(c),{s:c,x:a.x,y:a.h+.7,late:i*.22}});this.caption(`capNamed`);let c=0,l=0;await this.animate(e=>{c+=e,!l&&c>2.4&&(l=1,this.caption(`capWind`),A(),t.sky(1,0)),l===1&&c>5&&(l=2,this.caption(`capGrey`),t.sky(0,0));for(let e of o){let t=r((c-2.7-e.late)/1.3);this.still||(e.s.position.set(e.x+t*t*9,e.y+Math.sin(c*2+e.late*9)*.06+t*2.6,e.s.position.z),e.s.material.rotation=-t*.9),e.s.material.opacity=1-t*t}return b2.value.z=c<5?95:48*(1-(e=>e*e*(3-2*e))(r((c-5)/2.2)))-1,this.still||(a.dist=i.dist+Math.min(c,8)*.22),c>8.6}),await this.fade(!0),o.forEach(({s:e})=>{e.removeFromParent(),e.material.map?.dispose(),e.material.dispose()}),b2.value.z=-10,this.mood(!0),this.caption(null),this.me.body.g.visible=this.dog.body.b.visible=!0,this.view.focus=null,this.view.cut(.12),await this.fade(!1),this.busy=!1}async spreadScene(e){let t=this.view.cam.aspect<1;this.view.focus={x:e.x,y:1.4,z:e.z,dist:t?13:11,yaw:Math.atan2(-e.x,-e.z),pitch:.42},this.caption(`capSpread`,{m:b(s(e.word),l8(this.store.lang))}),await $(this.still?300:500),this.mood(),D(),await $(1900),this.caption(null),this.view.focus=null}async fountainScene(e){let t=this.town.thing(e),n=this.me.pos;await $(700),this.view.focus={x:t.x,y:1.8,z:t.z,dist:12,pitch:.32,yaw:Math.atan2(n.x-t.x,n.z-t.z)},this.setGoal(`goalStory`,null),await $(900),this.paint(e),this.mood(),await $(2600),this.view.focus=null}browsing=!1;browse(e){let t=this.area instanceof ix&&this.area.cabinet;if(!t||this.busy||this.view.locked)return;if(e&&w3[e]&&this.area instanceof p5)return this.tryOn(e);this.dressBack();let n=innerWidth<=700,r=e?t.slots.get(e):void 0,i=t.order;this.view.stop(),this.hideBubble(),this.view.focus=r?{x:r.x+(n?0:.42),y:r.y,z:r.z,dist:(n?1.75:1.65)+r.h*.5,yaw:.12,pitch:.1}:{x:t.x+(n?0:t.w*.25),y:t.h/2+.05,z:t.z+.3,dist:n?t.w*1.95:t.w*1.16,yaw:0,pitch:.04},e?this.panels.word(e,{label:E(`nextItem`),run:()=>this.browse(i[(i.indexOf(e)+1)%i.length]),back:[{label:E(`allItems`),run:()=>this.browse()}]}):this.panels.shelf(E(`shelf`),i,e=>this.browse(e),this.area instanceof p5?E(`shelfTry`):void 0),this.browsing=!0,document.body.classList.add(`browsing`),this.me.body.g.visible=this.dog.body.b.visible=!1,this.hud()}trying=null;twirl=0;showing=0;dress(e){this.me.wear(ob(e)),this.sync()}dressBack(){this.trying&&(this.trying=null,this.twirl=0,this.dress(this.store.data.player.outfit))}pose(e){let t=this.area.cabinet,n=innerWidth<=700,r=w3[e].kind===`feet`,i=t.z+1.9;this.me.body.g.visible=this.dog.body.b.visible=!0,this.me.pos.set(t.x,0,i),this.me.heading=this.showing=w3[e].kind===`back`?2.35:0,this.dog.place(t.x-(n?.95:1.15),i+.1),this.view.trail.length=0,this.view.focus=r?{x:t.x+(n?0:.5),y:n?.02:.34,z:i,dist:n?2.7:2,yaw:.3,pitch:.3}:{x:t.x+(n?0:.8),y:n?.45:.8,z:i,dist:n?5:3.4,yaw:.12,pitch:.12}}tryOn(e){let t=this.store.data.player,n=this.area.cabinet.order,{price:r}=w3[e],i=t.closet.includes(e),a=((e,t)=>e.includes(T3(t)))(t.outfit,e),o=t.coins>=r;this.view.stop(),this.hideBubble(),this.trying=e,this.dress(t6(t.outfit,e)),this.pose(e),this.twirl=+!this.still,this.dog.jump();let s={label:E(`nextItem`),run:()=>this.browse(n[(n.indexOf(e)+1)%n.length])},c={label:E(`allItems`),run:()=>this.browse()},l=n=>{t.outfit=n,this.store.save(),D(),this.browse(e)};this.panels.word(e,a?{...s,note:E(`wearingNow`),back:[{label:E(`takeOff`),run:()=>{t.outfit=e6(t.outfit,e),this.store.save(),this.browse()}},c]}:i?{label:E(`wearIt`),note:E(`owned`),run:()=>l(t6(t.outfit,e)),back:[s,c]}:o?{label:E(`buyIt`,{n:r}),note:E(`buyHint`,{n:t.coins}),run:()=>void this.buyWear(e),back:[s,c]}:{...s,note:E(`tooPoor`,{n:r,c:t.coins}),back:[c]}),this.browsing=!0,document.body.classList.add(`browsing`),this.hud()}async buyWear(e){let t=this.store.data.player;this.busy||this.view.locked||t.coins<w3[e].price||t.closet.includes(e)||(this.busy=!0,this.lock(!0),this.trying=e,this.dress(t6(t.outfit,e)),this.pose(e),await this.quiz(e,()=>{this.twirl=+!this.still,this.dog.jump()},E(`speakHowBuy`))&&(t.closet.push(e),t.outfit=t6(t.outfit,e),this.pay(w3[e].price),this.store.save(),D(),this.caption(`capBought`,{n:w3[e].price}),await $(1700),this.caption(null)),this.busy=!1,this.lock(!1),this.browse(e))}async shopIntro(){let e=this.area.npcs[0],t=this.area.cabinet,n=this.view.focus,r=this.cat,i=this.view.cam.aspect<1,a=n.x,o=0;this.setGoal(`goalStory`,null),await $(500),await this.animate(e=>(o=Math.min(1,o+e/2),n.x=this.still?t.x:a-(a-(t.x-1.3))*o*o*(3-2*o),o>=1)),e.place(.1,e.z,0,e.body.g.position.y),e.act=`wave`,this.view.focus={x:-.35,y:1.35,z:-2.5,dist:i?4.2:3.7,yaw:.12,pitch:.2},await $(900),r.shoe.visible=!1,r.body.g.rotation.y=.15,r.pos.set(-1.05,0,-2.75),r.shown=!0,o=0,this.caption(`capPeek`),await this.animate(e=>{o+=e;let t=Math.min(1,o/.35)*Math.min(1,Math.max(0,(2.3-o)/.2));return r.pos.y=.5*t,r.update(o),o>2.5}),r.shown=!1,this.caption(null),e.act=``,e.body.a1.rotation.set(0,0,0),e.body.hd.rotation.set(0,0,0),this.view.focus=null,this.sync()}async readLetter(){this.busy||this.view.locked||!(this.area instanceof sx)||(this.busy=!0,this.lock(!0),this.hideBubble(),this.cornerView(),await this.sayLine(c(`c3_08`)),this.view.focus=null,this.busy=!1,this.lock(!1))}openWord(e,t){if(t===`cabinet`)return this.browse(e);if(e===`letter`)return void this.readLetter();let n=t?this.area.things.find(e=>e.id===t):void 0;if(!n||n.on||n.locked)return this.panels.word(e);if(n.id!==`fountain`)return this.panels.word(e,{label:E(`goName`),run:()=>this.goName(n)});let r=this.chapter?.steps[this.store.data.story.step],i=e=>this.dist(e.x,e.z),a=this.area.things.filter(e=>e.zone===n.zone&&!e.on&&e!==n).sort((e,t)=>i(e)-i(t)),o=a.find(e=>r?.type===`name`&&e.id===r.object)??a[0];if(!o)return this.panels.word(e);let c=b(s(o.word),l8(this.store.lang));this.panels.word(e,{label:E(`goNameOf`,{m:c}),hint:E(`fountainHint`,{n:this.chapter?.onColored?.count??3}),run:()=>this.goName(o)})}async goName(e){if(this.panels.close(),this.near===e)return this.act();let t=this.me.pos,n=Math.atan2(t.x-e.x,t.z-e.z);for(let r=0;r<12;r++){let i=n+(r%2?1:-1)*Math.ceil(r/2)*.5,a=e.x+Math.sin(i)*(e.r+.8),o=e.z+Math.cos(i)*(e.r+.8);if(!this.area.free(a,o))continue;let s=this.view.goal={x:a,z:o,stuck:0},c=performance.now(),l=()=>s.stuck>25||performance.now()-c>12e3;if(await this.until(()=>this.near===e||this.view.goal!==s||l()),this.busy)return;if(this.near!==e){if(l())this.busy=!0,this.view.stop(),await this.fade(!0),t.set(a,0,o),this.view.trail.length=0,await this.fade(!1),this.busy=!1;else if(this.dist(a,o)>.3)return;this.near=e}return this.view.stop(),this.act()}}setUi(e){this.store.data.ui=e,this.store.save(),ie(e),this.panels.refresh(),this.near=null,this.hideBubble(),this.drawLangs(),this.hud()}relabel(){this.panels.refresh(),this.near=null,this.hideBubble(),this.town.dress(this.store.lang),this.area instanceof ix&&this.area.cabinet?.label(this.store.lang),this.hud()}setLearning(e){this.busy||this.store.lang===e||(this.store.data.learning=e,this.store.save(),this.relabel(),this.drawLangs())}drawLangs(){P(`langs`).setAttribute(`aria-label`,E(`learning`)),P(`langs`).replaceChildren(...[`pt`,`zh`].map(e=>{let t=N(e===`pt`?`Português`:`中文`,()=>this.setLearning(e));return t.lang=e,t.setAttribute(`aria-pressed`,String(e===this.store.lang)),t})),document.title=E(`title`),P(`stage`).setAttribute(`aria-label`,E(`stage`)),P(`gear`).setAttribute(`aria-label`,E(`settings`)),P(`point`).setAttribute(`aria-label`,E(`lookGoal`))}hud(){if(!this.marker)return;this.browsing&&!this.panels.open&&(this.browsing=!1,document.body.classList.remove(`browsing`),this.view.focus=null,this.me.body.g.visible=this.dog.body.b.visible=!0,this.dressBack());let e=this.area instanceof ix?this.area.cabinet:void 0;P(`shelf`).hidden=!e||this.view.locked,e&&(P(`shelf`).textContent=E(`shelfN`,{n:e.slots.size}));let t=this.store.data,n=this.near,r=this.view.locked,i=this.area.zone(this.me.pos.z,this.me.pos.x),a=this.area.things.filter(e=>e.zone===i&&(e.on||!e.locked));P(`place`).textContent=E(i),P(`goal`).hidden=this.objective.key===`goalStory`;let o=E(this.objective.key,{m:this.objective.name?.()??``});P(`goal`).textContent!==o&&(P(`goal`).textContent=o,P(`goal`).classList.remove(`new`),P(`goal`).offsetWidth,P(`goal`).classList.add(`new`)),P(`count`).textContent=`${a.length?`${E(`colored`,{n:a.filter(e=>e.on).length,all:a.length})} · `:``}${E(`coins`,{n:t.player.coins})}`;let s=this.store.now.kho.items.length;P(`bag`).innerHTML=M.marked,P(`bag`).append(O(`span`,E(`khoN`,{n:s})));let c=P(`act`);c.textContent=E(l7(n)?n.item===`closet`?`openCloset`:n.item===`cabinet`?`viewShelf`:n.item===`letter`?`readLetter`:`moveIt`:c7(n)?n.to===`town`?`leaveShop`:n.to===`cafe_bo`?`enterCafe`:n.to===`school`?`enterSchool`:n.to===`room`?`enterRoom`:`enterShop`:`name`),c.hidden=r||!!this.panels?.open||!(c7(n)||l7(n)||u7(n)&&!n.on),document.body.classList.toggle(`locked`,r),P(`langs`).querySelectorAll(`button`).forEach(e=>e.disabled=r),P(`bag`).disabled=P(`gear`).disabled=r}findNear(){let e=this.me.pos,t=null,n=1.5,r=this.area.doors.filter(e=>this.store.data.story.chapter>=(e.from??1)&&!(e.to===`school`&&this.schoolShut)&&!(this.store.data.story.chapter>6&&this.store.data.story.chapter<9&&this.area===this.town&&e.to!==`room`));for(let i of[...this.area.npcs.filter(e=>e.shown&&!e.follow),...this.area.things,...r,...this.area.spots??[]]){if(u7(i)&&(i.id===`fountain`||i.locked))continue;let r=Math.hypot(e.x-i.x,e.z-i.z)-i.r;if(r>=1.5)continue;let a=u7(i)?i.on?r+1:r-1.5:r;a<n&&(n=a,t=i)}if(t!==this.near){if(this.near=t,t instanceof w6&&this.store.data.story.chapter!==8){let e=t;this.bubble(c(e.idle),()=>({x:e.x,y:e.h,z:e.z}),!1)}else this.hideBubble();this.hud()}}chasing=!1;lastZone=`square`;slow={time:0,frames:0};step(e,t){let n=this.me.pos,r=this.script;if(r?.(e)&&(this.script=null),this.twirl>0){this.twirl=Math.max(0,this.twirl-e/.9);let t=1-this.twirl;this.me.heading=this.showing+t*t*(3-2*t)*Math.PI*2,this.twirl||(this.me.heading=this.showing)}let{hand:i,back:a}=this.me.body,o=this.trying?w3[this.trying].kind:null,s=[this.basket,this.carried,this.brolly];for(let e of s)e&&(e.visible=o!==`hand`);this.pack&&(this.pack.visible=o!==`back`),i&&(i.visible=o===`hand`||s.every(e=>!e)),a&&(a.visible=o===`back`||!this.pack),this.me.animate(e,t,this.view.walk(this.me,e)||!!r&&this.chasing),this.dog.update(e,t,n,this.view.trail,this.view.cam.position),this.area.npcs.forEach(r=>r.update(e,t,n)),this.area===this.town&&this.cat.update(t);let c=this.area.zone(n.z,n.x);if(c!==this.lastZone&&(this.lastZone=c,this.town.shade(c===`park`),this.hud()),this.senderGo){let n=this.sender,r=n.pos.x>=Q.sender.to[0];n.heading=S6(n.heading,r?2.6:Math.PI/2,Math.min(1,e*4)),n.pos.x+=Math.sin(n.heading)*e*2.4,n.pos.z+=Math.cos(n.heading)*e*2.4,n.animate(e,t,!0),n.pos.z<Q.sender.to[1]-3.4&&(this.senderGo=!1)}else this.sender.body.g.visible&&!r&&this.sender.animate(e,t,!1);if(this.lead(),this.area.update(e,t),this.town.rain.update(e,n),this.town.root.visible)for(let e of[this.me.pos,this.dog.pos,this.cat.pos,this.sender.pos,...this.town.npcs.map(e=>e.body.g.position)])e.y<.21&&(e.y=this.town.floor(e.x,e.z));!this.busy&&!this.view.locked&&this.findNear();for(let e of[...this.checks])e.test()&&(this.checks.splice(this.checks.indexOf(e),1),e.done());let l=!this.view.locked&&!this.browsing&&this.target?.();this.marker.visible=!!l;let u=l?this.view.hiddenSide(l.x,l.y,l.z):null;if(P(`point`).hidden=!u,P(`point`).classList.toggle(`left`,u===`left`),l&&this.marker.position.set(l.x,l.y+.5+(this.still?0:Math.sin(t*4)*.12),l.z),this.bubbleAt){let e=this.bubbleAt(),t=this.view.project(e.x,e.y,e.z),n=P(`bubble`),r=n.offsetWidth/2;if(t){let e=P(`hud`).getBoundingClientRect().bottom+8,i=Math.max(r+8,Math.min(innerWidth-r-8,t.x)),a=Math.max(e+n.offsetHeight,Math.min(innerHeight-24,t.y));n.style.transform=`translate(${i-r}px,${a-n.offsetHeight}px)`}}this.view.render(n,e)}loop(){let e=0,t=n=>{requestAnimationFrame(t);let r=(n-e)/1e3||0;e=n,this.step(Math.min(.05,r),n/1e3);let i=this.slow;r<.5&&(i.time+=r,i.frames++),i.time>3&&(i.frames/i.time<30&&this.view.renderer.getPixelRatio()>1&&this.view.renderer.setPixelRatio(1),this.slow={time:0,frames:0})};requestAnimationFrame(t)}},p7=new bb(e=>m.has(e));ie(p7.data.ui),e(p7.data.voices),xi(p7.data.ptKind),P(`load`).textContent=E(`loading`),requestAnimationFrame(()=>setTimeout(async()=>{let e;try{e=new f7(p7)}catch(e){throw P(`load`).textContent=E(`noWebgl`),e}P(`load`).remove(),new URLSearchParams(location.search).has(`debug`)&&Object.assign(window,{game:e}),await function(e){return new Promise(t=>{let n=e.data,r=!!n.learning,i=O(`form`),a=O(`h1`,E(`title`)),o=O(`button`,E(r?`continue`:`start`),`big wide`);o.type=`submit`;let s=n.learning,c=O(`input`);c.value=n.player.name,c.maxLength=20,c.placeholder=E(`namePh`),c.autocomplete=`off`;let l=()=>o.disabled=!s||!c.value.trim();if(c.oninput=l,i.append(a),r)i.append(O(`p`,E(`welcome`,{ten:n.player.name})));else{let e=O(`label`,E(`yourName`));e.append(c),i.append(O(`p`,E(`introText`)),O(`p`,E(`pickLearn`),`mean`),Tb([[`pt`,E(`pt`)],[`zh`,E(`zh`)]],s,e=>{s=e,l()}),e)}e.kept||i.append(O(`p`,E(`notKept`),`warn`)),i.append(o),l(),i.onsubmit=r=>{r.preventDefault(),s&&c.value.trim()&&(n.learning=s,n.player.name=c.value.trim(),e.save(),u.oncancel=null,wb(),t())};let u=Sb(i);u.oncancel=e=>e.preventDefault()})}(p7),await e.play()}));